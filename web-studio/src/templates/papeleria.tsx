import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

const notes = ['bg-[#fff3a6]', 'bg-[#ffd0dc]', 'bg-[#c9ecff]', 'bg-[#d6f5c9]']
function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <div style={{ backgroundImage: 'linear-gradient(color-mix(in srgb,var(--p) 10%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--p) 10%,transparent) 1px,transparent 1px)', backgroundSize: '28px 28px' }}>
    <K.Nav variant="pill" links={[['productos', 'Catálogo'], ['utiles', 'Lista escolar'], ['ubicacion', 'Visítanos']]} action={<K.CartButton label="Lista" className="rounded-full bg-p px-4 text-sm text-onp" />} />
    <main>
    {show('hero') && <section className="mx-auto max-w-6xl px-5 pb-8 pt-14 text-center">
      <p className="mx-auto w-fit -rotate-2 bg-s px-4 py-1 font-bold text-ons">{t.eyebrow}</p><h1 className="mx-auto mt-5 max-w-3xl text-5xl font-bold leading-tight md:text-7xl">{t.title}</h1><p className="mx-auto mt-4 max-w-xl text-lg">{t.subtitle}</p>
      <div className="relative mx-auto mt-10 max-w-3xl rotate-1 bg-card p-3 pb-10 shadow-xl"><span aria-hidden className="absolute -top-3 left-8 h-7 w-24 -rotate-6 bg-s/80" /><span aria-hidden className="absolute -top-3 right-8 h-7 w-24 rotate-6 bg-p/60" /><K.Img src={cfg.images.hero} alt="Útiles escolares" className="aspect-[16/9] w-full" /></div>
    </section>}
    {show('categorias') && <section className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-5 py-8 md:grid-cols-4">{cfg.categories.slice(0, 8).map((c, i) => <button key={c} onClick={e => { k.setCat(c); K.go(e, 'productos') }} className={`min-h-32 p-4 text-left text-neutral-900 shadow-md transition hover:rotate-0 ${notes[i % 4]} ${i % 2 ? 'rotate-2' : '-rotate-2'}`}><span className="font-head text-2xl font-bold">{c}</span><span className="mt-2 block text-sm">Ver artículos →</span></button>)}</section>}
    {show('productos') && <section data-sec="productos" className="mx-auto max-w-6xl px-5 py-12">
      <h2 className="text-4xl font-bold"><span className="bg-[linear-gradient(transparent_60%,var(--s)_60%)]">{t.catalogTitle}</span></h2>
      <div className="mt-6 flex flex-wrap gap-3"><K.Search k={k} className="!w-full sm:!w-72" /><K.Sort k={k} /></div><K.Chips k={k} className="mt-3" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{k.items.map(p => <article key={p.id} className="overflow-hidden rounded-3xl border-2 border-ink bg-card">
        <K.Img src={p.image} alt={p.name} className="aspect-[4/3] w-full border-b-2 border-ink" />
        <div className="p-4"><h3 className="text-xl font-bold">{p.name}</h3><p className="text-sm opacity-70">{p.desc}</p><div className="mt-3 flex items-center justify-between"><b className="text-2xl">{K.money(p.price)}</b><K.AddButton item={p} /></div></div>
      </article>)}{!k.items.length && <K.Empty />}</div>
    </section>}
    {show('utiles') && <section data-sec="utiles" className="bg-p px-5 py-16 text-onp"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
      <div><h2 className="text-4xl font-bold">{t.extraTitle}</h2><p className="mt-4 text-lg opacity-90">{t.extraText}</p></div>
      <div className="rounded-3xl bg-card p-6 text-ink"><K.Form title="Cotización de lista escolar" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'grado', label: 'Grado escolar' }, { name: 'lista', label: 'Escribe tu lista', type: 'textarea' }]} /></div>
    </div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer />
  </div>
}
export default {
  id: 'papeleria', order: 3, sector: 'Papelería', group: 'Tiendas y comercios', type: 'catalogo', name: 'Cuaderno de ideas', style: 'Colorido y ordenado: cuadrícula, notas adhesivas y cinta', Page,
  sections: [['hero', 'Portada'], ['categorias', 'Notas por categoría'], ['productos', 'Catálogo'], ['utiles', 'Lista escolar'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Trazo & Color', tagline: 'Papelería para estudiar, crear y organizar', theme: ['#2955d9', '#ffcf3f', '#fdfdf9', '#1f2440', '#ffffff', 'Quicksand', 'Nunito'],
    texts: { eyebrow: 'Regreso a clases todo el año', title: 'Todo empieza con una hoja en blanco', subtitle: 'Cuadernos, arte y oficina. Pregunta por existencias y apártalos.', catalogTitle: 'En el estante', extraTitle: 'Manda tu lista de útiles', extraText: 'La cotizamos completa y la dejamos empacada para que solo pases por ella.' },
    hero: ['flat', 'notebook,pencil,scissors,palette,backpack,notebook', '#e6ecff'], tint: ['#fff3b8', '#ffe0e8', '#dcf0ff', '#e2f7d8'],
    categories: ['Escolar', 'Arte', 'Oficina', 'Mochilas'],
    products: [['Cuaderno profesional', 42, 'Escolar', 'notebook', '100 hojas, cuadro grande'], ['Lápices HB (12)', 36, 'Escolar', 'pencil', 'Madera suave'], ['Set de acuarelas', 115, 'Arte', 'palette', '24 colores'], ['Tijeras escolares', 24, 'Escolar', 'scissors', 'Punta roma'], ['Mochila urbana', 449, 'Mochilas', 'backpack', 'Compartimento para laptop'], ['Caja archivadora', 58, 'Oficina', 'box', 'Tamaño carta'], ['Cuaderno de dibujo', 89, 'Arte', 'notebook', 'Papel grueso'], ['Paquete de reportes', 64, 'Oficina', 'doc', 'Carpetas y hojas']],
  }),
} satisfies Template
