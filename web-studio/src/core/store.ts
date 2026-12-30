import { useSyncExternalStore } from 'react'
import type { SiteConfig } from './types'
export type Sale = { folio: string; date: number; via: 'tienda' | 'mostrador'; total: number; items: { id: string; name: string; qty: number; price: number }[] }
export type State = {
  ready: boolean; agency: string
  overrides: Record<string, SiteConfig>
  variants: { id: string; base: string; label: string }[]
  favorites: string[]; recents: string[]
  sales: Record<string, Sale[]>; sellers: Record<string, string>
}
let state: State = { ready: false, agency: 'WEB STUDIO', overrides: {}, variants: [], favorites: [], recents: [], sales: {}, sellers: {} }
const subs = new Set<() => void>()
const KEY = 'web-studio-v1'
const db = () => new Promise<IDBDatabase>((ok, no) => {
  const q = indexedDB.open(KEY, 1)
  q.onupgradeneeded = () => q.result.createObjectStore('kv')
  q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error)
})
async function read(): Promise<Partial<State> | undefined> {
  const d = await db()
  return new Promise((ok, no) => { const q = d.transaction('kv').objectStore('kv').get('state'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error) })
}
async function write(s: State) {
  const d = await db()
  await new Promise<void>((ok, no) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(s, 'state'); t.oncomplete = () => ok(); t.onerror = () => no(t.error); t.onabort = () => no(t.error) })
}
const emit = () => subs.forEach(f => f())
export async function boot() {
  try { const s = await read(); if (s) state = { ...state, ...s } } catch { /* sin almacenamiento: se trabaja en memoria */ }
  // Diseños guardados antes de existir el inventario
  for (const c of Object.values(state.overrides)) c.products = c.products.map(p => ({ ...p, stock: p.stock ?? 10, min: p.min ?? 3 }))
  state = { ...state, ready: true }; emit()
}
/** Actualiza y guarda. Devuelve false si el navegador no permitió guardar. */
export async function update(fn: (s: State) => Partial<State>): Promise<boolean> {
  state = { ...state, ...fn(state) }; emit()
  try { await write(state); return true } catch { return false }
}
export const getState = () => state
export const useStore = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => state)
