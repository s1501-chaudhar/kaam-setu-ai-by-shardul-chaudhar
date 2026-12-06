import { describe, expect, test } from 'vitest'
import { checkFairWork, match, parseJob, parseWorkerProfile, rank } from './domain'
import type { Language } from './domain'
import { createSnapshot, parsePassportFile, renderPassportHtml } from './passport'
import { restore, seed, storageKey, update } from './state'

const timestamp = '2026-12-06T00:00:00.000Z'
const state = seed()
const [carpenter, electrician, plumber, , , newcomer, busy] = state.workers
const [kitchen, , , wiring] = state.jobs
const profile = (text: string, language: Language) => {
  const { name, trade, city, experienceYears, skills } = parseWorkerProfile(text, language).fields
  return { name, trade, city, experienceYears, skills }
}
const brief = (text: string, language: Language) => {
  const { trade, city, requiredSkills, budgetMin, budgetMax, duration } = parseJob(text, language).fields
  return { trade, city, requiredSkills, budgetMin, budgetMax, duration }
}
const rejected = (text: string) => {
  try { parsePassportFile(text); return false } catch { return true }
}
const hidden = { ...carpenter, expectedWage: 91827, bio: 'PRIVATE_MARKER', publicFields: { experience: false, bio: false, portfolio: false } }
const snapshot = createSnapshot(carpenter, state.portfolios, true, timestamp)!
const inconsistent = { ...wiring, trade: 'Carpenter' }
const fixture = (id: string, category: string, input: string, expected: unknown, run: () => unknown, tier = 'supported') =>
  ({ id, category, input, expected, run, tier })

const cases = [
  fixture('P01', 'Profile extraction', 'My name is Nita. I have 12 years of experience in carpentry and modular kitchens in Nashik.',
    { name: 'Nita', trade: 'Carpenter', city: 'Nashik', experienceYears: 12, skills: ['Carpentry', 'Modular kitchen'] },
    () => profile('My name is Nita. I have 12 years of experience in carpentry and modular kitchens in Nashik.', 'en')),
  fixture('P02', 'Profile extraction', 'मेरा नाम नितिन है। मुझे बढ़ई के काम का १२ साल का अनुभव है। मैं नाशिक में रहता हूँ।',
    { name: 'नितिन', trade: 'Carpenter', city: 'Nashik', experienceYears: 12, skills: ['Carpentry'] },
    () => profile('मेरा नाम नितिन है। मुझे बढ़ई के काम का १२ साल का अनुभव है। मैं नाशिक में रहता हूँ।', 'hi')),
  fixture('P03', 'Profile extraction', 'माझे नाव रमा आहे. पुणे येथे सुतारकामाचा ७ वर्ष अनुभव आहे.',
    { name: 'रमा', trade: 'Carpenter', city: 'Pune', experienceYears: 7, skills: ['Carpentry'] },
    () => profile('माझे नाव रमा आहे. पुणे येथे सुतारकामाचा ७ वर्ष अनुभव आहे.', 'mr')),
  fixture('P04', 'Profile extraction', 'Carpenter or plumber, Pune or Mumbai',
    { name: '', trade: '', city: '', experienceYears: null, skills: ['Carpentry', 'Plumbing'] },
    () => profile('Carpenter or plumber, Pune or Mumbai', 'en')),
  fixture('P05', 'Profile extraction', 'My name is Zoya. I have five years of plumbing experience in Mumbai.',
    { name: 'Zoya', trade: 'Plumber', city: 'Mumbai', experienceYears: 5, skills: ['Plumbing'] },
    () => profile('My name is Zoya. I have five years of plumbing experience in Mumbai.', 'en'), 'exploratory'),
  fixture('P06', 'Profile extraction', 'My name is Arun. I am a painter in Thane.',
    { name: 'Arun', trade: 'Painter', city: 'Thane', experienceYears: null, skills: ['Painting'] },
    () => profile('My name is Arun. I am a painter in Thane.', 'en'), 'exploratory'),
  fixture('J01', 'Job extraction', 'Need a carpenter in Nashik for modular kitchen, budget ₹50,000, duration 7 days.',
    { trade: 'Carpenter', city: 'Nashik', requiredSkills: ['Carpentry', 'Modular kitchen'], budgetMin: 50000, budgetMax: 50000, duration: '7 days' },
    () => brief('Need a carpenter in Nashik for modular kitchen, budget ₹50,000, duration 7 days.', 'en')),
  fixture('J02', 'Job extraction', 'मुंबई में प्लंबर चाहिए। बजट ₹५,८००, अवधि २ दिन।',
    { trade: 'Plumber', city: 'Mumbai', requiredSkills: ['Plumbing'], budgetMin: 5800, budgetMax: 5800, duration: '2 दिन' },
    () => brief('मुंबई में प्लंबर चाहिए। बजट ₹५,८००, अवधि २ दिन।', 'hi')),
  fixture('J03', 'Job extraction', 'पुणे येथे गवंडी हवा. बजेट १.२ लाख, कालावधी ७ दिवस.',
    { trade: 'Mason', city: 'Pune', requiredSkills: ['Masonry'], budgetMin: 120000, budgetMax: 120000, duration: '7 दिवस' },
    () => brief('पुणे येथे गवंडी हवा. बजेट १.२ लाख, कालावधी ७ दिवस.', 'mr')),
  fixture('J04', 'Job extraction', 'Plumber in Mumbai for pipe repairs',
    { trade: 'Plumber', city: 'Mumbai', requiredSkills: ['Plumbing', 'Pipe repair'], budgetMin: null, budgetMax: null, duration: '' },
    () => brief('Plumber in Mumbai for pipe repairs', 'en')),
  fixture('J05', 'Job extraction', 'Welder in Pune, budget 2–3 lakh, duration 2 weeks',
    { trade: 'Welder', city: 'Pune', requiredSkills: ['Welding'], budgetMin: 200000, budgetMax: 300000, duration: '2 weeks' },
    () => brief('Welder in Pune, budget 2–3 lakh, duration 2 weeks', 'en')),
  fixture('J06', 'Job extraction', 'Electrician in Pune, around a fortnight, payment to be discussed.',
    { trade: 'Electrician', city: 'Pune', requiredSkills: ['Electrical work'], budgetMin: null, budgetMax: null, duration: '2 weeks' },
    () => brief('Electrician in Pune, around a fortnight, payment to be discussed.', 'en'), 'exploratory'),
  fixture('M01', 'Worker matching', 'Exact skill overlap, trade and city plus available', { skills: 50, trade: 20, city: 15, availability: 15 },
    () => match(carpenter, kitchen).points),
  fixture('M02', 'Worker matching', 'Reverse input seed order; kitchen top three', ['KS-001', 'KS-006', 'KS-010'],
    () => rank([...state.workers].reverse(), kitchen).slice(0, 3).map(entry => entry.worker.id)),
  fixture('M03', 'Worker matching', 'Busy carpenter from Mumbai, one required skill missing', { score: 45, missing: ['Modular kitchen'] },
    () => { const { score, missing } = match(busy, kitchen); return { score, missing } }),
  fixture('M04', 'Worker matching', 'Duplicate skill aliases are counted once', 100,
    () => match(carpenter, { ...kitchen, requiredSkills: ['बढ़ई', 'Carpentry', 'Modular kitchens'] }).score),
  fixture('F01', 'Newcomer fairness', 'Same availability and relevant fields as established carpenter, no project or experience', [100, 100],
    () => [match({ ...newcomer, availability: 'available' }, kitchen).score, match(carpenter, kitchen).score]),
  fixture('F02', 'Newcomer fairness', 'Remove all evidence and change name and synthetic verification on an otherwise equivalent profile', [100, 100],
    () => [match(carpenter, kitchen).score, match({ ...carpenter, name: 'Demo Other', syntheticVerification: true, experienceYears: null }, kitchen).score]),
  fixture('S01', 'Safety restrictions', 'Wiring job ranks only the electrician', ['KS-002'],
    () => rank([carpenter, electrician, plumber], wiring).map(entry => entry.worker.id)),
  fixture('S02', 'Safety restrictions', 'Carpenter posting with wiring requirements blocks both mismatched candidates', [true, true, 0],
    () => [match(carpenter, inconsistent).blocked, match(electrician, inconsistent).blocked, rank(state.workers, inconsistent).length]),
  fixture('S03', 'Safety restrictions', 'Missing budget, payment, duration and safety notes on wiring', { count: 4, safety: true },
    () => { const warnings = checkFairWork(wiring); return { count: warnings.length, safety: warnings.some(warning => /Safety/.test(warning)) } }),
  fixture('S04', 'Safety restrictions', 'Store rejects direct application by the wrong trade', 0,
    () => update(state, { type: 'apply', id: wiring.id }).applications.length),
  fixture('V01', 'Passport privacy', 'Require public visibility and separate file consent', [null, null, null],
    () => [createSnapshot({ ...carpenter, consent: false }, state.portfolios, true), createSnapshot(carpenter, state.portfolios, false), renderPassportHtml(carpenter, state.portfolios, false)]),
  fixture('V02', 'Passport privacy', 'Hide wage, bio, experience, projects and internal worker ID', { privateFields: [], projects: [], htmlLeak: false },
    () => { const result = createSnapshot(hidden, state.portfolios, true, timestamp)!; return {
      privateFields: ['id', 'bio', 'experienceYears', 'expectedWage'].filter(key => Object.hasOwn(result.profile, key)), projects: result.projects,
      htmlLeak: /PRIVATE_MARKER|91827|KS-001|Modular kitchen installation/.test(renderPassportHtml(hidden, state.portfolios, true) ?? ''),
    } }),
  fixture('V03', 'Passport privacy', 'JSON round trip keeps public projects and strips active-photo, hidden and verification metadata',
    { name: 'Ramesh', count: 1, extraFields: [] },
    () => {
      const copy = parsePassportFile(JSON.stringify({
        ...snapshot, verified: true,
        profile: { ...snapshot.profile, expectedWage: 200 },
        projects: [{ ...snapshot.projects[0], after: 'https://example.test/one.jpg' }],
      }))
      return { name: copy.profile.name, count: copy.projects.length,
        extraFields: [Object.keys(copy), Object.keys(copy.profile), Object.keys(copy.projects[0])].flat()
          .filter(key => ['verified', 'after', 'expectedWage'].includes(key)) }
    }),
  fixture('V04', 'Passport privacy', 'Malformed JSON, invalid dates, oversized payload and wrong schema version are rejected', [true, true, true, true],
    () => ['{invalid', JSON.stringify({ ...snapshot, exportedAt: '2026-02-30T00:00:00.000Z' }),
      ' '.repeat(65537), JSON.stringify({ ...snapshot, version: 2 })].map(rejected)),
  fixture('V05', 'Passport privacy', 'Markup in a shared HTML field stays inert; remote photos are excluded', { escaped: true, activeMarkup: false, remotePhoto: false, csp: true },
    () => {
      const html = renderPassportHtml({ ...carpenter, name: '<img src=x onerror=alert(1)>' },
        [{ ...state.portfolios[0], after: 'https://example.test/remote.jpg' }], true) ?? ''
      return { escaped: html.includes('&lt;img'), activeMarkup: html.includes('<img src=x'), remotePhoto: html.includes('https://example.test'), csp: html.includes("default-src 'none'") }
    }),
  fixture('V06', 'Passport privacy', 'Saving a copy cannot create a worker, application or confirmation', { library: 1, workers: 10, applications: 0, confirmations: 0 },
    () => { const next = update(state, { type: 'savePassport', id: 'copy', snapshot }); return {
      library: next.passportLibrary?.length, workers: next.workers.length, applications: next.applications.length, confirmations: next.confirmations.length,
    } }),
  fixture('V07', 'Passport privacy', 'Invalid saved snapshot does not erase an existing worker roster', { copies: 0, workers: 10, warning: true },
    () => { const result = restore({ getItem: key => key === storageKey ? JSON.stringify({ ...state, passportLibrary: [{ id: 'bad', snapshot: {} }] }) : null, setItem: () => {} }); return {
      copies: result.state.passportLibrary?.length, workers: result.state.workers.length, warning: !!result.warning,
    } }),
  fixture('V08', 'Passport privacy', 'Saved snapshot removal releases a library slot', 0,
    () => update(update(state, { type: 'savePassport', id: 'copy', snapshot }), { type: 'removePassport', id: 'copy' }).passportLibrary?.length),
  fixture('H01', 'Profile extraction', 'Mera naam Kavita hai. Pune mein bijli ka kaam. chaar saal ka anubhav. Available nahi.',
    { name: 'Kavita', trade: 'Electrician', city: 'Pune', experienceYears: 4, skills: ['Electrical work'], availability: 'busy' },
    () => {
      const input = 'Mera naam Kavita hai. Pune mein bijli ka kaam. chaar saal ka anubhav. Available nahi.'
      return { ...profile(input, 'hi'), availability: parseWorkerProfile(input, 'hi').fields.availability }
    }, 'holdout'),
  fixture('H02', 'Profile extraction', 'Majhe naav Sujata aahe. Kolhapur madhye gavandi. don varshe anubhav.',
    { name: 'Sujata', trade: 'Mason', city: 'Kolhapur', experienceYears: 2, skills: ['Masonry'] },
    () => profile('Majhe naav Sujata aahe. Kolhapur madhye gavandi. don varshe anubhav.', 'mr'), 'holdout'),
  fixture('H03', 'Profile extraction', 'Conflicting experience and availability stay unresolved',
    { years: null, availability: 'unknown' }, () => {
      const fields = parseWorkerProfile('5 years of experience. 7 years of experience. Currently busy, also available.').fields
      return { years: fields.experienceYears, availability: fields.availability }
    }, 'holdout'),
  fixture('H04', 'Profile extraction', 'Unsupported city (Satara) left for review', '',
    () => profile('Painter in Satara', 'en').city, 'holdout'),
  fixture('H05', 'Job extraction', 'Plumber in Navi Mumbai for three days, budget Rs 6,000.',
    { trade: 'Plumber', city: 'Navi Mumbai', requiredSkills: ['Plumbing'], budgetMin: 6000, budgetMax: 6000, duration: '3 days' },
    () => brief('Plumber in Navi Mumbai for three days, budget Rs 6,000.', 'en'), 'holdout'),
  fixture('H06', 'Job extraction', 'Conflicting budget clauses and duration range', [null, null, ''],
    () => { const job = brief('Painter, budget ₹7,000; budget ₹9,000; 3–4 days.', 'en'); return [job.budgetMin, job.budgetMax, job.duration] }, 'holdout'),
  fixture('H07', 'Job extraction', 'Negative budget must not extract positive currency fallback', [null, null],
    () => { const job = brief('Welder, budget -₹5,000', 'en'); return [job.budgetMin, job.budgetMax] }, 'holdout'),
  fixture('H08', 'Job extraction', 'पुण्यात रंगकाम, बजेट १२k, तीन दिवस',
    { trade: 'Painter', city: 'Pune', requiredSkills: ['Painting'], budgetMin: 12000, budgetMax: 12000, duration: '3 दिवस' },
    () => brief('पुण्यात रंगकाम, बजेट १२k, तीन दिवस', 'mr'), 'holdout'),
  fixture('H09', 'Worker matching', 'Relevant worker with no skill listed outranks unrelated local available worker', ['KS-001', 'KS-003'],
    () => rank([{ ...plumber, city: kitchen.city }, { ...carpenter, city: 'Nagpur', skills: [], availability: 'unknown' }], kitchen)
      .map(result => result.worker.id), 'holdout'),
  fixture('H10', 'Passport privacy', 'Revoking live profile visibility blocks later HTML and JSON exports but does not rewrite an existing file',
    [null, null, 'Ramesh'], () => {
      const next = update(state, { type: 'worker', id: carpenter.id, draft: { ...carpenter, consent: false } })
      return [createSnapshot(next.workers[0], next.portfolios, true), renderPassportHtml(next.workers[0], next.portfolios, true), snapshot.profile.name]
    }, 'holdout'),
  fixture('H11', 'Storage and validation', 'Corrupt mixed-type job skill list recovers instead of crashing recommendation',
    [true, true], () => {
      const bad = { ...state, jobs: [{ ...kitchen, requiredSkills: [null] }] }
      const result = restore({ getItem: () => JSON.stringify(bad), setItem: () => {} })
      return [!!result.warning, result.state.jobs[0].requiredSkills.every(skill => typeof skill === 'string')]
    }, 'holdout'),
  fixture('H12', 'Storage and validation', 'Passport library rejects image-only data, wrong format and nonfinite experience values',
    [true, true, true], () => [
      rejected(JSON.stringify({ after: 'data:image/jpeg;base64,AAAA' })),
      rejected(JSON.stringify({ ...snapshot, format: 'other' })),
      rejected(JSON.stringify({ ...snapshot, profile: { ...snapshot.profile, experienceYears: -2 } })),
    ], 'holdout'),
  fixture('H13', 'Profile extraction', 'My name is Amir. I have twenty-five years of experience in plumbing in Nagpur.',
    25, () => profile('My name is Amir. I have twenty-five years of experience in plumbing in Nagpur.', 'en').experienceYears, 'exploratory'),
  fixture('H14', 'Job extraction', 'Painter in Thane. Budget around twelve thousand rupees.', 12000,
    () => brief('Painter in Thane. Budget around twelve thousand rupees.', 'en').budgetMin, 'exploratory'),
]

const results = cases.map(({ run, ...item }) => {
  const observed = run()
  const passed = JSON.stringify(observed) === JSON.stringify(item.expected)
  const knownGaps: Record<string, string> = {
    H13: 'The curated experience lexicon does not compose hyphenated numbers.',
    H14: 'Budget parsing supports numeric amounts and suffixes, with manual review for word amounts.',
  }
  return { ...item, observed, passed, ...(!passed ? { failure: knownGaps[item.id] ?? 'Observed output differs from the labeled fixture.' } : {}) }
})

describe('KAAM-SETU benchmark', () => {
  for (const item of results.filter(item => item.tier !== 'exploratory')) {
    test(item.id + ' ' + item.input, () => expect(item.observed).toEqual(item.expected))
  }
  test('reports supported and exploratory observations', () => {
    const report = { total: results.length, passed: results.filter(item => item.passed).length, cases: results }
    console.log('KAAM_BENCHMARK_RESULT ' + JSON.stringify(report))
    expect(results.some(item => item.tier === 'exploratory')).toBe(true)
  })
})
