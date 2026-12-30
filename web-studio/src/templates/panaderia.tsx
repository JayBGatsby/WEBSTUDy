import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <>
    <K.Nav variant="center" className="bg-card" links={[['horno', 'Salida del horno'], ['vitrina', 'Vitrina'], ['pasteles', 'Pasteles'], ['ubicacion', 'Visítanos']]} action={<K.CartButton label="Charola" className="rounded-full bg-p px-4 text-sm text-onp" />} />
    <main>
    {show('hero') && <section className="bg-card px-5 pb-0 pt-10 text-center"><p className="text-sm uppercase tracking-[.35em] text-p">{t.eyebrow}</p><h1 className="mx-auto mt-3 max-w-2xl text-5xl md:text-7xl">{t.title}</h1><p className="mx-auto mt-4 max-w-md opacity-75">{t.subtitle}</p>
      <K.Img src={cfg.images.hero} alt="Pan recién horneado" className="mx-auto mt-8 aspect-[16/8] w-full max-w-5xl rounded-t-[50%_40%]" /></section>}
    <svg aria-hidden viewBox="0 0 1200 40" preserveAspectRatio="none" className="h-6 w-full" style={{ fill: 'var(--card)' }}><path d={'M0 0H1200V10' + 'q-30 30-60 0'.repeat(20) + 'Z'} /></svg>
    {show('horno') && <section data-sec="horno" className="mx-auto max-w-4xl px-5 py-14"><h2 className="text-center text-4xl">{cfg.lists.horno.label}</h2><ol className="mt-10 border-l-2 border-dashed border-p">{cfg.lists.horno.rows.map((r, i) => <li key={i} className="relative pb-7 pl-8"><span aria-hidden className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-p" /><b className="font-head text-2xl text-p">{r[0]}</b><p>{r[1]}</p></li>)}</ol></section>}
    {show('vitrina') && <section data-sec="vitrina" className="bg-card px-5 py-16"><div className="mx-auto max-w-6xl"><h2 className="text-center text-4xl">{t.catalogTitle}</h2><div className="mt-6 flex justify-center"><K.Chips k={k} className="max-w-full" /></div><K.Search k={k} className="mx-auto mt-3 max-w-xs" />
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">{k.items.map(p => <article key={p.id} className="rounded-t-full rounded-b-2xl border-2 border-[var(--s)] bg-page p-2 pb-4 text-center"><K.Img src={p.image} alt={p.name} className="aspect-square w-full rounded-full" /><h3 className="mt-2 text-lg">{p.name}</h3><p className="mb-2 font-bold text-p">{K.money(p.price)}</p><K.AddButton item={p} label="A la charola" /></article>)}{!k.items.length && <K.Empty />}</div></div></section>}
    {show('pasteles') && <section data-sec="pasteles" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2"><div><h2 className="text-4xl">{t.extraTitle}</h2><p className="mt-3 opacity-80">{t.extraText}</p><K.Img src={cfg.images.about} className="mt-6 aspect-[4/3] w-full rounded-3xl" /></div>
      <K.Form className="content-start rounded-3xl bg-card p-6" title="Pastel por encargo" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'fecha', label: '¿Para cuándo?', type: 'date' }, { name: 'porciones', label: 'Porciones', type: 'select', options: ['10 a 12', '20 a 25', '30 a 40'] }, { name: 'sabor', label: 'Sabor', type: 'select', options: ['Vainilla', 'Chocolate', 'Tres leches', 'Zanahoria'] }, { name: 'detalle', label: 'Decoración o mensaje', type: 'textarea', optional: true }]} /></section>}
    {show('ubicacion') && <K.Location className="bg-card" />}
    </main>
    <K.Footer variant="center" className="bg-p text-onp" />
  </>
}
export default {
  id: 'panaderia', order: 13, sector: 'Panadería y pastelería', group: 'Alimentos y restaurantes', type: 'tienda', name: 'Del horno', style: 'Suave y festonado: horarios de horneado y pedidos de pastel', Page,
  sections: [['hero', 'Portada'], ['horno', 'Salida del horno'], ['vitrina', 'Vitrina'], ['pasteles', 'Pasteles por encargo'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Miga de Azúcar', tagline: 'Panadería y pastelería de todos los días', theme: ['#a6435d', '#f0c987', '#fdf3ec', '#43272c', '#fffaf6', 'Playfair Display', 'Lora'],
    texts: { eyebrow: 'Panadería artesanal', title: 'Huele a pan recién hecho', subtitle: 'Pan dulce, hogazas y pasteles para celebrar.', catalogTitle: 'La vitrina', extraTitle: 'Pasteles por encargo', extraText: 'Cuéntanos la ocasión y lo preparamos. Pide con anticipación.' },
    hours: 'Lunes a domingo · 7:00 a 21:00', hero: ['flat', 'concha,bread,croissant,cupcake,cake,concha', '#f6ddd0'], about: ['arch', 'cake,cupcake,cupcake'], tint: ['#fbe3da', '#f8ebcf', '#f5dfe6', '#efe6d8'],
    categories: ['Pan dulce', 'Pan salado', 'Pasteles'],
    products: [['Concha', 18, 'Pan dulce', 'concha'], ['Croissant', 32, 'Pan dulce', 'croissant'], ['Hogaza rústica', 85, 'Pan salado', 'bread'], ['Cupcake', 35, 'Pasteles', 'cupcake', '', ['Vainilla', 'Chocolate']], ['Pastel de chocolate', 380, 'Pasteles', 'cake', '10 porciones'], ['Bolillo (6)', 24, 'Pan salado', 'bread'], ['Cuernito relleno', 38, 'Pan salado', 'croissant'], ['Pastel tres leches', 360, 'Pasteles', 'cake', '10 porciones']],
    lists: { horno: { label: 'Hoy sale del horno', cols: ['Hora', 'Qué sale'], rows: [['7:00', 'Bolillo y telera'], ['9:30', 'Conchas y orejas'], ['13:00', 'Hogazas rústicas'], ['17:00', 'Pan dulce para la merienda']] } },
  }),
} satisfies Template
