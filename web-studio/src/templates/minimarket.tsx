import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <>
    <K.Nav className="bg-card shadow-sm" links={[['combos', 'Combos'], ['productos', 'Productos'], ['ubicacion', 'Sucursal']]} middle={<K.Search k={k} className="mx-4 hidden max-w-md !rounded-full md:block" />} action={<K.CartButton label="Lista" className="rounded-full bg-s px-4 text-sm text-ons" />} />
    <main>
    {show('hero') && <section className="mx-auto grid max-w-7xl gap-3 px-4 pt-4 md:grid-cols-4 md:grid-rows-2">
      <div className="rise relative overflow-hidden rounded-3xl bg-p p-8 text-onp md:col-span-2 md:row-span-2 md:p-12"><p className="inline-block rounded-full bg-s px-3 py-1 text-xs font-bold text-ons">{t.eyebrow}</p><h1 className="mt-5 text-5xl font-bold leading-[1.02] md:text-6xl">{t.title}</h1><p className="mt-4 max-w-sm opacity-90">{t.subtitle}</p><a href="#productos" onClick={e => K.go(e, 'productos')} className="mt-7 inline-flex min-h-12 items-center rounded-full bg-card px-7 font-bold text-ink">{cfg.buttons.primary}</a></div>
      <K.Img src={cfg.images.hero} alt="Productos destacados" className="h-56 w-full rounded-3xl md:col-span-2 md:h-full" />
      <div className="rounded-3xl bg-s p-6 text-ons"><p className="font-head text-4xl font-bold">24/7</p><p className="text-sm">{cfg.contact.hours}</p></div>
      <div className="rounded-3xl bg-ink p-6 text-page"><p className="font-head text-xl font-bold">{t.banner}</p><K.WaButton className="mt-2 text-sm underline">Pedir por WhatsApp →</K.WaButton></div>
    </section>}
    {show('combos') && <section data-sec="combos" className="mx-auto max-w-7xl px-4 pt-10"><h2 className="text-2xl font-bold">{t.extraTitle}</h2><div className="noscroll mt-4 flex snap-x gap-3 overflow-x-auto pb-2">{cfg.lists.combos.rows.map((r, i) => <div key={i} className="min-w-64 flex-1 snap-start rounded-2xl border-2 border-dashed border-p bg-card p-5"><h3 className="text-xl font-bold">{r[0]}</h3><p className="text-sm opacity-70">{r[1]}</p><p className="mt-3 font-head text-3xl font-bold text-p">{r[2]}</p></div>)}</div></section>}
    {show('productos') && <section data-sec="productos" className="mx-auto max-w-7xl px-4 py-12 lg:grid lg:grid-cols-[220px_1fr] lg:gap-8">
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start"><h2 className="mb-3 text-2xl font-bold">{t.catalogTitle}</h2><K.Search k={k} className="mb-3 md:hidden" /><K.Chips k={k} className="lg:flex-col lg:[&>button]:text-left" base="rounded-xl" /></aside>
      <div className="mt-5 grid content-start gap-3 sm:grid-cols-2 lg:mt-0 xl:grid-cols-3">{k.items.map(p => <article key={p.id} className="flex items-center gap-4 rounded-2xl bg-card p-3 shadow-sm">
        <K.Img src={p.image} alt={p.name} className="h-24 w-24 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1"><h3 className="!font-body font-semibold leading-tight">{p.name}</h3><p className="text-xs opacity-75">{p.category}</p><div className="mt-2 flex items-center justify-between gap-2"><b className="text-lg">{K.money(p.price)}</b><K.AddButton item={p} label="+" className="h-11 w-11 rounded-full bg-p !text-xl text-onp" /></div></div>
      </article>)}{!k.items.length && <K.Empty />}</div>
    </section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer variant="center" className="rounded-t-[2.5rem] bg-ink text-page" />
  </>
}
export default {
  id: 'minimarket', order: 2, sector: 'Minimarket', group: 'Tiendas y comercios', type: 'catalogo', name: 'Bento exprés', style: 'App de conveniencia: mosaicos y barra lateral', Page,
  sections: [['hero', 'Portada'], ['combos', 'Combos'], ['productos', 'Productos'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Ahorita Market', tagline: 'Lo que se te antoje, a la hora que sea', theme: ['#5b2be0', '#c6f432', '#f4f2fb', '#1b1430', '#ffffff', 'Poppins', 'Inter'],
    texts: { eyebrow: 'Abierto ahorita', title: '¿Antojo? Ya está aquí.', subtitle: 'Botanas, bebidas frías, café y lo urgente de la casa.', banner: 'Recoge en 10 minutos', extraTitle: 'Combos del día', catalogTitle: 'Categorías' },
    buttons: { primary: 'Ver productos' }, hours: 'Abierto las 24 horas', hero: ['flat', 'icedcup,chips,icecream,can,bottle,cup', '#e3dcfb'], tint: ['#eeeafc', '#f2f9d8', '#fdeee6', '#e6f4f7'],
    categories: ['Botanas', 'Bebidas frías', 'Café', 'Helados', 'Básicos'],
    products: [['Papas con chile 150 g', 34, 'Botanas', 'chips'], ['Café americano 12 oz', 22, 'Café', 'cup'], ['Café helado', 39, 'Café', 'icedcup'], ['Refresco en lata', 19, 'Bebidas frías', 'can'], ['Agua natural 1 L', 16, 'Bebidas frías', 'bottle'], ['Cono de vainilla', 25, 'Helados', 'icecream'], ['Pan dulce surtido', 18, 'Básicos', 'concha'], ['Leche 1 L', 29, 'Básicos', 'carton'], ['Chocolates en caja', 48, 'Botanas', 'box']],
    lists: { combos: { label: 'Combos del día', cols: ['Nombre', 'Incluye', 'Precio'], rows: [['Desvelo', 'Café helado + pan dulce', '$49'], ['Cine en casa', '2 papas + 2 refrescos', '$95'], ['Mañanero', 'Americano + leche', '$45']] } },
  }),
} satisfies Template
