import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { glossary, services, labs } from '../data/reference'
import { diagrams } from '../data/diagrams'
import { catInfo, paths } from '../data/categories'
import { ProgressApi } from '../hooks/useProgress'
export default function Home({ pr }: { pr: ProgressApi }) {
  const [q, setQ] = useState('')
  const hits = lessons.filter(l => (l.title + l.category + l.what).toLowerCase().includes(q.toLowerCase()))
  const next = lessons.find(l => !pr.p.done.includes(l.id))
  const card = 'rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-d-surf'
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-navy dark:text-d-text">Learn AWS. Understand the Cloud. Build Your Future.</h1>
      <p className="mt-3 text-muted">Explore Amazon Web Services through free lessons, interactive examples, practical exercises and real-world cloud architecture.</p>
      <p className="mt-3 rounded border-l-4 border-aws bg-aws/10 p-3">Free education. No account required. No subscriptions. Learn at your own pace.</p>
      <p className="mt-4 text-sm">{lessons.length} lessons available · {pr.p.done.length} completed on this device</p>
      {next && <Link to={`/lesson/${next.id}`} className="mt-4 inline-block rounded bg-aws px-4 py-2 font-semibold text-navy">{pr.p.done.length ? 'Continue' : 'Start'}: {next.title}</Link>}
      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {([[lessons.length, 'lessons'], [Object.keys(catInfo).length, 'categories'], [services.length, 'services listed'], [glossary.length, 'glossary terms'], [lessons.reduce((n, l) => n + l.quiz.length, 0), 'quiz questions'], [diagrams.length, 'architecture diagrams'], [labs.length, 'CLI lab tasks'], [lessons.filter(l => l.boto3).length, 'Boto3 examples']] as [number, string][]).map(([n, t]) => (
          <div key={t} className={card}><dd className="text-2xl font-bold">{n}</dd><dt className="text-sm text-muted">{t}</dt></div>))}
      </dl>
      <pre className="mt-4 overflow-x-auto rounded bg-navy p-3 text-sm text-white dark:bg-d-sec">{'$ aws s3 ls\n2026-01-15 09:12:44 my-unique-bucket-name'}</pre>
      <p className="text-xs text-muted">Sample output. <Link className="underline" to="/labs">Practise commands in the labs</Link>.</p>
      <h2 className="mt-8 text-xl font-semibold">Start here</h2>
      <p className="text-sm text-muted">Pick a reading path. Each lists lessons in a sensible order.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {paths.map(pa => (
          <div key={pa.title} className={card}><h3 className="font-semibold">{pa.title}</h3><p className="text-sm text-muted">{pa.blurb}</p>
            <ol className="ml-5 mt-2 list-decimal text-sm">{pa.ids.map(id => <li key={id}><Link className="underline" to={`/lesson/${id}`}>{lessons.find(l => l.id === id)?.title}</Link></li>)}</ol></div>))}
      </div>
      <h2 className="mt-8 text-xl font-semibold">Browse by category</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {Object.keys(catInfo).map((c, i) => (
          <Link key={c} to={`/c/${c.toLowerCase()}`} className={card}><p className="font-semibold">{String(i + 1).padStart(2, '0')} {c}</p>
            <p className="text-sm text-muted">{catInfo[c]} {lessons.filter(l => l.category === c).length} lessons</p></Link>))}
      </div>
      <h2 className="mt-8 text-xl font-semibold">Latest lessons</h2>
      <ul className="ml-5 mt-2 list-disc">{lessons.slice(-3).reverse().map(l => <li key={l.id}><Link className="underline" to={`/lesson/${l.id}`}>{l.title}</Link> <span className="text-sm text-muted">({l.category})</span></li>)}</ul>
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
