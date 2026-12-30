import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, lines, openCart, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const total = lines.reduce((a, l) => a + l.price * l.qty, 0)
  return <div className={lines.length ? 'pb-20' : ''}>
    <K.Nav className="bg-p text-onp" links={[['combos', 'Combos'], ['menu', 'Menú'], ['ubicacion', 'Dónde estamos']]} action={<K.CartButton label="Orden" className="rounded-lg bg-s px-4 text-sm uppercase text-ons" />} />
    <main>
    {show('hero') && <section className="relative overflow-hidden bg-p text-onp"><div aria-hidden className="absolute -inset-40 opacity-10" style={{ background: 'repeating-conic-gradient(from 0deg at 70% 50%, currentColor 0 6deg, transparent 6deg 14deg)' }} />
      <div className="relative mx-auto grid max-w-6xl items-center px-5 py-8 md:grid-cols-2"><div><h1 className="text-7xl uppercase leading-[.85] md:text-[9rem]">{t.title}</h1><p className="mt-4 text-xl font-bold">{t.subtitle}</p><a href="#menu" onClick={e => K.go(e, 'menu')} className="mt-6 inline-flex min-h-14 items-center rounded-xl bg-s px-8 font-head text-2xl uppercase text-ons shadow-[0_6px_0_#0004]">{cfg.buttons.primary}</a></div><K.Img src={cfg.images.hero} alt="Hamburguesa con papas" className="mt-8 aspect-[4/3] w-full rotate-2 rounded-3xl border-8 border-[var(--s)] md:mt-0" /></div></section>}
    {show('combos') && <section data-sec="combos" className="mx-auto max-w-6xl px-4 py-12"><h2 className="text-5xl uppercase">{t.extraTitle}</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{cfg.products.filter(p => p.category === 'Combos').map((p, i) => <button key={p.id} onClick={() => view(p)} className={`relative overflow-hidden rounded-3xl p-5 text-left ${['bg-s text-ons', 'bg-ink text-page', 'bg-p text-onp'][i % 3]}`}><span className="absolute right-4 top-3 font-head text-8xl opacity-25">{i + 1}</span><K.Img src={p.image} className="aspect-square w-3/4 rounded-full" /><h3 className="mt-3 text-4xl uppercase">{p.name}</h3><p className="text-sm">{p.desc}</p><p className="mt-2 font-head text-5xl">{K.money(p.price)}</p></button>)}</div></section>}
    {show('menu') && <section data-sec="menu" className="pb-16"><div className="sticky top-[68px] z-20 bg-page/95 px-4 py-3 backdrop-blur"><div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row"><K.Chips k={k} base="rounded-xl uppercase" on="bg-ink text-page" /><K.Search k={k} className="md:ml-auto md:max-w-60" placeholder="Buscar antojo" /></div></div>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 pt-3 lg:grid-cols-4">{k.items.map(p => <article key={p.id} className="flex flex-col rounded-2xl bg-card p-3 text-center shadow-[0_4px_0_#0001]"><K.Img src={p.image} alt={p.name} className="aspect-square w-full rounded-xl" /><h3 className="mt-2 text-2xl uppercase leading-none">{p.name}</h3><p className="flex-1 text-xs opacity-75">{p.desc}</p><p className="font-head text-3xl text-p">{K.money(p.price)}</p><K.AddButton item={p} label="¡Lo quiero!" className="rounded-xl bg-s text-ons uppercase" /></article>)}{!k.items.length && <K.Empty />}</div></section>}
    {show('ubicacion') && <K.Location className="bg-card" />}
    </main>
    <K.Footer />
    {lines.length > 0 && <button onClick={openCart} className="fixed inset-x-3 bottom-3 z-40 mx-auto flex min-h-14 max-w-lg items-center justify-between rounded-2xl bg-ink px-6 font-head text-2xl uppercase text-page shadow-2xl"><span>Ver mi orden ({lines.reduce((a, l) => a + l.qty, 0)})</span><span>{K.money(total)}</span></button>}
  </div>
}
export default {
  id: 'comida-rapida', order: 15, sector: 'Comida rápida', group: 'Alimentos y restaurantes', type: 'tienda', name: 'Crujido', style: 'Explosivo: rayos, combos numerados y barra de orden fija', Page,
  sections: [['hero', 'Portada'], ['combos', 'Combos'], ['menu', 'Menú'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'CRUNCH!', tagline: 'Hamburguesas y antojos al momento', theme: ['#d1241a', '#ffc300', '#fff6df', '#1f120c', '#ffffff', 'Bebas Neue', 'Poppins'],
    texts: { title: 'Muerde fuerte', subtitle: 'Pide, recoge y disfruta.', extraTitle: 'Combos' },
    buttons: { primary: 'Ordenar ya' }, hours: 'Todos los días · 12:00 a 00:00', hero: ['spot', 'burger', '#ffd95c'], tint: ['#ffedb3', '#ffdccd', '#fff1d6', '#ffe4b8'],
    categories: ['Combos', 'Hamburguesas', 'Complementos', 'Bebidas'],
    products: [['Combo Clásico', 119, 'Combos', 'burger', 'Hamburguesa, papas y refresco'], ['Combo Taquero', 105, 'Combos', 'taco', '4 tacos y refresco'], ['Combo Familiar', 299, 'Combos', 'fries', '3 hamburguesas y papas grandes'], ['La Sencilla', 69, 'Hamburguesas', 'burger', 'Res, queso y vegetales'], ['La Doble', 99, 'Hamburguesas', 'burger', 'Doble carne'], ['Papas', 45, 'Complementos', 'fries', 'Crujientes', ['Chicas', 'Grandes']], ['Refresco', 25, 'Bebidas', 'can', 'Bien frío'], ['Malteada', 55, 'Bebidas', 'icedcup', '', ['Vainilla', 'Fresa', 'Chocolate']]],
  }),
} satisfies Template
