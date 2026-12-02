import { useState, ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { useTheme, Theme } from '../hooks/useTheme'
export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useTheme()
  const cats = [...new Set(lessons.map(l => l.category))]
  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-navy px-4 py-3 text-white">
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <Link to="/" className="flex items-center gap-2 font-bold"><img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="h-7 w-7" onError={e => { e.currentTarget.style.display = 'none' }} /><span>AWS OPEN LEARNING <span className="text-aws">ACADEMY</span></span></Link>
        <select aria-label="Theme" value={theme} onChange={e => setTheme(e.target.value as Theme)} className="ml-auto rounded bg-white/10 px-2 py-1 text-sm">
          <option className="text-black" value="system">System</option><option className="text-black" value="light">Light</option><option className="text-black" value="dark">Dark</option>
        </select>
      </header>
      <div className="mx-auto flex max-w-6xl">
        <nav aria-label="Lessons" className={`${open ? 'block' : 'hidden'} w-64 shrink-0 border-r border-slate-200 bg-white p-4 md:block dark:border-slate-700 dark:bg-d-sec`}>
          <NavLink to="/" onClick={() => setOpen(false)} className="mb-3 block font-semibold">Home</NavLink>
          {[["/start","Getting started"],["/roadmap","Learning roadmap"],["/diagrams","Architecture diagrams"],["/services","Service directory"],["/glossary","Glossary"],["/flashcards","Flashcards"],["/labs","CLI labs"],["/search","Search all"]].map(([to, t]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className="block py-0.5 text-sm">{t}</NavLink>)}
          <div className="my-2" />
          {cats.map(c => (
            <div key={c} className="mb-3">
              <p className="text-sm font-semibold text-muted">{c}</p>
              {lessons.filter(l => l.category === c).map(l => (
                <NavLink key={l.id} to={`/lesson/${l.id}`} onClick={() => setOpen(false)}
                  className={({ isActive }) => `block rounded px-2 py-1 text-sm ${isActive ? 'bg-aws/20 font-semibold' : ''}`}>{l.title}</NavLink>
              ))}
            </div>
          ))}
        </nav>
        <main id="main" className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
      </div>
      <footer className="mx-auto max-w-6xl border-t border-slate-200 p-6 text-sm text-muted dark:border-slate-700">
        <p className="font-semibold">AWS Open Learning Academy · By S4NTRX.sec</p>
        <p>Educational material. Check details against the official AWS documentation. Lab commands are simulated; try real changes only in accounts you own.</p>
        <p className="mt-2">{cats.map(c => <Link key={c} className="mr-3 underline" to={`/c/${c.toLowerCase()}`}>{c}</Link>)}</p>
      </footer>
    </div>
  )
}
