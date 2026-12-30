import { useState } from 'react'
import type { Template, Item } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Card({ p }: { p: Item }) {
  const { addCustom } = K.useSite(); const [open, setOpen] = useState(false); const [msg, setMsg] = useState('')
  return <article className="text-center"><K.Img src={p.image} alt={p.name} className="aspect-[3/4] w-full rounded-t-full" /><h3 className="mt-4 text-2xl italic">{p.name}</h3><p className="text-sm opacity-75">{p.desc}</p><p className="mt-1 font-bold">{K.money(p.price)}</p>
    {open ? <form className="mt-2" onSubmit={e => { e.preventDefault(); addCustom(p.name, p.price, msg ? `Tarjeta: “${msg}”` : 'Sin tarjeta', p.image, p.id); setOpen(false); setMsg('') }}><textarea aria-label="Mensaje para la tarjeta" autoFocus maxLength={140} rows={2} value={msg} onChange={e => setMsg(e.target.value)} placeholder="Mensaje para la tarjeta (opcional)" className="field text-sm" /><button className="mt-2 min-h-11 w-full rounded-full bg-p text-sm text-onp">Agregar al pedido</button></form>
      : <button onClick={() => setOpen(true)} className="mt-2 min-h-11 rounded-full border border-p px-6 text-sm">Enviar este ramo</button>}
  </article>
}
function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <>
    <K.Nav variant="center" className="bg-page" links={[['ocasiones', 'Ocasiones'], ['ramos', 'Ramos'], ['entregas', 'Entregas'], ['ubicacion', 'El taller']]} action={<K.CartButton label="Pedido" className="text-sm italic underline underline-offset-4" />} />
    <main>
    {show('hero') && <section className="relative"><K.Img src={cfg.images.hero} alt="Flores frescas" className="h-[75vh] w-full" /><div className="absolute inset-0 flex items-center justify-center p-5"><div className="max-w-xl rounded-[50%] bg-page/90 px-10 py-14 text-center md:px-16 md:py-20"><h1 className="text-4xl italic leading-tight md:text-6xl">{t.title}</h1><p className="mx-auto mt-3 max-w-xs text-sm md:text-base">{t.subtitle}</p></div></div></section>}
    {show('ocasiones') && <section data-sec="ocasiones" className="px-5 py-14 text-center"><h2 className="text-3xl italic">{t.extraTitle}</h2><div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-6">{k.cats.map((c, i) => <button key={c} aria-pressed={k.cat === c} onClick={e => { k.setCat(c); K.go(e, 'ramos') }} className="group"><span className={`mx-auto block rounded-full p-1 ring-2 ${k.cat === c ? 'ring-p' : 'ring-transparent group-hover:ring-s'}`}><K.Img src={cfg.products[i % cfg.products.length]?.image ?? ''} className="h-24 w-24 rounded-full" /></span><span className="mt-2 block">{c}</span></button>)}</div></section>}
    {show('ramos') && <section data-sec="ramos" className="mx-auto max-w-6xl px-5 py-10"><div className="flex flex-col items-center gap-4"><h2 className="text-5xl italic">{t.catalogTitle}</h2><div className="flex w-full max-w-md gap-2"><K.Search k={k} className="!rounded-full" placeholder="Buscar flor" /><K.Sort k={k} className="!rounded-full" /></div></div><div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{k.items.map(p => <Card key={p.id} p={p} />)}{!k.items.length && <K.Empty />}</div></section>}
    {show('entregas') && <section data-sec="entregas" className="mt-14 bg-s px-5 py-20 text-ons"><div className="mx-auto max-w-4xl text-center"><h2 className="text-4xl italic">{cfg.lists.entregas.label}</h2><dl className="mt-10 grid gap-8 md:grid-cols-3">{cfg.lists.entregas.rows.map((r, i) => <div key={i}><dt className="font-head text-2xl">{r[0]}</dt><dd className="mt-2">{r[1]}</dd></div>)}</dl><K.WaButton className="mt-10 rounded-full bg-ink px-8 text-page">Consultar mi zona</K.WaButton></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer variant="center" />
  </>
}
export default {
  id: 'floreria', order: 22, sector: 'Florería', group: 'Servicios y otros negocios', type: 'tienda', name: 'Pétalos', style: 'Romántico: óvalo central, ocasiones y tarjeta personalizada', Page,
  sections: [['hero', 'Portada'], ['ocasiones', 'Ocasiones'], ['ramos', 'Ramos'], ['entregas', 'Entregas'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Lirio & Luz', tagline: 'Florería de autor', theme: ['#7b2d4f', '#f3c6cd', '#fbf7f2', '#2f2327', '#ffffff', 'Cormorant Garamond', 'Lora'],
    texts: { title: 'Dilo con flores', subtitle: 'Ramos armados el mismo día con flor de temporada.', extraTitle: '¿Qué celebramos?', catalogTitle: 'Ramos' },
    hero: ['flat', 'rose,tulip,sunflower,plant,rose,tulip', '#e9d9d6'], tint: ['#f3dfe2', '#eee6d5', '#e2e9dc', '#efe0ee'],
    categories: ['Amor', 'Cumpleaños', 'Agradecer'],
    products: [['Docena clásica', 420, 'Amor', 'rose', '12 rosas rojas'], ['Campo de sol', 350, 'Cumpleaños', 'sunflower', 'Girasoles y follaje'], ['Tulipanes suaves', 480, 'Agradecer', 'tulip', '10 tallos'], ['Primer amor', 280, 'Amor', 'rose', '5 rosas y follaje'], ['Fiesta', 390, 'Cumpleaños', 'tulip', 'Mezcla de color'], ['Planta de regalo', 260, 'Agradecer', 'plant', 'Con maceta']],
    lists: { entregas: { label: 'Entregas', cols: ['Título', 'Detalle'], rows: [['Mismo día', 'En pedidos confirmados antes de las 14:00.'], ['Con tarjeta', 'Escribimos tu mensaje sin costo.'], ['Recoge', 'Listo en el taller en un par de horas.']] } },
  }),
} satisfies Template
