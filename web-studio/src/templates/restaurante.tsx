import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <>
    <K.Nav variant="minimal" className="bg-page/90 backdrop-blur" links={[['historia', 'La casa'], ['menu', 'Menú'], ['reservar', 'Reservar'], ['ubicacion', 'Cómo llegar']]} action={<a href="#reservar" onClick={e => K.go(e, 'reservar')} className="inline-flex min-h-11 items-center border border-p px-4 text-xs uppercase tracking-widest text-p">{cfg.buttons.nav}</a>} />
    <main>
    {show('hero') && <section className="relative flex min-h-[88vh] items-end"><K.Img src={cfg.images.hero} alt="Platillos de la casa" className="absolute inset-0 h-full w-full" /><div className="absolute inset-0 bg-gradient-to-t from-page via-page/70 to-page/10" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-16"><p className="text-sm uppercase tracking-[.4em] text-p">{t.eyebrow}</p><h1 className="mt-4 max-w-3xl text-5xl leading-tight md:text-8xl">{t.title}</h1><p className="mt-4 max-w-md text-lg opacity-85">{t.subtitle}</p><a href="#menu" onClick={e => K.go(e, 'menu')} className="mt-8 inline-flex min-h-12 items-center bg-p px-8 font-semibold text-onp">{cfg.buttons.primary}</a></div></section>}
    {show('historia') && <section data-sec="historia" className="mx-auto max-w-3xl px-6 py-24 text-center"><p aria-hidden className="text-3xl text-p">❦</p><h2 className="mt-3 text-4xl">{t.aboutTitle}</h2><p className="mt-6 text-lg leading-loose opacity-80">{t.aboutText}</p></section>}
    {show('menu') && <section data-sec="menu" className="px-4 pb-24"><div className="mx-auto max-w-4xl border border-p/60 p-2"><div className="border border-p/30 px-5 py-12 md:px-14">
      <h2 className="text-center text-5xl italic">{t.catalogTitle}</h2><div className="mt-8 flex justify-center"><K.Chips k={k} className="max-w-full" base="uppercase tracking-widest !text-xs !border-0 border-b-2" on="!text-p underline underline-offset-8" /></div>
      <ul className="mt-10 space-y-7">{k.items.map(p => <li key={p.id}><button onClick={() => view(p)} className="flex w-full items-start gap-4 text-left"><K.Img src={p.image} className="h-16 w-16 shrink-0 rounded-full" /><span className="min-w-0 flex-1"><span className="flex items-baseline gap-2"><span className="font-head text-2xl">{p.name}</span><span className="hidden flex-1 border-b border-dotted border-ink/40 sm:block" /><span className="ml-auto text-xl text-p">{K.money(p.price)}</span></span><span className="block text-sm opacity-75">{p.desc}</span></span></button></li>)}</ul>
    </div></div></section>}
    {show('galeria') && <section className="grid grid-cols-2 md:grid-cols-4">{cfg.gallery.map(g => <figure key={g.id} className="relative"><K.Img src={g.image} alt={g.caption} className="aspect-square w-full" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-3 text-sm text-white">{g.caption}</figcaption></figure>)}</section>}
    {show('reservar') && <section data-sec="reservar" className="mx-auto max-w-2xl px-6 py-24"><h2 className="text-center text-4xl">{t.extraTitle}</h2><p className="mb-8 mt-3 text-center opacity-70">{t.extraText}</p><K.Form title="Reservación" buttonClass="bg-p text-onp" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'fecha', label: 'Fecha', type: 'date' }, { name: 'hora', label: 'Hora', type: 'time' }, { name: 'personas', label: 'Personas', type: 'select', options: ['2', '1', '3', '4', '5', '6 o más'] }]} /></section>}
    {show('testimonios') && <K.Testimonials variant="quote" />}
    {show('ubicacion') && <K.Location className="bg-card" />}
    </main>
    <K.Footer variant="center" className="border-t border-p/30" />
  </>
}
export default {
  id: 'restaurante', order: 11, sector: 'Restaurante', group: 'Alimentos y restaurantes', type: 'catalogo', noCart: true, name: 'Sobremesa nocturna', style: 'Alta cocina: foto a pantalla completa y menú impreso', Page,
  sections: [['hero', 'Portada'], ['historia', 'La casa'], ['menu', 'Menú'], ['galeria', 'Galería'], ['reservar', 'Reservaciones'], ['testimonios', 'Testimonios'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Brasa & Maíz', tagline: 'Cocina mexicana al carbón', theme: ['#d99a4e', '#a3402f', '#16110e', '#f3eadd', '#221a15', 'Playfair Display', 'Lora'],
    texts: { eyebrow: 'Cocina de fuego lento', title: 'El sabor empieza en la brasa', subtitle: 'Maíz nixtamalizado, leña y temporada.', aboutTitle: 'La casa', aboutText: 'Una mesa larga, un comal encendido y recetas que se cocinan sin prisa. Este texto es de demostración: aquí va la historia real del restaurante.', catalogTitle: 'La carta', extraTitle: 'Reserva tu mesa', extraText: 'Confirmamos tu reservación por WhatsApp.' },
    buttons: { nav: 'Reservar', primary: 'Ver la carta', send: 'Solicitar reservación' }, hours: 'Martes a domingo · 13:00 a 23:00', hero: ['flat', 'plate,taco,cup,bread,cake,plate', '#3a2a20'], tint: ['#35271f', '#2e2320', '#3b2b1e', '#2a2a22'],
    categories: ['Entradas', 'Del carbón', 'Postres', 'Bebidas'],
    products: [['Tacos de rib eye', 185, 'Del carbón', 'taco', 'Tortilla recién hecha, cebolla asada'], ['Esquites de la casa', 85, 'Entradas', 'cup', 'Epazote, queso y chile'], ['Pollo al carbón', 210, 'Del carbón', 'plate', 'Adobo de tres chiles'], ['Pan tostado y salsas', 70, 'Entradas', 'bread', 'Tres salsas de molcajete'], ['Pastel de elote', 95, 'Postres', 'cake', 'Con crema batida'], ['Agua fresca', 45, 'Bebidas', 'icedcup', 'Sabor del día']],
    gallery: [['plate,taco,cup', 'Para compartir'], ['taco,plate,bread', 'Del comal'], ['cake,cup,candle', 'Sobremesa'], ['icedcup,bottle,cup', 'La barra']],
    testimonials: [['Cliente de ejemplo', 'El mejor cierre para una semana larga.'], ['Comensal ficticio', 'El pastel de elote justifica la visita.']],
  }),
} satisfies Template
