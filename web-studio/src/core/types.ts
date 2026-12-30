import type { ComponentType } from 'react'
export type Item = { id: string; name: string; desc: string; price: number; category: string; image: string; variants: string[]; stock: number; min: number }
export type Service = { id: string; name: string; desc: string; price: string; image: string }
export type ListDef = { label: string; cols: string[]; rows: string[][] }
export type SiteConfig = {
  brand: { name: string; tagline: string; logo: string }
  theme: { primary: string; secondary: string; bg: string; ink: string; card: string; fontHead: string; fontBody: string }
  texts: Record<string, string>
  buttons: Record<string, string>
  contact: { phone: string; whatsapp: string; email: string; address: string; hours: string; instagram: string; facebook: string; tiktok: string }
  images: { hero: string; about: string }
  categories: string[]
  products: Item[]
  services: Service[]
  gallery: { id: string; image: string; caption: string }[]
  testimonials: { id: string; name: string; text: string }[]
  lists: Record<string, ListDef>
  hidden: string[]
  liquid: boolean
}
export type SiteType = 'informativa' | 'catalogo' | 'tienda'
export type Template = {
  id: string; order: number; name: string; sector: string; group: string; type: SiteType; style: string
  sections: [string, string][]
  noCart?: boolean
  defaults: SiteConfig
  Page: ComponentType
}
