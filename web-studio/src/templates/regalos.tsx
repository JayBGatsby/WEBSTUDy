import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const top = Math.max(100, ...cfg.products.map(p => p.price)); const [budget, setBudget] = useState<number | null>(null)
  const items = k.items.filter(p => p.price <= (budget ?? top))
  return <>
    <K.Nav variant="pill" links={[['guia', 'Guía de regalo'], ['regalos', 'Regalos'], ['envoltura', 'Envoltura']]} action={<K.CartButton label="Bolsa" className="rounded-full bg-p px-4 text-sm text-onp" />} />
    <main>
    {show('hero') && <section className="relative -mt-20 overflow-hidden bg-p px-5 pb-32 pt-36 text-center text-onp">
      {Array.from({ length: 28 }, (_, i) => <span key={i} aria-hidden className="absolute h-3 w-3 bg-s" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%`, rotate: `${i * 31}deg`, borderRadius: i % 3 ? 0 : 99, opacity: .8 }} />)}
      <div className="relative"><h1 className="mx-auto max-w-3xl text-5xl font-bold leading-tight md:text-7xl">{t.title}</h1><p className="mx-auto mt-4 max-w-md text-lg">{t.subtitle}</p></div></section>}
    {show('guia') && <section data-sec="guia" className="relative mx-auto -mt-20 max-w-3xl px-4"><div className="rounded-[2rem] bg-card p-6 text-center shadow-2xl">
      <h2 className="text-2xl font-bold">{t.extraTitle}</h2><div className="mt-4 flex justify-center"><K.Chips k={k} /></div>
      <label className="mt-5 block font-semibold">Presupuesto hasta <span className="text-p">{K.money(budget ?? top)}</span><input type="range" min={50} max={top} step={10} value={budget ?? top} onChange={e => setBudget(+e.target.value)} className="mt-2 w-full accent-[var(--p)]" /></label>
      <button onClick={e => K.go(e, 'regalos')} className="mt-3 min-h-12 rounded-full bg-ink px-8 font-bold text-page">Ver {items.length} ideas</button></div></section>}
    {show('hero') && <div className="mx-auto mt-12 max-w-5xl px-5"><K.Img src={cfg.images.hero} alt="Regalos envueltos" className="aspect-[21/9] w-full rounded-[2rem]" /></div>}
    {show('regalos') && <section data-sec="regalos" className="mx-auto max-w-6xl px-5 py-16"><h2 className="text-center text-4xl font-bold">{t.catalogTitle}</h2><K.Search k={k} className="mx-auto mt-5 max-w-sm !rounded-full" />
      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3">{items.map((p, i) => <article key={p.id} className="text-center">
        <button onClick={() => view(p)} aria-label={'Ver ' + p.name} className="block w-full"><K.Img src={p.image} className={`aspect-square w-full transition hover:scale-95 ${['rounded-full', 'rounded-[2.5rem]', 'rounded-t-full'][i % 3]}`} /></button>
        <h3 className="mt-3 text-lg font-bold">{p.name}</h3><p className="mb-2 text-p font-bold">{K.money(p.price)}</p><K.AddButton item={p} className="rounded-full border-2 border-p px-5 text-p" />
      </article>)}{!items.length && <K.Empty />}</div></section>}
    {show('envoltura') && <section data-sec="envoltura" className="bg-s px-5 py-16 text-ons"><div className="mx-auto max-w-5xl text-center"><h2 className="text-3xl font-bold">{cfg.lists.envoltura.label}</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{cfg.lists.envoltura.rows.map((r, i) => <div key={i} className="rounded-3xl bg-card p-6 text-ink"><h3 className="text-xl font-bold">{r[0]}</h3><p className="text-sm opacity-70">{r[1]}</p><p className="mt-3 text-2xl font-bold text-p">{r[2]}</p></div>)}</div></div></section>}
    <K.Location />
    </main>
    <K.Footer variant="center" className="bg-ink text-page" />
  </>
}
export default {
  id: 'regalos', order: 10, sector: 'Regalos', group: 'Tiendas y comercios', type: 'tienda', name: 'Fiesta de moños', style: 'Festivo: confeti y guía de regalo por presupuesto', Page,
  sections: [['hero', 'Portada'], ['guia', 'Guía de regalo'], ['regalos', 'Regalos'], ['envoltura', 'Envoltura']],
  defaults: make({
    name: 'Moño Feliz', tagline: 'Detalles que se recuerdan', theme: ['#c2317a', '#ffd166', '#fff7fa', '#3a1630', '#ffffff', 'Fraunces', 'Nunito'],
    texts: { title: 'El regalo perfecto sí existe', subtitle: 'Cumpleaños, aniversarios o porque sí.', extraTitle: '¿Qué estás buscando?', catalogTitle: 'Ideas para regalar' },
    hero: ['shelf', 'gift,teddy,balloon,mug,candle,gift,balloon,teddy', '#ffe0ee'], tint: ['#ffe3ef', '#fff0c9', '#eee3ff', '#e0f4f1'],
    categories: ['Peluches', 'Fiesta', 'Para casa'],
    products: [['Oso abrazable', 320, 'Peluches', 'teddy', '35 cm'], ['Caja sorpresa', 450, 'Fiesta', 'gift', 'Con dulces y tarjeta'], ['Globos metálicos', 180, 'Fiesta', 'balloon', 'Set de 5'], ['Taza con mensaje', 140, 'Para casa', 'mug', 'Cerámica', ['Blanca', 'Rosa', 'Negra']], ['Vela aromática', 210, 'Para casa', 'candle', 'Vainilla'], ['Arreglo de tulipanes', 390, 'Para casa', 'tulip', 'Flor de temporada']],
    lists: { envoltura: { label: 'Envolvemos tu regalo', cols: ['Estilo', 'Incluye', 'Precio'], rows: [['Clásico', 'Papel y moño', '$35'], ['De lujo', 'Caja rígida y listón', '$85'], ['Con globos', 'Caja y 3 globos', '$150']] } },
  }),
} satisfies Template
