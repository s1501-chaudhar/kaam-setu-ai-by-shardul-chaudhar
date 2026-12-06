import { passportLibraryLimit, readSnapshot } from './passport'
import type { SavedPassport } from './passport'
import { emptyWorker, emptyJob, normalizeCity, tidy, validateWorker, validateJob, match } from './domain'
import type { State, WorkerDraft, PortfolioDraft, JobDraft, Language, Role, ApplicationStatus } from './domain'

const date = '2026-12-06T00:00:00.000Z'
const people: [string, string, string, string[], number | null][] = [
  ['Ramesh', 'Carpenter', 'Nashik', ['Carpentry', 'Modular kitchen'], 12],
  ['Asha', 'Electrician', 'Pune', ['Electrical work', 'Wiring'], 7],
  ['Imran', 'Plumber', 'Mumbai', ['Plumbing', 'Pipe repair'], 9],
  ['Kavita', 'Painter', 'Nashik', ['Painting', 'Wall finishing'], 5],
  ['Salim', 'Welder', 'Pune', ['Welding', 'Fabrication'], 8],
  ['Meera', 'Carpenter', 'Nashik', ['Carpentry', 'Modular kitchen'], null],
  ['Vijay', 'Carpenter', 'Mumbai', ['Carpentry'], 4],
  ['Farida', 'Mason', 'Pune', ['Masonry', 'Tiling'], 10],
  ['Ganesh', 'Construction labourer', 'Mumbai', ['Construction'], 6],
  ['Jyoti', 'Furniture craftsperson', 'Nashik', ['Furniture making', 'Carpentry'], 3],
]
const jobs: [string, string, string, string[], number | null][] = [
  ['Fit a modular kitchen', 'Carpenter', 'Nashik', ['Carpentry', 'Modular kitchen'], 50000],
  ['Repair a leaking supply pipe', 'Plumber', 'Mumbai', ['Plumbing', 'Pipe repair'], 5800],
  ['Repaint a one-bedroom flat', 'Painter', 'Nashik', ['Painting', 'Wall finishing'], 15500],
  ['Upgrade workshop wiring', 'Electrician', 'Pune', ['Wiring', 'Electrical work'], null],
  ['Lay tiles in a shopfront', 'Mason', 'Pune', ['Masonry', 'Tiling'], 22000],
  ['Fabricate a metal gate', 'Welder', 'Pune', ['Welding', 'Fabrication'], 18500],
]
export function seed(): State {
  return {
    schemaVersion: 1, role: 'worker', language: 'en', activeWorkerId: 'KS-001', activeCustomerId: 'studio',
    workers: people.map(([name, trade, city, skills, experienceYears], index) => ({
      ...emptyWorker(), id: 'KS-' + String(index + 1).padStart(3, '0'), name, trade, city, skills: [...skills],
      experienceYears, consent: true, availability: index === 6 ? 'busy' : index === 5 ? 'unknown' : 'available',
      workType: 'Project-based', createdAt: date,
    })),
    portfolios: [{ id: 'portfolio-kitchen', workerId: 'KS-001', title: 'Modular kitchen installation', trade: 'Carpenter',
      description: 'Cabinet fitting and worktop installation for a sample apartment in Nashik.',
      projectDate: '2026-11-18', skills: ['Modular kitchen', 'Carpentry'], before: '', after: '/work-sample.svg', createdAt: date }],
    jobs: jobs.map(([title, trade, city, requiredSkills, budget], index) => ({
      ...emptyJob(), id: 'job-' + (index + 1), customerId: index % 2 ? 'works' : 'studio', title,
      trade, city, requiredSkills: [...requiredSkills], budgetMin: budget, budgetMax: budget, status: 'open',
      description: title + ' for a fictional local project.', duration: budget ? '7 days' : '',
      paymentTerms: budget ? '50% on start, balance on completion' : '',
      safetyNotes: trade === 'Welder' ? 'Site induction and protective equipment required.' : '', createdAt: date,
    })),
    applications: [], confirmations: [],
    customers: [{ id: 'studio', displayName: 'Sahyadri Studio', city: 'Nashik' }, { id: 'works', displayName: 'Konkan Works', city: 'Pune' }],
  }
}
const uid = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)
type Action =
  | { type: 'role'; role: Role }
  | { type: 'language'; language: Language }
  | { type: 'persona'; role: Role; id: string }
  | { type: 'worker'; id: string; draft: WorkerDraft }
  | { type: 'portfolio'; id: string; draft: PortfolioDraft }
  | { type: 'removePortfolio'; id: string }
  | { type: 'job'; id: string; draft: JobDraft }
  | { type: 'apply' | 'withdraw' | 'close' | 'complete'; id: string }
  | { type: 'shortlist' | 'hire'; id: string; applicationId: string }
  | { type: 'savePassport'; id: string; snapshot: unknown }
  | { type: 'removePassport'; id: string }
  | { type: 'reset' }
export type { Action }
export const newId = uid
export function update(state: State, action: Action, now = new Date().toISOString()): State {
  switch (action.type) {
    case 'reset': return seed()
    case 'savePassport': {
      const library = state.passportLibrary ?? []
      if (library.length >= passportLibraryLimit || library.some(entry => entry.id === action.id)) return state
      try {
        const snapshot = readSnapshot(action.snapshot)
        return { ...state, passportLibrary: [...library, { id: action.id, snapshot }] }
      } catch { return state }
    }
    case 'removePassport':
      return { ...state, passportLibrary: (state.passportLibrary ?? []).filter(entry => entry.id !== action.id) }
    case 'role': return { ...state, role: action.role }
    case 'language': return { ...state, language: action.language }
    case 'persona':
      if (action.role === 'worker' && state.workers.some(w => w.id === action.id)) return { ...state, activeWorkerId: action.id }
      if (action.role === 'customer' && state.customers.some(c => c.id === action.id)) return { ...state, activeCustomerId: action.id }
      return state
    case 'worker': {
      const existing = state.workers.find(w => w.id === action.id)
      if (validateWorker(action.draft) || (existing && existing.id !== state.activeWorkerId)) return state
      const worker = { ...action.draft, name: tidy(action.draft.name), city: normalizeCity(action.draft.city),
        id: action.id, syntheticVerification: undefined, createdAt: existing?.createdAt ?? now }
      return { ...state, role: 'worker', activeWorkerId: worker.id,
        workers: existing ? state.workers.map(w => w.id === worker.id ? worker : w) : [...state.workers, worker] }
    }
    case 'portfolio': {
      const workerId = state.activeWorkerId
      const existing = state.portfolios.find(item => item.id === action.id)
      if (!action.draft.title.trim() || !action.draft.description.trim() || (existing && existing.workerId !== workerId)) return state
      const item = { ...action.draft, id: action.id, workerId, createdAt: existing?.createdAt ?? now }
      return { ...state, portfolios: existing ? state.portfolios.map(p => p.id === item.id ? item : p) : [...state.portfolios, item] }
    }
    case 'removePortfolio':
      return { ...state, portfolios: state.portfolios.filter(p => p.id !== action.id || p.workerId !== state.activeWorkerId) }
    case 'job': {
      const existing = state.jobs.find(j => j.id === action.id)
      if (validateJob(action.draft) || (existing && (existing.customerId !== state.activeCustomerId || existing.status !== 'open'))) return state
      const job = { ...action.draft, city: normalizeCity(action.draft.city), id: action.id, customerId: state.activeCustomerId,
        createdAt: existing?.createdAt ?? now, status: 'open' as const }
      return { ...state, jobs: existing ? state.jobs.map(j => j.id === job.id ? job : j) : [...state.jobs, job] }
    }
    default: {
      const job = state.jobs.find(j => j.id === action.id)
      if (!job) return state
      if (action.type === 'apply' || action.type === 'withdraw') {
        if (job.status !== 'open') return state
        const worker = state.workers.find(w => w.id === state.activeWorkerId)
        if (!worker) return state
        const existing = state.applications.find(a => a.workerId === worker.id && a.jobId === job.id)
        if (!existing && action.type === 'apply' && !match(worker, job).blocked) {
          return { ...state, applications: [...state.applications, { id: uid(), jobId: job.id,
            workerId: worker.id, status: 'applied', createdAt: now, updatedAt: now }] }
        }
        if (!existing) return state
        const canWithdraw = action.type === 'withdraw' && ['applied', 'shortlisted'].includes(existing.status)
        const canReapply = action.type === 'apply' && existing.status === 'withdrawn' && !match(worker, job).blocked
        if (!canWithdraw && !canReapply) return state
        return { ...state, applications: state.applications.map(a => a.id === existing.id ?
          { ...a, status: canWithdraw ? 'withdrawn' : 'applied', updatedAt: now } : a) }
      }
      if (job.customerId !== state.activeCustomerId) return state
      if (action.type === 'complete' && job.status === 'hired' && job.hiredWorkerId) {
        return { ...state, jobs: state.jobs.map(j => j.id === job.id ? { ...j, status: 'completed' } : j),
          confirmations: [...state.confirmations, { id: uid(), jobId: job.id, workerId: job.hiredWorkerId, customerId: job.customerId,
            confirmedAt: now, note: 'Customer marked this fictional job as completed.' }] }
      }
      if (job.status !== 'open') return state
      const application = 'applicationId' in action ? state.applications.find(a => a.id === action.applicationId && a.jobId === job.id) : undefined
      if (action.type === 'shortlist' && application?.status === 'applied') {
        return { ...state, applications: state.applications.map(a => a.id === application.id ? { ...a, status: 'shortlisted', updatedAt: now } : a) }
      }
      const hiring = action.type === 'hire' && application?.status === 'shortlisted'
      if (hiring) {
        const candidate = state.workers.find(w => w.id === application.workerId)
        if (!candidate || match(candidate, job).blocked) return state
      }
      if (action.type !== 'close' && !hiring) return state
      return { ...state,
        jobs: state.jobs.map(j => j.id === job.id ? { ...j, status: hiring ? 'hired' : 'closed', hiredWorkerId: hiring ? application.workerId : undefined } : j),
        applications: state.applications.map(a => {
          if (a.jobId !== job.id || !['applied', 'shortlisted'].includes(a.status)) return a
          const status: ApplicationStatus = hiring && a.id === application.id ? 'hired' : 'rejected'
          return { ...a, status, updatedAt: now }
        }),
      }
    }
  }
}
export const storageKey = 'kaam-setu:v1'
type StorageAccess = Pick<Storage, 'getItem' | 'setItem'>
export function restore(storage: StorageAccess) {
  try {
    const raw = storage.getItem(storageKey)
    if (!raw) return { state: seed(), warning: '' }
    const data = JSON.parse(raw) as State
    if (!validState(data)) throw Error('Unexpected state')
    const passportLibrary: SavedPassport[] = []
    let warning = ''
    if (data.passportLibrary !== undefined) {
      if (!Array.isArray(data.passportLibrary) || data.passportLibrary.length > passportLibraryLimit) {
        warning = 'The saved passport library could not be read. Other demo records were preserved.'
      } else {
        for (const item of data.passportLibrary) {
          try {
            if (typeof item.id !== 'string' || !item.id || passportLibrary.some(entry => entry.id === item.id)) throw Error()
            passportLibrary.push({ id: item.id, snapshot: readSnapshot(item.snapshot) })
          } catch { warning = 'An invalid saved passport was skipped. Other demo records were preserved.' }
        }
      }
    }
    return { state: data.passportLibrary === undefined ? data : { ...data, passportLibrary }, warning }
  } catch {
    return { state: seed(), warning: 'Saved data could not be read. The demo has opened with sample records.' }
  }
}
const string = (value: unknown) => typeof value === 'string'
const list = (value: unknown) => Array.isArray(value) && value.every(string)
const numericOrNull = (value: unknown) => value === null || (typeof value === 'number' && Number.isFinite(value))
const validDate = (value: unknown) => typeof value === 'string' && Number.isFinite(Date.parse(value))
function validState(data: State) {
  return data?.schemaVersion === 1 && ['en', 'hi', 'mr'].includes(data.language) && ['worker', 'customer'].includes(data.role)
    && Array.isArray(data.workers) && data.workers.every(w => w && [w.id, w.name, w.city, w.trade, w.bio, w.workType].every(string)
      && list(w.skills) && numericOrNull(w.experienceYears) && numericOrNull(w.expectedWage)
      && ['available', 'busy', 'unknown'].includes(w.availability) && ['en', 'hi', 'mr'].includes(w.language)
      && typeof w.consent === 'boolean' && w.publicFields
      && [w.publicFields.experience, w.publicFields.bio, w.publicFields.portfolio].every(value => typeof value === 'boolean'))
    && data.workers.some(w => w.id === data.activeWorkerId)
    && Array.isArray(data.customers) && data.customers.every(c => c && [c.id, c.displayName, c.city].every(string))
    && data.customers.some(c => c.id === data.activeCustomerId)
    && Array.isArray(data.jobs) && data.jobs.every(j => j && [j.id, j.customerId, j.title, j.trade, j.city, j.description, j.duration, j.paymentTerms, j.safetyNotes].every(string)
      && list(j.requiredSkills) && numericOrNull(j.budgetMin) && numericOrNull(j.budgetMax) && ['open', 'hired', 'completed', 'closed'].includes(j.status))
    && Array.isArray(data.portfolios) && data.portfolios.every(p => p && [p.id, p.workerId, p.title, p.trade, p.description, p.before, p.after].every(string)
      && list(p.skills) && (p.projectDate === '' || validDate(p.projectDate)))
    && Array.isArray(data.applications) && data.applications.every(a => a && [a.id, a.jobId, a.workerId, a.createdAt].every(string)
      && validDate(a.updatedAt) && ['applied', 'withdrawn', 'shortlisted', 'hired', 'rejected'].includes(a.status))
    && Array.isArray(data.confirmations) && data.confirmations.every(c => c && [c.id, c.jobId, c.workerId, c.customerId, c.note].every(string) && validDate(c.confirmedAt))
}
export function persist(storage: StorageAccess, state: State) {
  storage.setItem(storageKey, JSON.stringify(state))
}
