import { createContext, useContext, useEffect, useMemo, useState, type ReactNode, type CSSProperties, type FormEvent } from 'react'
import type { SiteConfig, Item, Template } from '../core/types'
import { img } from '../core/art'
import { waves } from '../core/liquid'
import type { SaleLine, SaleResult } from '../core/inventory'

export type Line = { key: string; name: string; price: number; qty: number; note: string; image: string; id?: string }
type Ctx = {
  cfg: SiteConfig; tpl: Template; lines: Line[]
  add: (it: Item, variant?: string, qty?: number) => void
  addCustom: (name: string, price: number, note: string, image: string, id?: string) => void
  setQty: (key: string, qty: number) => void; clear: () => void
  onSale?: (lines: SaleLine[]) => Promise<SaleResult>
  openCart: () => void; view: (it: Item) => void; toast: (m: string) => void
}
const C = createContext<Ctx>(null!)
export const useSite = () => useContext(C)
export const money = (n: number) => '$' + n.toLocaleString('es-MX', { maximumFractionDigits: 2 })
export const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 })
  return .2126 * r + .7152 * g + .0722 * b
}
export const readable = (bg: string) => (1.05 / (lum(bg) + .05) >= 4 ? '#ffffff' : '#111114')
export const go = (e: { currentTarget: Element; preventDefault?: () => void }, id: string) => {
  e.preventDefault?.()
  const doc = e.currentTarget.ownerDocument
  if (id === 'top') doc.defaultView?.scrollTo({ top: 0, behavior: 'smooth' })
  else doc.querySelector(`[data-sec="${id}"]`)?.scrollIntoView({ behavior: 'smooth' })
}
export function useShow() { const { cfg } = useSite(); return (id: string) => !cfg.hidden.includes(id) }

export function Img({ src, alt = '', className = '', style }: { src: string; alt?: string; className?: string; style?: CSSProperties }) {
  const t = useSite().cfg.theme
  const spec = /^(art|scene)\|/.test(src) ? src.replace(/@p/g, t.primary).replace(/@s/g, t.secondary) : src
  return <img src={img(spec)} alt={alt} loading="lazy" decoding="async" className={'object-cover ' + className} style={style} />
}

/* ───────── Contacto ───────── */
export const waUrl = (n: string, msg: string) => { const d = n.replace(/\D/g, ''); return `https://wa.me/${d.length === 10 ? '52' + d : d}?text=${encodeURIComponent(msg)}` }
const digits = (s: string) => s.replace(/\D/g, '')
export const isDemoNumber = (n: string) => digits(n).length < 10 || /0{7}/.test(digits(n))
export function useWhatsApp() {
  const { cfg, toast } = useSite()
  return (msg: string, e?: { currentTarget: Element }) => {
    const n = cfg.contact.whatsapp
    if (isDemoNumber(n)) return toast(`Demostración: aquí se abriría WhatsApp con el mensaje «${msg}»`)
    // Un enlace real funciona en más navegadores y vistas incrustadas que window.open
    const doc = e?.currentTarget.ownerDocument ?? document
    const a = doc.createElement('a')
    a.href = waUrl(n, msg)
    a.target = '_blank'; a.rel = 'noopener noreferrer'; doc.body.appendChild(a); a.click(); a.remove()
  }
}
export function WaButton({ msg, className = '', children }: { msg?: string; className?: string; children?: ReactNode }) {
  const { cfg } = useSite(); const wa = useWhatsApp()
  return <button type="button" onClick={e => wa(msg ?? `Hola ${cfg.brand.name}, me gustaría recibir información.`, e)} className={'min-h-11 ' + className}>{children ?? cfg.buttons.whatsapp}</button>
}
export function Social({ className = '' }: { className?: string }) {
  const { cfg, toast } = useSite()
  const list = [['Instagram', cfg.contact.instagram], ['Facebook', cfg.contact.facebook], ['TikTok', cfg.contact.tiktok]].filter(x => x[1])
  return <div className={'flex flex-wrap gap-x-4 gap-y-1 ' + className}>{list.map(([n, v]) => v.startsWith('https://')
    ? <a key={n} href={v} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline py-2">{n}</a>
    : <button key={n} onClick={() => toast(`Demostración: enlace a ${n} (${v})`)} className="underline-offset-4 hover:underline py-2">{n}</button>)}</div>
}

/* ───────── Marca y navegación ───────── */
export function Logo({ className = '' }: { className?: string }) {
  const { cfg } = useSite()
  return <a href="#top" onClick={e => go(e, 'top')} className={'flex items-center gap-2 font-head font-bold leading-none ' + className}>
    {cfg.brand.logo ? <img src={cfg.brand.logo} alt={cfg.brand.name} className="max-h-11 max-w-40 object-contain" /> : <span>{cfg.brand.name}</span>}
  </a>
}
export function CartButton({ className = '', label = 'Carrito' }: { className?: string; label?: string }) {
  const { lines, openCart } = useSite()
  const n = lines.reduce((a, l) => a + l.qty, 0)
  return <button onClick={openCart} className={'min-h-11 whitespace-nowrap font-semibold ' + className} aria-label={`${label}: ${n} artículos`}>{label} ({n})</button>
}
type NavProps = { links: [string, string][]; variant?: 'bar' | 'center' | 'pill' | 'strip' | 'minimal'; action?: ReactNode; className?: string; strip?: ReactNode; middle?: ReactNode }
export function Nav({ links, variant = 'bar', action, className = '', strip, middle }: NavProps) {
  const [open, setOpen] = useState(false)
  const show = useShow()
  const { cfg } = useSite()
  const items = links.filter(([id]) => show(id)).map(([id, label]) => [id, cfg.texts['nav_' + id] || label] as [string, string])
  const link = ([id, label]: [string, string]) => <a key={id} href={'#' + id} onClick={e => { setOpen(false); go(e, id) }} className="py-2 text-sm font-medium underline-offset-8 hover:underline">{label}</a>
  const burger = <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menú" className={`min-h-11 min-w-11 text-2xl ${variant === 'minimal' ? '' : 'lg:hidden'}`}>{open ? '✕' : '☰'}</button>
  const drawer = open && <nav className={`flex flex-col gap-1 border-t border-current/15 px-5 py-3 ${variant === 'minimal' ? '' : 'lg:hidden'}`}>{items.map(link)}</nav>
  const wrap = 'mx-auto flex max-w-7xl items-center gap-4 px-5 py-3'
  if (variant === 'center') return <header data-sec="top" className={'sticky top-0 z-30 ' + className}>
    <div className={wrap + ' justify-between'}><div className="flex-1">{burger}</div><Logo className="text-xl tracking-wide sm:text-3xl" /><div className="flex flex-1 justify-end">{action}</div></div>
    <nav className="hidden justify-center gap-10 border-t border-current/15 py-1 uppercase tracking-widest lg:flex">{items.map(link)}</nav>{drawer}
  </header>
  if (variant === 'pill') return <header data-sec="top" className={'sticky top-0 z-30 px-3 pt-3 ' + className}>
    <div className="mx-auto max-w-5xl rounded-3xl border border-current/10 bg-card/95 text-ink shadow-lg backdrop-blur">
      <div className="flex items-center justify-between gap-3 py-2 pl-5 pr-2"><Logo className="text-xl" /><nav className="hidden gap-7 lg:flex">{items.map(link)}</nav><div className="flex items-center gap-1">{action}{burger}</div></div>{drawer}
    </div>
  </header>
  return <header data-sec="top" className={'sticky top-0 z-30 ' + className}>
    {strip && <div className="bg-ink px-5 py-1.5 text-center text-xs text-page">{strip}</div>}
    <div className={wrap + ' justify-between'}><Logo className="text-lg sm:text-2xl" />{middle}{variant !== 'minimal' && <nav className="hidden gap-7 lg:flex">{items.map(link)}</nav>}<div className="flex items-center gap-2">{action}{burger}</div></div>{drawer}
  </header>
}

/* ───────── Pie y ubicación ───────── */
export function Footer({ variant = 'columns', className = 'bg-ink text-page' }: { variant?: 'columns' | 'big' | 'center'; className?: string }) {
  const { cfg } = useSite()
  const c = cfg.contact
  const note = <p className="mt-8 text-xs opacity-90">Sitio de demostración. Marca, productos, precios y datos ficticios.</p>
  if (variant === 'center') return <footer className={'lq-footer px-5 py-14 text-center ' + className}><Logo className="justify-center text-3xl" /><p className="mt-3 opacity-90">{cfg.brand.tagline}</p><p className="mt-4 text-sm opacity-90">{c.address}<br />{c.phone} · {c.email}</p><Social className="mt-3 justify-center text-sm" />{note}</footer>
  if (variant === 'big') return <footer className={'lq-footer px-5 pb-10 pt-16 ' + className}><div className="mx-auto max-w-7xl"><p className="break-words font-head text-[clamp(2.5rem,11vw,9rem)] font-bold leading-none">{cfg.brand.name}</p><div className="mt-8 grid gap-4 border-t border-current/20 pt-6 text-sm sm:grid-cols-3"><p>{c.address}</p><p>{c.hours}<br />{c.phone}</p><Social /></div>{note}</div></footer>
  return <footer className={'lq-footer px-5 py-14 ' + className}><div className="mx-auto grid max-w-7xl gap-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
    <div><Logo className="text-2xl" /><p className="mt-3 opacity-75">{cfg.brand.tagline}</p></div>
    <div><b>Visítanos</b><p className="mt-2 opacity-75">{c.address}<br />{c.hours}</p></div>
    <div><b>Contacto</b><p className="mt-2 opacity-75">{c.phone}<br />{c.email}</p></div>
    <div><b>Síguenos</b><Social className="mt-1 flex-col opacity-75" /></div>
  </div><div className="mx-auto max-w-7xl">{note}</div></footer>
}
export function Location({ className = '' }: { className?: string }) {
  const { cfg } = useSite(); const c = cfg.contact
  return <section data-sec="ubicacion" className={'px-5 py-16 ' + className}><div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
    <div><h2 className="text-3xl font-bold md:text-4xl">{cfg.texts.contactTitle || 'Visítanos'}</h2><p className="mt-4">{c.address}</p><p className="mt-2 font-semibold">{c.hours}</p><p className="mt-2 opacity-80">{c.phone} · {c.email}</p>
      <div className="mt-6 flex flex-wrap gap-3"><WaButton className="rounded-full bg-p px-6 font-semibold text-onp" />
        <a className="inline-flex min-h-11 items-center rounded-full border border-current/30 px-6 font-semibold" target="_blank" rel="noopener noreferrer" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address)}>Abrir en Google Maps</a></div></div>
    <svg viewBox="0 0 400 260" role="img" aria-label="Mapa ilustrativo" className="w-full rounded-2xl" style={{ background: 'color-mix(in srgb, var(--p) 10%, var(--card))' }}>
      <g stroke="var(--card)" strokeWidth="14" fill="none"><path d="M-10 70L410 110M-10 190L410 170M90 -10L130 270M270 -10L250 270M180 -10L400 200" /></g>
      <circle cx="200" cy="130" r="34" fill="var(--p)" opacity=".2" /><path d="M200 140c-30-34-22-62 0-62s30 28 0 62z" fill="var(--p)" /><circle cx="200" cy="100" r="8" fill="var(--onp)" />
      <text x="12" y="248" fontSize="11" fill="currentColor" opacity=".6">Mapa ilustrativo</text>
    </svg>
  </div></section>
}
export function Gallery({ title, className = '' }: { title: string; className?: string }) {
  const { cfg } = useSite()
  return <section data-sec="galeria" className={'px-5 py-20 ' + className}><div className="mx-auto max-w-6xl"><h2 className="text-4xl font-bold uppercase">{title}</h2>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{cfg.gallery.map(g => <figure key={g.id}><Img src={g.image} alt={g.caption} className="aspect-[4/3] w-full rounded-xl" /><figcaption className="mt-2 text-sm font-semibold">{g.caption}</figcaption></figure>)}</div></div></section>
}
export function Testimonials({ className = '', variant = 'cards' }: { className?: string; variant?: 'cards' | 'quote' }) {
  const { cfg } = useSite()
  if (!cfg.testimonials.length) return null
  return <section data-sec="testimonios" className={'px-5 py-16 ' + className}><div className="mx-auto max-w-6xl">
    <p className="text-center text-xs uppercase tracking-widest opacity-70">Testimonios ficticios · contenido de demostración</p>
    <div className={`mt-8 grid gap-6 ${variant === 'cards' ? 'md:grid-cols-3' : 'mx-auto max-w-3xl text-center'}`}>{cfg.testimonials.slice(0, variant === 'quote' ? 2 : 6).map(t =>
      <figure key={t.id} className={variant === 'cards' ? 'rounded-2xl bg-card p-6 text-ink shadow-sm' : ''}><blockquote className={variant === 'quote' ? 'font-head text-2xl md:text-3xl' : ''}>“{t.text}”</blockquote><figcaption className="mt-3 text-sm font-semibold opacity-70">— {t.name}</figcaption></figure>)}</div>
  </div></section>
}

/* ───────── Formulario ───────── */
export type Field = { name: string; label: string; type?: 'text' | 'tel' | 'date' | 'time' | 'textarea' | 'select'; options?: string[]; optional?: boolean }
export function Form({ fields, title, className = '', values, buttonClass = 'bg-p text-onp rounded-full' }: { fields: Field[]; title: string; className?: string; values?: Record<string, string>; buttonClass?: string }) {
  const { cfg } = useSite(); const wa = useWhatsApp()
  const [done, setDone] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setDone(`${title} — ` + fields.map(f => data.get(f.name) ? `${f.label}: ${data.get(f.name)}` : '').filter(Boolean).join('; '))
  }
  if (done) return <div role="status" className={'rounded-2xl border border-current/20 p-6 ' + className}>
    <p className="text-lg font-bold">Solicitud lista (demostración)</p><p className="mt-2 text-sm opacity-80">No se envió ningún dato. Así quedaría el mensaje:</p><p className="mt-2 text-sm">{done}</p>
    <div className="mt-4 flex flex-wrap gap-3"><button onClick={e => wa(done, e)} className={'min-h-11 px-5 font-semibold ' + buttonClass}>Continuar por WhatsApp</button><button onClick={() => setDone('')} className="min-h-11 px-3 underline">Nueva solicitud</button></div>
  </div>
  return <form onSubmit={submit} className={'grid gap-3 sm:grid-cols-2 ' + className}>
    {fields.map(f => <label key={f.name + (values?.[f.name] ?? '')} className={`block text-sm font-semibold ${f.type === 'textarea' ? 'sm:col-span-2' : ''}`}>{f.label}
      {f.type === 'textarea' ? <textarea name={f.name} rows={3} required={!f.optional} defaultValue={values?.[f.name]} className="field mt-1 font-normal" />
        : f.type === 'select' ? <select name={f.name} defaultValue={values?.[f.name]} className="field mt-1 font-normal">{f.options!.map(o => <option key={o}>{o}</option>)}</select>
          : <input name={f.name} type={f.type ?? 'text'} required={!f.optional} defaultValue={values?.[f.name]} className="field mt-1 font-normal" />}
    </label>)}
    <button className={'min-h-12 px-6 font-bold sm:col-span-2 ' + buttonClass}>{cfg.buttons.send}</button>
  </form>
}

/* ───────── Catálogo ───────── */
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
export function useCatalog() {
  const { cfg } = useSite()
  const [q, setQ] = useState(''); const [cat, setCat] = useState('Todos'); const [sort, setSort] = useState('')
  const items = useMemo(() => {
    const out = cfg.products.filter(p => (cat === 'Todos' || p.category === cat) && norm(p.name + ' ' + p.desc + ' ' + p.category).includes(norm(q)))
    return sort ? [...out].sort((a, b) => sort === 'asc' ? a.price - b.price : b.price - a.price) : out
  }, [cfg.products, q, cat, sort])
  return { q, setQ, cat, setCat, sort, setSort, items, cats: ['Todos', ...cfg.categories] }
}
export type Catalog = ReturnType<typeof useCatalog>
export const Search = ({ k, className = '', placeholder = 'Buscar productos…' }: { k: Catalog; className?: string; placeholder?: string }) =>
  <input type="search" aria-label="Buscar productos" placeholder={placeholder} value={k.q} onChange={e => k.setQ(e.target.value)} className={'field ' + className} />
export const Sort = ({ k, className = '' }: { k: Catalog; className?: string }) =>
  <select aria-label="Ordenar" value={k.sort} onChange={e => k.setSort(e.target.value)} className={'field !w-auto ' + className}><option value="">Destacados</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option></select>
export const Chips = ({ k, className = '', on = 'bg-p text-onp border-transparent', base = 'rounded-full' }: { k: Catalog; className?: string; on?: string; base?: string }) =>
  <div role="group" aria-label="Categorías" className={'noscroll flex gap-2 overflow-x-auto ' + className}>{k.cats.map(c =>
    <button key={c} aria-pressed={k.cat === c} onClick={() => k.setCat(c)} className={`min-h-11 shrink-0 border border-current/20 px-4 text-sm font-semibold ${base} ${k.cat === c ? on : ''}`}>{c}</button>)}</div>
export const Empty = () => <p className="col-span-full py-10 text-center opacity-70">No encontramos resultados. Prueba con otra búsqueda o categoría.</p>
export function AddButton({ item, className = 'rounded-full bg-p text-onp px-4', label }: { item: Item; className?: string; label?: string }) {
  const { add, view, cfg, tpl } = useSite()
  const out = tpl.type !== 'informativa' && item.stock <= 0
  return <button disabled={out} onClick={() => item.variants.length ? view(item) : add(item)} className={'min-h-11 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50 ' + className}>{out ? 'Agotado' : label ?? cfg.buttons.add}</button>
}

/* ───────── Proveedor: carrito, detalle, pedido ───────── */
export function SiteRoot({ cfg: raw, tpl, onSale }: { cfg: SiteConfig; tpl: Template; onSale?: Ctx['onSale'] }) {
  const cfg = useMemo(() => ({ ...raw, products: raw.products.map(p => ({ ...p, name: tpl.type !== 'informativa' && p.stock <= 0 ? p.name + ' · Agotado' : p.name, variants: p.variants.map(v => v.trim()).filter(Boolean) })) }), [raw, tpl])
  const [lines, setLines] = useState<Line[]>([])
  const [drawer, setDrawer] = useState(false)
  const [item, setItem] = useState<Item | null>(null)
  const [msg, setMsg] = useState('')
  useEffect(() => { if (msg) { const t = setTimeout(() => setMsg(''), 4500); return () => clearTimeout(t) } }, [msg])
  /** Piezas disponibles; sin id (ej. pizza armada) no se controla inventario. */
  const left = (id?: string) => tpl.type === 'informativa' ? Infinity : cfg.products.find(p => p.id === id)?.stock ?? Infinity
  const room = (id: string | undefined) => left(id) - lines.filter(l => id && l.id === id).reduce((a, l) => a + l.qty, 0)
  const noStock = (id?: string) => setMsg(left(id) > 0 ? (left(id) === 1 ? 'Solo queda 1 pieza y ya está en tu lista.' : `Solo quedan ${left(id)} piezas y ya están en tu lista.`) : 'Este producto está agotado.')
  const push = (n: Omit<Line, 'qty'>, qty = 1) => {
    if (qty > room(n.id)) return noStock(n.id)
    setLines(ls => ls.some(l => l.key === n.key) ? ls.map(l => l.key === n.key ? { ...l, qty: l.qty + qty } : l) : [...ls, { ...n, qty }])
    setMsg(`Agregado: ${n.name}${n.note ? ' · ' + n.note : ''}`)
  }
  const value: Ctx = {
    cfg, tpl, lines,
    add: (it, v = '', qty = 1) => push({ key: it.id + v, id: it.id, name: it.name, price: it.price, note: v, image: it.image }, qty),
    addCustom: (name, price, note, image, id) => push({ key: name + note, id, name, price, note, image }), onSale,
    setQty: (k, q) => {
      const l = lines.find(x => x.key === k)
      if (l && q > l.qty && q - l.qty > room(l.id)) return noStock(l.id)
      setLines(ls => q < 1 ? ls.filter(x => x.key !== k) : ls.map(x => x.key === k ? { ...x, qty: q } : x))
    },
    clear: () => setLines([]), openCart: () => setDrawer(true), view: setItem, toast: setMsg,
  }
  const t = cfg.theme
  const vars = {
    '--p': t.primary, '--s': t.secondary, '--bg': t.bg, '--ink': t.ink, '--card': t.card,
    '--onp': readable(t.primary), '--ons': readable(t.secondary),
    '--fh': `'${t.fontHead}'`, '--fb': `'${t.fontBody}'`,
    '--lq-p': waves(readable(readable(t.primary)), .24), '--lq-s': waves(readable(readable(t.secondary)), .24),
    '--lq-ink': waves(t.bg, .2), '--lq-soft': waves(t.primary, .22),
  } as CSSProperties
  return <C.Provider value={value}>
    <div className={'site' + (cfg.liquid !== false ? ' liquid' : '')} style={vars}>
      <tpl.Page />
      {item && <Detail item={item} close={() => setItem(null)} />}
      {drawer && <Cart close={() => setDrawer(false)} />}
      {msg && <div role="status" onClick={() => setMsg('')} className="rise fixed inset-x-3 bottom-4 z-[60] mx-auto max-w-md rounded-xl bg-neutral-900 px-4 py-3 text-center text-sm text-white shadow-2xl">{msg}</div>}
    </div>
  </C.Provider>
}
function Modal({ close, children, side, label }: { close: () => void; children: ReactNode; side?: boolean; label: string }) {
  return <div className={`fixed inset-0 z-50 flex bg-black/55 ${side ? 'justify-end' : 'items-center justify-center p-3'}`} onClick={close} onKeyDown={e => e.key === 'Escape' && close()}>
    <div role="dialog" aria-modal="true" aria-label={label} onClick={e => e.stopPropagation()} className={`rise relative overflow-y-auto bg-card text-ink shadow-2xl ${side ? 'h-full w-full max-w-md' : 'max-h-[94vh] w-full max-w-3xl rounded-2xl'}`}>
      <button autoFocus onClick={close} aria-label="Cerrar" className="absolute right-2 top-2 z-10 h-11 w-11 rounded-full bg-black/60 text-white">✕</button>{children}</div>
  </div>
}
function Detail({ item, close }: { item: Item; close: () => void }) {
  const { add, tpl, cfg } = useSite()
  const [v, setV] = useState(item.variants[0] ?? ''); const [q, setQ] = useState(1)
  const now = cfg.products.find(p => p.id === item.id) ?? item
  const tracked = tpl.type !== 'informativa'
  return <Modal close={close} label={item.name}><div className="grid md:grid-cols-2">
    <Img src={item.image} alt={item.name} className="aspect-square h-full w-full" />
    <div className="p-6"><p className="text-xs uppercase tracking-widest opacity-75">{item.category}</p><h3 className="mt-1 text-2xl font-bold">{item.name}</h3><p className="mt-2 text-xl font-bold">{money(item.price)}</p><p className="mt-3 opacity-80">{item.desc || 'Producto de demostración.'}</p>
      {tracked && now.stock <= now.min && <p className="mt-2 text-sm font-bold">{now.stock <= 0 ? 'Agotado por el momento' : `Últimas ${now.stock} piezas`}</p>}
      {item.variants.length > 0 && <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Opciones">{item.variants.map(x => <button key={x} aria-pressed={v === x} onClick={() => setV(x)} className={`min-h-11 min-w-11 rounded-lg border px-3 text-sm ${v === x ? 'border-transparent bg-p text-onp' : 'border-current/25'}`}>{x}</button>)}</div>}
      {tpl.type === 'informativa' || tpl.noCart ? <WaButton msg={`Hola ${cfg.brand.name}, me interesa: ${item.name}${v ? ` (${v})` : ''}.`} className="mt-6 w-full rounded-full bg-p font-bold text-onp" /> : <div className="mt-6 flex gap-3">
        <div className="flex items-center rounded-full border border-current/25"><button aria-label="Menos" className="h-11 w-11" onClick={() => setQ(Math.max(1, q - 1))}>−</button><span aria-live="polite">{q}</span><button aria-label="Más" className="h-11 w-11" onClick={() => setQ(Math.min(q + 1, Math.max(1, now.stock)))}>+</button></div>
        <button disabled={now.stock <= 0} onClick={() => { add(now, v, q); close() }} className="min-h-11 flex-1 rounded-full bg-p px-4 font-bold text-onp disabled:opacity-50">{now.stock <= 0 ? 'Agotado' : cfg.buttons.add}</button></div>}
    </div></div></Modal>
}
function Cart({ close }: { close: () => void }) {
  const { cfg, tpl, lines, setQty, clear, onSale } = useSite(); const wa = useWhatsApp()
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false)
  const [step, setStep] = useState<'cart' | 'data' | 'done'>('cart')
  const [order, setOrder] = useState({ folio: '', name: '', delivery: '', total: 0, items: '' })
  const total = lines.reduce((a, l) => a + l.price * l.qty, 0)
  const text = lines.map(l => `${l.qty} × ${l.name}${l.note ? ` (${l.note})` : ''}`).join(', ')
  const shop = tpl.type === 'tienda'
  const confirm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const d = new FormData(e.currentTarget)
    if (busy) return
    setBusy(true); const r = onSale ? await onSale(lines) : null; setBusy(false)
    if (r && 'error' in r) return setError(r.error)
    setError('')
    setOrder({ folio: r?.folio ?? 'DEMO', name: String(d.get('name')), delivery: String(d.get('delivery')), total, items: text })
    setStep('done'); clear()
  }
  return <Modal close={close} side label={shop ? 'Carrito' : 'Mi lista'}><div className="p-5">
    <h2 className="text-2xl font-bold">{step === 'done' ? 'Pedido confirmado' : step === 'data' ? 'Datos del pedido' : shop ? 'Tu carrito' : 'Tu lista'}</h2>
    {step === 'cart' && (lines.length === 0 ? <p className="mt-6 opacity-70">Aún no agregas productos.</p> : <>
      <ul className="mt-4 divide-y divide-current/10">{lines.map(l => <li key={l.key} className="flex gap-3 py-3"><Img src={l.image} className="h-16 w-16 shrink-0 rounded-lg" />
        <div className="min-w-0 flex-1"><p className="font-semibold">{l.name}</p><p className="text-xs opacity-70">{l.note}</p><p className="text-sm">{money(l.price * l.qty)}</p></div>
        <div className="flex items-center"><button aria-label={'Quitar uno de ' + l.name} className="h-11 w-9" onClick={() => setQty(l.key, l.qty - 1)}>−</button><span>{l.qty}</span><button aria-label={'Agregar uno de ' + l.name} className="h-11 w-9" onClick={() => setQty(l.key, l.qty + 1)}>+</button></div></li>)}</ul>
      <p className="mt-4 flex justify-between text-lg font-bold"><span>Total estimado</span><span>{money(total)}</span></p>
      {shop ? <button onClick={() => setStep('data')} className="mt-4 min-h-12 w-full rounded-full bg-p font-bold text-onp">Continuar pedido</button>
        : <button onClick={e => wa(`Hola ${cfg.brand.name}, quiero consultar: ${text}. Total estimado ${money(total)}.`, e)} className="mt-4 min-h-12 w-full rounded-full bg-p font-bold text-onp">Consultar lista por WhatsApp</button>}
    </>)}
    {step === 'data' && <form onSubmit={confirm} className="mt-4 grid gap-3">
      <label className="text-sm font-semibold">Nombre<input name="name" required className="field mt-1" /></label>
      <label className="text-sm font-semibold">Teléfono<input name="tel" type="tel" required className="field mt-1" /></label>
      <label className="text-sm font-semibold">Entrega<select name="delivery" className="field mt-1"><option>Recoger en tienda</option><option>Envío a domicilio</option></select></label>
      <label className="text-sm font-semibold">Dirección o notas<textarea name="notes" rows={2} className="field mt-1" /></label>
      <p className="rounded-lg bg-current/5 p-3 text-sm">Compra simulada: no se solicita tarjeta ni se realiza ningún cobro.</p>
      <p className="font-bold">Total: {money(total)}</p>
      {error && <p role="alert" className="rounded-lg border-2 border-current p-3 text-sm font-bold">{error}</p>}
      <button className="min-h-12 rounded-full bg-p font-bold text-onp">Confirmar pedido de demostración</button>
      <button type="button" onClick={() => setStep('cart')} className="min-h-11 underline">Volver</button>
    </form>}
    {step === 'done' && <div role="status" className="mt-4"><p className="text-5xl">✓</p><p className="mt-3">Gracias, {order.name}. Folio <b>{order.folio}</b>.</p><p className="mt-2 text-sm opacity-80">{order.items}</p><p className="mt-2 font-bold">{money(order.total)} · {order.delivery}</p><p className="mt-3 text-sm opacity-70">Demostración: no se cobró ni se envió nada.</p><button onClick={close} className="mt-5 min-h-12 w-full rounded-full border border-current/30 font-bold">Seguir viendo</button></div>}
  </div></Modal>
}
