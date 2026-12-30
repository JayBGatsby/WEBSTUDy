import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const groups = cfg.categories.map(c => [c, k.items.filter(p => p.category === c)] as const).filter(g => g[1].length)
  return <>
    <K.Nav className="bg-page" links={[['barra', 'La barra'], ['origenes', 'Orígenes'], ['rincon', 'El lugar'], ['ubicacion', 'Visítanos']]} action={<K.WaButton className="whitespace-nowrap rounded-full border border-ink px-3 text-sm font-semibold sm:px-4">{cfg.buttons.nav}</K.WaButton>} />
    <main>
    {show('hero') && <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2">
      <div><p className="font-head text-xl italic text-p">{t.eyebrow}</p><h1 className="mt-3 text-5xl leading-[1.05] md:text-7xl">{t.title}</h1><p className="mt-5 max-w-sm text-lg opacity-75">{t.subtitle}</p><a href="#barra" onClick={e => K.go(e, 'barra')} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-p px-8 font-semibold text-onp">{cfg.buttons.primary}</a></div>
      <div className="relative mx-auto w-full max-w-md"><K.Img src={cfg.images.hero} alt="Café recién servido" className="aspect-[3/4] w-full rounded-t-full" /><div className="absolute -left-3 bottom-8 flex h-28 w-28 -rotate-12 items-center justify-center rounded-full bg-s p-3 text-center font-head text-sm font-bold text-ons">{t.banner}</div></div>
    </section>}
    {show('barra') && <section data-sec="barra" className="bg-card px-6 py-20"><div className="mx-auto max-w-5xl"><h2 className="text-center text-4xl md:text-5xl">{t.catalogTitle}</h2><K.Search k={k} className="mx-auto mt-6 max-w-sm !rounded-full" placeholder="Buscar en la carta" />
      <div className="mt-12 gap-14 md:columns-2">{groups.map(([c, items]) => <div key={c} className="mb-10 break-inside-avoid"><h3 className="border-b-2 border-p pb-2 text-2xl italic">{c}</h3>{items.map(p => <button key={p.id} onClick={() => view(p)} className="flex w-full items-center gap-4 border-b border-ink/10 py-3 text-left"><K.Img src={p.image} className="h-14 w-14 rounded-2xl" /><span className="flex-1"><b>{p.name}</b><span className="block text-sm opacity-75">{p.variants.join(' / ') || p.desc}</span></span><span className="font-head text-lg">{K.money(p.price)}</span></button>)}</div>)}{!groups.length && <K.Empty />}</div></div></section>}
    {show('origenes') && <section data-sec="origenes" className="mx-auto max-w-6xl px-6 py-20"><h2 className="text-4xl">{cfg.lists.origenes.label}</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{cfg.lists.origenes.rows.map((r, i) => <article key={i} className="rounded-t-[5rem] rounded-b-2xl border border-ink/20 p-8 text-center"><p aria-hidden className="text-3xl">☕</p><h3 className="mt-3 text-2xl">{r[0]}</h3><p className="mt-2 text-sm uppercase tracking-widest text-p">{r[1]}</p><p className="mt-3 opacity-75">{r[2]}</p></article>)}</div></section>}
    {show('rincon') && <section data-sec="rincon" className="bg-ink px-6 py-20 text-page"><div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2"><K.Img src={cfg.images.about} alt="Interior de la cafetería" className="aspect-[4/3] w-full rounded-3xl" /><div><h2 className="text-4xl">{t.aboutTitle}</h2><p className="mt-4 leading-relaxed opacity-85">{t.aboutText}</p></div></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer />
  </>
}
export default {
  id: 'cafeteria', order: 12, sector: 'Cafetería', group: 'Alimentos y restaurantes', type: 'catalogo', noCart: true, name: 'Tueste lento', style: 'Cálido y artesanal: arcos y carta a dos columnas', Page,
  sections: [['hero', 'Portada'], ['barra', 'La barra'], ['origenes', 'Orígenes'], ['rincon', 'El lugar'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Tueste Lento', tagline: 'Café de especialidad y pan del día', theme: ['#8a4b2a', '#e3b778', '#f6eee1', '#33231a', '#fcf7ee', 'Fraunces', 'DM Sans'],
    texts: { eyebrow: 'Buenos días', title: 'Café que se toma con calma', subtitle: 'Grano mexicano, tostado en pequeños lotes.', banner: 'Pan horneado diario', catalogTitle: 'De nuestra barra', aboutTitle: 'Un rincón para quedarse', aboutText: 'Enchufes, mesas amplias y buena luz. Ven a leer, trabajar o platicar.' },
    buttons: { nav: 'Apartar mesa', primary: 'Ver la carta' }, hours: 'Todos los días · 7:30 a 21:00', hero: ['arch', 'cup,croissant,concha', '#e9d6bb'], about: ['room', 'cup,cake,icedcup,plant,plant'], tint: ['#efe0c8', '#e8d5c0', '#f1e3d0', '#e6dcc8'],
    categories: ['Café caliente', 'Fríos', 'Para acompañar'],
    products: [['Espresso', 35, 'Café caliente', 'cup', 'Doble carga'], ['Latte', 58, 'Café caliente', 'cup', '', ['Chico', 'Grande']], ['Café de olla', 40, 'Café caliente', 'mug', 'Canela y piloncillo'], ['Cold brew', 62, 'Fríos', 'icedcup', '16 horas de reposo'], ['Frappé de cajeta', 68, 'Fríos', 'icedcup', '', ['Chico', 'Grande']], ['Croissant', 42, 'Para acompañar', 'croissant', 'Mantequilla'], ['Concha', 24, 'Para acompañar', 'concha', 'Vainilla o chocolate'], ['Rebanada de pastel', 65, 'Para acompañar', 'cake', 'Del día']],
    lists: { origenes: { label: 'De dónde viene el grano', cols: ['Origen', 'Notas', 'Descripción'], rows: [['Chiapas', 'Cacao y nuez', 'Cuerpo medio, ideal para espresso.'], ['Veracruz', 'Caña y cítrico', 'Ligero y dulce, para filtrados.'], ['Oaxaca', 'Chocolate y fruta', 'Aromático, para tomar solo.']] } },
  }),
} satisfies Template
