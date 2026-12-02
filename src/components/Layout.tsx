import { useState, ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { catInfo } from '../data/categories'
import { useTheme, Theme } from '../hooks/useTheme'
import { ProgressApi } from '../hooks/useProgress'
const groups: [string, [string, string][]][] = [
  ['Learn', [['/', 'Home'], ['/start', 'Getting started'], ['/roadmap', 'Learning roadmap']]],
  ['Practice', [['/exam', 'Mock exam'], ['/labs', 'CLI labs'], ['/flashcards', 'Flashcards'], ['/diagrams', 'Architecture diagrams']]],
  ['Reference', [['/services', 'Service directory'], ['/glossary', 'Glossary'], ['/search', 'Search all']]],
]
export default function Layout({ children, pr }: { children: ReactNode; pr: ProgressApi }) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useTheme()
  const { pathname } = useLocation()
  const done = lessons.filter(l => pr.p.done.includes(l.id)).length
  const close = () => setOpen(false)
  const link = ({ isActive }: { isActive: boolean }) => `flex items-center justify-between rounded-md border-l-2 px-3 py-1.5 text-sm transition-colors ${isActive ? 'border-aws bg-aws/10 font-semibold' : 'border-transparent hover:bg-slate-100 dark:hover:bg-white/5'}`
  const label = 'mb-1 mt-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted'
  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 bg-navy px-4 text-white">
        <button className="rounded p-1 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight"><img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="h-7 w-7" onError={e => { e.currentTarget.style.display = 'none' }} /><span>AWS OPEN LEARNING <span className="text-aws">ACADEMY</span></span></Link>
        <select aria-label="Theme" value={theme} onChange={e => setTheme(e.target.value as Theme)} className="ml-auto rounded bg-white/10 px-2 py-1 text-sm">
          <option className="text-black" value="system">System</option><option className="text-black" value="light">Light</option><option className="text-black" value="dark">Dark</option>
        </select>
      </header>
      {open && <button aria-label="Close menu" className="fixed inset-0 top-14 z-20 bg-black/40 md:hidden" onClick={close} />}
      <div className="mx-auto flex max-w-7xl">
        <aside aria-label="Sidebar" className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed top-14 z-20 h-[calc(100vh-3.5rem)] w-72 shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-3 transition-transform md:sticky md:translate-x-0 dark:border-slate-700 dark:bg-d-sec`}>
          <div className="rounded-lg bg-aws/10 p-3 text-sm"><p className="font-semibold">Your progress</p>
            <div className="mt-2 h-2 rounded bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={done}><div className="h-2 rounded bg-aws" style={{ width: `${(done / lessons.length) * 100}%` }} /></div>
            <p className="mt-1 text-xs text-muted">{done} of {lessons.length} lessons completed</p></div>
          <nav aria-label="Main">
            {groups.map(([g, items]) => <div key={g}><p className={label}>{g}</p>{items.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} onClick={close} className={link}>{t}</NavLink>)}</div>)}
            <p className={label}>Lessons</p>
            {Object.keys(catInfo).map(c => {
              const list = lessons.filter(l => l.category === c)
              return list.length === 0 ? null : (
                <details key={c} open={list.some(l => pathname === `/lesson/${l.id}`)} className="mb-1">
                  <summary className="cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/5">{c} <span className="text-xs text-muted">({list.length})</span></summary>
                  <div className="ml-2 border-l border-slate-200 pl-1 dark:border-slate-700">{list.map(l => <NavLink key={l.id} to={`/lesson/${l.id}`} onClick={close} className={link}><span>{l.title}</span>{pr.p.done.includes(l.id) && <span aria-label="completed" className="text-aws">✓</span>}</NavLink>)}</div>
                </details>)
            })}
          </nav>
        </aside>
        <main id="main" className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
      </div>
      <footer className="mx-auto max-w-7xl border-t border-slate-200 p-6 text-sm text-muted dark:border-slate-700">
        <p className="font-semibold">AWS Open Learning Academy · By S4NTRX.sec</p>
        <p>Educational material. Check details against the official AWS documentation. Lab commands are simulated; try real changes only in accounts you own.</p>
        <p className="mt-2">{Object.keys(catInfo).map(c => <Link key={c} className="mr-3 underline" to={`/c/${c.toLowerCase()}`}>{c}</Link>)}</p>
      </footer>
    </div>
  )
}
