'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, Shield } from 'lucide-react'
import Link from 'next/link'
import { useLocale } from 'next-intl'

export default function CookieConsent() {
  const [show, setShow] = useState(false)
  const locale = useLocale()
  const isEs = locale === 'es'

  useEffect(() => {
    try {
      const consent = localStorage.getItem('noctip_cookie_consent')
      if (!consent) {
        const timer = setTimeout(() => setShow(true), 2500)
        return () => clearTimeout(timer)
      }
    } catch {
      // localStorage unavailable
      const timer = setTimeout(() => setShow(true), 2500)
      return () => clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (show) document.body.classList.add('cookie-open')
    else document.body.classList.remove('cookie-open')
    return () => document.body.classList.remove('cookie-open')
  }, [show])

  const accept = () => {
    try {
      localStorage.setItem('noctip_cookie_consent', 'accepted')
      // Consent Mode v2 update
      const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
      if (w.gtag) {
        w.gtag('consent', 'update', {
          ad_storage: 'granted',
          analytics_storage: 'granted',
          ad_user_data: 'granted',
          ad_personalization: 'granted',
        })
      } else {
        w.dataLayer = w.dataLayer || []
        w.dataLayer.push(['consent', 'update', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' }])
      }
    } catch {}
    setShow(false)
  }

  const reject = () => {    try {
      localStorage.setItem('noctip_cookie_consent', 'rejected')
      const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
      if (w.gtag) {
        w.gtag('consent', 'update', {
          ad_storage: 'denied',
          analytics_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        })
      }
    } catch {}
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-[84px] left-2 right-2 z-50 p-0 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md"
        >
          <div className="mx-auto max-w-3xl rounded-xl border border-[#15211D]/12 bg-[#F3EEE4]/97 px-3 py-2.5 shadow-[0_18px_40px_rgba(21,33,29,0.14)] backdrop-blur-xl sm:px-5 sm:py-4">
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E4D8C6]">
                <Cookie size={17} className="text-[#B64E2E]" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] leading-[1.45] text-[#4B5A54] sm:text-[12px]">
                  <strong className="font-semibold text-[#15211D]">{isEs ? 'Usamos cookies.' : 'We use cookies.'}</strong>{' '}
                  {isEs ? 'Para mejorar tu experiencia.' : 'To improve your experience.'}{' '}
                  <Link href={`/${locale}/legal/cookies`} className="inline-block -my-2 py-2 text-[#B64E2E] hover:underline">
                    {isEs ? 'Más info' : 'Learn more'}
                  </Link>
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={reject}
                  className="rounded-full border border-[#15211D]/15 bg-transparent px-3 py-2 text-[11px] font-medium text-[#4B5A54] transition hover:border-[#15211D]/40 hover:text-[#15211D] min-h-[44px]"
                >
                  {isEs ? 'Rechazar' : 'Reject'}
                </button>
                <button
                  onClick={accept}
                  className="flex items-center gap-1 rounded-full bg-[#15211D] px-4 py-2 text-[11px] font-semibold text-[#F3EEE4] transition hover:bg-[#0C2B25] min-h-[44px]"
                >
                  <Shield size={11} />
                  {isEs ? 'Aceptar' : 'Accept'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
