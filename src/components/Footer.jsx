import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { LEGAL } from '../data.js'

export default function Footer() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <img src="./assets/logo-mark.jpeg" alt="Yours Wealth" className="h-12 rounded-lg" />
          <div className="text-white/75">Email: [PLACEHOLDER] · Phone: [PLACEHOLDER] · Address: [PLACEHOLDER]</div>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {Object.keys(LEGAL).map((k) => <button key={k} onClick={() => setOpen(k)} className="underline-offset-4 hover:underline">{k}</button>)}
        </nav>
        <div className="space-y-2 text-xs leading-relaxed text-white/65">
          <p>Yours Wealth is a Mutual Fund Distributor. AMFI Registration No. (ARN): [PLACEHOLDER] · EUIN: [PLACEHOLDER]. We are not a SEBI-registered Investment Adviser.</p>
          <p>Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. Past performance is not indicative of future returns. Returns are not guaranteed. Investment values may fluctuate, and schemes carry their own exit loads and redemption rules. Suitability depends on your circumstances and risk profile.</p>
          <p>© {new Date().getFullYear()} Yours Wealth. All rights reserved.</p>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-brand-navy/70 p-4" onClick={() => setOpen(null)}>
          <div role="dialog" aria-modal="true" aria-label={open} onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 text-brand-navy">
            <div className="flex items-start justify-between"><h3 className="text-xl font-bold">{open}</h3><button onClick={() => setOpen(null)} aria-label="Close"><X /></button></div>
            <div className="mt-4 space-y-3 text-sm">{LEGAL[open].map((p, i) => <p key={i}>{p}</p>)}</div>
            <p className="mt-5 text-xs text-brand-navy/60">Draft text. Have it reviewed by your compliance or legal advisor before publishing.</p>
          </div>
        </div>
      )}
    </footer>
  )
}

