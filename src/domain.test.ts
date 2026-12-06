import { describe, expect, it } from 'vitest'
import { checkFairWork, emptyJob, emptyWorker, match, normalizeSkill, parseBudget, parseJob, parseWorkerProfile, rank, suggestPortfolioTags, validateJob } from './domain'
import { persist, restore, seed, storageKey, update } from './state'

describe('rule-based extraction', () => {
  it('normalizes English, Hindi and Marathi skill aliases', () => {
    expect(['Carpenter', ' बढ़ई ', 'सुतार', 'CARPENTRY!'].map(normalizeSkill)).toEqual(Array(4).fill('Carpentry'))
    expect(normalizeSkill('modular kitchens')).toBe('Modular kitchen')
  })
  it.each([
    ['My name is Ramesh. I have 12 years of experience in carpentry. I live in Nashik and specialize in modular kitchens.', 'en', 'Ramesh', 12],
    ['मेरा नाम रमेश है। मुझे बढ़ई के काम का 12 साल का अनुभव है। मैं नाशिक में रहता हूँ।', 'hi', 'रमेश', 12],
    ['माझे नाव रमा आहे. मी नाशिक येथे सुतार आहे. मला ७ वर्ष अनुभव आहे.', 'mr', 'रमा', 7],
  ] as const)('extracts a worker profile from %s', (input, locale, name, experienceYears) => {
    expect(parseWorkerProfile(input, locale).fields).toMatchObject({ name, experienceYears, trade: 'Carpenter', city: 'Nashik', language: locale })
  })
  it('leaves missing and ambiguous facts unset', () => {
    expect(parseWorkerProfile('').missing).toEqual(expect.arrayContaining(['name', 'trade', 'city', 'experienceYears']))
    expect(parseWorkerProfile('Carpenter or plumber, Pune or Mumbai').fields).toMatchObject({ city: '', trade: '', name: '', experienceYears: null })
    expect(parseWorkerProfile('Carpenter with a 7 year warranty').fields.experienceYears).toBeNull()
    expect(parseJob('').fields).toMatchObject({ trade: '', city: '', budgetMin: null, duration: '' })
  })
  it.each([
    ['₹50,000', 50000], ['Rs 50000', 50000], ['50k', 50000], ['1.2 lakh', 120000],
    ['₹१,२०,०००', 120000], ['5,,000', null], ['-2k', null],
  ])('normalizes budget %s', (s, amount) => expect(parseBudget(s)).toBe(amount))
  it.each([
    ['Need a carpenter in Nashik for modular kitchen, budget ₹50,000, duration 7 days', 'en', '7 days'],
    ['नाशिक में बढ़ई चाहिए। बजट ₹५०,०००, अवधि ७ दिन।', 'hi', '7 दिन'],
    ['नाशिक येथे सुतार हवा. बजेट ५०k, कालावधी ७ दिवस.', 'mr', '7 दिवस'],
  ] as const)('extracts job terms from %s', (input, locale, duration) => {
    expect(parseJob(input, locale).fields).toMatchObject({ trade: 'Carpenter', city: 'Nashik', budgetMin: 50000, budgetMax: 50000, duration })
  })
  it('extracts a range and validates budget order', () => {
    const fields = parseJob('Plumber in Mumbai, budget 5k to 8k').fields
    expect(fields).toMatchObject({ budgetMin: 5000, budgetMax: 8000 })
    expect(validateJob({ ...emptyJob(), ...fields, budgetMin: 9000 })).toMatch(/maximum/i)
  })
  it('suggests tags from selected trade and filename', () => {
    expect(suggestPortfolioTags({ title: '', description: '', filename: 'modular_kitchen.png', trade: 'Carpenter' })).toEqual(['Carpentry', 'Modular kitchen'])
  })
})
describe('suitability and terms', () => {
  it('scores within range and sorts deterministically regardless of input order', () => {
    const { workers, jobs } = seed()
    expect(match(workers[0], jobs[0]).score).toBe(100)
    expect(rank(workers, jobs[0]).every(r => r.score >= 0 && r.score <= 100)).toBe(true)
    expect(rank(workers, jobs[0])).toEqual(rank([...workers].reverse(), jobs[0]))
    const duplicate = { ...workers[0], id: 'ZZ-1' }
    expect(rank([duplicate, workers[0]], jobs[0]).map(r => r.worker.id)).toEqual(['KS-001', 'ZZ-1'])
  })
  it('does not penalize a newcomer for having no evidence', () => {
    const { workers, jobs } = seed()
    const newcomer = { ...workers[5], availability: 'available' as const }
    expect(match(newcomer, jobs[0]).score).toBe(match(workers[0], jobs[0]).score)
  })
  it('flags incomplete skill lists and excludes incompatible hazardous matches', () => {
    const { workers, jobs } = seed()
    expect(match(workers[0], { ...jobs[0], requiredSkills: [] })).toMatchObject({ score: 50, incomplete: true })
    expect(rank(workers, jobs[3]).map(row => row.worker.id)).toEqual(['KS-002'])
  })
  it('distinguishes missing budget, duration, payment and safety terms', () => {
    const { jobs } = seed()
    expect(checkFairWork(jobs[3])).toHaveLength(4)
    expect(checkFairWork(jobs[0])).toEqual([])
    expect(checkFairWork({ ...jobs[3], safetyNotes: 'Site induction' })).toHaveLength(3)
    expect(checkFairWork({ ...jobs[0], budgetMax: null })).toEqual(['Budget is missing or incomplete.'])
  })
})
describe('local employment and persistence', () => {
  it('prevents duplicate applications and enforces hiring transitions', () => {
    const initial = seed()
    const id = initial.jobs[0].id
    expect(update(initial, { type: 'apply', id: 'job-4' })).toBe(initial)
    const applied = update(initial, { type: 'apply', id })
    const applicationId = applied.applications[0].id
    expect(update(applied, { type: 'apply', id })).toBe(applied)
    expect(update(applied, { type: 'hire', id, applicationId })).toBe(applied)
    const withdrawn = update(applied, { type: 'withdraw', id })
    expect(withdrawn.applications[0].status).toBe('withdrawn')
    const reapplied = update(withdrawn, { type: 'apply', id })
    expect(reapplied.applications).toHaveLength(1)
    const shortlisted = update(reapplied, { type: 'shortlist', id, applicationId })
    const hired = update(shortlisted, { type: 'hire', id, applicationId })
    expect(hired.jobs[0]).toMatchObject({ status: 'hired', hiredWorkerId: 'KS-001' })
    expect(hired.applications[0].status).toBe('hired')
    expect(update(hired, { type: 'withdraw', id })).toBe(hired)
    const completed = update(hired, { type: 'complete', id }, '2026-12-06T12:00:00Z')
    expect(completed.confirmations[0]).toMatchObject({ workerId: 'KS-001', jobId: id, customerId: 'studio', confirmedAt: '2026-12-06T12:00:00Z' })
    expect(update(completed, { type: 'complete', id })).toBe(completed)
  })
  it('recovers corrupt, unsupported and unavailable storage and restores changes', () => {
    const data = new Map<string, string>()
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value) } }
    expect(restore(storage).state).toEqual(seed())
    for (const raw of ['{bad', '{}', '{"schemaVersion":2}']) {
      data.set(storageKey, raw)
      expect(restore(storage)).toMatchObject({ state: seed(), warning: expect.any(String) })
      expect(restore(storage).warning).toBeTruthy()
    }
    expect(restore({ ...storage, getItem: () => { throw Error('Denied') } }).warning).toBeTruthy()
    const next = update(seed(), { type: 'worker', id: 'new', draft: { ...emptyWorker(), name: 'Demo', trade: 'Carpenter', city: 'Nasik' } })
    persist(storage, next)
    expect(restore(storage)).toEqual({ state: next, warning: '' })
    expect(next.workers.at(-1)).toMatchObject({ city: 'Nashik', consent: false })
    expect(update(next, { type: 'reset' })).toEqual(seed())
  })
})
