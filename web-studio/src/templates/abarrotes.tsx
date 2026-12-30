import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, add } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <div style={{ backgroundImage: 'radial-gradient(color-mix(in srgb, var(--ink) 9%, transparent) 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
    <K.Nav className="border-b-4 border-p bg-page" strip={t.banner} links={[['ofertas', 'Ofertas'], ['productos', 'Pasillos'], ['ubicacion', 'Ubicación']]} action={<K.CartButton label="Mi lista" className="rounded-md bg-p px-4 text-sm text-onp" />} />
    <main>
    {show('hero') && <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[1.2fr_1fr]">
      <div className="rise rounded-lg border-2 border-ink bg-card p-7 shadow-[8px_8px_0_var(--s)] md:p-10">
        <p className="font-semibold uppercase tracking-widest text-p">{t.eyebrow}</p><h1 className="mt-2 text-4xl font-bold leading-tight md:text-6xl">{t.title}</h1><p className="mt-4 max-w-md text-lg">{t.subtitle}</p>
        <div className="mt-6 flex flex-wrap gap-3"><a href="#productos" onClick={e => K.go(e, 'productos')} className="inline-flex min-h-12 items-center rounded-md bg-p px-6 font-bold text-onp">{cfg.buttons.primary}</a><K.WaButton className="rounded-md border-2 border-ink px-5 font-bold" /></div>
      </div>
      <K.Img src={cfg.images.hero} alt="Productos de la tienda" className="h-full min-h-64 w-full rounded-lg border-2 border-ink" />
    </section>}
    {show('ofertas') && <section data-sec="ofertas" className="mx-auto max-w-7xl px-5">
      <div className="rounded-xl border-8 border-[#8a5a33] bg-[#1f3b30] p-6 text-[#f6f3e8]"><h2 className="text-3xl font-bold">{t.extraTitle}</h2>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{cfg.products.slice(0, 6).map(p => <li key={p.id} className="flex items-baseline gap-2 py-2"><span>{p.name}</span><span className="flex-1 border-b-2 border-dotted border-current/40" /><b className="font-head text-2xl">{K.money(p.price)}</b></li>)}</ul></div>
    </section>}
    {show('productos') && <section data-sec="productos" className="mx-auto max-w-7xl px-5 py-14">
      <h2 className="text-3xl font-bold md:text-4xl">{t.catalogTitle}</h2>
      <div className="mt-5 flex flex-col gap-3 md:flex-row"><K.Search k={k} className="md:max-w-xs" /><K.Chips k={k} base="rounded-md" /></div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-5">{k.items.map(p => <article key={p.id} className="flex flex-col rounded-lg border border-ink/20 bg-card p-3">
        <button onClick={() => add(p)} aria-label={'Agregar ' + p.name}><K.Img src={p.image} className="aspect-square w-full rounded-md" /></button>
        <h3 className="mt-2 flex-1 !font-body text-sm font-semibold">{p.name}</h3>
        <p className="my-2 w-fit -rotate-2 rounded bg-s px-2 py-0.5 font-head text-xl font-bold text-ons">{K.money(p.price)}</p>
        <K.AddButton item={p} label="+ A mi lista" className="rounded-md border-2 border-p text-p" />
      </article>)}{!k.items.length && <K.Empty />}</div>
    </section>}
    {show('ubicacion') && <K.Location className="border-t-4 border-dashed border-p bg-card" />}
    </main>
    <K.Footer />
  </div>
}
export default {
  id: 'abarrotes', order: 1, sector: 'Abarrotes', group: 'Tiendas y comercios', type: 'catalogo', name: 'Pizarrón de barrio', style: 'Tradicional: pizarra de ofertas y lista de mandado', Page,
  sections: [['hero', 'Portada'], ['ofertas', 'Pizarra de ofertas'], ['productos', 'Productos'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'La Esquina de Lupe', tagline: 'Tu tienda de confianza en la colonia', theme: ['#b3261e', '#f2c14e', '#fbf6ea', '#2b211a', '#fffdf7', 'Fraunces', 'DM Sans'],
    texts: { banner: 'Haz tu lista y recógela sin filas', eyebrow: 'Abarrotes y algo más', title: 'El mandado, a la vuelta de la casa', subtitle: 'Arma tu lista desde el teléfono, envíala por WhatsApp y te la tenemos preparada.', extraTitle: 'Hoy en la pizarra', catalogTitle: 'Recorre los pasillos', contactTitle: 'Aquí estamos' },
    buttons: { primary: 'Armar mi lista' }, hours: 'Todos los días · 7:00 a 22:00', hero: ['shelf', 'can,bottle,jar,sack,carton,box,apple,bread', '#f0e2c4'],
    categories: ['Despensa', 'Bebidas', 'Lácteos y huevo', 'Fruta y verdura', 'Panadería'],
    products: [['Frijol negro 1 kg', 38, 'Despensa', 'sack'], ['Atún en agua 140 g', 21, 'Despensa', 'can'], ['Huevo blanco 12 pzas', 46, 'Lácteos y huevo', 'eggs'], ['Leche entera 1 L', 28, 'Lácteos y huevo', 'carton'], ['Refresco de cola 2 L', 36, 'Bebidas', 'bottle'], ['Salsa casera 250 g', 32, 'Despensa', 'jar'], ['Manzana roja 1 kg', 52, 'Fruta y verdura', 'apple'], ['Zanahoria 1 kg', 19, 'Fruta y verdura', 'carrot'], ['Pan de caja', 49, 'Panadería', 'bread'], ['Cereal de maíz 500 g', 55, 'Despensa', 'box']],
  }),
} satisfies Template
