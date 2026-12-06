import { MapPin, TriangleAlert } from 'lucide-react'
import { money } from './app'
import { assistance, trades } from './domain'
import type { JobDraft, Match } from './domain'

export function TradeSelect({ value, onChange, required, id, empty = 'Select a trade' }: { value: string; onChange: (s: string) => void; required?: boolean; id?: string; empty?: string }) {
  return <select id={id} required={required} value={value} onChange={e => onChange(e.target.value)}>
    <option value="">{empty}</option>{trades.map(trade => <option key={trade}>{trade}</option>)}
  </select>
}
export function JobFacts({ job }: { job: JobDraft }) {
  const budget = job.budgetMin !== null && job.budgetMax !== null
    ? money(job.budgetMin) + (job.budgetMin === job.budgetMax ? '' : ' – ' + money(job.budgetMax))
    : job.budgetMin !== null ? 'From ' + money(job.budgetMin) : job.budgetMax !== null ? 'Up to ' + money(job.budgetMax) : 'Budget unspecified'
  return <><p className="icon-text quiet"><MapPin size={16}/>{job.city} · {job.trade}</p>{job.description && <p>{job.description}</p>}
    <dl className="facts"><div><dt>Budget</dt><dd>{budget}</dd></div><div><dt>Duration</dt><dd>{job.duration || 'Unspecified'}</dd></div>
      <div><dt>Payment</dt><dd>{job.paymentTerms || 'Unspecified'}</dd></div>{job.safetyNotes && <div><dt>Safety terms</dt><dd>{job.safetyNotes}</dd></div>}</dl></>
}
export function FairWork({ job }: { job: JobDraft }) {
  const warnings = assistance.checkFairWork(job)
  return warnings.length > 0 && <div className="notice warn"><strong className="icon-text"><TriangleAlert size={17}/> Fair-work checks</strong>
    <ul>{warnings.map(warning => <li key={warning}>{warning}</li>)}</ul><small>For information only. Review terms with the other party.</small></div>
}
export function MatchDetails({ result }: { result: Match }) {
  if (result.blocked) return <p className="notice warn">Application unavailable. This potentially hazardous job requires the same trade. Production hiring would require qualification checks.</p>
  return <div className="match">
    <p><strong>{result.score}/100</strong> illustrative suitability</p>
    <p>{assistance.explainMatch(result).join(' · ')}</p>
    {result.missing.length > 0 && <p>Missing skills {result.missing.join(', ')}</p>}
    {result.incomplete && <p>Limited result. The job has no required skills.</p>}
    <details><summary>Score breakdown</summary><p>Skills {result.points.skills}/50 · Trade {result.points.trade}/20 · City {result.points.city}/15 · Availability {result.points.availability}/15</p></details>
  </div>
}
