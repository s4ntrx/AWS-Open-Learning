import { useState } from 'react'
import { glossary, labs } from '../data/reference'
export default function Practice({ kind }: { kind: 'flash' | 'lab' }) {
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const [cmd, setCmd] = useState('')
  const [fb, setFb] = useState('')
  const btn = 'rounded border px-3 py-1'
  if (kind === 'flash') {
    const [t, d] = glossary[i]
    return <div className="max-w-xl"><h1 className="text-3xl font-bold">Flashcards</h1>
      <button aria-live="polite" onClick={() => setFlip(!flip)} className="my-4 flex min-h-40 w-full items-center justify-center rounded-lg border bg-white p-6 text-center text-lg text-ink dark:bg-d-surf dark:text-d-text">{flip ? d : t}</button>
      <p className="text-sm text-muted">Card {i + 1} of {glossary.length}. Select the card to flip it.</p>
      <div className="mt-2 flex gap-2"><button className={btn} onClick={() => { setI((i + glossary.length - 1) % glossary.length); setFlip(false) }}>Previous</button>
        <button className={btn} onClick={() => { setI((i + 1) % glossary.length); setFlip(false) }}>Next</button></div></div>
  }
  const lab = labs[i % labs.length]
  const run = () => setFb(lab.check.test(cmd.trim()) ? 'Correct. In a simulation like this, no real AWS resources are touched.' : `Not quite. Hint: ${lab.hint}`)
  return <div className="max-w-xl"><h1 className="text-3xl font-bold">AWS CLI practice</h1>
    <p className="text-sm text-muted">Simulated: nothing here connects to AWS, and you never enter keys.</p>
    <p className="mt-4 font-medium">Task {(i % labs.length) + 1} of {labs.length}: {lab.task}</p>
    <input aria-label="AWS CLI command" value={cmd} onChange={e => setCmd(e.target.value)} className="mt-2 w-full rounded border bg-white p-2 font-mono text-ink" placeholder="aws ..." />
    <div className="mt-2 flex gap-2"><button className={btn} onClick={run}>Check command</button>
      <button className={btn} onClick={() => { setI(i + 1); setCmd(''); setFb('') }}>Next task</button></div>
    {fb && <p role="status" className="mt-3">{fb}</p>}</div>
}
