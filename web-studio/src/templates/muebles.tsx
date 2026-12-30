import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const spots = [['22%', '72%'], ['52%', '62%'], ['80%', '70%']]
  return <>
    <K.Nav className="bg-page" links={[['ambiente', 'Ambiente'], ['muebles', 'Muebles'], ['medida', 'A tu medida']]} action={<K.CartButton label="Canasta" className="text-sm underline underline-offset-8" />} />
    <main>
    {show('hero') && <section className="mx-auto max-w-7xl px-5 pb-10 pt-8"><div className="grid items-end gap-6 md:grid-cols-[2fr_1fr]"><h1 className="text-5xl font-medium leading-[1.02] md:text-7xl">{t.title}</h1><div><p className="opacity-75">{t.subtitle}</p><a href="#muebles" onClick={e => K.go(e, 'muebles')} className="mt-4 inline-flex min-h-12 items-center rounded-sm bg-p px-6 font-semibold text-onp">{cfg.buttons.primary}</a></div></div></section>}
    {show('ambiente') && <section data-sec="ambiente" className="mx-auto max-w-7xl px-5"><div className="relative">
      <K.Img src={cfg.images.hero} alt="Sala amueblada" className="aspect-[4/3] w-full" />
      {cfg.products.slice(0, 3).map((p, i) => <button key={p.id} onClick={() => view(p)} style={{ left: spots[i][0], top: spots[i][1] }} className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-xl text-ink shadow-lg ring-4 ring-card/40" aria-label={`Ver ${p.name}, ${K.money(p.price)}`}>+<span className="pointer-events-none absolute bottom-full mb-2 hidden whitespace-nowrap rounded bg-ink px-3 py-1 text-xs text-page group-hover:block">{p.name} · {K.money(p.price)}</span></button>)}
    </div><p className="mt-2 text-sm opacity-75">{t.eyebrow}</p></section>}
    {show('muebles') && <section data-sec="muebles" className="mx-auto max-w-7xl px-5 py-20"><div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/20 pb-4"><h2 className="text-4xl">{t.catalogTitle}</h2><K.Chips k={k} on="bg-ink text-page" base="rounded-sm" /></div><div className="mt-4 flex gap-2"><K.Search k={k} className="!rounded-sm sm:max-w-xs" /><K.Sort k={k} className="!rounded-sm" /></div>
      <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2">{k.items.map((p, i) => <article key={p.id} className={i % 2 ? 'md:mt-16' : ''}>
        <button onClick={() => view(p)} aria-label={'Ver ' + p.name} className="block w-full bg-card p-8"><K.Img src={p.image} className="aspect-[5/4] w-full" /></button>
        <div className="mt-4 flex items-start justify-between gap-4"><div><h3 className="text-2xl">{p.name}</h3><p className="text-sm opacity-75">{p.desc}</p></div><div className="text-right"><p className="font-bold">{K.money(p.price)}</p><K.AddButton item={p} className="underline underline-offset-4" /></div></div>
      </article>)}{!k.items.length && <K.Empty />}</div></section>}
    {show('medida') && <section data-sec="medida" className="bg-p px-5 py-20 text-onp"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2"><div><h2 className="text-4xl">{t.extraTitle}</h2><p className="mt-4 opacity-90">{t.extraText}</p><K.Img src={cfg.images.about} className="mt-8 aspect-[4/3] w-full" /></div><div className="bg-card p-6 text-ink"><K.Form title="Mueble a medida" buttonClass="bg-ink text-page rounded-sm" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'mueble', label: 'Tipo de mueble', type: 'select', options: ['Sala', 'Comedor', 'Recámara', 'Estudio'] }, { name: 'medidas', label: 'Medidas aproximadas', optional: true }, { name: 'idea', label: 'Cuéntanos tu idea', type: 'textarea' }]} /></div></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer />
  </>
}
export default {
  id: 'muebles', order: 9, sector: 'Muebles', group: 'Tiendas y comercios', type: 'tienda', name: 'Sala viva', style: 'Interiorismo: ambiente con puntos de compra y rejilla escalonada', Page,
  sections: [['hero', 'Portada'], ['ambiente', 'Ambiente interactivo'], ['muebles', 'Muebles'], ['medida', 'A tu medida'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Casa Olmo', tagline: 'Muebles para quedarse en casa', theme: ['#5d6b4e', '#c47f52', '#f4efe6', '#2a2721', '#fbf8f2', 'Fraunces', 'DM Sans'],
    texts: { eyebrow: 'Toca los puntos para ver cada pieza.', title: 'Espacios que invitan a quedarse', subtitle: 'Madera, textiles y formas sencillas para tu hogar.', catalogTitle: 'Piezas', extraTitle: 'Hecho a tu medida', extraText: 'Ajustamos tamaño, tela y acabado. Cuéntanos tu espacio.' },
    buttons: { primary: 'Ver muebles' }, hero: ['room', 'sofa,chair,lamp,plant,plant', '#e6dccb'], about: ['arch', 'chair,lamp,plant'], tint: ['#e9e1d2', '#e2e3d6', '#efe0d3', '#e6e0d6'],
    categories: ['Sala', 'Comedor', 'Decoración'],
    products: [['Sillón Nube', 3890, 'Sala', 'chair', 'Tela lavable', ['Salvia', 'Arena']], ['Sofá Olmo 3 plazas', 12900, 'Sala', 'sofa', 'Estructura de pino', ['Gris', 'Terracota']], ['Lámpara Arco', 1190, 'Decoración', 'lamp', 'Pantalla de lino'], ['Mesa Raíz', 5490, 'Comedor', 'table', 'Para 6 personas'], ['Librero Alto', 3290, 'Sala', 'shelf', '5 niveles'], ['Maceta Grande', 690, 'Decoración', 'plant', 'Barro esmaltado']],
  }),
} satisfies Template
