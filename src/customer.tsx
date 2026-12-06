import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BriefcaseBusiness, Plus, Search, Sparkles, Users } from 'lucide-react'
import { aiLabel, Confirm, Empty, Field, formatDate, PageHead, useStore } from './app'
import { assistance, cities, emptyJob, match, normalizeCity, normalizeSkill, rank, skillList, validateJob } from './domain'
import type { Job, JobDraft, State, Worker } from './domain'
import { newId } from './state'
import { NotFound, Tags, WorkerIdentity } from './public'
import { FairWork, JobFacts, MatchDetails, TradeSelect } from './work-ui'

function evidence(state: State, worker: Worker) {
  if (!worker.publicFields.portfolio) return 'Claimed by worker'
  if (state.confirmations.some(c => c.workerId === worker.id)) return 'Customer-confirmed (demo)'
  if (state.portfolios.some(p => p.workerId === worker.id && (p.before || p.after))) return 'Portfolio attached · unverified'
  return 'Claimed by worker'
}
export function CustomerDashboard() {
  const { state } = useStore()
  const customer = state.customers.find(c => c.id === state.activeCustomerId)!
  const jobs = state.jobs.filter(job => job.customerId === customer.id)
  const applications = state.applications.filter(a => jobs.some(job => job.id === a.jobId) && a.status !== 'withdrawn')
  const shortlist = applications.filter(a => a.status === 'shortlisted')
  return <>
    <PageHead eyebrow="CUSTOMER OVERVIEW" title={customer.displayName} text="Manage open jobs and follow hiring activity.">
      <Link className="button" to="/customer/jobs/new"><Plus size={18}/> Post a job</Link>
    </PageHead>
    <div className="grid three metrics">
      <div className="card pad"><BriefcaseBusiness size={22}/><strong>{jobs.filter(j => j.status === 'open').length}</strong><span>Open jobs</span></div>
      <div className="card pad"><Users size={22}/><strong>{applications.length}</strong><span>Applications</span></div>
      <div className="card pad"><Search size={22}/><strong>{new Set(shortlist.map(a => a.workerId)).size}</strong><span>Shortlisted workers</span></div>
    </div>
    <section className="section"><h2>Your jobs</h2>{jobs.length ? <div className="grid two">{jobs.slice().reverse().map(job => <article className="card pad" key={job.id}>
      <span className="badge capitalize">{job.status}</span><h3>{job.title}</h3><p>{job.city} · {applications.filter(a => a.jobId === job.id).length} applications</p>
      <Link className="button secondary" to={'/customer/jobs/' + job.id}>Manage job</Link>
    </article>)}</div> : <Empty title="No jobs yet"><Link to="/customer/jobs/new">Post your first job</Link></Empty>}</section>
    <div className="grid two section">
      <section><h2>Shortlisted candidates</h2>{shortlist.length ? <div className="card pad">{shortlist.map(a => <p key={a.id}>{state.workers.find(w => w.id === a.workerId && w.consent)?.name ?? 'Private applicant'} · <Link to={'/customer/jobs/' + a.jobId}>{jobs.find(j => j.id === a.jobId)?.title}</Link></p>)}</div> : <Empty title="No shortlisted candidates"/>}</section>
      <section><h2>Recent activity</h2>{applications.length ? <div className="card pad">{applications.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6).map(a => <p key={a.id}><span className="capitalize">{a.status}</span> · {jobs.find(j => j.id === a.jobId)?.title} · {formatDate(a.updatedAt)}</p>)}</div> : <Empty title="No hiring activity yet"/>}</section>
    </div>
  </>
}
export function Discover() {
  const { state } = useStore()
  const [query, setQuery] = useState('')
  const [trade, setTrade] = useState('')
  const [city, setCity] = useState('')
  const [availability, setAvailability] = useState('')
  const [minimum, setMinimum] = useState('')
  const [sort, setSort] = useState('name')
  const [ids, setIds] = useState<string[]>([])
  const directory = state.workers.filter(w => w.consent)
  const years = (w: Worker) => w.publicFields.experience ? w.experienceYears ?? -1 : -1
  const rows = directory.filter(w => (!query.trim() || [w.name, w.trade, ...w.skills].some(s => s.toLowerCase().includes(query.trim().toLowerCase())) || w.skills.map(normalizeSkill).includes(normalizeSkill(query)))
      && (!trade || trade === w.trade) && (!city || normalizeCity(w.city).toLowerCase().includes(normalizeCity(city).toLowerCase()))
      && (!availability || availability === w.availability) && (!minimum || years(w) >= Number(minimum)))
    .sort((a, b) => (sort === 'experience' ? years(b) - years(a) : sort === 'available' ? Number(b.availability === 'available') - Number(a.availability === 'available') : 0) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
  const compare = ids.flatMap(id => directory.find(w => w.id === id) ?? [])
  function clear() { setQuery(''); setTrade(''); setCity(''); setAvailability(''); setMinimum(''); setSort('name') }
  return <>
    <PageHead eyebrow="CUSTOMER SPACE" title="Discover skilled workers" text="Search published demo profiles and compare the skills you need."/>
    <div className="card pad grid three fields filters">
      <Field label="Search name or skill"><input type="search" placeholder="e.g. Modular kitchen" value={query} onChange={e => setQuery(e.target.value)}/></Field>
      <Field label="Trade"><TradeSelect empty="All trades" value={trade} onChange={setTrade}/></Field>
      <Field label="City"><input value={city} placeholder="e.g. Nashik" onChange={e => setCity(e.target.value)}/></Field>
      <Field label="Availability"><select value={availability} onChange={e => setAvailability(e.target.value)}><option value="">Any availability</option><option value="available">Available</option><option value="busy">Busy</option><option value="unknown">Unknown</option></select></Field>
      <Field label="Minimum years of experience"><input type="number" min="0" value={minimum} onChange={e => setMinimum(e.target.value)}/></Field>
      <Field label="Sort by"><select value={sort} onChange={e => setSort(e.target.value)}><option value="name">Name</option><option value="experience">Most experience</option><option value="available">Available first</option></select></Field>
    </div>
    {compare.length > 0 && <section className="section"><div className="spread"><h2>Compare workers ({compare.length}/3)</h2><button className="button secondary" onClick={() => setIds([])}>Clear comparison</button></div>
      <div className="grid three">{compare.map(w => <article key={w.id} className="card pad"><WorkerIdentity worker={w}/><p className="capitalize">{w.availability}</p>
        {years(w) >= 0 && <p>{years(w)} years (self-reported)</p>}<Tags values={w.skills}/><p className="quiet">{evidence(state, w)}</p>
        <button className="button secondary" onClick={() => setIds(ids.filter(id => id !== w.id))}>Remove {w.name}</button></article>)}</div>
    </section>}
    <p className="quiet section" role="status">{rows.length} {rows.length === 1 ? 'worker' : 'workers'} found · Compare up to 3 profiles</p>
    {rows.length ? <div className="grid three">{rows.map(w => <article className="card pad person" key={w.id}>
      <WorkerIdentity worker={w}/><div className="actions"><span className="badge capitalize">{w.availability}</span><span className="badge amber">{evidence(state, w)}</span></div>
      {years(w) >= 0 && <p className="quiet">{years(w)} years (self-reported)</p>}<Tags values={w.skills}/>
      <div className="actions"><Link className="button" to={'/passport/' + w.id}>View passport</Link>
        <button className="button secondary" disabled={compare.length >= 3 && !ids.includes(w.id)} aria-pressed={ids.includes(w.id)}
          onClick={() => setIds(ids.includes(w.id) ? ids.filter(id => id !== w.id) : [...ids, w.id])}>Compare</button></div>
    </article>)}</div> : <Empty title="No workers match these filters" text="Try a broader skill, trade or city."><button className="button secondary" onClick={clear}>Clear filters</button></Empty>}
  </>
}

const exampleJob = 'Need a carpenter in Nashik for modular kitchen, budget ₹50,000, duration 7 days.'
export function JobEditor({ job, cancel }: { job?: Job; cancel?: () => void }) {
  const { state, dispatch } = useStore()
  const navigate = useNavigate()
  const [brief, setBrief] = useState('')
  const [editing, setEditing] = useState(!!job)
  const [draft, setDraft] = useState<JobDraft>(() => job ?? emptyJob())
  const [skills, setSkills] = useState(draft.requiredSkills.join(', '))
  const [error, setError] = useState('')
  const [reason, setReason] = useState('')
  const reviewHeading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (editing) reviewHeading.current?.focus() }, [editing])
  function set<K extends keyof JobDraft>(key: K, value: JobDraft[K]) { setDraft(current => ({ ...current, [key]: value })) }
  return <>
    <PageHead eyebrow="CUSTOMER SPACE" title={job ? 'Edit job terms' : 'Post a job'} text="Describe the project, then review the terms before publishing locally."/>
    {!editing ? <section className="card pad form-card">
      <p className="badge"><Sparkles size={15}/> {aiLabel}</p>
      <Field label="Describe the work"><textarea rows={5} maxLength={1600} value={brief} onChange={e => setBrief(e.target.value)} placeholder={exampleJob}/></Field>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions"><button className="button" onClick={() => {
        if (!brief.trim()) { setError('Describe the work, use the sample, or enter details manually.'); return }
        const result = assistance.parseJob(brief, state.language)
        setDraft(current => ({ ...current, ...result.fields })); setSkills(result.fields.requiredSkills?.join(', ') ?? '')
        setReason([...result.reasons, ...(result.missing.length ? ['Some fields need your input.'] : [])].join(' '))
        setError(''); setEditing(true)
      }}>Extract job details</button>
        <button className="button secondary" onClick={() => { setBrief(exampleJob); setError('') }}>Use sample</button>
        <button className="button secondary" onClick={() => { setError(''); setEditing(true) }}>Enter details manually</button></div>
    </section> : <form className="card pad form-card" onSubmit={event => {
      event.preventDefault()
      const edited = { ...draft, title: draft.title.trim(), requiredSkills: skillList(skills) }
      const problem = validateJob(edited)
      if (problem) { setError(problem); return }
      const id = job?.id ?? 'job-' + newId()
      dispatch({ type: 'job', id, draft: edited })
      if (job) cancel?.()
      else navigate('/customer/jobs/' + id)
    }}>
      <h2 ref={reviewHeading} tabIndex={-1}>Review job details</h2>{reason && <p className="notice">{reason}</p>}
      <div className="grid two fields">
        <Field label="Job title"><input required maxLength={100} value={draft.title} onChange={e => set('title', e.target.value)}/></Field>
        <Field label="Trade"><TradeSelect required value={draft.trade} onChange={value => set('trade', value)}/></Field>
        <Field label="City"><input required maxLength={70} list="job-cities" value={draft.city} onChange={e => set('city', e.target.value)}/></Field>
        <datalist id="job-cities">{cities.map(city => <option key={city} value={city}/>)}</datalist>
        <Field label="Required skills (comma-separated)"><input value={skills} maxLength={250} onChange={e => setSkills(e.target.value)}/></Field>
        <Field label="Minimum budget in ₹"><input type="number" min="0" step="any" value={draft.budgetMin ?? ''} onChange={e => set('budgetMin', e.target.value === '' ? null : e.target.valueAsNumber)}/></Field>
        <Field label="Maximum budget in ₹"><input type="number" min="0" step="any" value={draft.budgetMax ?? ''} onChange={e => set('budgetMax', e.target.value === '' ? null : e.target.valueAsNumber)}/></Field>
        <Field label="Work duration"><input value={draft.duration} maxLength={70} onChange={e => set('duration', e.target.value)}/></Field>
        <Field label="Payment schedule"><input value={draft.paymentTerms} maxLength={200} onChange={e => set('paymentTerms', e.target.value)}/></Field>
      </div>
      <Field label="Description"><textarea rows={4} maxLength={1600} value={draft.description} onChange={e => set('description', e.target.value)}/></Field>
      <Field label="Safety terms"><textarea rows={2} maxLength={350} value={draft.safetyNotes} onChange={e => set('safetyNotes', e.target.value)}/></Field>
      <FairWork job={{ ...draft, requiredSkills: skillList(skills) }}/>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions"><button className="button">{job ? 'Save job changes' : 'Publish job'}</button>
        <button type="button" className="button secondary" onClick={() => job ? cancel?.() : setEditing(false)}>{job ? 'Cancel edit' : 'Back to brief'}</button></div>
    </form>}
  </>
}
export function JobDetail() {
  const { id } = useParams()
  const { state, dispatch } = useStore()
  const [editId, setEditId] = useState('')
  const job = state.jobs.find(j => j.id === id && j.customerId === state.activeCustomerId)
  if (!job) return <NotFound title="Job unavailable" text="The job may belong to another demo customer or no longer exist."/>
  if (editId === id && job.status === 'open') return <JobEditor key={id} job={job} cancel={() => setEditId('')}/>
  const applications = state.applications.filter(a => a.jobId === job.id)
  const visible = state.workers.filter(w => w.consent)
  const ranked = rank(visible, job).filter(result => result.relevant)
  const excluded = visible.filter(w => match(w, job).blocked)
  const mismatch = visible.find(worker => {
    const result = match(worker, job)
    return !result.blocked && !result.points.trade && !result.matched.length
  })
  return <>
    <PageHead eyebrow="JOB MANAGEMENT" title={job.title}><Link className="button secondary" to="/customer/dashboard">Back to overview</Link></PageHead>
    <section className="card pad"><span className="badge capitalize">{job.status}</span><JobFacts job={job}/><Tags values={job.requiredSkills}/><FairWork job={job}/>
      <div className="actions">
        {job.status === 'open' && <><button className="button secondary" onClick={() => setEditId(job.id)}>Edit job</button>
          <Confirm label="Close job" title="Close this posting?" description="New applications will stop and pending applications will be marked rejected." onConfirm={() => dispatch({ type: 'close', id: job.id })} danger/></>}
        {job.status === 'hired' && <Confirm label="Confirm completion (demo)" title="Mark the fictional job completed?" description="This records a demo customer confirmation with the actor, date and job ID." onConfirm={() => dispatch({ type: 'complete', id: job.id })}/>}
      </div>
    </section>
    <section className="section"><h2>Applicants ({applications.length})</h2>
      {applications.length ? <div className="grid two">{applications.map(a => {
        const worker = state.workers.find(w => w.id === a.workerId)
        if (!worker) return null
        const fit = match(worker, job)
        return <article className="card pad" key={a.id}>
          {worker.consent ? <WorkerIdentity worker={worker}/> : <h3>Private applicant · {a.id.slice(0, 8)}</h3>}
          <p className="badge capitalize">{a.status}</p>
          {worker.consent && <MatchDetails result={fit}/>}
          <div className="actions">{job.status === 'open' && a.status === 'applied' && <button className="button secondary" onClick={() => dispatch({ type: 'shortlist', id: job.id, applicationId: a.id })}>Shortlist</button>}
            {job.status === 'open' && a.status === 'shortlisted' && (fit.blocked ?
              <p className="notice warn">Hiring unavailable. Review the job’s safety-critical trade and skills.</p> :
              <Confirm label="Hire worker" title="Hire this applicant?" description="Other pending applications will be rejected and this posting will stop accepting applications." onConfirm={() => dispatch({ type: 'hire', id: job.id, applicationId: a.id })}/>)}</div>
        </article>
      })}</div> : <Empty title="No applications yet" text="Switch to a worker persona and apply from Find jobs."/>}
    </section>
    <section className="section"><h2>Ranked workers</h2><p className="quiet">Skills, trade, city and availability determine suitability. Evidence appears separately.</p>
      {!!excluded.length && <p className="notice warn">{excluded.length} profiles excluded for incompatible trade on this potentially hazardous job.</p>}
      {ranked.length ? <div className="grid two">{ranked.map(result => <article key={result.worker.id} className="card pad">
        <WorkerIdentity worker={result.worker}/><p className="badge amber">{evidence(state, result.worker)}</p><MatchDetails result={result}/>
        <Link className="button secondary" to={'/passport/' + result.worker.id}>View passport</Link>
      </article>)}</div> : <Empty title="No suitable workers found" text="Review the trade or add required skills matching the actual work."/>}
      {mismatch && <details className="card pad section"><summary>View an example of low trade and skill fit</summary>
        <WorkerIdentity worker={mismatch}/><MatchDetails result={match(mismatch, job)}/></details>}
    </section>
  </>
}
