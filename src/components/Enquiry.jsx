import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { BASKETS, AMOUNTS, OBJECTIVES, RISKS } from '../data.js'
import { submitLead } from '../lib/submitLead.js'

export default function Enquiry({ prefs }) {
  const [f, setF] = useState({ name: '', email: '', mobile: '', requirements: '', consent: false })
  const [touch, setTouch] = useState({})
  const [state, setState] = useState('idle')
  const get = (k, fb) => touch[k] ?? fb
  const val = {
    amount: get('amount', prefs.amount), duration: get('duration', BASKETS.find((b) => b.id === prefs.basket)?.label || ''),
    objective: get('objective', prefs.objective), risk: get('risk', prefs.risk),
  }
  const errors = {
    name: !f.name.trim(), email: !/^\S+@\S+\.\S+$/.test(f.email), mobile: !/^[6-9]\d{9}$/.test(f.mobile), consent: !f.consent,
  }
  const [show, setShow] = useState(false)
  const bad = Object.values(errors).some(Boolean)
  const on = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const submit = async (e) => {
    e.preventDefault(); setShow(true)
    if (bad) return
    setState('sending')
    try { await submitLead({ ...f, ...val }); setState('done') } catch { setState('error') }
  }
  const Sel = ({ k, label, items }) => (
    <label className="block"><span className="mb-1 block text-sm font-medium">{label}</span>
      <select className="field" value={val[k]} onChange={(e) => setTouch({ ...touch, [k]: e.target.value })}>
        <option value="">Select</option>{items.map((i) => <option key={i}>{i}</option>)}
      </select></label>
  )
  const Err = ({ k, m }) => show && errors[k] ? <span className="mt-1 block text-xs text-red-600">{m}</span> : null
  return (
    <section id="enquiry" className="mx-auto max-w-3xl px-4 py-20">
      <h2 className="text-3xl font-bold sm:text-4xl">Start your investment journey</h2>
      <p className="mt-3 text-brand-navy/75">Tell us a little about your plans. Our team will get in touch to discuss them. This is an enquiry, not an investment instruction.</p>
      {state === 'done' ? (
        <div className="mt-8 rounded-3xl bg-brand-mist p-8 text-center" role="status">
          <CheckCircle2 className="mx-auto text-brand-deep" size={44} />
          <h3 className="mt-3 text-xl font-semibold">Thank you, {f.name.split(' ')[0]}.</h3>
          <p className="mt-1 text-brand-navy/75">We have received your request and will contact you soon.</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-8 grid gap-4 rounded-3xl border border-brand-lilac/50 bg-white p-6 shadow-lg shadow-brand-deep/5 sm:grid-cols-2">
          <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-medium">Full name</span><input className="field" value={f.name} onChange={on('name')} autoComplete="name" /><Err k="name" m="Enter your full name." /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Email address</span><input type="email" className="field" value={f.email} onChange={on('email')} autoComplete="email" /><Err k="email" m="Enter a valid email address." /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Mobile number</span><input type="tel" inputMode="numeric" maxLength={10} className="field" value={f.mobile} onChange={on('mobile')} autoComplete="tel-national" /><Err k="mobile" m="Enter a 10-digit Indian mobile number." /></label>
          <Sel k="amount" label="Investment amount" items={AMOUNTS} />
          <Sel k="duration" label="Investment duration" items={BASKETS.map((b) => b.label)} />
          <Sel k="objective" label="Investment objective" items={OBJECTIVES} />
          <Sel k="risk" label="Risk appetite" items={RISKS} />
          <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-medium">Additional requirements</span><textarea rows={3} className="field" value={f.requirements} onChange={on('requirements')} /></label>
          <label className="flex items-start gap-2 text-sm sm:col-span-2"><input type="checkbox" className="mt-1" checked={f.consent} onChange={on('consent')} />
            <span>I agree to be contacted by Yours Wealth, a mutual fund distributor, about my enquiry, and I have read the Privacy Policy and Disclaimer.<Err k="consent" m="Please tick to continue." /></span></label>
          {state === 'error' && <p className="text-sm text-red-600 sm:col-span-2" role="alert">We could not send your request. Please try again.</p>}
          <button className="btn-primary sm:col-span-2" disabled={state === 'sending'}>{state === 'sending' ? <><Loader2 className="animate-spin" size={18} /> Sending</> : 'Request a portfolio review'}</button>
        </form>
      )}
    </section>
  )
}

