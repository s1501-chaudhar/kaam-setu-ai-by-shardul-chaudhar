import sampleIllustration from './assets/work-sample.svg'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BriefcaseBusiness, FolderOpen, IdCard, ImagePlus, Mic, Plus, Sparkles } from 'lucide-react'
import { aiLabel, Confirm, Empty, Field, OnboardingSteps, PageHead, useCopy, useStore, useWorker } from './app'
import { assistance, cities, emptyWorker, match, skillList, trades, validateWorker } from './domain'
import type { Language, PortfolioDraft, WorkerDraft } from './domain'
import { newId } from './state'
import { PortfolioCard, Tags, WorkerIdentity } from './public'
import { FairWork, JobFacts, MatchDetails, TradeSelect } from './work-ui'

const examples = {
  en: 'My name is Ramesh. I have 12 years of experience in carpentry. I live in Nashik and specialize in modular kitchens.',
  hi: 'मेरा नाम रमेश है। मुझे बढ़ई के काम का 12 साल का अनुभव है। मैं नाशिक में रहता हूँ।',
  mr: 'माझे नाव रमा आहे. मला सुतारकामाचा अनुभव आहे. मी नाशिक येथे राहते. माझ्याकडे सुतार म्हणून ७ वर्ष अनुभव आहे.',
}
interface Recognition {
  lang: string
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start(): void
  abort(): void
}
function Speech({ language, onText }: { language: Language; onText: (text: string) => void }) {
  const [status, setStatus] = useState('')
  const [listening, setListening] = useState(false)
  const ref = useRef<Recognition | null>(null)
  const browser = window as Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
  const RecognitionClass = browser.SpeechRecognition ?? browser.webkitSpeechRecognition
  useEffect(() => () => {
    const active = ref.current
    if (active) { active.onend = active.onerror = active.onresult = null; active.abort() }
  }, [])
  function start() {
    if (!RecognitionClass || ref.current) return
    try {
      const recognition = new RecognitionClass()
      ref.current = recognition
      recognition.lang = language + '-IN'
      recognition.onresult = event => { onText(Array.from(event.results).map(result => result[0].transcript).join(' ')); setStatus('Dictation added. Review the text before continuing.') }
      recognition.onerror = () => setStatus('The microphone was blocked or speech could not be captured. You can type instead.')
      recognition.onend = () => { ref.current = null; setListening(false) }
      recognition.start()
      setStatus('Listening…')
      setListening(true)
    } catch {
      ref.current = null
      setStatus('Dictation could not start. You can type instead.')
    }
  }
  if (!RecognitionClass) return <p className="quiet">Dictation is unavailable in this browser. Type or use a sample to continue.</p>
  return <div className="speech">
    {listening ? <button className="button secondary" onClick={() => { ref.current?.abort(); setStatus('Dictation stopped.') }}><Mic size={17}/> Stop dictation</button> :
      <Confirm label="Use microphone" title="Allow optional dictation?" description="Your browser may send audio to its speech provider. KAAM-SETU does not record or save audio. Your browser may ask for microphone permission." onConfirm={start}/>}
    <span role="status">{status}</span>
  </div>
}
export function Profile({ onboarding = false }: { onboarding?: boolean }) {
  const active = useWorker()
  const { state, dispatch } = useStore()
  const navigate = useNavigate()
  const t = useCopy()
  const [text, setText] = useState('')
  const [stage, setStage] = useState(onboarding ? 0 : 1)
  const [draft, setDraft] = useState<WorkerDraft>(() => onboarding ? emptyWorker(state.language) : active)
  const [skills, setSkills] = useState(draft.skills.join(', '))
  const [error, setError] = useState('')
  const [reason, setReason] = useState('')
  const reviewHeading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (onboarding && stage === 1) reviewHeading.current?.focus() }, [onboarding, stage])
  const set = <K extends keyof WorkerDraft>(key: K, value: WorkerDraft[K]) => setDraft(current => ({ ...current, [key]: value }))
  function extract() {
    if (!text.trim()) { setError('Describe your work, use the sample, or enter details manually.'); return }
    const result = assistance.parseWorkerProfile(text, state.language)
    setDraft(current => ({ ...current, ...result.fields }))
    setSkills(result.fields.skills?.join(', ') ?? '')
    setReason([...result.reasons, ...(result.missing.length ? ['Some details could not be extracted. Fill them in below.'] : [])].join(' '))
    setError('')
    setStage(1)
  }
  return <>
    <PageHead eyebrow="WORKER SPACE" title={onboarding ? t.start : 'Edit profile'} text={onboarding ? 'Create a fictional professional identity in a few short steps.' : 'Keep your skills, availability and sharing preferences up to date.'}/>
    {onboarding && <OnboardingSteps stage={stage}/>}
    {stage === 0 ? <section className="card pad form-card">
      <p className="badge"><Sparkles size={15}/>{aiLabel}</p>
      <Field label={t.start}><textarea rows={5} value={text} onChange={event => setText(event.target.value)} placeholder={examples[state.language]} maxLength={1600}/></Field>
      <Speech language={state.language} onText={value => setText(value)}/>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="actions"><button className="button" onClick={extract}>{t.extract}</button>
        <button className="button secondary" onClick={() => { setText(examples[state.language]); setError('') }}>{t.sample}</button>
        <button className="button secondary" onClick={() => { setError(''); setStage(1) }}>{t.manual}</button></div>
    </section> : <form className="card pad form-card" onSubmit={event => {
      event.preventDefault()
      const edited = { ...draft, skills: skillList(skills) }
      const problem = validateWorker(edited)
      if (problem) { setError(problem); return }
      dispatch({ type: 'worker', id: onboarding ? 'KS-' + newId() : active.id, draft: edited })
      navigate(onboarding ? '/worker/dashboard' : '/worker/passport', { state: onboarding ? { onboarding: true } : undefined })
    }}>
      <h2 ref={reviewHeading} tabIndex={-1}>{t.review}</h2>{reason && <p className="notice">{reason}</p>}
      <div className="grid two fields">
        <Field label={t.name}><input required maxLength={80} value={draft.name} onChange={e => set('name', e.target.value)}/></Field>
        <Field label={t.trade}><TradeSelect required value={draft.trade} onChange={value => set('trade', value)}/></Field>
        <Field label={t.city}><input required maxLength={70} list="profile-cities" value={draft.city} onChange={e => set('city', e.target.value)}/></Field>
        <datalist id="profile-cities">{cities.map(city => <option value={city} key={city}/>)}</datalist>
        <Field label="Skills (comma-separated)"><input maxLength={250} value={skills} onChange={e => setSkills(e.target.value)}/></Field>
        <Field label="Years of experience (self-reported)"><input type="number" min="0" step="any" value={draft.experienceYears ?? ''} onChange={e => set('experienceYears', e.target.value === '' ? null : e.target.valueAsNumber)}/></Field>
        <Field label="Availability"><select value={draft.availability} onChange={e => set('availability', e.target.value as WorkerDraft['availability'])}><option value="unknown">Unknown</option><option value="available">Available</option><option value="busy">Busy</option></select></Field>
        <Field label="Preferred work type"><select value={draft.workType} onChange={e => set('workType', e.target.value)}><option value="">Not specified</option><option>Project-based</option><option>Full-time</option><option>Part-time</option><option>Daily contract</option></select></Field>
        <Field label="Expected wage in ₹ (optional, private)"><input type="number" min="0" step="any" value={draft.expectedWage ?? ''} onChange={e => set('expectedWage', e.target.value === '' ? null : e.target.valueAsNumber)}/></Field>
        <Field label="Preferred language"><select value={draft.language} onChange={e => set('language', e.target.value as Language)}><option value="en">English</option><option value="hi">हिन्दी</option><option value="mr">मराठी</option></select></Field>
      </div>
      <Field label="Short bio"><textarea rows={3} maxLength={350} value={draft.bio} onChange={e => set('bio', e.target.value)}/></Field>
      <fieldset><legend>Public visibility</legend><p className="quiet">Sharing displays name, trade, city, skills and availability in discovery. Wage, work preference and language stay private. Keep phone numbers and other personal information out of your name, bio and portfolio.</p>
        <label className="check"><input type="checkbox" checked={draft.consent} onChange={e => set('consent', e.target.checked)}/>{t.consent}</label>
        {(['experience', 'bio', 'portfolio'] as const).map(key => <label className="check" key={key}>
          <input type="checkbox" checked={draft.publicFields[key]} onChange={e => set('publicFields', { ...draft.publicFields, [key]: e.target.checked })}/> Show {key === 'portfolio' ? 'portfolio and demo confirmations' : key}
        </label>)}
      </fieldset>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="actions"><button className="button">{t.save}</button>{onboarding && <button type="button" className="button secondary" onClick={() => { setStage(0); setError('') }}>Back to introduction</button>}</div>
    </form>}
  </>
}
export function WorkerDashboard() {
  const onboarding = !!useLocation().state?.onboarding
  const worker = useWorker()
  const { state } = useStore()
  const t = useCopy()
  const applications = state.applications.filter(a => a.workerId === worker.id)
  const portfolioCount = state.portfolios.filter(p => p.workerId === worker.id).length
  const jobs = state.jobs.filter(j => j.status === 'open').map(job => ({ job, result: match(worker, job) }))
    .filter(({ result }) => !result.blocked && result.relevant)
    .sort((a, b) => b.result.score - a.result.score || b.result.skillCoverage - a.result.skillCoverage || a.job.id.localeCompare(b.job.id)).slice(0, 3)
  const invitations = applications.filter(a => a.status === 'shortlisted' || a.status === 'hired')
  return <>
    <PageHead eyebrow="WORKER OVERVIEW" title={'Welcome, ' + worker.name} text="Manage your skill identity and follow your job applications.">
      <Link className="button secondary" to="/worker/onboarding"><Plus size={18}/> New worker</Link>
    </PageHead>
    <div className="grid three metrics">
      <div className="card pad"><FolderOpen size={22}/><strong>{portfolioCount}</strong><span>Portfolio projects</span></div>
      <div className="card pad"><BriefcaseBusiness size={22}/><strong>{applications.length}</strong><span>Applications</span></div>
      <div className="card pad"><IdCard size={22}/><strong className="capitalize">{worker.availability}</strong><span>Current availability</span></div>
    </div>
    <section className="card pad section"><WorkerIdentity worker={worker}/><Tags values={worker.skills}/><div className="actions">
      <Link className="button" to="/worker/portfolio" state={{ onboarding }}>{t.evidence}</Link><Link className="button secondary" to="/worker/passport">{t.passport}</Link>
      <Link className="button secondary" to="/worker/profile">Edit profile</Link></div>
    </section>
    <div className="grid two section">
      <section><h2>Application activity</h2>{applications.length ? <div className="card pad">{applications.map(a => <p key={a.id}><strong>{state.jobs.find(job => job.id === a.jobId)?.title}</strong> · <span className="capitalize">{a.status}</span></p>)}</div> : <Empty title="No applications yet"><Link to="/worker/jobs">Browse jobs</Link></Empty>}</section>
      <section><h2>Hiring activity</h2>{invitations.length ? <div className="card pad">{invitations.map(a => <p key={a.id}>{state.jobs.find(job => job.id === a.jobId)?.title} · <span className="capitalize">{a.status}</span></p>)}</div> : <Empty title="No shortlist or hiring updates yet"/>}</section>
    </div>
    <section className="section"><h2>Relevant jobs</h2>{jobs.length ? <div className="grid three">{jobs.map(({ job, result }) => <article className="card pad" key={job.id}><h3>{job.title}</h3><p>{job.city} · {result.score}/100 illustrative suitability</p><Link to="/worker/jobs">Browse jobs and see reasons</Link></article>)}</div> : <Empty title="No recommendations yet"><Link to="/worker/profile">Review your skills</Link></Empty>}</section>
  </>
}

const emptyProject = (trade: string): PortfolioDraft => ({ title: '', trade, description: '', projectDate: '', before: '', after: '', skills: [] })
async function compressImage(file: File) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw Error('Choose a JPEG, PNG or WebP image.')
  if (file.size > 5 * 1024 * 1024) throw Error('Choose an image smaller than 5 MB.')
  const url = URL.createObjectURL(file)
  try {
    const pic = new Image()
    pic.src = url
    await pic.decode()
    const scale = Math.min(1, 700 / Math.max(pic.width, pic.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(pic.width * scale))
    canvas.height = Math.max(1, Math.round(pic.height * scale))
    const context = canvas.getContext('2d')
    if (!context) throw Error('Image processing unavailable.')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(pic, 0, 0, canvas.width, canvas.height)
    for (const quality of [0.76, 0.55, 0.36]) {
      const data = canvas.toDataURL('image/jpeg', quality)
      if (data.startsWith('data:image/jpeg,') || data.startsWith('data:image/jpeg;base64,')) {
        if (data.length <= 120_000) return data
      }
    }
    throw Error('This image is too detailed for local storage. Try a smaller image.')
  } finally { URL.revokeObjectURL(url) }
}
export function PortfolioPage() {
  const onboarding = !!useLocation().state?.onboarding
  const worker = useWorker()
  const t = useCopy()
  const { state, dispatch } = useStore()
  const [id, setId] = useState('')
  const [draft, setDraft] = useState(emptyProject(worker.trade))
  const [skills, setSkills] = useState('')
  const [names, setNames] = useState({ before: '', after: '' })
  const [confirmed, setConfirmed] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const items = state.portfolios.filter(item => item.workerId === worker.id)
  function edit(value: string, next: PortfolioDraft) {
    setId(value); setDraft(next); setSkills(next.skills.join(', ')); setConfirmed(false)
    setError(''); setNames({ before: '', after: '' })
  }
  function set<K extends keyof PortfolioDraft>(key: K, value: PortfolioDraft[K]) {
    setDraft(current => ({ ...current, [key]: value }))
    setConfirmed(false)
  }
  async function upload(side: 'before' | 'after', file: File) {
    setLoading(true); setError('')
    try {
      const url = await compressImage(file)
      set(side, url)
      setNames(current => ({ ...current, [side]: file.name }))
    } catch (err) {
      setError(err instanceof Error && err.name !== 'EncodingError' ? err.message : 'This file could not be decoded as an image.')
    } finally { setLoading(false) }
  }
  return <>
    <PageHead eyebrow="WORKER SPACE" title="Work portfolio" text="Show completed projects and describe your contribution in your own words.">
      <Link className="button secondary" to="/worker/passport" state={{ onboarding }}>View skill passport</Link>
    </PageHead>
    {onboarding && <OnboardingSteps stage={2}/>}
    <div className="grid two">
      <form className="card pad form-card" onSubmit={event => {
        event.preventDefault()
        if (loading) return
        if (!draft.title.trim() || !draft.description.trim()) { setError('Enter a project title and description.'); return }
        if (!confirmed) { setError('Confirm the project tags before saving.'); return }
        dispatch({ type: 'portfolio', id: id || newId(), draft: { ...draft, title: draft.title.trim(), description: draft.description.trim(), skills: skillList(skills) } })
        edit('', emptyProject(worker.trade))
      }}>
        <h2>{id ? 'Edit project' : t.evidence}</h2>
        <Field label="Project title"><input required maxLength={100} value={draft.title} onChange={e => set('title', e.target.value)}/></Field>
        <Field label="Trade"><TradeSelect required value={draft.trade} onChange={value => set('trade', value)}/></Field>
        <Field label="Description"><textarea required rows={3} maxLength={650} value={draft.description} onChange={e => set('description', e.target.value)}/></Field>
        <Field label="Project date (optional)"><input type="date" value={draft.projectDate} onChange={e => set('projectDate', e.target.value)}/></Field>
        <p className="quiet icon-text"><ImagePlus size={17}/> Optional JPEG, PNG or WebP up to 5 MB each. Images are compressed locally.</p>
        <div className="grid two image-fields">{(['before', 'after'] as const).map(side => <div key={side}>
          <Field label={side === 'before' ? 'Before photo' : 'After photo'}><input type="file" accept="image/jpeg,image/png,image/webp" disabled={loading} onChange={event => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (file) void upload(side, file)
          }}/></Field>
          {draft[side] && <><img className="upload-preview" alt={side + ' preview'} src={draft[side] === '/work-sample.svg' ? sampleIllustration : draft[side]}/>
            <button type="button" className="button secondary" disabled={loading} onClick={() => { set(side, ''); setNames(current => ({ ...current, [side]: '' })) }}>Remove {side} photo</button></>}
        </div>)}</div>
        <p className="quiet">Rule-based suggestions use the selected trade, filenames, title and description. The demo does not analyse images.</p>
        <button className="button secondary" type="button" disabled={loading} onClick={() => {
          setSkills(assistance.suggestPortfolioTags({ ...draft, filename: names.before + ' ' + names.after }).join(', ')); setConfirmed(false)
        }}><Sparkles size={17}/> Suggest tags</button>
        <Field label="Project tags (comma-separated)"><input maxLength={250} value={skills} onChange={e => { setSkills(e.target.value); setConfirmed(false) }}/></Field>
        <label className="check"><input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)}/> I reviewed these project tags</label>
        {loading && <p role="status">Preparing image…</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions"><button className="button" disabled={loading}>Save project</button>
          {id && <button className="button secondary" type="button" disabled={loading} onClick={() => edit('', emptyProject(worker.trade))}>Cancel editing</button>}</div>
      </form>
      <section><h2>Your projects</h2><div className="stack">{items.length ? items.map(item =>
        <PortfolioCard key={item.id} item={item} actions={<>
          <button className="button secondary" disabled={loading} onClick={() => edit(item.id, item)}>Edit project</button>
          <Confirm label="Remove project" title="Remove this project?" description={item.title + ' will be removed from your portfolio and passport.'} onConfirm={() => {
            dispatch({ type: 'removePortfolio', id: item.id })
            if (id === item.id) edit('', emptyProject(worker.trade))
          }} danger/>
        </>}/>) : <Empty title="Your portfolio is empty" text="Start with a project description. Photos are optional."/>}</div></section>
    </div>
  </>
}
export function WorkerJobs() {
  const worker = useWorker()
  const { state, dispatch } = useStore()
  const [filter, setFilter] = useState('all')
  const [trade, setTrade] = useState('')
  const [city, setCity] = useState('')
  const rows = state.jobs.map(job => ({ job, result: match(worker, job),
    application: state.applications.find(a => a.jobId === job.id && a.workerId === worker.id) }))
    .filter(({ job, result, application }) => (filter === 'mine' ? application : job.status === 'open' && (filter !== 'match' || (!result.blocked && result.relevant)))
      && (!trade || trade === job.trade) && (!city || job.city.toLowerCase().includes(city.trim().toLowerCase())))
    .sort((a, b) => b.result.score - a.result.score || b.result.skillCoverage - a.result.skillCoverage || a.job.id.localeCompare(b.job.id))
  return <>
    <PageHead eyebrow="WORKER SPACE" title="Find jobs" text="Review fit, project terms and application status."/>
    <div className="card pad grid three fields filters">
      <Field label="Show"><select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All open jobs</option><option value="match">Recommended</option><option value="mine">My applications</option></select></Field>
      <Field label="Trade"><TradeSelect value={trade} onChange={setTrade} empty="All trades"/></Field>
      <Field label="City"><input value={city} onChange={e => setCity(e.target.value)} placeholder="e.g. Nashik"/></Field>
    </div>
    <div className="grid two section">{rows.map(({ job, result, application }) => <article className="card pad" key={job.id}>
      <div className="actions"><span className="badge capitalize">{job.status}</span>{application && <span className="badge amber capitalize">{application.status}</span>}</div>
      <h2>{job.title}</h2><JobFacts job={job}/><MatchDetails result={result}/><FairWork job={job}/>
      {job.status === 'open' && (!application || application.status === 'withdrawn') && <div className="actions"><button className="button" disabled={result.blocked} onClick={() => dispatch({ type: 'apply', id: job.id })}>{application ? 'Apply again' : 'Apply for job'}</button></div>}
      {job.status === 'open' && application && ['applied', 'shortlisted'].includes(application.status) && <div className="actions"><Confirm label="Withdraw application" title="Withdraw this application?" description="You can apply again while the job is open." onConfirm={() => dispatch({ type: 'withdraw', id: job.id })}/></div>}
    </article>)}</div>
    {!rows.length && <Empty title="No jobs found" text="Try another city, trade or view."><button className="button secondary" onClick={() => { setFilter('all'); setTrade(''); setCity('') }}>Clear filters</button></Empty>}
  </>
}
