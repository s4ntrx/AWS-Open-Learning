import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { examBank, ExamQ } from '../data/exam'
const pool: ExamQ[] = [...lessons.flatMap(l => l.quiz.map(x => ({ ...x, cat: l.category, ref: l.id }))), ...examBank]
const HK = 'aola:exams:v1'
type Rec = { d: string; s: number; t: number; c: string }
const hist = (): Rec[] => { try { return JSON.parse(localStorage.getItem(HK) || '[]') } catch { return [] } }
const key = (a: number[]) => [...a].sort().join()
const ok = (q: ExamQ, sel: number[] = []) => key(q.answers ?? [q.answer]) === key(sel)
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)
export default function Exam() {
  const [cat, setCat] = useState('All'), [n, setN] = useState(10), [timed, setTimed] = useState(true)
  const [qs, setQs] = useState<ExamQ[] | null>(null), [sel, setSel] = useState<Record<number, number[]>>({})
  const [done, setDone] = useState(false), [left, setLeft] = useState(0), [h, setH] = useState(hist)
  const cats = ['All', ...new Set(pool.map(p => p.cat))]
  const avail = pool.filter(p => cat === 'All' || p.cat === cat)
  const submit = () => {
    if (!qs || done) return
    setDone(true)
    const s = qs.filter((q, i) => ok(q, sel[i])).length
    try { const next = [{ d: new Date().toISOString().slice(0, 10), s, t: qs.length, c: cat }, ...hist()].slice(0, 10); localStorage.setItem(HK, JSON.stringify(next)); setH(next) } catch { /* storage unavailable */ }
  }
  useEffect(() => {
    if (!qs || done || !timed) return
    if (left <= 0) { submit(); return }
    const t = setTimeout(() => setLeft(l => l - 1), 1000)
    return () => clearTimeout(t)
  })
  const start = () => { const c = Math.min(n, avail.length); setQs(shuffle(avail).slice(0, c)); setSel({}); setDone(false); setLeft(c * 90) }
  const btn = 'rounded-md border px-3 py-1.5 text-sm'
  const note = <p className="text-sm text-muted">Practice for your own revision. This is not an official AWS exam and does not predict a result.</p>
  if (!qs) return (
    <div className="max-w-2xl"><h1 className="text-3xl font-bold">Mock exam</h1>{note}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-sm">Topic<select value={cat} onChange={e => setCat(e.target.value)} className="mt-1 w-full rounded border bg-white p-2 text-ink">{cats.map(c => <option key={c}>{c}</option>)}</select></label>
        <label className="text-sm">Questions<select value={n} onChange={e => setN(+e.target.value)} className="mt-1 w-full rounded border bg-white p-2 text-ink">{[5, 10, 20, 30].map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="mt-6 text-sm"><input type="checkbox" checked={timed} onChange={e => setTimed(e.target.checked)} /> Timed (90 s per question)</label>
      </div>
      <p className="mt-2 text-sm">{avail.length} questions available for this topic.</p>
      <button disabled={!avail.length} onClick={start} className="mt-3 rounded-md bg-aws px-4 py-2 font-semibold text-navy disabled:opacity-50">Start exam</button>
      {h.length > 0 && <><h2 className="mt-6 font-semibold">Recent attempts on this device</h2><ul className="ml-5 list-disc text-sm">{h.map((r, i) => <li key={i}>{r.d}: {r.s}/{r.t} ({r.c})</li>)}</ul></>}
    </div>)
  const score = qs.filter((q, i) => ok(q, sel[i])).length
  if (done) {
    const by: Record<string, [number, number]> = {}
    qs.forEach((q, i) => { by[q.cat] = by[q.cat] ?? [0, 0]; by[q.cat][1]++; if (ok(q, sel[i])) by[q.cat][0]++ })
    return (
      <div className="max-w-2xl"><h1 className="text-3xl font-bold">Result: {score}/{qs.length} ({Math.round((score / qs.length) * 100)}%)</h1>{note}
        <h2 className="mt-4 font-semibold">By topic</h2><ul className="ml-5 list-disc">{Object.entries(by).map(([c, [a, b]]) => <li key={c}>{c}: {a}/{b}</li>)}</ul>
        <h2 className="mt-4 font-semibold">Review incorrect answers</h2>
        {qs.every((q, i) => ok(q, sel[i])) && <p>Every answer was correct.</p>}
        {qs.map((q, i) => ok(q, sel[i]) ? null : <div key={i} className="mt-3 rounded-lg border p-3"><p className="font-medium">{q.q}</p>
          <p className="text-sm">Correct: {(q.answers ?? [q.answer]).map(a => q.options[a]).join(', ')}</p><p className="text-sm text-muted">{q.why}</p>
          <Link className="text-sm underline" to={`/lesson/${q.ref}`}>Review the lesson</Link></div>)}
        <div className="mt-4 flex gap-2"><button className={btn} onClick={start}>Retake with new questions</button><button className={btn} onClick={() => setQs(null)}>Change settings</button></div>
      </div>)
  }
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0')
  return (
    <div className="max-w-2xl"><div className="sticky top-14 z-10 flex justify-between bg-page py-2 dark:bg-d-bg"><h1 className="text-xl font-bold">Mock exam</h1>{timed && <span role="timer">{mm}:{ss}</span>}</div>
      {qs.map((q, i) => (
        <fieldset key={i} className="mt-4"><legend className="font-medium">{i + 1}. {q.q}{q.answers && ' (select all that apply)'}</legend>
          {q.options.map((o, oi) => <label key={o} className="block"><input type={q.answers ? 'checkbox' : 'radio'} name={`e${i}`} checked={sel[i]?.includes(oi) ?? false}
            onChange={() => setSel(s => ({ ...s, [i]: q.answers ? (s[i]?.includes(oi) ? s[i].filter(x => x !== oi) : [...(s[i] ?? []), oi]) : [oi] }))} /> {o}</label>)}
        </fieldset>))}
      <button onClick={submit} className="mt-5 rounded-md bg-aws px-4 py-2 font-semibold text-navy">Submit exam</button>
    </div>)
}
