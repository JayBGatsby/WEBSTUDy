import type { Template, Item } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Card({ p, tall }: { p: Item; tall?: boolean }) {
  const { view } = K.useSite()
  return <button onClick={() => view(p)} className="group block text-left">
    <span className="block overflow-hidden"><K.Img src={p.image} alt={p.name} className={`w-full transition duration-700 group-hover:scale-105 ${tall ? 'aspect-[3/4]' : 'aspect-square'}`} /></span>
    <span className="mt-3 flex justify-between gap-3"><span className="font-head text-xl">{p.name}</span><span className="text-sm">{K.money(p.price)}</span></span>
    <span className="text-xs uppercase tracking-widest opacity-75">{p.variants.join(' · ')}</span>
  </button>
}
function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <>
    <K.Nav variant="center" className="border-b border-ink/15 bg-page" links={[['lookbook', 'Lookbook'], ['coleccion', 'Colección'], ['nosotros', 'Atelier']]} action={<K.CartButton label="Bolsa" className="text-xs uppercase tracking-widest" />} />
    <main>
    {show('hero') && <section className="grid md:grid-cols-2">
      <K.Img src={cfg.images.hero} alt="Nueva colección" className="h-[50vh] w-full md:h-[82vh]" />
      <div className="flex flex-col justify-center px-8 py-16 md:px-16"><p className="text-xs uppercase tracking-[.4em]">{t.eyebrow}</p><h1 className="mt-5 text-6xl font-medium italic leading-[.95] md:text-8xl">{t.title}</h1><p className="mt-6 max-w-sm opacity-75">{t.subtitle}</p><a href="#coleccion" onClick={e => K.go(e, 'coleccion')} className="mt-10 w-fit border-b border-ink py-2 text-xs uppercase tracking-[.3em]">{cfg.buttons.primary}</a></div>
    </section>}
    {show('lookbook') && <section data-sec="lookbook" className="mx-auto grid max-w-7xl gap-x-6 gap-y-10 px-5 py-20 md:grid-cols-12">
      {cfg.products.slice(0, 3).map((p, i) => <div key={p.id} className={['md:col-span-5', 'md:col-span-3 md:mt-32', 'md:col-span-4 md:mt-12'][i]}><Card p={p} tall /></div>)}
    </section>}
    {show('manifiesto') && <section className="bg-ink px-6 py-24 text-center text-page"><p className="mx-auto max-w-4xl font-head text-3xl italic leading-snug md:text-5xl">{t.extraTitle}</p></section>}
    {show('coleccion') && <section data-sec="coleccion" className="mx-auto max-w-7xl px-5 py-20">
      <h2 className="text-center text-5xl italic">{t.catalogTitle}</h2>
      <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4"><K.Chips k={k} className="max-w-full" base="uppercase tracking-widest !text-xs" on="bg-ink text-page" /><div className="flex w-full max-w-md gap-2"><K.Search k={k} className="!rounded-none" placeholder="Buscar prenda" /><K.Sort k={k} className="!rounded-none" /></div></div>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{k.items.map(p => <Card key={p.id} p={p} tall />)}{!k.items.length && <K.Empty />}</div>
    </section>}
    {show('nosotros') && <section data-sec="nosotros" className="grid items-center gap-10 bg-card px-5 py-20 md:grid-cols-2 md:px-16"><div><h2 className="text-4xl italic md:text-5xl">{t.aboutTitle}</h2><p className="mt-5 max-w-md leading-relaxed">{t.aboutText}</p><p className="mt-4 text-sm">{cfg.contact.address}<br />{cfg.contact.hours}</p><K.WaButton className="mt-6 border border-ink px-6 text-xs uppercase tracking-widest">Agendar visita</K.WaButton></div><K.Img src={cfg.images.about} alt="Nuestro espacio" className="aspect-[4/3] w-full" /></section>}
    </main>
    <K.Footer variant="big" />
  </>
}
export default {
  id: 'ropa', order: 5, sector: 'Ropa', group: 'Tiendas y comercios', type: 'tienda', name: 'Editorial', style: 'Revista de moda: asimétrico, serif en cursiva, mucho aire', Page,
  sections: [['hero', 'Portada'], ['lookbook', 'Lookbook'], ['manifiesto', 'Manifiesto'], ['coleccion', 'Colección'], ['nosotros', 'Atelier']],
  defaults: make({
    name: 'NOMA', tagline: 'Prendas esenciales, hechas para durar', theme: ['#1c1b19', '#a8794f', '#f7f4ef', '#1c1b19', '#efeae2', 'Cormorant Garamond', 'DM Sans'],
    texts: { eyebrow: 'Colección de temporada', title: 'Menos, pero mejor', subtitle: 'Cortes limpios y telas que combinan entre sí.', extraTitle: '“Vestir bien no es tener más, es elegir con calma.”', catalogTitle: 'La colección', aboutTitle: 'El atelier', aboutText: 'Una tienda pequeña donde cada prenda se puede probar, ajustar y combinar con asesoría.' },
    buttons: { primary: 'Ver la colección', add: 'Añadir a la bolsa' }, hero: ['arch', 'dress,jacket,shirt', '#d9cfc0'], about: ['room', 'jacket,shirt,pants,dress,shirt'], tint: ['#e7e0d5', '#ddd6cc', '#e9e3da', '#d8d2c6'],
    categories: ['Vestidos', 'Abrigos', 'Blusas y camisas', 'Pantalones'],
    products: [['Vestido Alba', 890, 'Vestidos', 'dress', 'Caída fluida, largo midi.', ['CH', 'M', 'G']], ['Chaqueta Roble', 1290, 'Abrigos', 'jacket', 'Sarga de algodón.', ['CH', 'M', 'G']], ['Camisa Lino', 640, 'Blusas y camisas', 'shirt', 'Lino lavado.', ['CH', 'M', 'G', 'XG']], ['Pantalón Recto', 720, 'Pantalones', 'pants', 'Tiro alto.', ['28', '30', '32', '34']], ['Vestido Sombra', 960, 'Vestidos', 'dress', 'Manga corta.', ['CH', 'M', 'G']], ['Blusa Arena', 520, 'Blusas y camisas', 'shirt', 'Corte holgado.', ['CH', 'M', 'G']], ['Saco Niebla', 1490, 'Abrigos', 'jacket', 'Estructura suave.', ['M', 'G']], ['Pantalón Amplio', 780, 'Pantalones', 'pants', 'Pinzas frontales.', ['28', '30', '32']]],
  }),
} satisfies Template
