import { cloneElement, createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BriefcaseBusiness, CircleHelp, FolderOpen, Home, IdCard, Languages, LayoutGrid, Search, Wrench } from 'lucide-react'
import type { Language, State } from './domain'
import { persist, restore, update } from './state'
import type { Action } from './state'

const localAccess = {
  getItem: (key: string) => window.localStorage.getItem(key),
  setItem: (key: string, value: string) => window.localStorage.setItem(key, value),
}
const Store = createContext<{ state: State; dispatch: (action: Action) => void; warning: string } | null>(null)
export function Provider({ children }: { children: ReactNode }) {
  const [initial] = useState(() => restore(localAccess))
  const [state, setState] = useState(initial.state)
  const latest = useRef(state)
  const [warning, setWarning] = useState(initial.warning)
  function dispatch(action: Action) {
    const next = update(latest.current, action)
    if (next === latest.current) return
    latest.current = next
    setState(next)
    try {
      persist(localAccess, next)
      setWarning('')
    } catch {
      setWarning('Local storage is full or unavailable. Your changes are available for this session only. Remove large images to free space.')
    }
  }
  useEffect(() => { document.documentElement.lang = state.language }, [state.language])
  return <Store.Provider value={{ state, dispatch, warning }}>{children}</Store.Provider>
}
export function useStore() {
  const store = useContext(Store)
  if (!store) throw Error('Missing app provider')
  return store
}
export function useWorker() {
  const { state } = useStore()
  return state.workers.find(worker => worker.id === state.activeWorkerId)!
}

const copy = {
  en: { worker: 'I am a worker', customer: 'I need a worker', demo: 'Demo mode — local data only',
    headline: 'Build your skill identity.', opportunity: 'Find your next opportunity.',
    intro: 'Create a skill passport, show what you can do and connect with people hiring for your trade.',
    start: 'Tell us about your work', review: 'Review your profile', evidence: 'Add work evidence', passport: 'Your skill passport',
    extract: 'Extract profile', manual: 'Enter details manually', sample: 'Use sample', name: 'Name', trade: 'Trade', city: 'City', save: 'Save profile',
    consent: 'Make this demo profile visible in discovery and on its passport link', work: 'Worker', hire: 'Customer' },
  hi: { worker: 'मैं एक कामगार हूँ', customer: 'मुझे कामगार चाहिए', demo: 'डेमो मोड — डेटा इसी ब्राउज़र में',
    headline: 'अपने हुनर की पहचान बनाएँ।', opportunity: 'काम का नया अवसर पाएँ।',
    intro: 'हुनर पासपोर्ट बनाएँ, अपना काम दिखाएँ और अपने हुनर के लिए काम देने वालों से जुड़ें।',
    start: 'अपने काम के बारे में बताएँ', review: 'अपनी प्रोफ़ाइल जाँचें', evidence: 'काम का सबूत जोड़ें', passport: 'आपका हुनर पासपोर्ट',
    extract: 'प्रोफ़ाइल के सुझाव देखें', manual: 'जानकारी खुद भरें', sample: 'नमूना इस्तेमाल करें', name: 'नाम', trade: 'पेशा', city: 'शहर', save: 'प्रोफ़ाइल सहेजें',
    consent: 'यह डेमो प्रोफ़ाइल खोज और पासपोर्ट लिंक पर दिखाएँ', work: 'कामगार', hire: 'ग्राहक' },
  mr: { worker: 'मी कामगार आहे', customer: 'मला कामगार हवा आहे', demo: 'डेमो मोड — डेटा याच ब्राउझरमध्ये',
    headline: 'तुमच्या कौशल्याची ओळख तयार करा.', opportunity: 'कामाची नवी संधी शोधा.',
    intro: 'कौशल्य पासपोर्ट तयार करा, तुमचे काम दाखवा आणि काम देणाऱ्यांशी संपर्क साधा.',
    start: 'तुमच्या कामाबद्दल सांगा', review: 'तुमची प्रोफाइल तपासा', evidence: 'कामाचा पुरावा जोडा', passport: 'तुमचा कौशल्य पासपोर्ट',
    extract: 'प्रोफाइल सूचना पाहा', manual: 'माहिती स्वतः भरा', sample: 'नमुना वापरा', name: 'नाव', trade: 'व्यवसाय', city: 'शहर', save: 'प्रोफाइल जतन करा',
    consent: 'हे डेमो प्रोफाइल शोधात आणि पासपोर्ट लिंकवर दाखवा', work: 'कामगार', hire: 'ग्राहक' },
}
export const useCopy = () => copy[useStore().state.language]
const workerNav = [
  ['Overview', '/worker/dashboard', LayoutGrid], ['Profile', '/worker/profile', IdCard],
  ['Portfolio', '/worker/portfolio', FolderOpen], ['Skill passport', '/worker/passport', IdCard], ['Find jobs', '/worker/jobs', BriefcaseBusiness],
] as const
const customerNav = [
  ['Overview', '/customer/dashboard', LayoutGrid], ['Discover workers', '/customer/discover', Search],
  ['Post a job', '/customer/jobs/new', BriefcaseBusiness],
] as const

export function Brand() {
  return <Link className="brand" to="/"><span className="brand-icon"><Wrench size={20} /></span><span>KAAM<span className="brand-accent">-SETU</span> <small>AI</small></span></Link>
}
export function Shell({ children }: { children: ReactNode }) {
  const { state, dispatch, warning } = useStore()
  const t = useCopy()
  const { pathname } = useLocation()
  const workerPath = pathname.startsWith('/worker/')
  const customerPath = pathname.startsWith('/customer/')
  const role = workerPath ? 'worker' : customerPath ? 'customer' : state.role
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    main.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])
  return <>
    <a className="skip" href="#main" onClick={event => { event.preventDefault(); main.current?.focus() }}>Skip to content</a>
    <header className="top"><div className="top-inner">
      <Brand />
      <div className="top-actions"><NavLink className="top-link" to="/demo" aria-label="Demo guide"><CircleHelp size={17} /> Demo guide</NavLink>
        <label className="language"><Languages size={17}/><span className="sr">Language</span>
          <select aria-label="Language" value={state.language} onChange={event => dispatch({ type: 'language', language: event.target.value as Language })}>
            <option value="en">English</option><option value="hi">हिन्दी</option><option value="mr">मराठी</option>
          </select>
        </label>
      </div>
    </div></header>
    <div className={workerPath || customerPath ? 'workspace' : 'public-wrap'}>
      {(workerPath || customerPath) && <aside className="sidebar" aria-label="Workspace options">
        <span className="overline">Demo role</span>
        <div className="role-switch">
          <Link className={role === 'worker' ? 'selected' : ''} to="/worker/dashboard" onClick={() => dispatch({ type: 'role', role: 'worker' })}>{t.work}</Link>
          <Link className={role === 'customer' ? 'selected' : ''} to="/customer/dashboard" onClick={() => dispatch({ type: 'role', role: 'customer' })}>{t.hire}</Link>
        </div>
        <label className="persona">Acting as<select aria-label="Acting as" value={role === 'worker' ? state.activeWorkerId : state.activeCustomerId}
          onChange={event => dispatch({ type: 'persona', role, id: event.target.value })}>
          {role === 'worker' ? state.workers.map(w => <option key={w.id} value={w.id}>{w.name} · {w.city}</option>) :
            state.customers.map(c => <option key={c.id} value={c.id}>{c.displayName}</option>)}
        </select></label>
        <nav aria-label="Workspace navigation">{(role === 'worker' ? workerNav : customerNav).map(([label, to, Icon]) =>
          <NavLink key={to} to={to}><Icon size={18} />{label}</NavLink>)}</nav>
      </aside>}
      <main id="main" ref={main} tabIndex={-1}>
        {warning && <p className="notice warn" role="alert">{warning}</p>}
        {children}
      </main>
    </div>
    <footer className="footer"><div><span>{t.demo}</span><span>All people and jobs are fictional.</span><Link to="/"><Home size={15} /> Home</Link></div></footer>
  </>
}
export function PageHead({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
  return <div className="page-head"><div><p className="overline">{eyebrow}</p><h1>{title}</h1>{text && <p className="lede">{text}</p>}</div>{children}</div>
}
export function Empty({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return <div className="card empty"><h2>{title}</h2>{text && <p>{text}</p>}{children}</div>
}
export function Field({ label, children }: { label: string; children: ReactElement<{ id?: string }> }) {
  const id = useId()
  return <div className="field"><label htmlFor={id}>{label}</label>{cloneElement(children, { id })}</div>
}
export function Confirm({ label, title, description, onConfirm, danger }: { label: string; title: string; description: string; onConfirm: () => void; danger?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  return <>
    <button type="button" className="button secondary" onClick={() => dialog.current?.showModal()}>{label}</button>
    <dialog ref={dialog} aria-labelledby={id + '-title'} aria-describedby={id + '-description'}>
      <h2 id={id + '-title'}>{title}</h2><p id={id + '-description'}>{description}</p>
      <div className="actions"><button className="button secondary" autoFocus onClick={() => dialog.current?.close()}>Cancel</button>
        <button className={danger ? 'button danger' : 'button'} onClick={() => { dialog.current?.close(); onConfirm() }}>{label}</button></div>
    </dialog>
  </>
}
export const money = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(amount)
export const formatDate = (date: string) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date(date))
export const aiLabel = 'AI-assisted workflow demo — rule-based simulation; no LLM connected'

export function OnboardingSteps({ stage }: { stage: number }) {
  const t = useCopy()
  return <ol className="stepper" aria-label="Onboarding steps">
    {[t.start, t.review, t.evidence, t.passport].map((step, index) =>
      <li aria-current={stage === index ? 'step' : undefined} key={step}>{step}</li>)}
  </ol>
}
