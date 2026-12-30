import type { Item, SiteConfig, Template } from './types'
import { getState, update, type Sale } from './store'
import { getDraft, setDraft } from '../showroom/drafts'

export const sellable = (tpl: Template) => tpl.type !== 'informativa' && tpl.defaults.products.length > 0
export const soldOut = (cfg: SiteConfig) => cfg.products.filter(p => p.stock <= 0)
export const lowStock = (cfg: SiteConfig) => cfg.products.filter(p => p.stock > 0 && p.stock <= p.min)

const current = (id: string, tpl: Template) => getDraft(id) ?? getState().overrides[id] ?? tpl.defaults

/** Cambia productos en lo guardado y en el borrador abierto, para que ninguno pise al otro. */
export function changeProducts(id: string, tpl: Template, fn: (p: Item[]) => Item[]) {
  const draft = getDraft(id)
  if (draft) setDraft(id, { ...draft, products: fn(draft.products) })
  return update(s => { const c = s.overrides[id] ?? tpl.defaults; return { overrides: { ...s.overrides, [id]: { ...c, products: fn(c.products) } } } })
}

export type SaleLine = { id?: string; name: string; price: number; qty: number }
export type SaleResult = { error: string } | { folio: string; finished: string[]; saved: boolean }

export async function recordSale(id: string, tpl: Template, via: Sale['via'], lines: SaleLine[]): Promise<SaleResult> {
  const cfg = current(id, tpl)
  const qty: Record<string, number> = {}
  for (const l of lines) if (l.id) qty[l.id] = (qty[l.id] ?? 0) + l.qty
  for (const [pid, n] of Object.entries(qty)) {
    const p = cfg.products.find(x => x.id === pid)
    if (!p) return { error: 'Un producto de la lista ya no existe. Quítalo para continuar.' }
    if (p.stock < n) return { error: p.stock ? `Existencias insuficientes de «${p.name}»: ${p.stock}.` : `«${p.name}» está agotado.` }
  }
  const sale: Sale = {
    folio: 'DEMO-' + Date.now().toString(36).slice(-6).toUpperCase(), date: Date.now(), via,
    total: lines.reduce((a, l) => a + l.price * l.qty, 0),
    items: lines.map(l => ({ id: l.id ?? '', name: cfg.products.find(p => p.id === l.id)?.name ?? l.name, qty: l.qty, price: l.price })),
  }
  const finished = cfg.products.filter(p => qty[p.id] && p.stock - qty[p.id] <= 0).map(p => p.name)
  const a = changeProducts(id, tpl, ps => ps.map(p => qty[p.id] ? { ...p, stock: Math.max(0, p.stock - qty[p.id]) } : p))
  const b = update(s => ({ sales: { ...s.sales, [id]: [sale, ...(s.sales[id] ?? [])].slice(0, 200) } }))
  const saved = (await Promise.all([a, b])).every(Boolean)
  return { folio: sale.folio, finished, saved }
}

/** Anula una venta y devuelve las piezas al inventario. */
export async function voidSale(id: string, tpl: Template, folio: string) {
  const sale = getState().sales[id]?.find(s => s.folio === folio)
  if (!sale) return
  await update(s => ({ sales: { ...s.sales, [id]: s.sales[id].filter(x => x.folio !== folio) } }))
  await changeProducts(id, tpl, ps => ps.map(p => ({ ...p, stock: p.stock + sale.items.filter(i => i.id === p.id).reduce((a, i) => a + i.qty, 0) })))
}
