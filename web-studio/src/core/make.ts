import type { SiteConfig } from './types'
type P = [string, number, string, string, string?, string[]?]
type S = [string, string, string, string]
export type Seed = {
  name: string; tagline: string; theme: [string, string, string, string, string, string, string]
  texts: Record<string, string>; buttons?: Record<string, string>; hours?: string
  hero: [string, string, string?]; about?: [string, string]
  categories?: string[]; products?: P[]; services?: S[]; gallery?: [string, string][]
  testimonials?: [string, string][]; lists?: SiteConfig['lists']; tint?: string[]
}
export function make(s: Seed): SiteConfig {
  const [primary, secondary, bg, ink, card, fontHead, fontBody] = s.theme
  const tint = s.tint ?? ['#f1ece4', '#e8eef0', '#f3e9e6', '#ecefe4']
  const art = (k: string, i: number) => `art|${k}|${tint[i % tint.length]}|@p|@s`
  const scene = (style: string, objs: string, back = tint[0]) => `scene|${style}|${objs}|${back}|@p|@s`
  const slug = s.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '')
  return {
    brand: { name: s.name, tagline: s.tagline, logo: '' },
    theme: { primary, secondary, bg, ink, card, fontHead, fontBody },
    texts: s.texts,
    buttons: { primary: 'Ver catálogo', whatsapp: 'Escríbenos por WhatsApp', add: 'Agregar', send: 'Enviar solicitud', ...s.buttons },
    contact: {
      phone: '55 0000 0000', whatsapp: '52 55 0000 0000', email: `hola@${slug}.ejemplo.mx`,
      address: 'Av. de la Demostración 123, Col. Centro, C.P. 00000, México',
      hours: s.hours ?? 'Lunes a sábado · 9:00 a 20:00', instagram: '@' + slug, facebook: '/' + slug, tiktok: '',
    },
    images: { hero: scene(s.hero[0], s.hero[1], s.hero[2]), about: s.about ? scene(s.about[0], s.about[1], tint[1]) : scene('room', s.hero[1], tint[1]) },
    categories: s.categories ?? [],
    products: (s.products ?? []).map(([name, price, category, k, desc, variants], i) => ({ id: 'p' + i, name, price, category, image: art(k, i), desc: desc ?? '', variants: variants ?? [], stock: [14, 9, 22, 2, 16, 11, 7, 18, 5, 13][i % 10], min: 3 })),
    services: (s.services ?? []).map(([name, desc, price, k], i) => ({ id: 's' + i, name, desc, price, image: art(k, i) })),
    gallery: (s.gallery ?? []).map(([objs, caption], i) => ({ id: 'g' + i, caption, image: scene('stack', objs, tint[i % tint.length]) })),
    testimonials: (s.testimonials ?? []).map(([name, text], i) => ({ id: 't' + i, name, text })),
    lists: s.lists ?? {},
    hidden: [],
    liquid: true,
  }
}
