import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const [step, setStep] = useState(0)
  const cat = cfg.categories[step] ?? cfg.categories[0]
  return <>
    <K.Nav variant="minimal" className="bg-page" links={[['rutina', 'Tu rutina'], ['productos', 'Productos'], ['contacto', 'Asesoría']]} action={<K.CartButton label="Bolsa" className="rounded-full border border-ink/30 px-4 text-sm" />} />
    <main>
    {show('hero') && <section className="relative mx-3 overflow-hidden rounded-[2rem] bg-s"><K.Img src={cfg.images.hero} alt="Línea de cuidado" className="h-[70vh] w-full" /><div className="absolute bottom-3 left-3 right-3 rounded-[1.5rem] bg-card/90 p-6 backdrop-blur md:right-auto md:max-w-md md:p-8"><p className="text-xs uppercase tracking-widest text-p">{t.eyebrow}</p><h1 className="mt-2 text-4xl leading-tight md:text-5xl">{t.title}</h1><p className="mt-2 text-sm opacity-75">{t.subtitle}</p><a href="#rutina" onClick={e => K.go(e, 'rutina')} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-p px-6 font-bold text-onp">{cfg.buttons.primary}</a></div></section>}
    {show('rutina') && <section data-sec="rutina" className="mx-auto max-w-5xl px-5 py-20"><h2 className="text-center text-4xl">{t.extraTitle}</h2>
      <div role="tablist" className="mt-10 flex justify-center">{cfg.categories.slice(0, 4).map((c, i) => <button key={c} role="tab" aria-selected={i === step} onClick={() => setStep(i)} className="flex-1 text-center"><span className={`relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-p text-lg font-bold ${i === step ? 'bg-p text-onp' : 'bg-card'}`}>{i + 1}</span><span className="mt-2 block text-sm font-semibold">{c}</span></button>)}</div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">{cfg.products.filter(p => p.category === cat).map(p => <button key={p.id} onClick={() => view(p)} className="rise rounded-3xl bg-card p-4 text-center"><K.Img src={p.image} alt={p.name} className="aspect-square w-full rounded-2xl" /><b className="mt-3 block">{p.name}</b><span className="text-sm opacity-70">{K.money(p.price)}</span></button>)}</div></section>}
    {show('productos') && <section data-sec="productos" className="bg-card px-5 py-20"><div className="mx-auto max-w-6xl"><div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><h2 className="text-4xl">{t.catalogTitle}</h2><K.Search k={k} className="!rounded-full md:max-w-xs" /></div><K.Chips k={k} className="mt-4" />
      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">{k.items.map(p => <article key={p.id} className="flex flex-col"><button onClick={() => view(p)} aria-label={'Ver ' + p.name}><K.Img src={p.image} className="aspect-[4/5] w-full rounded-t-full" /></button><h3 className="mt-3 text-lg leading-tight">{p.name}</h3><p className="flex-1 text-xs opacity-75">{p.desc}</p>{p.variants.length > 0 && <p className="mt-1 text-xs text-p">{p.variants.length} opciones</p>}<div className="mt-2 flex items-center justify-between gap-2"><b>{K.money(p.price)}</b><K.AddButton item={p} label="+ Bolsa" className="rounded-full border border-p px-3 text-p" /></div></article>)}{!k.items.length && <K.Empty />}</div></div></section>}
    {show('contacto') && <section data-sec="contacto" className="mx-auto grid max-w-5xl gap-10 px-5 py-20 md:grid-cols-2"><div><h2 className="text-4xl">{t.aboutTitle}</h2><p className="mt-4 opacity-75">{t.aboutText}</p><p className="mt-4 text-sm">{cfg.contact.address}<br />{cfg.contact.hours}</p></div><K.Form title="Asesoría de piel" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'piel', label: 'Tipo de piel', type: 'select', options: ['Mixta', 'Seca', 'Grasa', 'Sensible', 'No lo sé'] }, { name: 'duda', label: '¿Qué te gustaría mejorar?', type: 'textarea' }]} /></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer variant="center" className="bg-p text-onp" />
  </>
}
export default {
  id: 'cosmeticos', order: 18, sector: 'Cosméticos', group: 'Belleza y cuidado personal', type: 'tienda', name: 'Rutina botánica', style: 'Sereno: rutina por pasos y formas de cápsula', Page,
  sections: [['hero', 'Portada'], ['rutina', 'Rutina por pasos'], ['productos', 'Productos'], ['contacto', 'Asesoría'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Pétalo Lab', tagline: 'Cuidado sencillo para cada piel', theme: ['#47685a', '#e7c9bd', '#f3f5ef', '#22312a', '#ffffff', 'Lora', 'DM Sans'],
    texts: { eyebrow: 'Cosmética', title: 'Tu piel, sin complicaciones', subtitle: 'Productos para una rutina clara y constante.', extraTitle: 'Arma tu rutina en orden', catalogTitle: 'Todos los productos', aboutTitle: '¿No sabes por dónde empezar?', aboutText: 'Cuéntanos tu tipo de piel y te sugerimos opciones del catálogo.' },
    buttons: { primary: 'Ver mi rutina' }, hero: ['shelf', 'serum,cream,bottle,perfume,cream,serum,plant,lipstick', '#dfe7da'], tint: ['#e4ebdf', '#f4e2da', '#ede8df', '#e2ecea'],
    categories: ['Limpieza', 'Tratamiento', 'Hidratación', 'Color'],
    products: [['Gel limpiador suave', 189, 'Limpieza', 'bottle', 'Uso diario'], ['Espuma facial', 165, 'Limpieza', 'bottle', 'Sensación fresca'], ['Sérum de avena', 290, 'Tratamiento', 'serum', 'Textura ligera'], ['Sérum iluminador', 340, 'Tratamiento', 'serum', 'Por la mañana'], ['Crema diaria', 260, 'Hidratación', 'cream', 'No grasosa'], ['Crema de noche', 310, 'Hidratación', 'cream', 'Más densa'], ['Labial satinado', 145, 'Color', 'lipstick', 'Larga duración', ['Nude', 'Rosa', 'Rojo']], ['Esmalte', 75, 'Color', 'polish', 'Secado rápido', ['Coral', 'Vino', 'Arena']]],
  }),
} satisfies Template
