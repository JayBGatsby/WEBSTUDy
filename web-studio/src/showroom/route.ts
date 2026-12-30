import { useSyncExternalStore } from 'react'
/** Rutas en memoria, reflejadas en el hash cuando el navegador lo permite. */
let route = location.hash
const subs = new Set<() => void>()
const set = (h: string) => { route = h; subs.forEach(f => f()) }
export function go(h: string) { set(h); try { location.hash = h } catch { /* vista restringida */ } }
addEventListener('hashchange', () => { if (location.hash !== route) set(location.hash) })
document.addEventListener('click', e => {
  const a = (e.target as Element).closest?.('a[href^="#/"]')
  if (a && !e.defaultPrevented && e.button === 0 && !e.ctrlKey && !e.metaKey) { e.preventDefault(); go(a.getAttribute('href')!) }
})
export const useRoute = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => route)
