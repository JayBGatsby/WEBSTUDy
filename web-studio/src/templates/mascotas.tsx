import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  return <>
    <K.Nav className="bg-p text-onp" links={[['quien', '¿Para quién?'], ['tienda', 'Tienda'], ['estetica', 'Spa'], ['ubicacion', 'Visítanos']]} action={<K.CartButton label="Canasta" className="rounded-2xl bg-s px-4 text-sm text-ons" />} />
    <main>
    {show('hero') && <section className="relative overflow-hidden bg-p px-5 pb-6 pt-8 text-onp"><div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1.2fr_1fr]"><div><h1 className="text-5xl font-bold leading-none md:text-8xl">{t.title}</h1><p className="mt-4 max-w-md text-xl">{t.subtitle}</p></div><K.Img src={cfg.images.hero} alt="Gato y perro felices" className="lq-morph aspect-[4/3] w-full rotate-3 rounded-[3rem] border-8 border-card" /></div></section>}
    <svg aria-hidden viewBox="0 0 1200 60" preserveAspectRatio="none" className="h-10 w-full" style={{ fill: 'var(--p)' }}><path d="M0 0H1200V20Q900 70 600 30T0 40Z" /></svg>
    {show('quien') && <section data-sec="quien" className="mx-auto max-w-5xl px-5 py-10"><h2 className="text-center text-3xl font-bold">{t.extraTitle}</h2><div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{k.cats.map((c, i) => <button key={c} aria-pressed={k.cat === c} onClick={e => { k.setCat(c); K.go(e, 'tienda') }} className={`rounded-[2rem] border-4 p-4 transition hover:-translate-y-1 ${k.cat === c ? 'border-p' : 'border-transparent'} ${['bg-[#ffe3b3]', 'bg-[#cdeccd]', 'bg-[#d5e4ff]', 'bg-[#ffd9e0]'][i % 4]}`}><K.Img src={`art|${['paw', 'dog', 'cat', 'fish'][i % 4]}|#ffffff|@p|@s`} className="mx-auto h-24 w-24 rounded-full" /><span className="mt-2 block font-head text-xl font-bold text-neutral-900">{c}</span></button>)}</div></section>}
    {show('tienda') && <section data-sec="tienda" className="mx-auto max-w-6xl px-5 py-10"><div className="flex flex-col gap-3 md:flex-row"><h2 className="flex-1 text-3xl font-bold">{t.catalogTitle}</h2><K.Search k={k} className="!rounded-2xl md:max-w-xs" /><K.Sort k={k} className="!rounded-2xl" /></div>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{k.items.map(p => <article key={p.id} className="relative flex flex-col rounded-[2rem] bg-card p-3 shadow-md"><span className="absolute left-4 top-4 rounded-full bg-s px-3 py-0.5 text-xs font-bold text-ons">{p.category}</span><button onClick={() => view(p)} aria-label={'Ver ' + p.name}><K.Img src={p.image} className="aspect-square w-full rounded-[1.5rem]" /></button><h3 className="mt-2 flex-1 px-1 text-lg font-bold leading-tight">{p.name}</h3><div className="mt-2 flex items-center justify-between"><b className="pl-1 text-lg">{K.money(p.price)}</b><K.AddButton item={p} label="+" className="h-11 w-11 rounded-full bg-p !text-2xl text-onp" /></div></article>)}{!k.items.length && <K.Empty />}</div></section>}
    {show('estetica') && <section data-sec="estetica" className="mx-auto max-w-6xl px-5 py-12"><div className="rounded-[3rem] bg-ink p-6 text-page md:p-12"><h2 className="text-4xl font-bold">{t.aboutTitle}</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{cfg.services.map(s => <div key={s.id} className="rounded-3xl bg-card p-5 text-ink"><K.Img src={s.image} className="h-20 w-20 rounded-full" /><h3 className="mt-3 text-xl font-bold">{s.name}</h3><p className="text-sm opacity-70">{s.desc}</p><p className="mt-2 font-bold">{s.price}</p><K.WaButton msg={`Quiero agendar ${s.name}`} className="underline">Agendar</K.WaButton></div>)}</div></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer variant="big" className="rounded-t-[3rem] bg-p text-onp" />
  </>
}
export default {
  id: 'mascotas', order: 23, sector: 'Tienda de mascotas', group: 'Servicios y otros negocios', type: 'tienda', name: 'Colas felices', style: 'Juguetón: ondas, filtro por mascota y spa', Page,
  sections: [['hero', 'Portada'], ['quien', 'Filtro por mascota'], ['tienda', 'Tienda'], ['estetica', 'Spa'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Colas Felices', tagline: 'Todo para tu mejor amigo', theme: ['#f27a1a', '#2457c5', '#fff9f0', '#2d2016', '#ffffff', 'Quicksand', 'Nunito'],
    texts: { title: '¡Guau, qué tienda!', subtitle: 'Alimento, juguetes y spa para consentirlos.', extraTitle: '¿Para quién compras?', catalogTitle: 'Lo más querido', aboutTitle: 'Spa de mascotas' },
    hero: ['room', 'dog,cat,bone,paw,fish', '#ffd9a8'], tint: ['#ffecd0', '#def0de', '#e1ebff', '#ffe3e8'],
    categories: ['Perros', 'Gatos', 'Peces'],
    products: [['Croquetas adulto 4 kg', 340, 'Perros', 'sack', 'Alimento seco'], ['Hueso de juguete', 75, 'Perros', 'bone', 'Resistente'], ['Cama redonda', 390, 'Gatos', 'cat', 'Suave', ['Chica', 'Mediana']], ['Alimento húmedo', 28, 'Gatos', 'can', 'Lata 85 g'], ['Pecera inicial', 520, 'Peces', 'fish', '20 litros'], ['Alimento en hojuelas', 65, 'Peces', 'jar', '50 g'], ['Correa acolchada', 160, 'Perros', 'paw', '', ['CH', 'M', 'G']], ['Arena sanitaria 5 kg', 110, 'Gatos', 'box', 'Aglutinante']],
    services: [['Baño', 'Con secado y cepillado.', 'Desde $180', 'dog'], ['Corte', 'Según raza y pelaje.', 'Desde $250', 'scissors'], ['Uñas y oídos', 'Limpieza rápida.', '$90', 'paw']],
  }),
} satisfies Template
