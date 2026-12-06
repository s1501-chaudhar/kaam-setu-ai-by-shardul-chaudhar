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
  Carpentry: ['carpenter', 'carpentry', 'बढ़ई', 'बढई', 'सुतार', 'सुतारकाम', 'सुतारकामाचा', 'सुतारकामासाठी', 'sutar', 'badhai'],
  Plumbing: ['plumber', 'plumbing', 'प्लंबर', 'नलसाजी', 'नळ दुरुस्ती', 'nal fitting'],
  'Electrical work': ['electrician', 'electrical work', 'electrical', 'इलेक्ट्रीशियन', 'वीज काम', 'bijli ka kaam', 'vij kaam'],
  Painting: ['painting', 'painter', 'पेंटर', 'रंगकाम', 'rangkam', 'rang kaam'],
  Masonry: ['masonry', 'mason', 'राजमिस्त्री', 'गवंडी', 'gavandi', 'raj mistri'],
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
  Nashik: ['nashik', 'nasik', 'नाशिक', 'नासिक', 'nashikmadhe', 'नाशिकमध्ये'],
  Pune: ['pune', 'poona', 'पुणे', 'पुणा', 'punyat', 'पुण्यात'],
  Mumbai: ['mumbai', 'bombay', 'मुंबई', 'मुम्बई', 'मुंबईत', 'mumbait'],
  Thane: ['thane', 'ठाणे', 'ठाण्यात', 'thaney'],
  Nagpur: ['nagpur', 'नागपूर', 'नागपुर', 'नागपुरात'],
  Kolhapur: ['kolhapur', 'कोल्हापूर', 'कोल्हापुरात'],
  Solapur: ['solapur', 'sholapur', 'सोलापूर', 'सोलापुरात'],
  'Navi Mumbai': ['navi mumbai', 'new mumbai', 'नवी मुंबई', 'नवी मुंबईत'],
  'Chhatrapati Sambhajinagar': ['chhatrapati sambhajinagar', 'aurangabad', 'छत्रपती संभाजीनगर', 'औरंगाबाद'],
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
function detectSkills(input: string) {
  const text = normalized(input)
  return Object.keys(aliases).filter(skill => aliases[skill].some(alias => contains(text, alias)))
}
function detectTrade(skills: string[]) {
  const matches = trades.filter((_, i) => skills.includes(tradeSkills[i]))
  return matches.length === 1 ? matches[0] : ''
}
function detectCity(s: string) {
  let remaining = normalized(s)
  const matches = new Set<string>()
  const tokens = Object.entries(cityAliases).flatMap(([city, list]) => list.map(alias => ({ city, alias: normalized(alias) })))
    .sort((a, b) => b.alias.length - a.alias.length)
  for (const { city, alias } of tokens) {
    if (!contains(remaining, alias)) continue
    matches.add(city)
    remaining = (' ' + remaining + ' ').replaceAll(' ' + alias + ' ', ' ').trim()
  }
  return matches.size === 1 ? [...matches][0] : ''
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
const numberWords = new Map<string, number>()
for (const [value, words] of [
  [0, 'zero|शून्य|shunya'], [1, 'one|एक|ek'], [2, 'two|दो|दोन|do|don'],
  [3, 'three|तीन|teen|tin'], [4, 'four|चार|chaar|char'], [5, 'five|पाँच|पांच|पाच|paanch|panch|paach'],
  [6, 'six|छह|सहा|chhah|saha'], [7, 'seven|सात|saat'], [8, 'eight|आठ|aath'],
  [9, 'nine|नौ|नऊ|nau'], [10, 'ten|दस|दहा|das|daha'], [11, 'eleven|ग्यारह|अकरा'],
  [12, 'twelve|बारह|बारा|barah|bara'], [13, 'thirteen'], [14, 'fourteen'], [15, 'fifteen|पंद्रह|पंधरा'],
  [16, 'sixteen'], [17, 'seventeen'], [18, 'eighteen'], [19, 'nineteen'], [20, 'twenty|बीस|वीस'],
] as const) for (const word of words.split('|')) numberWords.set(word, value)
const quantity = String.raw`(?:\d+(?:\.\d+)?|${[...numberWords.keys()].join('|')})`
const experienceUnits = 'years?|yrs?|साल|वर्ष(?:े)?|सालों|varsh|saal|varshe'
const unique = <T,>(values: T[]) => [...new Set(values)]
const toNumber = (word: string) => numberWords.get(word.toLowerCase()) ?? Number(word)
function readExperience(input: string) {
  const values: number[] = []
  for (const clause of input.split(/[!?।;\n]|\.(?!\d)/u)) {
    if (!/experience|अनुभव|anubhav/iu.test(clause)) continue
    if (new RegExp(String.raw`${quantity}\s*[-–]\s*${quantity}`, 'iu').test(clause)) return null
    const re = new RegExp(String.raw`(?:^|[^\p{L}\p{M}\p{N}.-])(${quantity})\s*(${experienceUnits})(?![\p{L}\p{M}])`, 'giu')
    for (const match of clause.matchAll(re)) {
      const before = clause.slice(0, match.index).trim()
      if (/(?:\bnot|\bnever|less than|more than|at least|नहीं|कमी|जास्त)$/iu.test(before)) return null
      values.push(toNumber(match[1]))
    }
  }
  const candidates = unique(values)
  return candidates.length === 1 && Number.isFinite(candidates[0]) ? candidates[0] : null
}
function readAvailability(input: string): Availability {
  const text = normalized(input)
  const busy = ['not available', 'currently busy', 'busy', 'unavailable', 'उपलब्ध नहीं', 'उपलब्ध नाही', 'व्यस्त', 'available nahi', 'available nahin', 'upalabdh nahi']
  const hasBusy = busy.some(phrase => contains(text, phrase))
  const positiveText = busy.reduce((value, phrase) => (' ' + value + ' ').replaceAll(' ' + normalized(phrase) + ' ', ' ').trim(), text)
  const available = ['available', 'उपलब्ध', 'upalabdh'].some(phrase => contains(positiveText, phrase))
  if (available && /available (?:next|from|tomorrow|after)|उपलब्ध (?:कल|उद्या|पासून)/iu.test(positiveText)) return 'unknown'
  return hasBusy === available ? 'unknown' : available ? 'available' : 'busy'
}
export function parseWorkerProfile(input: string, locale: Language = 'en'): Extraction<WorkerDraft> {
  const s = digits(input)
  const names = [
    /\bmy name is\s+([\p{L}\p{M}][\p{L}\p{M} '\-]*?)(?=[.!।\n,;]|\s+and\b|$)/giu,
    /मेरा नाम\s+([\p{L}\p{M} ]+?)\s+है/gu,
    /माझे नाव\s+([\p{L}\p{M} ]+?)\s+आहे/gu,
    /\b(?:mera naam|majhe naav|maze nav)\s+([\p{L}\p{M} '\-]+?)\s+(?:hai|aahe|ahe)\b/giu,
  ]
  const candidates = unique(names.flatMap(pattern => [...s.matchAll(pattern)].map(match => tidy(match[1]))))
  const skills = detectSkills(s)
  const fields = { name: candidates.length === 1 ? candidates[0] : '', trade: detectTrade(skills), city: detectCity(s), skills,
    experienceYears: readExperience(s), language: locale, availability: readAvailability(s) }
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
function readDuration(input: string) {
  const withIdioms = input.replace(/\b(?:a couple of weeks|a fortnight)\b/giu, '2 weeks')
  const unit = 'days?|weeks?|months?|hours?|दिन|दिवस|आठवडे|सप्ताह|हफ्ते|महिने|महीने|din|divas|hafte'
  const re = new RegExp(String.raw`(?:^|[^\p{L}\p{M}\p{N}.-])(${quantity})\s*(${unit})(?![\p{L}\p{M}])`, 'giu')
  if (new RegExp(String.raw`${quantity}\s*(?:[-–]|to)\s*${quantity}\s*(?:${unit})(?![\p{L}\p{M}])`, 'iu').test(withIdioms)) return ''
  const values = unique([...withIdioms.matchAll(re)].map(match => toNumber(match[1]) + ' ' + match[2].toLowerCase()))
  return values.length === 1 ? values[0] : ''
}
function readJobBudget(input: string): [number | null, number | null] {
  const amount = String.raw`(?:₹|rs\.?|inr)?\s*\d(?:[\d,]*\d)?(?:\.\d+)?(?:\s*(?:lakh|lac|लाख|k\b))?`
  const labels = [...input.matchAll(/(?:\bbudget\b|बजट|बजेट|अंदाजपत्रक)\s*[:=]?\s*/giu)]
  const candidates: [number | null, number | null][] = []
  for (const label of labels) {
    const range = input.slice(label.index + label[0].length).match(new RegExp(String.raw`^(${amount})(?:\s*(?:–|—|-|to)\s*(${amount}))?`, 'iu'))
    if (!range) return [null, null]
    const [, lower, upper] = range
    const suffix = upper?.match(/(k|lakh|lac|लाख)$/iu)?.[1]
    const first = parseBudget(suffix && /^\d+(?:\.\d+)?$/.test(lower) ? lower + suffix : lower)
    const second = upper ? parseBudget(upper) : first
    if (first === null || second === null || first > second) return [null, null]
    candidates.push([first, second])
  }
  if (!labels.length) {
    for (const match of input.matchAll(new RegExp(String.raw`(?:^|[^-\d])((?:₹|rs\.?\s+|inr\s+)${amount})`, 'giu'))) {
      const value = parseBudget(match[1])
      candidates.push([value, value])
    }
  }
  const [first] = candidates
  return first && candidates.every(value => value[0] === first[0] && value[1] === first[1]) ? first : [null, null]
}
export function parseJob(input: string, _locale: Language = 'en'): Extraction<JobDraft> {
  const s = digits(input)
  const requiredSkills = detectSkills(s)
  const trade = detectTrade(requiredSkills)
  const [budgetMin, budgetMax] = readJobBudget(s)
  const fields = { title: trade ? trade + ' needed' : '', description: input.trim(), trade, city: detectCity(s),
    requiredSkills, budgetMin, budgetMax, duration: readDuration(s) }
  return { fields, missing: requiredMissing(fields), reasons: requiredSkills.length ? ['Required skills came from recognised words in the brief. Review them against the work described.'] : [] }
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
  if (!job.requiredSkills.some(skill => normalizeSkill(skill))) warnings.push('Add the skills required for this work.')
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
  return { worker, relevant: compatible || matched.length > 0, score: Object.values(points).reduce((a, b) => a + b, 0), skillCoverage, matched, missing, points,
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
  .filter(result => !result.blocked).sort((a, b) => Number(b.relevant) - Number(a.relevant) || b.score - a.score || b.skillCoverage - a.skillCoverage || a.worker.id.localeCompare(b.worker.id))
export interface Assistance {
  parseWorkerProfile: typeof parseWorkerProfile
  parseJob: typeof parseJob
  suggestPortfolioTags: typeof suggestPortfolioTags
  explainMatch: typeof explainMatch
  checkFairWork: typeof checkFairWork
}
export const assistance: Assistance = { parseWorkerProfile, parseJob, suggestPortfolioTags, explainMatch, checkFairWork }
