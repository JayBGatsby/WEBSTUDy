import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const [car, setCar] = useState('')
  const brands = [...new Set(cfg.products.flatMap(p => p.variants))]
  const items = k.items.filter(p => !car || p.variants.includes(car))
  return <>
    <K.Nav className="bg-ink text-page" links={[['buscador', 'Buscar por auto'], ['refacciones', 'Refacciones'], ['ubicacion', 'Sucursal']]} action={<K.CartButton label="Mi pedido" className="rounded bg-p px-4 text-sm text-onp" />} />
    <main>
    {show('hero') && <section className="relative bg-ink text-page"><K.Img src={cfg.images.hero} className="absolute inset-0 h-full w-full opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-16"><p className="inline-block border-l-4 border-p pl-3 font-bold uppercase tracking-widest">{t.eyebrow}</p><h1 className="mt-4 max-w-3xl text-5xl font-bold uppercase italic leading-none md:text-7xl">{t.title}</h1><p className="mt-4 max-w-xl text-lg opacity-85">{t.subtitle}</p></div></section>}
    {show('buscador') && <section data-sec="buscador" className="relative z-10 mx-auto -mt-16 max-w-5xl px-4"><div className="grid gap-3 rounded-xl border-t-4 border-p bg-card p-5 shadow-2xl md:grid-cols-[1fr_1fr_auto]">
      <label className="text-xs font-bold uppercase">Marca del vehículo<select value={car} onChange={e => setCar(e.target.value)} className="field mt-1"><option value="">Todas las marcas</option>{brands.map(b => <option key={b}>{b}</option>)}</select></label>
      <label className="text-xs font-bold uppercase">Pieza<K.Search k={k} className="mt-1" placeholder="Ej. balatas, batería" /></label>
      <button onClick={e => K.go(e, 'refacciones')} className="min-h-12 self-end rounded bg-p px-8 font-bold uppercase text-onp">Ver {items.length}</button></div></section>}
    {show('refacciones') && <section data-sec="refacciones" className="mx-auto max-w-7xl px-5 py-14"><h2 className="text-3xl font-bold uppercase italic">{t.catalogTitle}{car && ` · ${car}`}</h2><K.Chips k={k} className="mt-4" base="rounded" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">{items.map(p => <article key={p.id} className="flex flex-col overflow-hidden rounded-lg border border-ink/15 bg-card sm:flex-row">
        <button onClick={() => view(p)} aria-label={'Ver ' + p.name} className="sm:w-44"><K.Img src={p.image} className="h-44 w-full sm:h-full" /></button>
        <div className="flex-1 p-4"><p className="text-xs font-bold uppercase text-p">{p.category}</p><h3 className="text-xl font-bold">{p.name}</h3><p className="text-sm opacity-70">{p.desc}</p><p className="mt-2 flex flex-wrap gap-1">{p.variants.map(v => <span key={v} className={`rounded border px-2 text-xs ${v === car ? 'border-p bg-p text-onp' : 'border-ink/20'}`}>{v}</span>)}</p>
          <div className="mt-3 flex items-center justify-between"><b className="text-2xl">{K.money(p.price)}</b><K.AddButton item={p} label="Pedir pieza" className="rounded bg-ink px-4 text-page" /></div></div>
      </article>)}{!items.length && <K.Empty />}</div>
      <p className="mt-4 text-sm opacity-70">Compatibilidad ilustrativa. Confirma siempre modelo, año y motor antes de comprar.</p></section>}
    {show('ayuda') && <section className="bg-p px-5 py-14 text-onp"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2"><div><h2 className="text-4xl font-bold uppercase italic">{t.extraTitle}</h2><p className="mt-3">{t.extraText}</p></div><div className="rounded-xl bg-card p-5 text-ink"><K.Form title="Búsqueda de refacción" buttonClass="bg-ink text-page rounded" fields={[{ name: 'auto', label: 'Marca, modelo y año' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'pieza', label: 'Pieza que buscas', type: 'textarea' }]} /></div></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer />
  </>
}
export default {
  id: 'refaccionaria', order: 7, sector: 'Refaccionaria', group: 'Tiendas y comercios', type: 'catalogo', name: 'Ruta motor', style: 'Automotriz: buscador por marca de vehículo', Page,
  sections: [['hero', 'Portada'], ['buscador', 'Buscador por auto'], ['refacciones', 'Refacciones'], ['ayuda', 'Pieza especial'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'RUTA MOTOR', tagline: 'Refacciones y accesorios automotrices', theme: ['#d81f26', '#f2b705', '#f1f2f4', '#101a2e', '#ffffff', 'Libre Franklin', 'Inter'],
    texts: { eyebrow: 'Refaccionaria', title: 'Tu auto no puede esperar', subtitle: 'Elige la marca de tu vehículo y encuentra piezas compatibles.', catalogTitle: 'Refacciones disponibles', extraTitle: '¿No la encuentras?', extraText: 'Dinos qué auto es y qué pieza falta. La buscamos y te cotizamos.' },
    hero: ['flat', 'tire,battery,disc,plug,oil,car', '#26344f'], tint: ['#e8eaee'],
    categories: ['Eléctrico', 'Frenos', 'Lubricantes', 'Llantas'],
    products: [['Batería 12 V', 1890, 'Eléctrico', 'battery', 'Libre de mantenimiento', ['Nissan', 'Chevrolet', 'Volkswagen']], ['Juego de bujías', 340, 'Eléctrico', 'plug', '4 piezas de iridio', ['Nissan', 'Toyota']], ['Disco de freno', 690, 'Frenos', 'disc', 'Delantero ventilado', ['Volkswagen', 'Toyota']], ['Aceite 5W-30 4 L', 520, 'Lubricantes', 'oil', 'Sintético', ['Nissan', 'Chevrolet', 'Volkswagen', 'Toyota']], ['Llanta rin 15', 1450, 'Llantas', 'tire', '195/65 R15', ['Nissan', 'Volkswagen']], ['Balatas traseras', 410, 'Frenos', 'disc', 'Cerámicas', ['Chevrolet', 'Nissan']]],
  }),
} satisfies Template
