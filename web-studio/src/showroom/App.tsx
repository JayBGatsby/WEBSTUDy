import { useEffect, useRef, useState } from 'react'
import { TEMPLATES, GROUPS, resolve } from '../core/registry'
import { update, useStore } from '../core/store'
import type { SiteType } from '../core/types'
import { SiteRoot } from '../site/kit'
import { Frame } from './Frame'
import { Editor } from './Editor'
import { Admin } from './Admin'
import { recordSale, sellable, soldOut } from '../core/inventory'
import { useDrafts, setDraft } from './drafts'
import { btn, primary, Confirm } from './ui'
import { go, useRoute } from './route'

const TYPE: Record<SiteType, string> = { informativa: 'Página informativa', catalogo: 'Catálogo', tienda: 'Tienda en línea' }
const BADGE: Record<SiteType, string> = { informativa: 'bg-sky-100 text-sky-900', catalogo: 'bg-amber-100 text-amber-900', tienda: 'bg-emerald-100 text-emerald-900' }
const DEVICES = [['Escritorio', 1366], ['Tablet', 820], ['Móvil', 390]] as const
const toggleFav = (id: string) => update(s => ({ favorites: s.favorites.includes(id) ? s.favorites.filter(x => x !== id) : [...s.favorites, id] }))
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

async function duplicate(id: string, cfg: ReturnType<typeof resolve>) {
  if (!cfg) return
  const nid = `${cfg.tpl.id}~${Date.now().toString(36)}`
  await update(s => ({ variants: [...s.variants, { id: nid, base: cfg.tpl.id, label: `${cfg.label} (copia ${s.variants.filter(v => v.base === cfg.tpl.id).length + 1})` }], overrides: { ...s.overrides, [nid]: structuredClone(cfg.cfg) } }))
  go(`#/editar/${nid}`)
}

function Thumb({ id }: { id: string }) {
  const s = useStore(); const drafts = useDrafts(); const r = resolve(s, id)!
  const ref = useRef<HTMLDivElement>(null); const [seen, setSeen] = useState(false)
  useEffect(() => { const o = new IntersectionObserver(es => setSeen(es[es.length - 1].isIntersecting), { rootMargin: '700px' }); o.observe(ref.current!); return () => o.disconnect() }, [])
  return <div ref={ref} className="aspect-[4/3] bg-zinc-100">{seen && <Frame thumb width={1200} className="h-full w-full"><SiteRoot cfg={drafts[id] ?? r.cfg} tpl={r.tpl} /></Frame>}</div>
}
function Card({ id }: { id: string }) {
  const s = useStore(); const r = resolve(s, id)
  if (!r) return null
  const fav = s.favorites.includes(id)
  return <article className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:shadow-xl" data-card={id}>
    <a href={`#/ver/${id}`} aria-label={'Vista previa de ' + r.label}><Thumb id={id} /></a>
    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-start justify-between gap-2"><div><p className="text-xs uppercase tracking-wider text-zinc-500">{r.tpl.sector}</p><h3 className="font-semibold">{r.label}</h3></div>
        <button aria-pressed={fav} aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'} onClick={() => toggleFav(id)} className={`h-11 w-11 text-2xl ${fav ? 'text-amber-500' : 'text-zinc-300'}`}>★</button></div>
      <p className="mt-1 flex-1 text-sm text-zinc-600">{r.tpl.style}</p>
      <p className="mt-2 flex flex-wrap gap-1"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${BADGE[r.tpl.type]}`}>{TYPE[r.tpl.type]}</span>{r.isVariant && <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-900">Variante</span>}</p>
      <div className="mt-3 flex flex-wrap gap-2"><a href={`#/demo/${id}`} className={primary}>Abrir demo</a><a href={`#/editar/${id}`} className={btn}>Personalizar</a><button className={btn} onClick={() => duplicate(id, r)}>Duplicar</button>
        {sellable(r.tpl) && <a href={`#/admin/${id}`} className={btn}>Inventario{soldOut(r.cfg).length > 0 && <span className="rounded-full bg-red-700 px-1.5 text-xs text-white">{soldOut(r.cfg).length} agotado(s)</span>}</a>}
        {r.isVariant && <Confirm onYes={() => { setDraft(id, null); update(st => { const o = { ...st.overrides }; delete o[id]; const v = { ...st.sales }; delete v[id]; return { sales: v, overrides: o, variants: st.variants.filter(v => v.id !== id), favorites: st.favorites.filter(x => x !== id), recents: st.recents.filter(x => x !== id) } }) }}>Borrar</Confirm>}</div>
    </div>
  </article>
}
const grid = 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3'

function Header({ view }: { view: string }) {
  const s = useStore()
  return <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2">
    <input aria-label="Nombre de la agencia (editable)" title="Haz clic para cambiar el nombre" value={s.agency} onChange={e => update(() => ({ agency: e.target.value }))} className="min-h-11 w-48 rounded-lg border border-transparent bg-transparent text-lg font-bold tracking-tight hover:border-zinc-300" />
    <nav className="flex gap-1 text-sm">{[['', 'Panel'], ['biblioteca', 'Biblioteca'], ['favoritos', 'Favoritos']].map(([h, l]) => <a key={h} href={'#/' + h} aria-current={view === h ? 'page' : undefined} className={`flex min-h-10 items-center rounded-lg px-3 ${view === h ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-100'}`}>{l}</a>)}</nav>
  </div></header>
}
let filters = { q: '', group: '', type: '' as '' | SiteType }
function Library({ favOnly }: { favOnly?: boolean }) {
  const s = useStore()
  const [f, setF] = useState(filters)
  const change = (p: Partial<typeof filters>) => { filters = { ...f, ...p }; setF(filters) }
  const ids = [...TEMPLATES.map(t => t.id), ...s.variants.map(v => v.id)].filter(id => {
    const r = resolve(s, id)!
    return (!favOnly || s.favorites.includes(id)) && (!f.group || r.tpl.group === f.group) && (!f.type || r.tpl.type === f.type) && norm([r.label, r.tpl.sector, r.tpl.group, r.tpl.style, r.cfg.brand.name, TYPE[r.tpl.type]].join(' ')).includes(norm(f.q.trim()))
  })
  const chip = (on: boolean) => `min-h-10 shrink-0 rounded-full border px-4 text-sm ${on ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-300 bg-white'}`
  return <main className="mx-auto max-w-7xl px-4 py-8">
    <h1 className="text-3xl font-bold tracking-tight">{favOnly ? 'Favoritos' : 'Biblioteca de diseños'}</h1>
    <div className="mt-5 flex flex-col gap-3 md:flex-row"><input type="search" aria-label="Buscar diseños" placeholder="Buscar por nombre o giro: café, barbería, tienda…" value={f.q} onChange={e => change({ q: e.target.value })} className="min-h-11 flex-1 rounded-xl border border-zinc-300 bg-white px-4" />
      <select aria-label="Tipo de sitio" value={f.type} onChange={e => change({ type: e.target.value as SiteType })} className="min-h-11 rounded-xl border border-zinc-300 bg-white px-3"><option value="">Todos los tipos</option>{Object.entries(TYPE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
    <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Categorías">{['', ...GROUPS].map(g => <button key={g} aria-pressed={f.group === g} onClick={() => change({ group: g })} className={chip(f.group === g)}>{g || 'Todas'}</button>)}</div>
    <p className="my-4 text-sm text-zinc-500" aria-live="polite">{ids.length} diseño(s)</p>
    <div className={grid}>{ids.map(id => <Card key={id} id={id} />)}</div>
    {!ids.length && <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500">{favOnly && !s.favorites.length ? 'Marca diseños con ★ para verlos aquí.' : 'Sin resultados.'} <button className="underline" onClick={() => change({ q: '', group: '', type: '' })}>Limpiar filtros</button></div>}
  </main>
}
function Panel() {
  const s = useStore()
  const recents = s.recents.filter(id => resolve(s, id)).slice(0, 3)
  return <main className="mx-auto max-w-7xl px-4 py-8">
    <section className="relative isolate overflow-hidden rounded-3xl bg-zinc-950 px-6 py-12 text-white md:px-12"><span aria-hidden className="lq-blob -right-16 -top-24 h-80 w-80 bg-indigo-500" /><span aria-hidden className="lq-blob -bottom-28 right-40 h-72 w-72 bg-fuchsia-500 [animation-delay:-5s]" /><p className="text-sm uppercase tracking-[.3em] text-zinc-400">{s.agency}</p><h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Un sitio para cada negocio</h1><p className="mt-3 max-w-xl text-zinc-300">Elige un giro, muestra propuestas y personaliza una frente a tu cliente.</p>
      <div className="mt-6 flex flex-wrap gap-3"><a href="#/biblioteca" onClick={() => { filters = { q: '', group: '', type: '' } }} className="inline-flex min-h-12 items-center rounded-xl bg-white px-6 font-semibold text-zinc-900">Ver biblioteca</a></div>
      <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">{[[TEMPLATES.length, 'diseños base'], ...(['tienda', 'catalogo', 'informativa'] as const).map(k => [TEMPLATES.filter(t => t.type === k).length, { tienda: 'tiendas en línea', catalogo: 'catálogos', informativa: 'páginas informativas' }[k]])].map(([n, l]) => <div key={String(l)}><dt className="text-4xl font-semibold">{n}</dt><dd className="text-sm text-zinc-400">{l}</dd></div>)}</dl></section>
    <h2 className="mb-4 mt-10 text-xl font-bold">Categorías</h2>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{GROUPS.map(g => <button key={g} onClick={() => { filters = { q: '', group: g, type: '' }; go('#/biblioteca') }} className="rounded-2xl border border-zinc-200 bg-white p-5 text-left hover:border-zinc-900"><span className="block font-semibold">{g}</span><span className="text-sm text-zinc-500">{TEMPLATES.filter(t => t.group === g).map(t => t.sector).join(' · ')}</span></button>)}</div>
    <h2 className="mb-4 mt-10 text-xl font-bold">Diseños recientes</h2>
    {recents.length ? <div className={grid}>{recents.map(id => <Card key={id} id={id} />)}</div> : <p className="text-zinc-500">Aquí aparecerán los diseños que abras.</p>}
  </main>
}

function Workspace({ id, mode }: { id: string; mode: 'ver' | 'editar' | 'demo' }) {
  const s = useStore(); const drafts = useDrafts(); const r = resolve(s, id)
  const [device, setDevice] = useState(0)
  const [tab, setTab] = useState<'form' | 'view'>('form')
  useEffect(() => { if (resolve(s, id)) update(st => ({ recents: [id, ...st.recents.filter(x => x !== id)].slice(0, 8) })) }, [id])
  useEffect(() => {
    if (mode !== 'demo') return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && go(`#/ver/${id}`)
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc)
  }, [id, mode])
  if (!r) return <main className="p-10">Ese diseño no existe. <a className="underline" href="#/biblioteca">Volver</a></main>
  const cfg = drafts[id] ?? r.cfg
  const site = <SiteRoot key={id} cfg={cfg} tpl={r.tpl} onSale={lines => recordSale(id, r.tpl, 'tienda', lines)} />
  const out = sellable(r.tpl) ? soldOut(cfg) : []
  if (mode === 'demo') return <div className="fixed inset-0"><Frame className="h-full w-full">{site}</Frame>
    <a href={`#/ver/${id}`} aria-label="Salir de la demostración" className="fixed bottom-20 left-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-xs font-semibold text-white opacity-60 hover:opacity-100">✕</a></div>
  const editing = mode === 'editar'
  return <div className="flex h-dvh flex-col bg-zinc-200">
    <div className="flex flex-wrap items-center gap-2 border-b border-zinc-300 bg-white px-3 py-2">
      <a href="#/biblioteca" className={btn}>← Biblioteca</a>
      <p className="min-w-0 flex-1 truncate text-sm font-semibold">{r.label} <span className="font-normal text-zinc-500">· {r.tpl.sector} · {TYPE[r.tpl.type]}</span></p>
      <div className="flex gap-1" role="group" aria-label="Dispositivo">{DEVICES.map(([n], i) => <button key={n} aria-pressed={device === i} onClick={() => { setDevice(i); setTab('view') }} className={btn + (device === i ? ' !bg-zinc-900 !text-white' : '')}>{n}</button>)}</div>
      {!editing && <button className={btn} aria-pressed={s.favorites.includes(id)} onClick={() => toggleFav(id)}>{s.favorites.includes(id) ? '★ Favorito' : '☆ Favorito'}</button>}
      <button className={btn} onClick={() => duplicate(id, { ...r, cfg })}>Duplicar</button>
      <a href={editing ? `#/ver/${id}` : `#/editar/${id}`} className={btn}>{editing ? 'Cerrar editor' : 'Personalizar'}</a>
      {sellable(r.tpl) && <a href={`#/admin/${id}`} className={btn}>Inventario</a>}
      <a href={`#/demo/${id}`} className={primary}>Pantalla completa</a>
    </div>
    {out.length > 0 && <div role="alert" className="flex flex-wrap items-center gap-2 border-b border-red-300 bg-red-50 px-3 py-2 text-sm text-red-900"><p className="min-w-0 flex-1"><b>Aviso al vendedor:</b> se terminó {out.map(p => p.name).join(', ')}.</p><a href={`#/admin/${id}`} className={btn}>Reabastecer</a></div>}
    {editing && <div className="grid grid-cols-2 bg-white text-sm md:hidden">{(['form', 'view'] as const).map(t => <button key={t} onClick={() => setTab(t)} className={`min-h-11 border-b-2 ${tab === t ? 'border-zinc-900 font-semibold' : 'border-transparent'}`}>{t === 'form' ? 'Editar' : 'Vista previa'}</button>)}</div>}
    <div className="flex min-h-0 flex-1">
      {editing && <aside className={`w-full shrink-0 border-r border-zinc-300 md:block md:w-80 lg:w-96 ${tab === 'form' ? '' : 'hidden'}`}><Editor key={id} id={id} tpl={r.tpl} cfg={cfg} isVariant={r.isVariant} /></aside>}
      <div className={`min-w-0 flex-1 p-2 md:p-4 ${editing && tab === 'form' ? 'hidden md:block' : ''}`}><Frame width={DEVICES[device][1]} className="h-full w-full">{site}</Frame></div>
    </div>
  </div>
}
export default function App() {
  const s = useStore()
  const [, view = '', id = ''] = useRoute().split('/')
  useEffect(() => { window.scrollTo(0, 0); document.title = `${s.agency} · Catálogo` }, [view, id, s.agency])
  if (!s.ready) return <p className="p-10 text-zinc-500">Cargando catálogo…</p>
  if (view === 'admin') return <Admin key={id} id={id} />
  if (view === 'ver' || view === 'editar' || view === 'demo') return <Workspace key={id} id={id} mode={view} />
  return <div className="liquid min-h-screen bg-zinc-50 text-zinc-900"><Header view={view} />
    {view === 'biblioteca' ? <Library key="b" /> : view === 'favoritos' ? <Library key="f" favOnly /> : <Panel />}</div>
}
