import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

const stripes = { background: 'repeating-linear-gradient(-45deg,var(--p) 0 18px,var(--ink) 18px 36px)' }
function Page() {
  const { cfg, add, lines } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const [list, setList] = useState(false)
  return <>
    <K.Nav className="bg-ink text-page" links={[['productos', 'Catálogo'], ['servicios', 'Servicios'], ['ubicacion', 'Mostrador']]} action={<K.CartButton label="Cotización" className="bg-p px-4 text-sm uppercase text-onp" />} />
    <main>
    <div aria-hidden className="h-3" style={stripes} />
    {show('hero') && <section className="bg-p text-onp"><div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-2">
      <div className="px-5 py-12 md:py-20"><p className="font-bold uppercase tracking-[.3em]">{t.eyebrow}</p><h1 className="mt-3 text-5xl font-bold uppercase leading-[.95] md:text-7xl">{t.title}</h1><p className="mt-5 max-w-md text-lg">{t.subtitle}</p>
        <form className="mt-7 flex max-w-lg border-4 border-ink bg-card text-ink" onSubmit={e => { e.preventDefault(); K.go(e, 'productos') }}><input aria-label="Buscar herramienta" value={k.q} onChange={e => k.setQ(e.target.value)} placeholder="¿Qué necesitas reparar?" className="min-h-14 min-w-0 flex-1 bg-transparent px-4" /><button className="bg-ink px-6 font-bold uppercase text-page">Buscar</button></form></div>
      <K.Img src={cfg.images.hero} alt="Herramientas" className="h-full min-h-72 w-full" />
    </div></section>}
    {show('productos') && <section data-sec="productos" className="mx-auto max-w-7xl px-5 py-14">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-4 border-ink pb-3"><h2 className="text-4xl font-bold uppercase">{t.catalogTitle}</h2><div className="flex gap-2"><button aria-pressed={!list} onClick={() => setList(false)} className={`min-h-11 px-4 font-bold ${!list ? 'bg-ink text-page' : 'border border-ink/30'}`}>Cuadrícula</button><button aria-pressed={list} onClick={() => setList(true)} className={`min-h-11 px-4 font-bold ${list ? 'bg-ink text-page' : 'border border-ink/30'}`}>Lista</button></div></div>
      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center"><K.Search k={k} className="md:max-w-xs" /><K.Chips k={k} base="" on="bg-ink text-page" /><K.Sort k={k} /></div>
      <div className={`mt-6 grid gap-px border border-ink/20 bg-ink/20 ${list ? '' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>{k.items.map(p => <article key={p.id} className={`bg-card p-4 ${list ? 'flex flex-wrap items-center gap-4' : 'flex flex-col'}`}>
        <K.Img src={p.image} alt={p.name} className={list ? 'h-16 w-16' : 'aspect-square w-full'} />
        <div className="min-w-40 flex-1"><p className="font-mono text-xs opacity-75">SKU {p.id.toUpperCase()} · {p.category}</p><h3 className="text-lg font-bold uppercase leading-tight">{p.name}</h3><p className="text-sm opacity-70">{p.desc}</p></div>
        <div className="mt-3 flex items-center justify-between gap-4"><b className="font-head text-2xl">{K.money(p.price)}</b><button onClick={() => add(p)} className="min-h-11 bg-p px-4 text-sm font-bold uppercase text-onp">{lines.some(l => l.key === p.id) ? '✓ En cotización' : '+ Cotizar'}</button></div>
      </article>)}{!k.items.length && <div className="col-span-full bg-card"><K.Empty /></div>}</div>
    </section>}
    {show('servicios') && <section data-sec="servicios" className="bg-ink px-5 py-16 text-page"><div className="mx-auto max-w-7xl"><h2 className="text-4xl font-bold uppercase">{t.extraTitle}</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{cfg.services.map(s => <div key={s.id} className="border-l-8 border-p pl-5"><h3 className="text-2xl font-bold uppercase">{s.name}</h3><p className="mt-2 opacity-75">{s.desc}</p><p className="mt-3 font-bold text-p">{s.price}</p></div>)}</div></div></section>}
    {show('ubicacion') && <K.Location />}
    <div aria-hidden className="h-3" style={stripes} />
    </main>
    <K.Footer />
  </>
}
export default {
  id: 'ferreteria', order: 4, sector: 'Ferretería', group: 'Tiendas y comercios', type: 'catalogo', name: 'Obra firme', style: 'Industrial: franjas, buscador protagonista, vista de lista y SKU', Page,
  sections: [['hero', 'Portada'], ['productos', 'Catálogo'], ['servicios', 'Servicios'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'EL TORNILLO', tagline: 'Ferretería y material para obra', theme: ['#f5b700', '#d9480f', '#eeece7', '#191919', '#ffffff', 'Oswald', 'Inter'],
    texts: { eyebrow: 'Ferretería de mostrador', title: 'La pieza exacta, sin vueltas', subtitle: 'Arma tu cotización y confirmamos existencias por WhatsApp.', catalogTitle: 'Catálogo', extraTitle: 'En el mostrador también' },
    hero: ['flat', 'hammer,drill,wrench,bucket,tape,screw', '#3a3a3a'], tint: ['#e9e7e2'],
    categories: ['Herramienta manual', 'Eléctrica', 'Pintura', 'Fijación'],
    products: [['Martillo de uña 16 oz', 165, 'Herramienta manual', 'hammer', 'Mango antiderrapante'], ['Taladro inalámbrico', 1390, 'Eléctrica', 'drill', '12 V, 2 baterías'], ['Llave ajustable 10"', 189, 'Herramienta manual', 'wrench', 'Acero forjado'], ['Pintura vinílica 4 L', 345, 'Pintura', 'bucket', 'Interior y exterior'], ['Flexómetro 5 m', 89, 'Herramienta manual', 'tape', 'Con freno'], ['Pijas surtidas (100)', 74, 'Fijación', 'screw', 'Para madera'], ['Caja de taquetes', 58, 'Fijación', 'box', '1/4 de pulgada'], ['Sellador 1 L', 112, 'Pintura', 'can', 'Base agua']],
    services: [['Duplicado de llaves', 'Llaves sencillas y de seguridad mientras esperas.', 'Desde $35', 'wrench'], ['Corte a medida', 'Cable, cadena, malla y manguera por metro.', 'Sin costo extra', 'scissors'], ['Entrega en obra', 'Llevamos material pesado a colonias cercanas.', 'Cotizar', 'box']],
  }),
} satisfies Template
