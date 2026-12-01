import {
  collection, query, where, getDocs, addDoc, serverTimestamp,
  doc, updateDoc, increment, onSnapshot, type DocumentData,
} from 'firebase/firestore'
import { getDb } from './firebase'

export interface Review {
  id: string
  productSlug: string
  author: string
  userEmail: string
  rating: number
  title?: string
  comment: string
  verified: boolean
  published: boolean
  helpful: number
  reported: boolean
  createdAt: string
}

const REVIEWS_COLLECTION = 'reviews'

function docToReview(docSnap: DocumentData): Review {
  const d = docSnap.data()
  return {
    id: docSnap.id,
    productSlug: d.productSlug,
    author: d.author,
    userEmail: d.userEmail,
    rating: d.rating,
    title: d.title,
    comment: d.comment,
    verified: d.verified,
    published: d.published ?? false,
    helpful: d.helpful ?? 0,
    reported: d.reported ?? false,
    createdAt: d.createdAt?.toDate?.()?.toISOString?.() ?? new Date().toISOString(),
  }
}

function visibleReviews(reviews: Review[]): Review[] {
  return reviews
    .filter((r) => r.published && !r.reported)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function getProductReviews(productSlug: string): Promise<Review[]> {
  const db = getDb()
  if (!db) return []
  try {
    // Single-field query on purpose: avoids requiring a composite index in Firestore.
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      where('productSlug', '==', productSlug)
    )
    const snapshot = await getDocs(q)
    return visibleReviews(snapshot.docs.map(docToReview))
  } catch {
    return []
  }
}

export function subscribeToProductReviews(
  productSlug: string,
  callback: (reviews: Review[]) => void,
  onError?: (error: unknown) => void
): () => void {
  const db = getDb()
  if (!db) { callback([]); return () => {} }
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      where('productSlug', '==', productSlug)
    )
    return onSnapshot(
      q,
      (snapshot) => callback(visibleReviews(snapshot.docs.map(docToReview))),
      (error) => {
        onError?.(error)
        callback([])
      }
    )
  } catch (error) {
    onError?.(error)
    callback([])
    return () => {}
  }
}

export async function hasUserReviewedProduct(userEmail: string, productSlug: string): Promise<boolean> {
  const db = getDb()
  if (!db || !userEmail) return false
  const q = query(
    collection(db, REVIEWS_COLLECTION),
    where('productSlug', '==', productSlug),
    where('userEmail', '==', userEmail.toLowerCase())
  )
  const snapshot = await getDocs(q)
  return !snapshot.empty
}

export async function hasUserPurchasedProduct(userEmail: string, productSlug: string): Promise<boolean> {
  if (!userEmail) return false
  const db = getDb()
  if (!db) {
    // Fallback to localStorage orders for static export without Firestore index
    try {
      const raw = localStorage.getItem('noctas_orders')
      if (raw) {
        const orders = JSON.parse(raw)
        for (const o of Object.values(orders) as any[]) {
          if (o.email?.toLowerCase() === userEmail.toLowerCase() && ['paid','shipped','delivered'].includes(o.status)) {
            if ((o.items || []).some((it: any) => (it.id || it.slug) === productSlug)) return true
          }
        }
      }
    } catch {}
    return false
  }

  try {
    const q = query(
      collection(db, 'orders'),
      where('email', '==', userEmail.toLowerCase()),
      where('status', 'in', ['paid', 'shipped', 'delivered'])
    )
    const snapshot = await getDocs(q)
    for (const orderDoc of snapshot.docs) {
      const data = orderDoc.data()
      const items = data.items || []
      if (items.some((item: any) => (item.id || item.slug) === productSlug)) {
        return true
      }
    }
  } catch (e) {
    // Firestore missing composite index — fallback to local check
    try {
      const raw = localStorage.getItem('noctas_orders')
      if (raw) {
        const orders = JSON.parse(raw)
        for (const o of Object.values(orders) as any[]) {
          if (o.email?.toLowerCase() === userEmail.toLowerCase() && ['paid','shipped','delivered'].includes(o.status)) {
            if ((o.items || []).some((it: any) => (it.id || it.slug) === productSlug)) return true
          }
        }
      }
    } catch {}
  }
  return false
}

export async function submitReview(
  review: Omit<Review, 'id' | 'helpful' | 'reported' | 'createdAt' | 'published'>,
  options: { publish?: boolean } = {}
): Promise<{ ok: boolean; error?: string }> {
  const db = getDb()
  if (!db) return { ok: false, error: 'Database not configured' }

  const exists = await hasUserReviewedProduct(review.userEmail, review.productSlug)
  if (exists) return { ok: false, error: 'You have already reviewed this product' }

  await addDoc(collection(db, REVIEWS_COLLECTION), {
    ...review,
    userEmail: review.userEmail.toLowerCase(),
    // Only auto-publish when the caller has verified a paid order for this product.
    published: options.publish === true && review.verified === true,
    helpful: 0,
    reported: false,
    createdAt: serverTimestamp(),
  })

  return { ok: true }
}

const helpfulCooldown = new Set<string>()
export async function markReviewHelpful(reviewId: string): Promise<void> {
  if (helpfulCooldown.has(reviewId)) return
  helpfulCooldown.add(reviewId)
  setTimeout(() => helpfulCooldown.delete(reviewId), 60000)
  const db = getDb()
  if (!db) return
  const ref = doc(db, REVIEWS_COLLECTION, reviewId)
  try { await updateDoc(ref, { helpful: increment(1) }) } catch {}
}

export async function reportReview(reviewId: string): Promise<void> {
  // Require double confirmation to avoid accidental hides - still single click for UX but local cooldown
  if (helpfulCooldown.has(`report-${reviewId}`)) return
  helpfulCooldown.add(`report-${reviewId}`)
  const db = getDb()
  if (!db) return
  const ref = doc(db, REVIEWS_COLLECTION, reviewId)
  try { await updateDoc(ref, { reported: true }) } catch {}
}

export interface ReviewStats {
  average: number
  total: number
  distribution: Record<number, number>
}

export function calculateReviewStats(reviews: Review[]): ReviewStats {
  if (reviews.length === 0) {
    return { average: 0, total: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<number, number> }
  }
  const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  let sum = 0
  for (const r of reviews) {
    const rounded = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5
    distribution[rounded]++
    sum += r.rating
  }
  return {
    average: Math.round((sum / reviews.length) * 10) / 10,
    total: reviews.length,
    distribution,
  }
}

export function sortReviews(reviews: Review[], sortBy: string): Review[] {
  const sorted = [...reviews]
  switch (sortBy) {
    case 'newest':
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    case 'highest':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'lowest':
      return sorted.sort((a, b) => a.rating - b.rating)
    case 'helpful':
      return sorted.sort((a, b) => b.helpful - a.helpful)
    default:
      return sorted
  }
}

export async function getProductReviewStats(productSlug: string): Promise<ReviewStats> {
  const reviews = await getProductReviews(productSlug)
  return calculateReviewStats(reviews)
}
