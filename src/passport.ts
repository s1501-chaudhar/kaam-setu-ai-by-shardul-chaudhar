import { trades } from './domain'
import type { Availability, Portfolio, Worker } from './domain'

type Project = Pick<Portfolio, 'title' | 'description' | 'trade' | 'projectDate' | 'skills'>
export interface PassportSnapshot {
  format: 'kaam-setu-passport'
  version: 1
  exportedAt: string
  profile: Pick<Worker, 'name' | 'trade' | 'city' | 'skills' | 'availability'> &
    Partial<Pick<Worker, 'experienceYears' | 'bio'>>
  projects: Project[]
}
export interface SavedPassport { id: string; snapshot: PassportSnapshot }

export const passportFileLimit = 64 * 1024
export const passportProjectLimit = 10
export const passportLibraryLimit = 8

// Build a new object from the public allowlist. Never serialize a Worker or State.
export function createSnapshot(worker: Worker, portfolios: Portfolio[], consent: boolean, now = new Date().toISOString()): PassportSnapshot | null {
  if (!worker.consent || !consent) return null
  const { name, trade, city, availability, experienceYears, bio, publicFields } = worker
  return {
    format: 'kaam-setu-passport', version: 1, exportedAt: now,
    profile: {
      name, trade, city, availability, skills: [...worker.skills],
      ...(publicFields.experience ? { experienceYears } : {}),
      ...(publicFields.bio && bio.trim() ? { bio } : {}),
    },
    projects: visibleProjects(worker, portfolios).map(({ title, description, trade, projectDate, skills }) =>
      ({ title, description, trade, projectDate, skills: [...skills] })),
  }
}

function visibleProjects(worker: Worker, portfolios: Portfolio[]) {
  return worker.publicFields.portfolio ? portfolios.filter(item => item.workerId === worker.id).slice(0, passportProjectLimit) : []
}

const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const text = (value: unknown, max: number): value is string => typeof value === 'string' && value.length <= max && !!value.trim()
const skillArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.length <= 125 && value.every(skill => text(skill, 250)) &&
  value.reduce((length, skill) => length + skill.length, 0) <= 1000
const tradeName = (value: unknown): value is string => typeof value === 'string' && trades.includes(value)
const isoDate = (value: unknown): value is string => typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) &&
  new Date(value).toISOString().startsWith(value)
const isoTime = (value: unknown): value is string => typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value
const availabilityValue = (value: unknown): value is Availability =>
  value === 'available' || value === 'busy' || value === 'unknown'

export function readSnapshot(value: unknown): PassportSnapshot {
  if (!record(value) || value.format !== 'kaam-setu-passport' || value.version !== 1) {
    throw Error('Choose a KAAM-SETU passport JSON file exported in version 1.')
  }
  const { profile, projects, exportedAt } = value
  if (!record(profile) || !isoTime(exportedAt) || !Array.isArray(projects) || projects.length > passportProjectLimit) {
    throw Error('This passport is missing required data or exceeds the project limit.')
  }
  const { name, trade, city, skills, availability, experienceYears, bio } = profile
  if (!text(name, 80) || !tradeName(trade) || !text(city, 70) || !skillArray(skills) || !availabilityValue(availability)) {
    throw Error('This passport contains an invalid name, trade, city, skill list, or availability.')
  }
  if (experienceYears !== undefined && experienceYears !== null &&
      (typeof experienceYears !== 'number' || !Number.isFinite(experienceYears) || experienceYears < 0)) {
    throw Error('This passport contains invalid experience.')
  }
  if (bio !== undefined && !text(bio, 350)) throw Error('This passport contains an invalid bio.')
  return {
    format: 'kaam-setu-passport', version: 1, exportedAt,
    profile: { name, trade, city, skills: [...new Set(skills)], availability,
      ...(experienceYears !== undefined ? { experienceYears } : {}),
      ...(bio !== undefined ? { bio } : {}) },
    projects: projects.map((item: unknown) => {
      if (!record(item) || !text(item.title, 100) || !text(item.description, 650) || !tradeName(item.trade) ||
          !skillArray(item.skills) || (item.projectDate !== '' && !isoDate(item.projectDate))) {
        throw Error('This passport contains an invalid project entry.')
      }
      return { title: item.title, description: item.description, trade: item.trade, skills: [...new Set(item.skills)], projectDate: item.projectDate }
    }),
  }
}

export function parsePassportFile(source: string): PassportSnapshot {
  if (new TextEncoder().encode(source).length > passportFileLimit) throw Error('Choose a passport JSON file under 64 KiB.')
  let value: unknown
  try { value = JSON.parse(source) } catch { throw Error('This file is not valid JSON. Select an exported passport file.') }
  return readSnapshot(value)
}

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escape = (value: string) => value.replace(/[&<>"']/g, char => escapes[char])
function inlinePhoto(image: string, label: string, sampleImage: string) {
  if (image === '/work-sample.svg' && sampleImage) {
    return '<figure><img alt="Fictional kitchen illustration" src="' + escape(sampleImage) + '"><figcaption>Sample illustration</figcaption></figure>'
  }
  if (image.length > 120_000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(image)) return ''
  return '<figure><img alt="' + label + ' project photo" src="' + image + '"><figcaption>' + label + ' · Unverified image</figcaption></figure>'
}

export function renderPassportHtml(worker: Worker, portfolios: Portfolio[], consent: boolean, options: { now?: string; sampleSvg?: string } = {}) {
  const snapshot = createSnapshot(worker, portfolios, consent, options.now)
  if (!snapshot) return null
  const { profile, projects, exportedAt } = snapshot
  const entries = visibleProjects(worker, portfolios)
  const sampleImage = options.sampleSvg ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(options.sampleSvg) : ''
  function tags(skills: string[]) { return skills.length ? '<ul class="tags">' + skills.map(skill => '<li>' + escape(skill) + '</li>').join('') + '</ul>' : '' }
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>${escape(profile.name)} | KAAM-SETU Skill Passport</title>
<style>
  body{font:1rem/1.55 system-ui,sans-serif;background:#f8f7f2;color:#172b32;margin:0}
  main{max-width:52rem;margin:auto;padding:clamp(1rem,4vw,3rem);overflow-wrap:anywhere}
  section,article{background:#fffefb;border:1px solid #b8cbc0;border-radius:1rem;padding:1rem;margin:0 0 1rem}
  h1,h2,h3{line-height:1.2} h1{font-size:2rem} .brand{color:#126255;font-weight:700}
  .tags{display:flex;flex-wrap:wrap;gap:.4rem;list-style:none;padding:0}
  .tags li{background:#e7f2e9;padding:.25rem .5rem;border-radius:.3rem}
  .images{display:flex;flex-wrap:wrap;gap:1rem} figure{margin:0;max-width:20rem} img{max-width:100%;height:auto}
  @media print{body{background:#fff}main{max-width:none;padding:0}article{break-inside:avoid}img{max-height:9cm}}
</style></head><body><main>
<p class="brand">KAAM-SETU AI · Portable skill passport</p>
<section><h1>${escape(profile.name)}</h1><p>${escape(profile.trade)} · ${escape(profile.city)} · Availability ${escape(profile.availability)}</p>
<p>Claimed by worker · Snapshot created <time datetime="${escape(exportedAt)}">${escape(exportedAt.slice(0, 10))}</time></p>
${profile.experienceYears != null ? '<p>' + profile.experienceYears + ' years of self-reported experience</p>' : ''}
${profile.bio ? '<p>' + escape(profile.bio) + '</p>' : ''}${tags(profile.skills)}</section>
<h2>Work evidence</h2>
${projects.length ? projects.map((project, index) => `<article><h3>${escape(project.title)}</h3>
<p>${escape(project.trade)}${project.projectDate ? ' · ' + escape(project.projectDate) : ''} · Claimed by worker</p>
<p>${escape(project.description)}</p>${tags(project.skills)}
<div class="images">${inlinePhoto(entries[index].before, 'Before', sampleImage)}${inlinePhoto(entries[index].after, 'After', sampleImage)}</div>
</article>`).join('') : '<p>No projects were shared in this snapshot.</p>'}
<footer><p>Fictional demo snapshot. Images cannot establish skill, authorship, safety or quality. Open this file offline and use your browser’s Print command. Copies do not sync and cannot be revoked from another device.</p></footer>
</main></body></html>`
}
