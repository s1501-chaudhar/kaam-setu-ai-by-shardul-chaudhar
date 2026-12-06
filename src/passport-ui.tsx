import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Printer } from 'lucide-react'
import { Confirm, Empty, Field, formatDate, PageHead, useStore } from './app'
import type { Portfolio, Worker } from './domain'
import { createSnapshot, parsePassportFile, passportFileLimit, passportLibraryLimit, passportProjectLimit, renderPassportHtml } from './passport'
import type { PassportSnapshot } from './passport'
import { newId } from './state'
import sampleSvg from './assets/work-sample.svg?raw'

function download(source: string, type: string, filename: string) {
  const anchor = document.createElement('a')
  const url = URL.createObjectURL(new Blob([source], { type }))
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  try { anchor.click() }
  finally {
    anchor.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}

export function PassportExports({ worker, portfolios }: { worker: Worker; portfolios: Portfolio[] }) {
  const [consent, setConsent] = useState(false)
  const consentInput = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  function exportFile(format: 'html' | 'json') {
    setStatus('')
    setError('')
    try {
      const filename = 'kaam-setu-passport.' + format
      if (format === 'json') {
        const snapshot = createSnapshot(worker, portfolios, consent)
        if (!snapshot) return
        const source = JSON.stringify(snapshot, null, 2)
        parsePassportFile(source)
        download(source, 'application/json', filename)
      } else {
        const source = renderPassportHtml(worker, portfolios, consent, { sampleSvg })
        if (!source) return
        download(source, 'text/html;charset=utf-8', filename)
      }
      setConsent(false)
      consentInput.current?.focus()
      setStatus('Download requested. Check your browser’s downloads.')
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'The passport could not be downloaded.')
    }
  }
  return <section className="card pad section no-print" aria-labelledby="export-title">
    <h2 id="export-title">Take your passport with you</h2>
    <p>HTML opens offline and includes shared work images. JSON can be opened in the passport library on another device and contains text only.</p>
    <p className="quiet">Both formats include your public name, trade, city, skills and availability, plus the experience, bio and first {passportProjectLimit} projects that your profile settings allow. Hiring confirmations and verification labels stay in this demo.</p>
    <p className="quiet">Files are snapshots. They can be copied, do not sync and cannot be recalled after sharing.</p>
    <label className="check"><input ref={consentInput} type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)}/> I agree to export the public fields listed above.</label>
    <div className="actions">
      <button className="button" disabled={!consent} onClick={() => exportFile('html')}><Download size={17}/> Download HTML</button>
      <button className="button secondary" disabled={!consent} onClick={() => exportFile('json')}><Download size={17}/> Export JSON</button>
      <Link className="button secondary" to="/passports/import">Import a JSON passport</Link>
    </div>
    {error && <p role="alert" className="error">{error}</p>}
    <div role="status">{status}</div>
  </section>
}

function SnapshotCard({ snapshot }: { snapshot: PassportSnapshot }) {
  const { profile, projects, exportedAt } = snapshot
  return <article className="card pad snapshot">
    <span className="badge amber">Imported snapshot · unverified</span>
    <h3>{profile.name}</h3>
    <p>{profile.trade} · {profile.city} · Availability {profile.availability}</p>
    <p className="quiet">Exported {formatDate(exportedAt)}</p>
    {profile.experienceYears != null && <p>{profile.experienceYears} years of self-reported experience</p>}
    {profile.bio && <p>{profile.bio}</p>}
    {!!profile.skills.length && <p><strong>Skills</strong> {profile.skills.join(', ')}</p>}
    {projects.length ? <div><h4>Claimed projects</h4><ul>{projects.map((project, index) =>
      <li key={index}><strong>{project.title}</strong> · {project.trade}{project.projectDate && ' · ' + formatDate(project.projectDate)}
        <p>{project.description}</p>{!!project.skills.length && <p className="quiet">{project.skills.join(', ')}</p>}</li>)}</ul>
    </div> : <p>No shared projects in this snapshot.</p>}
  </article>
}

export function PassportLibrary() {
  const { state, dispatch } = useStore()
  const library = state.passportLibrary ?? []
  const [preview, setPreview] = useState<PassportSnapshot | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)
  const full = library.length >= passportLibraryLimit

  async function read(file: File) {
    setPreview(null)
    setError('')
    setStatus('')
    setLoading(true)
    try {
      if (file.size > passportFileLimit) throw Error('Choose a passport JSON file under 64 KiB.')
      if (!file.name.toLowerCase().endsWith('.json')) throw Error('Choose an exported .json passport file.')
      setPreview(parsePassportFile(await file.text()))
      setStatus('Passport ready for review. It has not been saved.')
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'The file could not be opened.')
    } finally { setLoading(false) }
  }

  return <>
    <PageHead eyebrow="PASSPORT LIBRARY" title="Import a skill passport" text="Review a shared JSON file before deciding whether to keep it in this browser.">
      <Link className="button secondary no-print" to="/worker/passport">Back to my passport</Link>
    </PageHead>
    <section className="card pad form-card no-print">
      <h2>Open a JSON passport</h2>
      <p>Choose a KAAM-SETU JSON file up to 64 KiB. Imports are unverified and read-only. Saving keeps a copy in this browser outside search and hiring.</p>
      <Field label="Passport JSON file"><input ref={fileInput} type="file" accept=".json,application/json" disabled={loading} onChange={event => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (file) void read(file)
      }}/></Field>
      {error && <p role="alert" className="error">{error}</p>}
      <p role="status">{loading ? 'Reading passport…' : status}</p>
    </section>
    {preview && <section className="section no-print" aria-label="Passport preview">
      <h2 className="no-print">Review imported fields</h2>
      <SnapshotCard snapshot={preview}/>
      <div className="actions no-print">
        <button className="button" disabled={full} onClick={() => {
          dispatch({ type: 'savePassport', id: newId(), snapshot: preview })
          setPreview(null)
          setStatus('Passport added to your library.')
          fileInput.current?.focus()
        }}>Save this copy on this device</button>
        <button className="button secondary" onClick={() => {
          setPreview(null); setStatus('Import discarded.'); fileInput.current?.focus()
        }}>Discard preview</button>
      </div>
      {full && <p className="notice warn">Your library holds up to {passportLibraryLimit} copies. Remove one to save this preview.</p>}
    </section>}
    <section className="section" aria-labelledby="library-heading">
      <div className="spread"><h2 id="library-heading">Saved copies ({library.length}/{passportLibraryLimit})</h2>
        {!!library.length && <button className="button secondary no-print" onClick={() => window.print()}><Printer size={17}/> Print saved copies</button>}
      </div>
      {library.length ? <div className="stack">{library.map(entry => <div key={entry.id}>
        <SnapshotCard snapshot={entry.snapshot}/>
        <div className="actions no-print"><Confirm label="Remove copy" title="Remove this saved copy?" danger
          description={'Delete the copy of ' + entry.snapshot.profile.name + ' from this browser’s library.'} onConfirm={() => {
            dispatch({ type: 'removePassport', id: entry.id }); setStatus('Saved copy removed.'); fileInput.current?.focus()
          }}/></div>
      </div>)}</div> : <Empty title="No saved passports" text="Open a shared JSON file to review it here."/>}
    </section>
  </>
}
