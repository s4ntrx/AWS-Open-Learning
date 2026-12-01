import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import QuizBlock from '../components/QuizBlock'
import { lessons } from '../data/lessons'
import { ProgressApi } from '../hooks/useProgress'
export default function LessonPage({ pr }: { pr: ProgressApi }) {
  const { id } = useParams()
  const i = lessons.findIndex(l => l.id === id)
  const [picked, setPicked] = useState<Record<number, number>>({})
  if (i < 0) return <p>Lesson not found. <Link className="underline" to="/">Back to home</Link></p>
  const l = lessons[i]
  const H = ({ t }: { t: string }) => <h2 className="mt-6 text-xl font-semibold text-navy dark:text-aws">{t}</h2>
  const List = ({ items }: { items: string[] }) => <ul className="ml-5 list-disc space-y-1">{items.map(x => <li key={x}>{x}</li>)}</ul>
  return (
    <article className="max-w-3xl leading-relaxed">
      <h1 className="text-3xl font-bold">{l.title}</h1>
      <p className="text-sm text-muted">{l.category} · {l.level} · about {l.minutes} min</p>
      <H t="What is it?" /><p>{l.what}</p>
      <H t="Why does it exist?" /><p>{l.why}</p>
      <H t="How does it work?" /><List items={l.how} />
      <H t="AWS CLI example" /><pre className="overflow-x-auto rounded bg-navy p-3 text-sm text-white dark:bg-d-sec">{l.cli}</pre>
      {l.boto3 && <><H t="Python Boto3 example" /><pre className="overflow-x-auto rounded bg-navy p-3 text-sm text-white dark:bg-d-sec">{l.boto3}</pre></>}
      <H t="Security best practices" /><List items={l.security} />
      <H t="Cost considerations" /><p>{l.cost}</p>
      <H t="Common mistakes" /><List items={l.mistakes} />
      <H t="Knowledge check" /><QuizBlock key={l.id} quiz={l.quiz} onScore={n => pr.setScore(l.id, n)} />
      <H t="Summary" /><p>{l.summary}</p>
      <p className="mt-3"><a className="underline" href={l.docs} target="_blank" rel="noreferrer">Official AWS documentation</a></p>
      <div className="mt-6 flex flex-wrap gap-2">
        <button className="rounded bg-aws px-4 py-2 font-semibold text-navy" onClick={() => pr.toggleDone(l.id)}>{pr.p.done.includes(l.id) ? 'Mark as not completed' : 'Mark as completed'}</button>
        <button className="rounded border px-4 py-2" onClick={() => pr.toggleMark(l.id)}>{pr.p.bookmarks.includes(l.id) ? 'Remove bookmark' : 'Bookmark'}</button>
      </div>
      <nav className="mt-6 flex justify-between text-sm">
        {i > 0 ? <Link className="underline" to={`/lesson/${lessons[i - 1].id}`}>Previous: {lessons[i - 1].title}</Link> : <span />}
        {i < lessons.length - 1 && <Link className="underline" to={`/lesson/${lessons[i + 1].id}`}>Next: {lessons[i + 1].title}</Link>}
      </nav>
    </article>
  )
}
