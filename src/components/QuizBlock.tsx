import { useState } from 'react'
import { Quiz } from '../data/lessons'
export default function QuizBlock({ quiz, onScore }: { quiz: Quiz[]; onScore: (n: number) => void }) {
  const [sel, setSel] = useState<Record<number, number[]>>({})
  const [done, setDone] = useState(false)
  const key = (a: number[]) => [...a].sort().join()
  const right = (q: Quiz, i: number) => key(q.answers ?? [q.answer]) === key(sel[i] ?? [])
  const score = quiz.filter(right).length
  const pick = (i: number, o: number, multi: boolean) => setSel(s => ({ ...s, [i]: multi ? (s[i]?.includes(o) ? s[i].filter(x => x !== o) : [...(s[i] ?? []), o]) : [o] }))
  return (
    <div>
      {quiz.map((q, i) => (
        <fieldset key={q.q} className="mt-3"><legend className="font-medium">{q.q}{q.answers && ' (select all that apply)'}</legend>
          {q.options.map((o, oi) => (
            <label key={o} className="block"><input type={q.answers ? 'checkbox' : 'radio'} name={`q${i}`} checked={sel[i]?.includes(oi) ?? false} disabled={done} onChange={() => pick(i, oi, !!q.answers)} /> {o}</label>
          ))}
          {done && <p className="mt-1 text-sm">{right(q, i) ? 'Correct. ' : 'Not quite. '}{q.why}</p>}
        </fieldset>
      ))}
      <div className="mt-3 flex items-center gap-3">
        {!done ? <button className="rounded border px-3 py-1" onClick={() => { setDone(true); onScore(score) }}>Check answers</button>
          : <><span>Score: {score}/{quiz.length}</span><button className="rounded border px-3 py-1" onClick={() => { setSel({}); setDone(false) }}>Retake</button></>}
      </div>
    </div>
  )
}
