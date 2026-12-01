import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { ProgressApi } from '../hooks/useProgress'
export default function Home({ pr }: { pr: ProgressApi }) {
  const [q, setQ] = useState('')
  const hits = lessons.filter(l => (l.title + l.category + l.what).toLowerCase().includes(q.toLowerCase()))
  const next = lessons.find(l => !pr.p.done.includes(l.id))
  const card = 'rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-d-surf'
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-navy dark:text-d-text">Learn AWS. Understand the Cloud. Build Your Future.</h1>
      <p className="mt-3 text-muted">Explore Amazon Web Services through free lessons, interactive examples, practical exercises and real-world cloud architecture.</p>
      <p className="mt-3 rounded border-l-4 border-aws bg-aws/10 p-3">Free education. No account required. No subscriptions. Learn at your own pace.</p>
      <p className="mt-4 text-sm">{lessons.length} lessons available · {pr.p.done.length} completed on this device</p>
      {next && <Link to={`/lesson/${next.id}`} className="mt-4 inline-block rounded bg-aws px-4 py-2 font-semibold text-navy">{pr.p.done.length ? 'Continue' : 'Start'}: {next.title}</Link>}
      <input aria-label="Search AWS topics" placeholder="Search AWS topics" value={q} onChange={e => setQ(e.target.value)}
        className="mt-6 w-full rounded border border-slate-300 bg-white p-2 text-ink dark:border-slate-600" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {hits.map(l => (
          <Link key={l.id} to={`/lesson/${l.id}`} className={card}>
            <p className="font-semibold">{l.title}</p>
            <p className="text-sm text-muted">{l.category} · {l.level} · {l.minutes} min{pr.p.done.includes(l.id) ? ' · Done' : ''}</p>
          </Link>
        ))}
        {!hits.length && <p>No lessons match “{q}”. Try a service name like S3 or VPC.</p>}
      </div>
      <h2 className="mt-8 text-xl font-semibold">Your data</h2>
      <p className="text-sm text-muted">Progress is saved only in this browser and does not sync between devices. Export it to move it elsewhere.</p>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <button className="rounded border px-3 py-1" onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([pr.exportJson()], { type: 'application/json' })); a.download = 'aws-academy-progress.json'; a.click() }}>Export progress</button>
        <label className="cursor-pointer rounded border px-3 py-1">Import progress
          <input type="file" accept="application/json" className="sr-only" onChange={async e => { const f = e.target.files?.[0]; if (f && !pr.importJson(await f.text())) alert('That file is not valid progress data.') }} /></label>
        <button className="rounded border px-3 py-1" onClick={() => confirm('Erase all progress on this device?') && pr.reset()}>Reset progress</button>
      </div>
    </div>
  )
}
