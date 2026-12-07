import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import Explorer from './components/Explorer.jsx'
import { Process, Why, Retirement, Approach, Faq } from './components/Sections.jsx'
import Enquiry from './components/Enquiry.jsx'
import Footer from './components/Footer.jsx'
import { BASKETS } from './data.js'

const LINKS = [['Baskets', '#baskets'], ['How it works', '#process'], ['Why us', '#why'], ['Retirement', '#retirement'], ['FAQ', '#faq']]

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-brand-lilac/30 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" aria-label="Yours Wealth home"><img src="./assets/logo-full.jpeg" alt="Yours Wealth" className="h-10 w-auto mix-blend-multiply" /></a>
        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium hover:text-brand-deep">{l}</a>)}
          <a href="#enquiry" className="btn-primary !py-2 text-sm">Talk to our team</a>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-brand-lilac/30 bg-white px-4 py-3 md:hidden">
          {LINKS.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 font-medium">{l}</a>)}
          <a href="#enquiry" onClick={() => setOpen(false)} className="btn-primary mt-2">Talk to our team</a>
        </nav>
      )}
    </header>
  )
}

function Hero({ pick }) {
  const chips = [['1 Month', '1m'], ['1 Year', '1y'], ['5 Years', '5y'], ['10 Years', '10y'], ['Retirement', 'ret']]
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-brand-mist to-white pt-28 pb-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Invest on <span className="text-brand-deep">your timeline.</span> Keep your own mutual funds.</h1>
          <p className="mt-5 max-w-lg text-lg text-brand-navy/75">Pick how long you want to invest. We help you choose a curated mutual fund basket, monitor it, and suggest rebalancing as your needs change.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#baskets" className="btn-primary">Find your investment horizon <ArrowRight size={18} /></a>
            <a href="#enquiry" className="btn-ghost">Request a portfolio review</a>
          </div>
          <p className="mt-4 text-xs text-brand-navy/60">Mutual fund distributor. Mutual fund investments are subject to market risks. Returns are not guaranteed.</p>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="rounded-[2rem] bg-white p-6 shadow-xl shadow-brand-deep/10 ring-1 ring-brand-lilac/40">
            <img src="./assets/logo-mark.jpeg" alt="" className="mx-auto h-28 mix-blend-multiply" />
            <p className="mt-4 text-center font-display text-lg font-semibold">How long will you invest?</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {chips.map(([l, id]) => (
                <a key={id} href="#baskets" onClick={() => pick(id)} className="rounded-full bg-brand-mist px-4 py-2 text-sm font-medium text-brand-deep transition hover:bg-brand-deep hover:text-white">{l}</a>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs font-medium">
              <div className="rounded-xl bg-brand-deep p-3 text-white">You own the units</div>
              <div className="rounded-xl bg-brand-violet p-3 text-white">We monitor</div>
              <div className="rounded-xl bg-brand-lilac p-3 text-brand-navy">We suggest rebalancing</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [prefs, setPrefs] = useState({ basket: '5y', amount: '', objective: '', risk: '' })
  const pick = (id) => setPrefs((p) => ({ ...p, basket: id }))
  return (
    <>
      <Nav />
      <main>
        <Hero pick={pick} />
        <Explorer prefs={prefs} setPrefs={setPrefs} baskets={BASKETS} />
        <Process />
        <Why />
        <Retirement pick={pick} />
        <Approach />
        <Faq />
        <Enquiry prefs={prefs} />
      </main>
      <Footer />
    </>
  )
}

