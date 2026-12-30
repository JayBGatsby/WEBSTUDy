import type { Template, SiteConfig } from './types'
import type { State } from './store'
// Cada archivo en /templates se registra solo: para agregar un diseño basta con crear uno nuevo.
const modules = import.meta.glob<Template>('../templates/*.tsx', { eager: true, import: 'default' })
export const TEMPLATES = Object.values(modules).sort((a, b) => a.order - b.order)
export const GROUPS = [...new Set(TEMPLATES.map(t => t.group))]
export function resolve(s: State, id: string) {
  const v = s.variants.find(x => x.id === id)
  const tpl = TEMPLATES.find(t => t.id === (v?.base ?? id))
  if (!tpl) return null
  const saved = s.overrides[id]
  const cfg: SiteConfig = saved ?? tpl.defaults
  return { id, tpl, cfg, label: v?.label ?? tpl.name, isVariant: !!v }
}
