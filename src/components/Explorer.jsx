import { motion, AnimatePresence } from 'framer-motion'
import { Target, Layers, PieChart, AlertTriangle, Droplets, Eye, RefreshCw, ArrowRight } from 'lucide-react'
import { GROUPS, BASKETS, AMOUNTS, OBJECTIVES, RISKS } from '../data.js'

const TONE = { short: 'bg-brand-lilac text-brand-navy', medium: 'bg-brand-violet text-white', long: 'bg-brand-deep text-white', retirement: 'bg-brand-navy text-white' }

function Chips({ label, items, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => (
          <button key={i} type="button" onClick={() => onChange(value === i ? '' : i)} aria-pressed={value === i}
            className={`rounded-full border px-4 py-2 text-sm transition ${value === i ? 'border-brand-deep bg-brand-deep text-white' : 'border-brand-lilac bg-white hover:bg-brand-mist'}`}>{i}</button>
        ))}
      </div>
    </fieldset>
  )
}

export default function Explorer({ prefs, setPrefs }) {
  const set = (k) => (v) => setPrefs((p) => ({ ...p, [k]: v }))
  const idx = BASKETS.findIndex((b) => b.id === prefs.basket)
  const b = BASKETS[idx], g = GROUPS[b.group]
  const riskNote = prefs.risk === 'Conservative' && ['long', 'retirement'].includes(b.group)
    ? 'You chose a conservative risk appetite for a long horizon. The mix may be adjusted towards stability, which we will discuss.'
    : prefs.risk === 'Aggressive' && b.group === 'short'
      ? 'Short horizons generally call for stability, so a higher risk appetite may not fit this basket well.' : ''
  const rows = [
    [Target, 'Objective', g.objective], [PieChart, 'Allocation approach', g.approach],
    [Layers, 'Fund types that may be included', g.funds.join(', ')], [AlertTriangle, 'Risk considerations', g.risk],
    [Droplets, 'Liquidity and redemption', g.liquidity],
    [Eye, 'Professional monitoring', 'Our team reviews the underlying schemes and how the basket fits your goal on a periodic basis.'],
    [RefreshCw, 'How rebalancing starts', 'If market conditions, scheme changes or your needs shift, we recommend changes. Transactions happen only with your authorisation.'],
  ]
  return (
    <section id="baskets" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold sm:text-4xl">How long do you want to invest?</h2>
      <p className="mt-3 max-w-2xl text-brand-navy/75">Slide along the timeline. Horizons are suggestions, not lock-ins.</p>

      <div className="mt-8 overflow-x-auto pb-3">
        <div className="relative min-w-[720px] px-2">
          <div className="mb-2 flex text-xs font-medium text-brand-navy/60">
            <span style={{ flex: 4 }}>Short-term</span><span style={{ flex: 4 }}>Medium-term</span><span style={{ flex: 2 }}>Long-term</span><span style={{ flex: 1 }}>Retire</span>
          </div>
          <div className="relative flex justify-between">
            <div className="absolute left-4 right-4 top-[18px] h-1.5 rounded-full bg-brand-mist" />
            <motion.div className="absolute left-4 top-[18px] h-1.5 rounded-full bg-gradient-to-r from-brand-lilac to-brand-deep" animate={{ width: `calc((100% - 2rem) * ${idx / (BASKETS.length - 1)})` }} />
            {BASKETS.map((x, i) => (
              <button key={x.id} onClick={() => setPrefs((p) => ({ ...p, basket: x.id }))} aria-pressed={i === idx} className="relative z-10 flex w-16 flex-col items-center gap-2">
                <span className={`h-10 w-10 rounded-full border-4 border-white shadow transition ${i <= idx ? TONE[x.group] : 'bg-brand-mist'} ${i === idx ? 'scale-125 ring-4 ring-brand-violet/40' : ''}`} />
                <span className={`text-xs ${i === idx ? 'font-bold text-brand-deep' : 'text-brand-navy/70'}`}>{x.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-5 rounded-3xl bg-brand-mist p-6">
          <Chips label="Approximate amount" items={AMOUNTS} value={prefs.amount} onChange={set('amount')} />
          <Chips label="Objective" items={OBJECTIVES} value={prefs.objective} onChange={set('objective')} />
          <Chips label="Risk appetite" items={RISKS} value={prefs.risk} onChange={set('risk')} />
          <a href="#enquiry" className="btn-primary w-full">Request a personalised discussion <ArrowRight size={18} /></a>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={b.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="rounded-3xl border border-brand-lilac/50 bg-white p-6 shadow-lg shadow-brand-deep/5">
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${TONE[b.group]}`}>{g.name} · {g.tag}</span>
            <h3 className="mt-3 text-2xl font-bold">{b.name}</h3>
            <p className="text-sm text-brand-navy/70">Suggested horizon: {b.label}</p>
            {riskNote && <p className="mt-3 rounded-xl bg-brand-mist p-3 text-sm">{riskNote}</p>}
            <dl className="mt-4 space-y-4">
              {rows.map(([Icon, t, d]) => (
                <div key={t} className="flex gap-3"><Icon size={20} className="mt-0.5 shrink-0 text-brand-deep" /><div><dt className="font-medium">{t}</dt><dd className="text-sm text-brand-navy/75">{d}</dd></div></div>
              ))}
            </dl>
            <p className="mt-5 border-t border-brand-lilac/40 pt-3 text-xs text-brand-navy/60">Illustrative categories only, not a recommendation. Actual funds and allocation are decided after a suitability assessment. Mutual fund investments are subject to market risks; returns are not guaranteed.</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

