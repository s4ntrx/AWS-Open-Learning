import { useState } from 'react'
import { load, save, validate, Progress } from '../storage/progress'
export function useProgress() {
  const [p, setP] = useState<Progress>(load)
  const update = (n: Progress) => { setP(n); save(n) }
  const flip = (list: string[], id: string) => (list.includes(id) ? list.filter(x => x !== id) : [...list, id])
  return {
    p,
    toggleDone: (id: string) => update({ ...p, done: flip(p.done, id) }),
    toggleMark: (id: string) => update({ ...p, bookmarks: flip(p.bookmarks, id) }),
    setScore: (id: string, s: number) => update({ ...p, quiz: { ...p.quiz, [id]: s } }),
    exportJson: () => JSON.stringify(p, null, 2),
    importJson: (t: string) => { try { update(validate(JSON.parse(t))); return true } catch { return false } },
    reset: () => update({ done: [], bookmarks: [], quiz: {} }),
  }
}
export type ProgressApi = ReturnType<typeof useProgress>
