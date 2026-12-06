import sampleIllustration from './assets/work-sample.svg'
import { useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { BadgeCheck, BriefcaseBusiness, ClipboardList, Hammer, IdCard, MapPin, Printer, ScanLine, Sparkles } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { aiLabel, Confirm, Empty, formatDate, OnboardingSteps, PageHead, useCopy, useStore, useWorker } from './app'
import { PassportExports } from './passport-ui'
import type { Portfolio, Worker } from './domain'

export function Landing() {
  const { dispatch } = useStore()
  const t = useCopy()
  return <div className="landing">
    <section className="hero">
      <div className="hero-copy">
        <p className="overline"><span className="status-dot" /> HAR HUNAR KI PEHCHAAN. HAR WORKER KO KAAM.</p>
        <h1>{t.headline}<br/><em>{t.opportunity}</em></h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="actions">
          <Link className="button" to="/worker/onboarding" onClick={() => dispatch({ type: 'role', role: 'worker' })}><Hammer size={19}/>{t.worker}</Link>
          <Link className="button secondary" to="/customer/discover" onClick={() => dispatch({ type: 'role', role: 'customer' })}><BriefcaseBusiness size={19}/>{t.customer}</Link>
        </div>
        <p className="quiet hero-note"><span className="status-dot"/> {t.demo}</p>
      </div>
      <div className="hero-art">
        <div className="preview-card">
          <div className="preview-top"><span><IdCard size={20}/> SKILL PASSPORT</span><span>DEMO</span></div>
          <div className="preview-body">
            <div className="identity"><span className="avatar">R</span><div><h2>Ramesh</h2><p>Carpenter <span>·</span> Nashik</p></div></div>
            <div className="tags"><span>Carpentry</span><span>Modular kitchen</span></div>
            <div className="preview-foot"><div><strong>KS-001</strong><br/><span>Sample worker ID</span></div><ScanLine size={28}/></div>
          </div>
        </div>
        <Link className="preview-link" to="/passport/KS-001">View the example passport</Link>
      </div>
    </section>
    <section className="landing-steps">
      <p className="overline">HOW IT WORKS</p><h2>From Hunar to Identity. From Identity to Opportunity.</h2>
      <div className="grid three">
        {[{ Icon: Sparkles, title: t.start, text: 'Describe your skills in your own words, then review the suggested profile.' },
          { Icon: IdCard, title: t.passport, text: 'Add examples of past projects and choose what people can see.' },
          { Icon: ClipboardList, title: 'Connect with local work', text: 'Find jobs by trade, skills and city. See why each job fits.' }]
          .map(({ Icon, title, text }) => <article className="card step-card" key={title}><span className="feature-icon"><Icon size={22}/></span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
  </div>
}
export function PortfolioCard({ item, actions }: { item: Portfolio; actions?: React.ReactNode }) {
  return <article className="card evidence">
    {(item.before || item.after) && <div className="evidence-images">{([['Before', item.before], ['After', item.after]] as const)
      .filter(([, url]) => url).map(([label, url]) => <figure key={label}><img src={url === '/work-sample.svg' ? sampleIllustration : url} alt={label + ' — ' + item.title}/><figcaption>{label}{url === '/work-sample.svg' ? ' · Sample illustration' : ''}</figcaption></figure>)}</div>}
    <div className="evidence-copy"><span className="badge amber">{item.before || item.after ? 'Portfolio attached · unverified' : 'Claimed by worker'}</span>
      <h3>{item.title}</h3><p>{item.description}</p><p className="quiet">{item.trade}{item.projectDate && ' · ' + formatDate(item.projectDate)}</p>
      <Tags values={item.skills}/>{actions && <div className="actions">{actions}</div>}</div>
  </article>
}
export function Tags({ values }: { values: string[] }) {
  return values.length > 0 && <div className="tags">{values.map(value => <span key={value}>{value}</span>)}</div>
}
export function WorkerIdentity({ worker }: { worker: Worker }) {
  return <div className="identity"><span className="avatar" aria-hidden="true">{Array.from(worker.name)[0]?.toUpperCase()}</span>
    <div><h2>{worker.name}</h2><p>{worker.trade}</p><p className="icon-text"><MapPin size={15}/> {worker.city}</p></div></div>
}
export function Passport({ publicView = false }: { publicView?: boolean }) {
  const active = useWorker()
  const { workerId } = useParams()
  const onboarding = !!useLocation().state?.onboarding
  const { state } = useStore()
  const t = useCopy()
  const [copyResult, setCopyResult] = useState({ url: '', message: '' })
  const link = useRef<HTMLInputElement>(null)
  const worker = publicView ? state.workers.find(w => w.id === workerId && w.consent) : active
  if (!worker) return <NotFound title="Passport unavailable" text="This passport may be private, missing, or stored in a different browser."/>
  if (!worker.consent) return <><PageHead eyebrow="WORKER SPACE" title={t.passport}/><Empty title="Your profile is private" text="To appear in discovery and create a QR code, enable public visibility in your profile."><Link className="button" to="/worker/profile">Manage privacy</Link> <Link className="button secondary" to="/passports/import">Import a JSON passport</Link></Empty></>
  const url = new URL(window.location.href)
  url.hash = '/passport/' + encodeURIComponent(worker.id)
  const items = worker.publicFields.portfolio ? state.portfolios.filter(p => p.workerId === worker.id) : []
  const confirmations = worker.publicFields.portfolio ? state.confirmations.filter(c => c.workerId === worker.id) : []
  async function copyLink() {
    try { await navigator.clipboard.writeText(url.href); setCopyResult({ url: url.href, message: 'Link copied.' }) }
    catch { link.current?.focus(); link.current?.select(); setCopyResult({ url: url.href, message: 'Use your device’s copy command to copy the selected link.' }) }
  }
  return <>
    <PageHead eyebrow="KAAM-SETU IDENTITY" title={t.passport} text="A worker-controlled record of skills and work evidence.">
      <button className="button secondary no-print" onClick={() => window.print()}><Printer size={18}/> Print passport</button>
    </PageHead>
    {onboarding && <OnboardingSteps stage={3}/>}
    <section className="card passport-card"><div>
      <span className="badge">Claimed by worker</span><WorkerIdentity worker={worker}/><p className="id-text">{worker.id}</p>
      <Tags values={worker.skills}/>
      {worker.publicFields.experience && <p>{worker.experienceYears === null ? 'Experience unspecified' : worker.experienceYears + ' years of self-reported experience'}</p>}
      {worker.publicFields.bio && worker.bio && <p>{worker.bio}</p>}
    </div><div className="qr"><QRCodeSVG value={url.href} size={136} marginSize={2} title="QR code for this skill passport"/><span>Scan demo passport</span></div></section>
    <section className="card share no-print"><p>The QR and link open a route. A profile created here stays in this browser and origin. Share an HTML or JSON export for a cross-device copy. Seeded profiles open on devices that can reach the hosted app.</p>
      <label className="field">Passport link<input ref={link} readOnly value={url.href}/></label>
      <div className="actions"><button className="button secondary" onClick={copyLink}>Copy link</button>
        <Link className="button secondary" to={publicView ? '/customer/discover' : url.hash.slice(1)}>{publicView ? 'Back to discovery' : 'Open public view'}</Link>
        <span role="status">{copyResult.url === url.href ? copyResult.message : ''}</span></div>
    </section>
    {!publicView && <PassportExports key={JSON.stringify(worker)} worker={worker} portfolios={state.portfolios}/>}
    <section className="section"><h2>Work evidence</h2>{worker.publicFields.portfolio && worker.syntheticVerification && <p className="badge amber">Simulated verification · fictional fixture</p>}<p className="quiet">Images illustrate a project. They cannot establish skill, authorship, safety or quality.</p>
      {items.length ? <div className="grid two">{items.map(item => <PortfolioCard key={item.id} item={item}/>)}</div> : <Empty title="No public portfolio entries"/>}
      {confirmations.map(c => <article className="card confirmation" key={c.id}><BadgeCheck size={21}/><div><h3>Customer-confirmed (demo)</h3><p>{c.note} {state.customers.find(customer => customer.id === c.customerId)?.displayName} · {formatDate(c.confirmedAt)} · {c.jobId}</p></div></article>)}
    </section>
  </>
}
export function NotFound({ title = 'Page unavailable', text = 'The requested route could not be found.' }: { title?: string; text?: string }) {
  return <Empty title={title} text={text}><Link className="button" to="/">Back to home</Link></Empty>
}
export function Demo() {
  const { dispatch } = useStore()
  return <>
    <PageHead eyebrow="DEMO GUIDE" title="Try the complete workflow" text="Explore a fictional hiring scenario from the worker and customer perspectives."/>
    <div className="grid two">
      <section className="card pad"><h2>Walk through the demo</h2><ol>
        <li><Link to="/worker/onboarding">Create a fictional worker</Link> with a sample introduction. Review the extracted fields and enable public visibility.</li>
        <li>Add an optional project image, confirm the suggested tags and open the QR passport.</li>
        <li>Switch to Customer, post a modular kitchen job in Nashik and check the matching breakdown.</li>
        <li>Switch to Worker, apply to the new job, then shortlist and hire from the Customer workspace.</li>
        <li>Return to the worker overview to check the status. Reload to see what persists.</li>
      </ol></section>
      <section className="card pad"><h2>Privacy and limitations</h2><p>{aiLabel}. Role and persona switching simulate account access. Completion confirmations are fictional. Keep real personal information and documents out of this demo.</p>
        <p>English covers the full app. Hindi and Marathi cover key landing, onboarding and passport labels. Trade and city parsing uses curated samples.</p>
        <p>Only optional browser dictation may use a browser vendor’s speech service.</p>
      </section>
      <section className="card pad"><h2>Receive a portable passport</h2><p>Open shared HTML in your browser, or review a JSON copy in the demo library.</p><Link className="button secondary" to="/passports/import">Import a JSON passport</Link></section>
      <section className="card pad"><h2>Reset local demo data</h2><p>Restore the original sample workers and jobs on this browser.</p>
        <Confirm label="Reset demo data" title="Reset this local demo?" description="Your saved passports, profiles, projects, jobs and applications will be replaced with the original sample records." onConfirm={() => dispatch({ type: 'reset' })} danger/>
      </section>
    </div>
  </>
}
