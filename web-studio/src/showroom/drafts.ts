import { useSyncExternalStore } from 'react'
import type { SiteConfig } from '../core/types'
/** Cambios aún sin guardar, por diseño. Se ven en vivo en todas las vistas. */
let drafts: Record<string, SiteConfig> = {}
const subs = new Set<() => void>()
export const getDraft = (id: string): SiteConfig | undefined => drafts[id]
export function setDraft(id: string, cfg: SiteConfig | null) {
  drafts = { ...drafts }
  if (cfg) drafts[id] = cfg; else delete drafts[id]
  subs.forEach(f => f())
}
export const useDrafts = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => drafts)
window.addEventListener('beforeunload', e => { if (Object.keys(drafts).length) e.preventDefault() })
