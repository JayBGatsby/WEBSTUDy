import { useState } from 'react'
import type { Template, Item } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Card({ p }: { p: Item }) {
  const { add, toast } = K.useSite(); const [size, setSize] = useState('')
  return <article className="rounded-[2rem] bg-card p-3">
    <K.Img src={p.image} alt={p.name} className="aspect-[5/4] w-full rounded-[1.5rem] transition hover:-rotate-3" />
    <div className="p-2"><div className="flex justify-between gap-2"><h3 className="text-lg uppercase leading-tight">{p.name}</h3><b>{K.money(p.price)}</b></div><p className="text-sm opacity-75">{p.desc}</p>
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={'Talla de ' + p.name}>{p.variants.map(v => <button key={v} aria-pressed={size === v} onClick={() => setSize(v)} className={`h-11 min-w-11 rounded-full border text-sm ${size === v ? 'border-transparent bg-ink text-page' : 'border-ink/20'}`}>{v}</button>)}</div>
      <button onClick={() => !p.variants.length ? add(p) : size ? add(p, size) : toast('Elige tu talla primero')} className="mt-3 min-h-12 w-full rounded-full bg-p font-bold uppercase text-onp">{size || !p.variants.length ? 'Agregar al carrito' : 'Elige talla'}</button>
    </div>
  </article>
}
function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const [i, setI] = useState(0); const feat = cfg.products.slice(0, 3); const f = feat[i % Math.max(1, feat.length)]
  return <>
    <K.Nav className="bg-page" links={[['modelos', 'Modelos'], ['tallas', 'Guía de tallas'], ['ubicacion', 'Tienda']]} action={<K.CartButton className="rounded-full bg-ink px-5 text-sm text-page" />} />
    <main>
    {show('hero') && f && <section className="relative overflow-hidden px-5 pb-10 pt-6">
      <p aria-hidden className="pointer-events-none select-none whitespace-nowrap text-center font-head text-[22vw] uppercase leading-none text-p/90">{t.eyebrow}</p>
      <div className="relative mx-auto -mt-[9vw] grid max-w-6xl items-end gap-6 md:grid-cols-[1fr_1.4fr_1fr]">
        <div className="order-2 md:order-1"><h1 className="text-3xl uppercase leading-none md:text-4xl">{t.title}</h1><p className="mt-3 opacity-70">{t.subtitle}</p></div>
        <button onClick={() => view(f)} aria-label={'Ver ' + f.name} className="order-1 md:order-2"><K.Img key={f.id} src={f.image} alt={f.name} className="rise lq-morph aspect-square w-full -rotate-6 rounded-full shadow-2xl" /></button>
        <div className="order-3 flex gap-3 md:flex-col md:items-end">{feat.map((p, n) => <button key={p.id} aria-pressed={n === i} aria-label={p.name} onClick={() => setI(n)} className={`rounded-2xl border-2 ${n === i ? 'border-ink' : 'border-transparent'}`}><K.Img src={p.image} className="h-20 w-20 rounded-2xl" /></button>)}</div>
      </div>
    </section>}
    {show('cinta') && <div className="-rotate-1 overflow-hidden whitespace-nowrap bg-ink py-3 font-head uppercase text-page">{Array(6).fill(t.banner + '  ✦  ').join('')}</div>}
    {show('modelos') && <section data-sec="modelos" className="mx-auto max-w-7xl px-5 py-16"><h2 className="text-5xl uppercase md:text-6xl">{t.catalogTitle}</h2>
      <div className="mt-6 flex flex-col gap-3 md:flex-row"><K.Chips k={k} on="bg-ink text-page" /><K.Search k={k} className="!rounded-full md:ml-auto md:max-w-xs" /></div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{k.items.map(p => <Card key={p.id} p={p} />)}{!k.items.length && <K.Empty />}</div></section>}
    {show('tallas') && <section data-sec="tallas" className="bg-p px-5 py-16 text-onp"><div className="mx-auto max-w-3xl"><h2 className="text-4xl uppercase">{cfg.lists.tallas.label}</h2><div className="mt-6 overflow-x-auto"><table className="w-full text-left"><thead><tr className="border-b-2 border-current">{cfg.lists.tallas.cols.map(c => <th key={c} className="py-2 pr-4">{c}</th>)}</tr></thead><tbody>{cfg.lists.tallas.rows.map((r, n) => <tr key={n} className="border-b border-current/25">{r.map((c, j) => <td key={j} className="py-2 pr-4">{c}</td>)}</tr>)}</tbody></table></div></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer variant="big" />
  </>
}
export default {
  id: 'zapateria', order: 6, sector: 'Zapatería', group: 'Tiendas y comercios', type: 'tienda', name: 'Paso grande', style: 'Deportivo urbano: tipografía gigante y selector de talla', Page,
  sections: [['hero', 'Portada'], ['cinta', 'Cinta promocional'], ['modelos', 'Modelos'], ['tallas', 'Guía de tallas'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'PASO FIRME', tagline: 'Calzado para caminar tu ciudad', theme: ['#f4511e', '#1d4ed8', '#f3f1ee', '#141414', '#ffffff', 'Archivo Black', 'Inter'],
    texts: { eyebrow: 'PASOS', title: 'Pisa con estilo', subtitle: 'Tenis, botas y tacones con talla disponible al momento.', banner: 'Cambios de talla en tienda', catalogTitle: 'Modelos' },
    hero: ['spot', 'sneaker', '#f9d8cc'], tint: ['#ece7e1', '#fde0d4', '#dfe8fb', '#e6eadc'],
    categories: ['Tenis', 'Botas', 'Tacones'],
    products: [['Vuelo Urbano', 1199, 'Tenis', 'sneaker', 'Suela ligera', ['23', '24', '25', '26', '27']], ['Bota Sierra', 1650, 'Botas', 'boot', 'Piel sintética', ['25', '26', '27', '28']], ['Tacón Luna', 899, 'Tacones', 'heel', 'Tacón de 7 cm', ['22', '23', '24', '25']], ['Retro 90', 1099, 'Tenis', 'sneaker', 'Corte clásico', ['24', '25', '26', '27']], ['Bota Ciudad', 1450, 'Botas', 'boot', 'Forro suave', ['23', '24', '25']], ['Tacón Noche', 990, 'Tacones', 'heel', 'Para evento', ['23', '24', '25']]],
    lists: { tallas: { label: 'Guía de tallas (referencia)', cols: ['MX', 'Largo del pie'], rows: [['23', '23 cm'], ['24', '24 cm'], ['25', '25 cm'], ['26', '26 cm'], ['27', '27 cm']] } },
  }),
} satisfies Template
