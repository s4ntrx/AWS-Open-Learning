import { useEffect, useState } from 'react'
export type Theme = 'light' | 'dark' | 'system'
const K = 'aola:theme'
export function useTheme() {
  const [t, setT] = useState<Theme>(() => { try { return (localStorage.getItem(K) as Theme) || 'system' } catch { return 'system' } })
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle('dark', t === 'dark' || (t === 'system' && mq.matches))
    apply(); mq.addEventListener('change', apply)
    try { localStorage.setItem(K, t) } catch { /* storage unavailable */ }
    return () => mq.removeEventListener('change', apply)
  }, [t])
  return [t, setT] as const
}
