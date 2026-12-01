export type Progress = { done: string[]; bookmarks: string[]; quiz: Record<string, number> }
const KEY = 'aola:progress:v1'
const empty = (): Progress => ({ done: [], bookmarks: [], quiz: {} })
const strs = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
export function validate(raw: unknown): Progress {
  const p = (raw ?? {}) as Record<string, unknown>
  const quiz: Record<string, number> = {}
  if (p.quiz && typeof p.quiz === 'object')
    for (const [k, v] of Object.entries(p.quiz as object)) if (typeof v === 'number') quiz[k] = v
  return { done: strs(p.done), bookmarks: strs(p.bookmarks), quiz }
}
export function load(): Progress {
  try { const r = localStorage.getItem(KEY); return r ? validate(JSON.parse(r)) : empty() } catch { return empty() }
}
export function save(p: Progress): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(p)); return true } catch { return false }
}
