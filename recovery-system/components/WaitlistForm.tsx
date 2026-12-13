'use client'

import { useState } from 'react'
import { ArrowRight, Check, Mail } from 'lucide-react'

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ||
  'https://misproyectos-neyj.onrender.com'

type Props = {
  isEs: boolean
  compact?: boolean
}

export default function WaitlistForm({ isEs, compact = false }: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!email.includes('@')) return
    setStatus('sending')
    try {
      const res = await fetch(`${API_BASE_URL}/emails/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Lista de espera Noctip',
          email,
          subject: 'waitlist',
          message: isEs
            ? 'Quiero que me avisen cuando Noctip esté disponible.'
            : 'Notify me when Noctip is available.',
          locale: isEs ? 'es' : 'en',
        }),
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50 px-5 py-4">
        <div className="flex items-start gap-2.5">
          <Check size={18} className="mt-0.5 shrink-0 text-emerald-700" />
          <div>
            <p className="text-[14px] font-semibold text-emerald-900">
              {isEs ? 'Apuntado. Te avisamos el primero.' : 'You are on the list. We will tell you first.'}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-emerald-800/80">
              {isEs
                ? 'Sin cobro y sin compromiso. Solo un correo cuando haya stock de verdad.'
                : 'No charge and no commitment. Just one email when we actually have stock.'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} id="waitlist" className={compact ? '' : 'rounded-2xl border border-[#15211D]/12 bg-white/60 p-3'}>
      <label htmlFor="waitlist-email" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#15211D]/55">
        {isEs ? 'Avísame cuando esté' : 'Notify me when available'}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#15211D]/35" />
          <input
            id="waitlist-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={isEs ? 'tu@email.com' : 'you@email.com'}
            className="min-h-[52px] w-full rounded-full border border-[#15211D]/15 bg-white pl-11 pr-4 text-[16px] text-[#15211D] outline-none transition placeholder:text-[#15211D]/35 focus:border-[#15211D]/45"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#15211D] px-6 text-[13px] font-bold text-[#F3EEE4] transition hover:bg-[#0C2B25] disabled:opacity-60"
        >
          {status === 'sending' ? (isEs ? 'Enviando…' : 'Sending…') : isEs ? 'Avísame' : 'Notify me'}
          {status !== 'sending' && <ArrowRight size={15} />}
        </button>
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-[#15211D]/45">
        {isEs
          ? 'Sin cobro. Te escribimos solo cuando haya unidades disponibles y te decimos el precio final.'
          : 'No charge. We only write when units are available and tell you the final price.'}
      </p>
      {status === 'error' && (
        <p className="mt-2 text-[11px] text-[#B64E2E]">
          {isEs
            ? 'No se pudo guardar. Escríbenos a hola@noctip.com y te apuntamos.'
            : 'Could not save it. Email hola@noctip.com and we will add you.'}
        </p>
      )}
    </form>
  )
}
