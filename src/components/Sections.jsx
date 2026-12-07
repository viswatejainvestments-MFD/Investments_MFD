import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Minus, ShieldCheck, Wallet, Eye, RefreshCw, Compass, Target, Gauge, CalendarCheck, Scale, PiggyBank } from 'lucide-react'
import { STEPS, FAQS } from '../data.js'

const Title = ({ children, sub, light }) => (
  <div className="mb-10 max-w-2xl">
    <h2 className="text-3xl font-bold sm:text-4xl">{children}</h2>
    {sub && <p className={`mt-3 ${light ? 'text-white/80' : 'text-brand-navy/75'}`}>{sub}</p>}
  </div>
)

export function Process() {
  const [on, setOn] = useState(0)
  return (
    <section id="process" className="bg-brand-mist py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Title sub="Six steps from goal to a monitored portfolio. Tap a step to see more.">How Yours Wealth works</Title>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <motion.button key={t} onClick={() => setOn(i)} layout className={`rounded-3xl p-6 text-left transition ${i === on ? 'bg-brand-deep text-white shadow-xl' : 'bg-white hover:shadow-md'}`}>
              <span className={`grid h-9 w-9 place-items-center rounded-full font-display font-bold ${i === on ? 'bg-white text-brand-deep' : 'bg-brand-lilac/50 text-brand-deep'}`}>{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className={`mt-1 text-sm ${i === on ? 'text-white/85' : 'text-brand-navy/70'}`}>{d}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

const WHY = [
  [Wallet, 'You stay the owner', 'Units sit in your own folios, not in a pooled product.'],
  [Compass, 'Built around a timeline', 'Each basket starts from when you need the money.'],
  [Eye, 'Someone keeps watch', 'Our team reviews the underlying schemes so you do not have to track each one.'],
  [RefreshCw, 'Rebalancing when needed', 'Changes are suggested when markets or your goals shift, and happen with your approval.'],
]
export function Why() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-4 py-20">
      <Title sub="Investing works better when it has a purpose and someone paying attention.">Why professionally monitored baskets?</Title>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WHY.map(([Icon, t, d]) => (
          <div key={t} className="rounded-3xl border border-brand-lilac/50 p-6"><Icon className="text-brand-deep" /><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-brand-navy/70">{d}</p></div>
        ))}
      </div>
    </section>
  )
}

const RET = [[CalendarCheck, 'Long-term planning'], [Target, 'Goal-oriented baskets'], [Gauge, 'Risk-profile-based selection'], [Eye, 'Periodic reviews'], [Scale, 'Rebalancing as needs change'], [PiggyBank, 'Retirement corpus planning']]
export function Retirement({ pick }) {
  return (
    <section id="retirement" className="bg-brand-navy py-20 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Your Retirement Deserves More Than Just Savings.</h2>
          <p className="mt-4 text-white/80">Someday you will stop working, but your expenses will not. A retirement basket is built for people with more than 12 years to go, and it is reviewed as your life changes. It cannot promise an outcome, but it gives your plan structure and attention.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {RET.map(([Icon, t]) => <div key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 text-sm"><Icon size={18} className="text-brand-lilac" />{t}</div>)}
          </div>
          <a href="#baskets" onClick={() => pick('ret')} className="btn mt-7 bg-brand-lilac text-brand-navy hover:bg-white">Explore the retirement basket</a>
        </div>
        <figure className="rounded-3xl bg-white/5 p-6">
          <svg viewBox="0 0 300 160" className="w-full" role="img" aria-label="Illustration: equity share gradually reduces as retirement approaches">
            <path d="M10 30 C100 30 160 60 290 120" stroke="#9B7BFF" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M10 130 C100 130 160 100 290 40" stroke="#A9A8FB" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="2 8" />
            <text x="12" y="20" fill="#fff" fontSize="10">Growth-oriented funds</text>
            <text x="150" y="150" fill="#fff" fontSize="10">Stability-oriented funds</text>
            <text x="12" y="155" fill="#fff" fontSize="9">Today</text><text x="255" y="155" fill="#fff" fontSize="9">Retire</text>
          </svg>
          <figcaption className="mt-2 text-xs text-white/60">A concept sketch of how a mix may shift over time. It is not a projection or recommendation.</figcaption>
        </figure>
      </div>
    </section>
  )
}

const APPROACH = [['Market conditions', 'Large shifts in valuations or interest rates.'], ['Scheme changes', 'Fund manager, strategy or portfolio changes.'], ['Fund review', 'A scheme lags its peers or no longer fits the basket.'], ['Your needs', 'New goals, a changed timeline or risk appetite.']]
export function Approach() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <Title sub="We review baskets regularly. Rebalancing is considered when one of these happens, and is carried out only with your authorisation through the applicable compliant process.">Our investment approach and rebalancing</Title>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {APPROACH.map(([t, d]) => <div key={t} className="rounded-3xl bg-brand-mist p-6"><ShieldCheck className="text-brand-deep" /><h3 className="mt-2 font-semibold">{t}</h3><p className="text-sm text-brand-navy/70">{d}</p></div>)}
      </div>
    </section>
  )
}

export function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="bg-brand-mist py-20">
      <div className="mx-auto max-w-3xl px-4">
        <Title>Frequently asked questions</Title>
        <div className="space-y-3">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="rounded-2xl bg-white">
              <button className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium" onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i}>{q}{o === i ? <Minus size={18} /> : <Plus size={18} />}</button>
              {o === i && <p className="px-5 pb-5 text-sm text-brand-navy/75">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

