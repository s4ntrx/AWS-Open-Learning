import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { glossary, services } from '../data/reference'
const box = 'w-full rounded border border-slate-300 bg-white p-2 text-ink dark:border-slate-600'
const has = (t: string, q: string) => t.toLowerCase().includes(q.toLowerCase())
export default function Reference({ kind }: { kind: 'services' | 'glossary' | 'search' }) {
  const [q, setQ] = useState('')
  const [letter, setLetter] = useState('')
  const url = (s: string) => `https://aws.amazon.com/${s}/`
  const input = <input aria-label="Search" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} className={box} />
  if (kind === 'services') {
    const hits = services.filter(s => has(s.join(' '), q))
    return <div className="max-w-3xl"><h1 className="text-3xl font-bold">AWS service directory</h1><div className="my-3">{input}</div>
      {[...new Set(hits.map(s => s[1]))].map(c => <section key={c}><h2 className="mt-4 font-semibold text-navy dark:text-aws">{c}</h2>
        {hits.filter(s => s[1] === c).map(s => <p key={s[0]}><a className="underline" href={url(s[3])} target="_blank" rel="noreferrer">{s[0]}</a>: {s[2]}</p>)}</section>)}
      {!hits.length && <p>No services match “{q}”.</p>}</div>
  }
  if (kind === 'glossary') {
    const hits = glossary.filter(g => has(g.join(' '), q) && (!letter || g[0][0].toUpperCase() === letter))
    return <div className="max-w-3xl"><h1 className="text-3xl font-bold">Glossary</h1><div className="my-3">{input}</div>
      <div className="mb-3 flex flex-wrap gap-1" role="group" aria-label="Filter by letter">
        {['', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => <button key={l} aria-pressed={letter === l} onClick={() => setLetter(l)} className={`rounded px-2 py-0.5 text-sm ${letter === l ? 'bg-aws text-navy' : 'border'}`}>{l || 'All'}</button>)}</div>
      {hits.map(g => <p key={g[0]} className="mb-2"><strong>{g[0]}</strong>: {g[1]}</p>)}{!hits.length && <p>No terms match.</p>}</div>
  }
  const L = q ? lessons.filter(l => has(JSON.stringify(l), q)) : []
  const G = q ? glossary.filter(g => has(g.join(' '), q)) : []
  const S = q ? services.filter(s => has(s.join(' '), q)) : []
  return <div className="max-w-3xl"><h1 className="text-3xl font-bold">Search all content</h1><div className="my-3">{input}</div>
    {!q && <p>Type a term such as “encryption” or “subnet”. Searching runs entirely in your browser.</p>}
    {L.length > 0 && <><h2 className="mt-3 font-semibold">Lessons</h2>{L.map(l => <p key={l.id}><Link className="underline" to={`/lesson/${l.id}`}>{l.title}</Link></p>)}</>}
    {S.length > 0 && <><h2 className="mt-3 font-semibold">Services</h2>{S.map(s => <p key={s[0]}><a className="underline" href={url(s[3])} target="_blank" rel="noreferrer">{s[0]}</a></p>)}</>}
    {G.length > 0 && <><h2 className="mt-3 font-semibold">Glossary</h2>{G.map(g => <p key={g[0]}><strong>{g[0]}</strong>: {g[1]}</p>)}</>}
    {q && !L.length && !G.length && !S.length && <p>No results for “{q}”.</p>}</div>
}
