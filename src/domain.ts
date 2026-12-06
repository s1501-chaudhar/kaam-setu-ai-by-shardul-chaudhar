import type { SavedPassport } from './passport'

export type Language = 'en' | 'hi' | 'mr'
export type Availability = 'available' | 'busy' | 'unknown'
export type Role = 'worker' | 'customer'
export interface WorkerDraft {
  name: string
  trade: string
  city: string
  skills: string[]
  experienceYears: number | null
  availability: Availability
  workType: string
  bio: string
  language: Language
  expectedWage: number | null
  consent: boolean
  publicFields: { experience: boolean; bio: boolean; portfolio: boolean }
}
export interface Worker extends WorkerDraft { id: string; createdAt: string; syntheticVerification?: boolean }
export interface PortfolioDraft {
  title: string
  trade: string
  description: string
  projectDate: string
  skills: string[]
  before: string
  after: string
}
export interface Portfolio extends PortfolioDraft { id: string; workerId: string; createdAt: string }
export interface JobDraft {
  title: string
  description: string
  trade: string
  requiredSkills: string[]
  city: string
  budgetMin: number | null
  budgetMax: number | null
  duration: string
  paymentTerms: string
  safetyNotes: string
}
export interface Job extends JobDraft {
  id: string
  customerId: string
  status: 'open' | 'hired' | 'completed' | 'closed'
  hiredWorkerId?: string
  createdAt: string
}
export type ApplicationStatus = 'applied' | 'shortlisted' | 'hired' | 'rejected' | 'withdrawn'
export interface Application {
  id: string
  jobId: string
  workerId: string
  status: ApplicationStatus
  createdAt: string
  updatedAt: string
}
export interface Confirmation {
  id: string
  jobId: string
  workerId: string
  customerId: string
  confirmedAt: string
  note: string
}
export interface State {
  schemaVersion: 1
  workers: Worker[]
  portfolios: Portfolio[]
  jobs: Job[]
  applications: Application[]
  confirmations: Confirmation[]
  passportLibrary?: SavedPassport[]
  customers: { id: string; displayName: string; city: string }[]
  activeWorkerId: string
  activeCustomerId: string
  role: Role
  language: Language
}
export const trades = ['Carpenter', 'Plumber', 'Electrician', 'Painter', 'Mason', 'Welder', 'Construction labourer', 'Furniture craftsperson']
const aliases: Record<string, string[]> = {
  Carpentry: ['carpenter', 'carpentry', 'बढ़ई', 'बढई', 'सुतार', 'सुतारकाम', 'सुतारकामाचा', 'सुतारकामासाठी'],
  Plumbing: ['plumber', 'plumbing', 'प्लंबर', 'नलसाजी'],
  'Electrical work': ['electrician', 'electrical work', 'electrical', 'इलेक्ट्रीशियन', 'वीज काम'],
  Painting: ['painting', 'painter', 'पेंटर', 'रंगकाम'],
  Masonry: ['masonry', 'mason', 'राजमिस्त्री', 'गवंडी'],
  Welding: ['welding', 'welder', 'वेल्डर', 'वेल्डिंग'],
  Construction: ['construction labourer', 'construction laborer', 'construction', 'बांधकाम', 'निर्माण'],
  'Furniture making': ['furniture craftsperson', 'furniture making', 'फर्निचर'],
  'Modular kitchen': ['modular kitchen', 'modular kitchens', 'मॉड्यूलर किचन'],
  'Pipe repair': ['pipe repair', 'pipe repairs', 'pipe fitting'],
  Wiring: ['wiring', 'वायरिंग'],
  Tiling: ['tiling', 'tiles', 'टाइल्स'],
  'Wall finishing': ['wall finishing', 'wall finish'],
  Fabrication: ['fabrication', 'फॅब्रिकेशन'],
}
const tradeSkills = Object.keys(aliases).slice(0, trades.length)
const cityAliases: Record<string, string[]> = {
  Nashik: ['nashik', 'nasik', 'नाशिक', 'नासिक'],
  Pune: ['pune', 'poona', 'पुणे', 'पुणा'],
  Mumbai: ['mumbai', 'bombay', 'मुंबई', 'मुम्बई'],
}
export const cities = Object.keys(cityAliases)
export const tidy = (s: string) => s.trim().replace(/\s+/g, ' ')
const normalized = (s: string) => tidy(s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' '))
const contains = (text: string, token: string) => (' ' + text + ' ').includes(' ' + normalized(token) + ' ')
export function normalizeSkill(skill: string): string {
  const key = normalized(skill)
  return Object.entries(aliases).find(([, values]) => values.some(value => normalized(value) === key))?.[0] ?? key
}
export function normalizeCity(city: string): string {
  return cities.find(label => cityAliases[label].some(value => normalized(value) === normalized(city))) ?? tidy(city)
}
export const skillList = (s: string) => [...new Set(s.split(/[,\n]/).map(normalizeSkill).filter(Boolean))]
const detectSkills = (s: string) => Object.keys(aliases).filter(k => aliases[k].some(alias => contains(normalized(s), alias)))
function detectTrade(skills: string[]) {
  const matches = trades.filter((_, i) => skills.includes(tradeSkills[i]))
  return matches.length === 1 ? matches[0] : ''
}
function detectCity(s: string) {
  const matches = cities.filter(city => cityAliases[city].some(alias => contains(normalized(s), alias)))
  return matches.length === 1 ? matches[0] : ''
}
const digits = (s: string) => s.normalize('NFKC').replace(/[०-९]/g, d => String(d.charCodeAt(0) - 2406))
export const emptyWorker = (language: Language = 'en'): WorkerDraft => ({
  name: '', trade: '', city: '', skills: [], experienceYears: null, availability: 'unknown',
  workType: '', bio: '', language, expectedWage: null, consent: false,
  publicFields: { experience: true, bio: false, portfolio: true },
})
export const emptyJob = (): JobDraft => ({
  title: '', description: '', trade: '', city: '', requiredSkills: [], budgetMin: null,
  budgetMax: null, duration: '', paymentTerms: '', safetyNotes: '',
})
export interface Extraction<T> { fields: Partial<T>; missing: string[]; reasons: string[] }
export function parseWorkerProfile(input: string, locale: Language = 'en'): Extraction<WorkerDraft> {
  const s = digits(input)
  const name = s.match(/\bmy name is\s+([\p{L}\p{M}][\p{L}\p{M} '\-]*?)(?=[.!\n,]|\s+and\b|$)/iu)?.[1]
    ?? s.match(/मेरा नाम\s+([\p{L}\p{M} ]+?)\s+है/u)?.[1]
    ?? s.match(/माझे नाव\s+([\p{L}\p{M} ]+?)\s+आहे/u)?.[1]
  const skills = detectSkills(s)
  const hasExperience = /\bexperience\b|अनुभव/iu.test(s)
  const years = hasExperience ? [...new Set([...s.matchAll(/(?:^|[^\d.-])(\d+(?:\.\d+)?)\s*(?:years?\b|साल|वर्ष)/giu)]
    .map(match => Number(match[1])))] : []
  const fields = { name: tidy(name ?? ''), trade: detectTrade(skills), city: detectCity(s), skills,
    experienceYears: years.length === 1 && Number.isFinite(years[0]) ? years[0] : null, language: locale }
  return { fields, missing: requiredMissing(fields), reasons: skills.length ? ['Skills came from recognised words in the text.'] : [] }
}
export function parseBudget(input: string): number | null {
  const match = digits(input).trim().match(/^(?:₹|rs\.?|inr)?\s*(\d[\d,]*(?:\.\d+)?)\s*(k|lakh|lac|लाख)?$/iu)
  if (!match) return null
  if (match[1].includes(',') && !/^(?:\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d+)?$/.test(match[1])) return null
  const unit = match[2]?.toLowerCase()
  const value = Number(match[1].replaceAll(',', '')) * (unit === 'k' ? 1000 : unit ? 100000 : 1)
  return Number.isFinite(value) ? value : null
}
export function parseJob(input: string, _locale: Language = 'en'): Extraction<JobDraft> {
  const s = digits(input)
  const requiredSkills = detectSkills(s)
  const trade = detectTrade(requiredSkills)
  const amount = '(?:₹|rs\\.?|inr)?\\s*\\d(?:[\\d,]*\\d)?(?:\\.\\d+)?(?:\\s*(?:lakh|lac|लाख|k\\b))?'
  const labelled = s.match(new RegExp('(?:budget|बजट|बजेट|अंदाजपत्रक)\\s*[:=]?\\s*(' + amount + ')(?:\\s*(?:–|—|-|to)\\s*(' + amount + '))?', 'iu'))
  const currency = s.match(new RegExp('(?:₹|rs\\.?\\s+|inr\\s+)' + amount, 'iu'))
  const upperUnit = labelled?.[2]?.match(/(k|lakh|lac|लाख)$/iu)?.[1]
  const lower = labelled?.[1]
  const first = parseBudget(lower && upperUnit && /^\d+(?:\.\d+)?$/.test(lower) ?
    lower + upperUnit : lower ?? currency?.[0] ?? '')
  const second = labelled?.[2] ? parseBudget(labelled[2]) : first
  const fields = { title: trade ? trade + ' needed' : '', description: input.trim(), trade, city: detectCity(s),
    requiredSkills, budgetMin: first, budgetMax: second,
    duration: s.match(/\b\d+\s*(?:days?\b|weeks?\b|months?\b|hours?\b|दिन|दिवस|आठवडे|महिने)/iu)?.[0] ?? '' }
  return { fields, missing: requiredMissing(fields), reasons: requiredSkills.length ? ['Required skills came from recognised words in the brief.'] : [] }
}
export function suggestPortfolioTags(item: { title: string; description: string; filename: string; trade: string }) {
  const tradeSkill = tradeSkills[trades.indexOf(item.trade)]
  return [...new Set([...(tradeSkill ? [tradeSkill] : []), ...detectSkills(item.title + ' ' + item.description + ' ' + item.filename)])]
}
function requiredMissing(fields: Record<string, unknown>) {
  return Object.keys(fields).filter(key => fields[key] === '' || fields[key] === null || (Array.isArray(fields[key]) && !fields[key].length))
}
export function checkFairWork(job: JobDraft) {
  const warnings: string[] = []
  if (job.budgetMin === null || job.budgetMax === null) warnings.push('Budget is missing or incomplete.')
  if (!job.paymentTerms.trim()) warnings.push('Payment schedule is missing.')
  if (!job.duration.trim()) warnings.push('Work duration is unclear.')
  if (hazardTradeConflict(job)) warnings.push('The trade and safety-critical skills conflict. Update the job before hiring.')
  if (hazardous(job) && !job.safetyNotes.trim()) warnings.push('Safety terms are missing for potentially hazardous work.')
  return warnings
}
const safetyTrades = new Map([
  ['Wiring', 'Electrician'], ['Electrical work', 'Electrician'],
  ['Welding', 'Welder'], ['Construction', 'Construction labourer'],
])
function safetySkillTrades(job: JobDraft) {
  return job.requiredSkills.flatMap(skill => safetyTrades.get(normalizeSkill(skill)) ?? [])
}
const hazardous = (job: JobDraft) => [...safetyTrades.values()].includes(job.trade) || safetySkillTrades(job).length > 0
const hazardTradeConflict = (job: JobDraft) => safetySkillTrades(job).some(trade => trade !== job.trade)
export const validNumber = (n: number | null) => n === null || (Number.isFinite(n) && n >= 0)
export function validateWorker(w: WorkerDraft) {
  if (!w.name.trim() || !trades.includes(w.trade) || !w.city.trim()) return 'Enter a name, trade and city.'
  if (!validNumber(w.experienceYears) || !validNumber(w.expectedWage)) return 'Experience and wage must be nonnegative numbers.'
  if (!['available', 'busy', 'unknown'].includes(w.availability)) return 'Select a valid availability.'
  return ''
}
export function validateJob(j: JobDraft) {
  if (!j.title.trim() || !trades.includes(j.trade) || !j.city.trim()) return 'Enter a title, trade and city.'
  if (!validNumber(j.budgetMin) || !validNumber(j.budgetMax)) return 'Budget must be nonnegative.'
  if (j.budgetMin !== null && j.budgetMax !== null && j.budgetMin > j.budgetMax) return 'Minimum budget must be at most the maximum.'
  return ''
}
export function match(worker: Worker, job: JobDraft) {
  const required = [...new Set(job.requiredSkills.map(normalizeSkill).filter(Boolean))]
  const skills = new Set(worker.skills.map(normalizeSkill))
  const matched = required.filter(skill => skills.has(skill))
  const missing = required.filter(skill => !skills.has(skill))
  const sameTrade = !!worker.trade && worker.trade === job.trade
  const compatible = sameTrade || (!hazardous(job) && ['Carpenter', 'Furniture craftsperson'].includes(worker.trade) && ['Carpenter', 'Furniture craftsperson'].includes(job.trade))
  const city = !!worker.city && !!job.city && normalized(normalizeCity(worker.city)) === normalized(normalizeCity(job.city))
  const skillCoverage = required.length ? matched.length / required.length : 0
  const points = { skills: Math.round(50 * skillCoverage), trade: sameTrade ? 20 : compatible ? 10 : 0,
    city: city ? 15 : 0, availability: worker.availability === 'available' ? 15 : 0 }
  return { worker, score: Object.values(points).reduce((a, b) => a + b, 0), skillCoverage, matched, missing, points,
    blocked: hazardTradeConflict(job) || (hazardous(job) && !sameTrade), incomplete: !required.length }
}
export type Match = ReturnType<typeof match>
export function explainMatch(result: Match) {
  return [
    result.matched.length ? 'Matches ' + result.matched.join(', ') : 'No required skill overlap',
    result.points.trade === 20 ? 'Same trade' : result.points.trade ? 'Related trade' : 'Different trade',
    result.points.city ? 'Same city' : 'Different or unknown city',
    result.worker.availability === 'unknown' ? 'Availability unknown' : result.worker.availability === 'busy' ? 'Currently busy' : 'Available',
  ]
}
export const rank = (workers: Worker[], job: JobDraft) => workers.map(worker => match(worker, job))
  .filter(result => !result.blocked).sort((a, b) => b.score - a.score || b.skillCoverage - a.skillCoverage || a.worker.id.localeCompare(b.worker.id))
export interface Assistance {
  parseWorkerProfile: typeof parseWorkerProfile
  parseJob: typeof parseJob
  suggestPortfolioTags: typeof suggestPortfolioTags
  explainMatch: typeof explainMatch
  checkFairWork: typeof checkFairWork
}
export const assistance: Assistance = { parseWorkerProfile, parseJob, suggestPortfolioTags, explainMatch, checkFairWork }
