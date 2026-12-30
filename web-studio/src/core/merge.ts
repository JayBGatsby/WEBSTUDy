import type { SiteConfig } from './types'
const safeImg = (v: string) => v === '' || /^(art\||scene\||data:image\/|https?:\/\/)/.test(v)
/** Combina una configuración importada con la original, descartando tipos inválidos. */
export function mergeConfig(base: any, input: any, key = ''): any {
  if (Array.isArray(base)) {
    if (!Array.isArray(input)) return base
    if (['categories', 'variants', 'hidden', 'cols'].includes(key)) return input.filter(x => typeof x === 'string')
    if (key === 'rows') return input.filter(Array.isArray).map((r: any[]) => r.map(String))
    const shape: Record<string, any> = {
      products: { id: '', name: '', desc: '', price: 0, category: '', image: '', variants: [], stock: 10, min: 3 },
      services: { id: '', name: '', desc: '', price: '', image: '' },
      gallery: { id: '', image: '', caption: '' }, testimonials: { id: '', name: '', text: '' },
    }
    return input.filter(x => x && typeof x === 'object').map((x, i) => ({ ...mergeConfig(shape[key] ?? {}, x), id: String(x.id || key + i) }))
  }
  if ((key === 'texts' || key === 'buttons') && input && typeof input === 'object')
    return { ...base, ...Object.fromEntries(Object.entries(input).filter(([, v]) => typeof v === 'string')) }
  if (base && typeof base === 'object') {
    const src = input && typeof input === 'object' ? input : {}
    return Object.fromEntries(Object.keys(base).map(k => [k, mergeConfig(base[k], src[k], k)]))
  }
  if (typeof input !== typeof base) return base
  if (typeof base === 'boolean') return input
  if (typeof base === 'number') return Number.isFinite(input) && input >= 0 ? input : base
  if (['image', 'logo', 'hero', 'about'].includes(key) && /^(art|scene|data|http)/.test(base || 'art') && !safeImg(input)) return base
  return input
}
export const parseConfig = (base: SiteConfig, json: unknown): SiteConfig => mergeConfig(base, json)
