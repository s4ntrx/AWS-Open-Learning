import { Link, useParams } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { catInfo } from '../data/categories'
import { ProgressApi } from '../hooks/useProgress'
export default function Category({ pr }: { pr: ProgressApi }) {
  const { cat } = useParams()
  const name = Object.keys(catInfo).find(c => c.toLowerCase() === cat)
  if (!name) return <p>Category not found. <Link className="underline" to="/">Back to home</Link></p>
  const list = lessons.filter(l => l.category === name)
  return <div className="max-w-3xl"><h1 className="text-3xl font-bold">{name}</h1><p className="mt-1 text-muted">{catInfo[name]}</p>
    {list.length === 0 && <p className="mt-4">No lessons in this category yet.</p>}
    {list.map(l => <Link key={l.id} to={`/lesson/${l.id}`} className="mt-3 block rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-d-surf">
      <p className="font-semibold">{l.title}</p><p className="text-sm text-muted">{l.level} · {l.minutes} min{pr.p.done.includes(l.id) ? ' · Completed' : ''}</p></Link>)}</div>
}
