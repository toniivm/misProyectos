'use client'

import { useEffect, useMemo, useState } from 'react'
import { BadgeCheck, Check, Loader2, PenLine, Star } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const PRODUCT_SLUG = 'vision'
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://misproyectos-neyj.onrender.com'

type Review = {
  id: string
  author: string
  rating: number
  title?: string
  comment: string
  verified: boolean
  helpful: number
  createdAt: string | null
}

type Panel = 'idle' | 'form' | 'nopurchase' | 'already' | 'done'

const COPY = {
  es: {
    eyebrow: 'Opiniones',
    titleEmpty: 'Aquí no hay reseñas inventadas.',
    titleSome: 'Lo que dicen quienes ya las tienen.',
    emptyText:
      'Nítida Visión acaba de salir. Las primeras opiniones aparecerán cuando lleguen los primeros pedidos, con la compra verificada.',
    emptyCardTitle: 'Sé el primero.',
    emptyCardText: 'Solo publicamos opiniones de pedidos pagados. Ni una inventada.',
    rules: [
      'Compra verificada contra tu pedido',
      'Una reseña por persona y producto',
      'Se publican las buenas y las malas',
    ],
    write: 'Escribir una reseña',
    noPurchase:
      'No encontramos un pedido pagado con este email para Nítida Visión. Usa el email con el que compraste, espera unos minutos si acabas de pagar o escríbenos a hola@noctip.com.',
    already: 'Ya has dejado una reseña de este producto. Gracias.',
    done: 'Gracias. Tu reseña ya está publicada.',
    formTitle: 'Tu opinión',
    formBadge: 'Solo compradores',
    formRating: 'Puntuación',
    formEmail: 'Email del pedido',
    formEmailPlaceholder: 'el mismo que usaste al comprar',
    formTitleLabel: 'Título (opcional)',
    formTitlePlaceholder: 'Resume tu experiencia en una línea',
    formComment: 'Cuéntanos qué tal',
    formCommentPlaceholder: 'Qué notaste, dónde las usaste, si llevas gafas graduadas…',
    formSubmit: 'Publicar reseña',
    formSending: 'Publicando…',
    formError: 'Pon una puntuación, un email válido y al menos 10 caracteres.',
    verified: 'Compra verificada',
    basedOn: (n: number) => `${n} ${n === 1 ? 'reseña' : 'reseñas'}`,
    emptyStars: 'Todavía sin valoraciones',
    publishedNote: 'Las reseñas se publican al instante, sin filtros ni edición. Solo pedimos que hayas comprado.',
  },
  en: {
    eyebrow: 'Reviews',
    titleEmpty: 'No invented reviews here.',
    titleSome: 'What people who own them say.',
    emptyText:
      'Nítida Visión has just launched. The first reviews will appear when the first orders arrive, with a verified purchase.',
    emptyCardTitle: 'Be the first.',
    emptyCardText: 'We only publish reviews from paid orders. Not a single made-up one.',
    rules: [
      'Purchase verified against your order',
      'One review per person and product',
      'Good and bad reviews are published',
    ],
    write: 'Write a review',
    noPurchase:
      'We could not find a paid order for Nítida Visión with this email. Use the email you bought with, wait a few minutes if you have just paid, or write to hola@noctip.com.',
    already: 'You have already reviewed this product. Thank you.',
    done: 'Thank you. Your review is now published.',
    formTitle: 'Your review',
    formBadge: 'Buyers only',
    formRating: 'Rating',
    formEmail: 'Order email',
    formEmailPlaceholder: 'the one you used to buy',
    formTitleLabel: 'Title (optional)',
    formTitlePlaceholder: 'Sum up your experience in one line',
    formComment: 'Tell us how it went',
    formCommentPlaceholder: 'What you noticed, where you used them, whether you wear prescription glasses…',
    formSubmit: 'Publish review',
    formSending: 'Publishing…',
    formError: 'Add a rating, a valid email and at least 10 characters.',
    verified: 'Verified purchase',
    basedOn: (n: number) => `${n} ${n === 1 ? 'review' : 'reviews'}`,
    emptyStars: 'No ratings yet',
    publishedNote: 'Reviews go live instantly, with no filters or editing. We only ask that you have bought.',
  },
}

function Stars({ value, size = 13, emptyClass = 'text-[#15211D]/20' }: { value: number; size?: number; emptyClass?: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= Math.round(value) ? 'fill-[#B64E2E] text-[#B64E2E]' : emptyClass}
        />
      ))}
    </div>
  )
}

export default function VisionReviews({ isEs }: { isEs: boolean }) {
  const copy = isEs ? COPY.es : COPY.en
  const { user } = useAuth()
  const [reviews, setReviews] = useState<Review[] | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [panel, setPanel] = useState<Panel>('idle')
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [email, setEmail] = useState('')
  const [title, setTitle] = useState('')
  const [comment, setComment] = useState('')
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (user?.email) setEmail((current) => current || user.email)
  }, [user])

  useEffect(() => {
    let alive = true
    let attempts = 0
    let controller = new AbortController()
    let timer = window.setTimeout(() => controller.abort(), 12000)
    let retry: number | undefined

    const load = async () => {
      try {
        const response = await fetch(`${API_URL}/reviews?product=${PRODUCT_SLUG}`, { signal: controller.signal })
        const data = await response.json()
        if (alive) setReviews(Array.isArray(data?.reviews) ? data.reviews : [])
      } catch {
        // Render may be waking up: one retry before falling back to the honest empty state.
        if (!alive) return
        if (attempts === 0) {
          attempts += 1
          retry = window.setTimeout(() => {
            controller = new AbortController()
            timer = window.setTimeout(() => controller.abort(), 12000)
            void load()
          }, 4500)
          return
        }
        setReviews([])
      } finally {
        window.clearTimeout(timer)
      }
    }

    void load()

    return () => {
      alive = false
      controller.abort()
      window.clearTimeout(timer)
      if (retry) window.clearTimeout(retry)
    }
  }, [])

  const stats = useMemo(() => {
    const list = reviews ?? []
    const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    let sum = 0
    for (const review of list) {
      const rounded = Math.min(5, Math.max(1, Math.round(review.rating)))
      distribution[rounded] += 1
      sum += review.rating
    }
    return {
      average: list.length ? Math.round((sum / list.length) * 10) / 10 : 0,
      total: list.length,
      distribution,
    }
  }, [reviews])

  const list = reviews ?? []
  const visible = showAll ? list : list.slice(0, 6)
  // Start from the honest empty state: it is the real state until a review arrives.
  const isEmpty = list.length === 0

  const sendReview = async () => {
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    if (rating < 1 || comment.trim().length < 10 || !validEmail) {
      setFormError(copy.formError)
      return
    }

    setBusy(true)
    setFormError('')
    try {
      const response = await fetch(`${API_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: PRODUCT_SLUG,
          email: email.trim(),
          rating,
          title: title.trim(),
          comment: comment.trim(),
        }),
      })
      const data = await response.json().catch(() => ({}))

      if (response.status === 201 && data?.review) {
        setReviews((current) => [data.review as Review, ...(current ?? [])])
        setPanel('done')
        setRating(0)
        setTitle('')
        setComment('')
        return
      }

      if (response.status === 403) {
        setPanel('nopurchase')
        return
      }
      if (response.status === 409) {
        setPanel('already')
        return
      }
      setFormError(data?.detail || copy.formError)
    } catch {
      setFormError(copy.formError)
    } finally {
      setBusy(false)
    }
  }

  const formatDate = (iso: string | null) => {
    if (!iso) return ''
    try {
      return new Date(iso).toLocaleDateString(isEs ? 'es-ES' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    } catch {
      return ''
    }
  }

  return (
    <section id="resenas" className="mt-14 scroll-mt-24 border-t border-[#15211D]/12 pt-12 sm:mt-20 sm:pt-16">
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-[#15211D]/30" />
        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.eyebrow}</span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <div>
          <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-normal leading-[0.96] tracking-[-0.04em]">
            {isEmpty ? copy.titleEmpty : copy.titleSome}
          </h2>

          {reviews === null ? (
            <div className="mt-5 flex items-center gap-2 text-[11px] text-[#15211D]/40">
              <Loader2 size={13} className="animate-spin" />
              {isEs ? 'Cargando opiniones…' : 'Loading reviews…'}
            </div>
          ) : isEmpty ? (
            <p className="mt-4 max-w-[420px] text-[13.5px] leading-[1.75] text-[#4B5A54]">{copy.emptyText}</p>
          ) : (
            <div className="mt-5">
              <div className="flex items-end gap-4">
                <div className="font-display text-[56px] leading-none tracking-[-0.04em]">
                  {stats.average.toFixed(1).replace('.', isEs ? ',' : '.')}
                </div>
                <div className="pb-2">
                  <Stars value={stats.average} size={15} />
                  <div className="mt-1 text-[10px] uppercase tracking-[0.1em] text-[#15211D]/45">{copy.basedOn(stats.total)}</div>
                </div>
              </div>

              <div className="mt-6 max-w-[300px] space-y-1.5">
                {[5, 4, 3, 2, 1].map((n) => {
                  const count = stats.distribution[n] ?? 0
                  const pct = stats.total ? Math.round((count / stats.total) * 100) : 0
                  return (
                    <div key={n} className="flex items-center gap-2">
                      <span className="w-3 text-[10px] tabular-nums text-[#15211D]/50">{n}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#15211D]/10">
                        <div className="h-full rounded-full bg-[#B64E2E]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-6 text-right text-[9px] tabular-nums text-[#15211D]/35">{count}</span>
                    </div>
                  )
                })}
              </div>

              <button
                onClick={() => setPanel('form')}
                className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#15211D]/25 px-5 py-3 text-[12px] font-semibold transition hover:border-[#15211D]"
              >
                <PenLine size={14} />
                {copy.write}
              </button>
            </div>
          )}

          {panel === 'nopurchase' && (
            <div className="mt-5 max-w-[420px] rounded-xl border border-[#15211D]/12 bg-[#EAE2D4] px-4 py-3 text-[11.5px] leading-[1.65] text-[#4B5A54]">
              {copy.noPurchase}
            </div>
          )}
          {panel === 'already' && (
            <div className="mt-5 max-w-[420px] rounded-xl border border-[#15211D]/12 bg-[#EAE2D4] px-4 py-3 text-[11.5px] leading-[1.65] text-[#4B5A54]">
              {copy.already}
            </div>
          )}
          {panel === 'done' && (
            <div className="mt-5 max-w-[420px] rounded-xl border border-[#15211D]/12 bg-[#EAE2D4] px-4 py-3 text-[11.5px] leading-[1.65] text-[#15211D]">
              <span className="flex items-start gap-2">
                <Check size={14} className="mt-0.5 shrink-0 text-[#B64E2E]" />
                {copy.done}
              </span>
            </div>
          )}
        </div>

        <div>
          {isEmpty && panel !== 'form' && (
            <div className="rounded-[26px] bg-[#071A18] p-7 text-[#F3EEE4] sm:p-9">
              <div className="flex flex-wrap items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={15} className="text-[#F3EEE4]/25" />
                ))}
                <span className="ml-2 text-[9px] uppercase tracking-[0.14em] text-[#F3EEE4]/30">{copy.emptyStars}</span>
              </div>

              <p className="font-display mt-6 text-[clamp(1.7rem,3vw,2.2rem)] leading-[1] tracking-[-0.03em]">{copy.emptyCardTitle}</p>
              <p className="mt-3 max-w-[340px] text-[12.5px] leading-[1.7] text-[#F3EEE4]/55">{copy.emptyCardText}</p>

              <ul className="mt-6 space-y-2.5 border-t border-[#F3EEE4]/12 pt-5">
                {copy.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-[11.5px] leading-[1.5] text-[#F3EEE4]/70">
                    <Check size={13} className="mt-0.5 shrink-0 text-[#F5B301]" />
                    {rule}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setPanel('form')}
                className="mt-7 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#F5B301] px-6 py-3.5 text-[13px] font-bold text-[#071A18] transition hover:bg-[#FFC72C]"
              >
                <PenLine size={15} />
                {copy.write}
              </button>
              <p className="mt-3 text-[10px] leading-[1.6] text-[#F3EEE4]/35">{copy.publishedNote}</p>
            </div>
          )}

          {panel === 'form' && (
            <div className="rounded-[26px] border border-[#15211D]/12 bg-[#EAE2D4] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-[26px] leading-none tracking-[-0.03em]">{copy.formTitle}</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#15211D]/[0.06] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#15211D]/55">
                  <BadgeCheck size={11} /> {copy.formBadge}
                </span>
              </div>

              <div className="mt-6">
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#15211D]/45">{copy.formRating}</div>
                <div className="mt-2 flex items-center gap-1.5" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      aria-label={`${n} / 5`}
                      aria-pressed={rating === n}
                      className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-[#15211D]/5"
                    >
                      <Star
                        size={24}
                        className={n <= (hover || rating) ? 'fill-[#B64E2E] text-[#B64E2E]' : 'text-[#15211D]/25'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-4 block">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#15211D]/45">{copy.formEmail}</span>
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.formEmailPlaceholder}
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-[#15211D]/15 bg-[#F3EEE4] px-4 py-3 text-[16px] text-[#15211D] outline-none transition placeholder:text-[#15211D]/30 focus:border-[#15211D]/50"
                />
              </label>

              <label className="mt-4 block">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#15211D]/45">{copy.formTitleLabel}</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={80}
                  placeholder={copy.formTitlePlaceholder}
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-[#15211D]/15 bg-[#F3EEE4] px-4 py-3 text-[16px] text-[#15211D] outline-none transition placeholder:text-[#15211D]/30 focus:border-[#15211D]/50"
                />
              </label>

              <label className="mt-4 block">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#15211D]/45">{copy.formComment}</span>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  maxLength={800}
                  placeholder={copy.formCommentPlaceholder}
                  className="mt-2 w-full rounded-xl border border-[#15211D]/15 bg-[#F3EEE4] px-4 py-3 text-[16px] leading-[1.55] text-[#15211D] outline-none transition placeholder:text-[#15211D]/30 focus:border-[#15211D]/50"
                />
              </label>

              {formError && <p className="mt-3 text-[11.5px] font-medium text-[#B64E2E]">{formError}</p>}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  onClick={sendReview}
                  disabled={busy}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#071A18] px-6 py-3.5 text-[13px] font-bold text-[#F3EEE4] transition hover:bg-[#0C2B25] disabled:opacity-60"
                >
                  {busy && <Loader2 size={14} className="animate-spin" />}
                  {busy ? copy.formSending : copy.formSubmit}
                </button>
                <button
                  onClick={() => setPanel('idle')}
                  className="text-[11px] text-[#15211D]/45 underline-offset-2 hover:underline"
                >
                  {isEs ? 'Cancelar' : 'Cancel'}
                </button>
              </div>
            </div>
          )}

          {!isEmpty && reviews !== null && (
            <div className="space-y-3">
              {visible.map((review) => (
                <article key={review.id} className="rounded-2xl border border-[#15211D]/10 bg-[#EAE2D4] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#071A18] text-[11px] font-bold uppercase text-[#F3EEE4]">
                        {review.author.slice(0, 1)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                          {review.author}
                          {review.verified && <BadgeCheck size={13} className="text-[#B64E2E]" />}
                        </div>
                        <div className="text-[9px] uppercase tracking-[0.08em] text-[#15211D]/40">
                          {formatDate(review.createdAt)}
                          {review.verified ? ` · ${copy.verified}` : ''}
                        </div>
                      </div>
                    </div>
                    <Stars value={review.rating} />
                  </div>

                  {review.title && <h3 className="mt-3 text-[13px] font-bold">{review.title}</h3>}
                  <p className="mt-1.5 text-[12.5px] leading-[1.7] text-[#4B5A54]">{review.comment}</p>
                </article>
              ))}

              {list.length > 6 && (
                <button
                  onClick={() => setShowAll((value) => !value)}
                  className="mt-2 inline-flex min-h-[44px] items-center text-[11px] font-semibold text-[#B64E2E]"
                >
                  {showAll ? (isEs ? 'Ver menos' : 'Show less') : (isEs ? 'Ver todas las reseñas' : 'Show all reviews')}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
