import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Builder() {
  const { cfg, addCustom } = K.useSite()
  const sizes = cfg.lists.tamanos.rows, tops = cfg.lists.ingredientes.rows
  const [s, setS] = useState(1); const [sel, setSel] = useState<string[]>([])
  const size = sizes[Math.min(s, sizes.length - 1)] ?? ['', '0']
  const num = (v: string) => Number(v.replace(/[^\d.]/g, '')) || 0
  const picked = tops.filter(r => sel.includes(r[0]))
  const total = num(size[1]) + picked.reduce((a, r) => a + num(r[1]), 0)
  const colors = ['#b3261e', '#2f7d32', '#f2b705', '#4a2c2a', '#e8e1cf', '#c2571a', '#7b3f61']
  return <div className="grid items-center gap-8 md:grid-cols-2">
    <svg viewBox="0 0 200 200" role="img" aria-label="Vista de tu pizza" className="mx-auto w-full max-w-md transition-transform" style={{ scale: String(.75 + s * .125) }}>
      <circle cx="100" cy="100" r="96" fill="#d9973f" /><circle cx="100" cy="100" r="85" fill="#c0392b" /><circle cx="100" cy="100" r="79" fill="#f6d365" />
      {Array.from({ length: 14 }, (_, j) => <circle key={j} cx={100 + Math.cos(j * 2.4) * (12 + (j * 29) % 58)} cy={100 + Math.sin(j * 2.4) * (12 + (j * 29) % 58)} r={7 + j % 4} fill="#fbe8a6" />)}
      {picked.map((r, i) => Array.from({ length: 11 }, (_, j) => { const a = j * 2.4 + i * .9, d = 14 + ((j * 23 + i * 11) % 60); return <circle key={r[0] + j} className="rise" cx={100 + Math.cos(a) * d} cy={100 + Math.sin(a) * d} r="6" fill={colors[tops.indexOf(r) % colors.length]} stroke="#0003" /> }))}
    </svg>
    <div><p className="font-bold">1. Tamaño</p><div className="mt-2 flex flex-wrap gap-2">{sizes.map((r, i) => <button key={i} aria-pressed={s === i} onClick={() => setS(i)} className={`min-h-12 rounded-xl border-2 px-4 font-bold ${s === i ? 'border-p bg-p text-onp' : 'border-ink/20'}`}>{r[0]} · ${r[1]}</button>)}</div>
      <p className="mt-6 font-bold">2. Ingredientes</p><div className="mt-2 flex flex-wrap gap-2">{tops.map((r, i) => <button key={r[0]} aria-pressed={sel.includes(r[0])} onClick={() => setSel(sel.includes(r[0]) ? sel.filter(x => x !== r[0]) : [...sel, r[0]])} className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm ${sel.includes(r[0]) ? 'border-ink bg-ink text-page' : 'border-ink/25'}`}><span className="h-3 w-3 rounded-full" style={{ background: colors[i % colors.length] }} />{r[0]} +${r[1]}</button>)}</div>
      <button onClick={() => addCustom(`Pizza ${size[0]} a tu gusto`, total, sel.join(', ') || 'Queso', cfg.products[0]?.image ?? '')} className="mt-7 min-h-14 w-full rounded-full bg-p text-lg font-bold text-onp">Agregar · {K.money(total)}</button></div>
  </div>
}
function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const check = { background: 'repeating-conic-gradient(var(--p) 0 25%, var(--card) 0 50%) 0 0 / 32px 32px' }
  return <>
    <K.Nav className="bg-s text-ons" links={[['arma', 'Arma la tuya'], ['pizzas', 'Menú'], ['ubicacion', 'Sucursal']]} action={<K.CartButton label="Pedido" className="rounded-full bg-p px-4 text-sm text-onp" />} />
    <main>
    {show('hero') && <section className="bg-p text-onp"><div className="mx-auto grid max-w-6xl items-center gap-6 px-5 py-12 md:grid-cols-2"><div><p className="font-bold italic">{t.eyebrow}</p><h1 className="mt-2 text-6xl font-bold leading-none md:text-8xl">{t.title}</h1><p className="mt-4 text-lg">{t.subtitle}</p><div className="mt-7 flex flex-wrap gap-3"><a href="#arma" onClick={e => K.go(e, 'arma')} className="inline-flex min-h-12 items-center rounded-full bg-card px-7 font-bold text-ink">{cfg.buttons.primary}</a><K.WaButton className="rounded-full border-2 border-current px-6 font-bold">Pedir por WhatsApp</K.WaButton></div></div><K.Img src={cfg.images.hero} alt="Pizza recién salida" className="lq-morph aspect-square w-full rounded-full border-[10px] border-card shadow-2xl" /></div></section>}
    <div aria-hidden className="h-8" style={check} />
    {show('arma') && <section data-sec="arma" className="mx-auto max-w-6xl px-5 py-16"><h2 className="mb-10 text-center text-4xl font-bold md:text-5xl">{t.extraTitle}</h2><Builder /></section>}
    {show('pizzas') && <section data-sec="pizzas" className="bg-card px-5 py-16"><div className="mx-auto max-w-6xl"><h2 className="text-4xl font-bold">{t.catalogTitle}</h2><div className="mt-4 flex flex-col gap-3 md:flex-row"><K.Chips k={k} /><K.Search k={k} className="md:ml-auto md:max-w-xs" /></div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">{k.items.map(p => <article key={p.id} className="flex items-center gap-4 border-b-2 border-dashed border-ink/20 pb-5"><K.Img src={p.image} alt={p.name} className="h-28 w-28 shrink-0 rounded-full" /><div className="flex-1"><h3 className="text-2xl font-bold">{p.name}</h3><p className="text-sm opacity-70">{p.desc}</p><div className="mt-2 flex items-center justify-between"><b className="text-xl text-p">{K.money(p.price)}</b><K.AddButton item={p} /></div></div></article>)}{!k.items.length && <K.Empty />}</div></div></section>}
    {show('ubicacion') && <K.Location />}
    <div aria-hidden className="h-8" style={check} />
    </main>
    <K.Footer variant="big" className="bg-s text-ons" />
  </>
}
export default {
  id: 'pizzeria', order: 14, sector: 'Pizzería', group: 'Alimentos y restaurantes', type: 'tienda', name: 'Arma tu pizza', style: 'Trattoria: mantel a cuadros y armador interactivo', Page,
  sections: [['hero', 'Portada'], ['arma', 'Arma tu pizza'], ['pizzas', 'Menú'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Forno Rosso', tagline: 'Pizza al horno, a tu manera', theme: ['#b3261e', '#1f5c3d', '#fbf3e1', '#2b1d14', '#fffaf0', 'Oswald', 'DM Sans'],
    texts: { eyebrow: 'Masa de reposo lento', title: 'PIZZA DE VERDAD', subtitle: 'Para recoger o a domicilio.', extraTitle: 'Arma la tuya', catalogTitle: 'Especialidades' },
    buttons: { primary: 'Armar mi pizza' }, hours: 'Miércoles a lunes · 13:00 a 23:00', hero: ['spot', 'pizza', '#e8c98f'], tint: ['#f4e2bf', '#e5ecd8', '#f6dcd2', '#efe6cf'],
    categories: ['Pizzas', 'Bebidas', 'Postres'],
    products: [['Margarita', 149, 'Pizzas', 'pizza', 'Jitomate, mozzarella, albahaca'], ['Pepperoni', 169, 'Pizzas', 'pizza', 'La clásica'], ['Mexicana', 189, 'Pizzas', 'pizza', 'Chorizo, jalapeño, cebolla'], ['Cuatro quesos', 199, 'Pizzas', 'pizza', 'Para queseros'], ['Refresco 2 L', 45, 'Bebidas', 'bottle', 'Sabor a elegir'], ['Rebanada de pastel', 55, 'Postres', 'cake', 'Chocolate']],
    lists: { tamanos: { label: 'Tamaños de pizza', cols: ['Tamaño', 'Precio base'], rows: [['Chica', '99'], ['Mediana', '139'], ['Grande', '179']] }, ingredientes: { label: 'Ingredientes extra', cols: ['Ingrediente', 'Precio'], rows: [['Pepperoni', '25'], ['Pimiento', '15'], ['Piña', '15'], ['Champiñón', '20'], ['Cebolla', '10'], ['Chorizo', '25'], ['Jamón', '22']] } },
  }),
} satisfies Template
