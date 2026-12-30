import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg, view } = K.useSite(); const show = K.useShow(); const k = K.useCatalog(); const t = cfg.texts
  const [a, b, c] = cfg.products
  return <>
    <K.Nav className="border-b border-ink/10 bg-page/80 backdrop-blur" links={[['destacados', 'Destacados'], ['tienda', 'Tienda'], ['soporte', 'Soporte']]} action={<K.CartButton className="rounded-lg border border-p px-3 text-sm" />} />
    <main>
    {show('hero') && <section className="relative overflow-hidden px-5 py-16 text-center md:py-24">
      <div aria-hidden className="absolute left-1/2 top-0 h-96 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-p opacity-30 blur-[110px]" />
      <div className="relative"><p className="mx-auto w-fit rounded-full border border-ink/20 px-4 py-1 text-xs uppercase tracking-widest">{t.eyebrow}</p><h1 className="mx-auto mt-6 max-w-4xl bg-gradient-to-r from-ink via-p to-s bg-clip-text pb-2 text-5xl font-bold tracking-tight text-transparent md:text-8xl">{t.title}</h1><p className="mx-auto mt-4 max-w-lg opacity-70">{t.subtitle}</p>
        <a href="#tienda" onClick={e => K.go(e, 'tienda')} className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-p px-8 font-bold text-onp shadow-[0_0_40px_var(--p)]">{cfg.buttons.primary}</a></div>
    </section>}
    {show('destacados') && a && <section data-sec="destacados" className="mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-3">
      {[a, b, c].filter(Boolean).map((p, i) => <button key={p.id} onClick={() => view(p)} className={`group relative overflow-hidden rounded-3xl border border-ink/10 bg-card text-left ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
        <K.Img src={i === 0 ? cfg.images.hero : p.image} alt={p.name} className={`w-full transition group-hover:scale-105 ${i === 0 ? 'h-full min-h-72' : 'h-52'}`} />
        <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-page/85 p-4 backdrop-blur"><span className="block font-head text-xl font-bold">{p.name}</span><span className="text-sm opacity-70">{p.desc} · {K.money(p.price)}</span></span>
      </button>)}
    </section>}
    {show('tienda') && <section data-sec="tienda" className="mx-auto max-w-6xl px-5 py-20"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-3xl font-bold">{t.catalogTitle}</h2><div className="flex w-full gap-2 md:w-auto"><K.Search k={k} /><K.Sort k={k} /></div></div><K.Chips k={k} className="mt-4" base="rounded-lg" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{k.items.map(p => <article key={p.id} className="flex flex-col rounded-2xl border border-ink/10 bg-card p-3 transition hover:border-p">
        <button onClick={() => view(p)} aria-label={'Ver ' + p.name}><K.Img src={p.image} className="aspect-square w-full rounded-xl" /></button>
        <h3 className="mt-3 font-bold">{p.name}</h3><p className="flex-1 font-mono text-xs opacity-75">{p.desc}</p><p className="my-2 text-xl font-bold text-s">{K.money(p.price)}</p><K.AddButton item={p} className="rounded-lg bg-p text-onp" />
      </article>)}{!k.items.length && <K.Empty />}</div></section>}
    {show('soporte') && <section data-sec="soporte" className="mx-auto max-w-6xl px-5 pb-20"><div className="grid gap-8 rounded-3xl border border-ink/10 bg-card p-6 md:grid-cols-2 md:p-10"><div><h2 className="text-3xl font-bold">{t.extraTitle}</h2><ul className="mt-6 space-y-4">{cfg.services.map(s => <li key={s.id} className="border-l-2 border-[var(--s)] pl-4"><b>{s.name}</b><p className="text-sm opacity-70">{s.desc} · {s.price}</p></li>)}</ul></div>
      <K.Form title="Solicitud de soporte" buttonClass="bg-p text-onp rounded-lg" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'equipo', label: 'Equipo' }, { name: 'falla', label: '¿Qué le pasa?', type: 'textarea' }]} /></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer className="border-t border-ink/10 bg-card text-ink" />
  </>
}
export default {
  id: 'tecnologia', order: 8, sector: 'Tecnología', group: 'Tiendas y comercios', type: 'tienda', name: 'Nodo oscuro', style: 'Modo oscuro con brillo, mosaico de destacados', Page,
  sections: [['hero', 'Portada'], ['destacados', 'Destacados'], ['tienda', 'Tienda'], ['soporte', 'Soporte'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'nodo/', tagline: 'Tecnología y accesorios', theme: ['#6d5dfc', '#2ee6c5', '#0b0c12', '#eef0fa', '#151723', 'Space Grotesk', 'Inter'],
    texts: { eyebrow: 'Accesorios y gadgets', title: 'Conecta mejor', subtitle: 'Equipo elegido para trabajar, jugar y moverte.', catalogTitle: 'Tienda', extraTitle: 'Soporte en mostrador' },
    buttons: { primary: 'Explorar tienda' }, hero: ['spot', 'headphones', '#1d1f30'], tint: ['#1f2233', '#191f2e', '#231f36', '#17252a'],
    categories: ['Audio', 'Cómputo', 'Móvil'],
    products: [['Audífonos Pulse', 1299, 'Audio', 'headphones', 'Inalámbricos, 30 h', ['Negro', 'Blanco']], ['Reloj Orbit', 1890, 'Móvil', 'watch', 'Pantalla 1.4"', ['42 mm', '46 mm']], ['Bocina Echo', 749, 'Audio', 'speaker', 'Resistente a salpicaduras'], ['Laptop Lite 14', 11999, 'Cómputo', 'laptop', '16 GB · 512 GB'], ['Mouse Glide', 349, 'Cómputo', 'mouse', 'Silencioso'], ['Teléfono Uno', 4499, 'Móvil', 'phone', '128 GB', ['Azul', 'Grafito']], ['Audífonos Studio', 2199, 'Audio', 'headphones', 'Con cable, monitor'], ['Teléfono Uno Pro', 7299, 'Móvil', 'phone', '256 GB']],
    services: [['Diagnóstico', 'Revisión de equipo', 'Desde $150', 'laptop'], ['Cambio de mica', 'Instalación al momento', 'Desde $80', 'phone'], ['Configuración', 'Respaldo y puesta a punto', 'Cotizar', 'laptop']],
  }),
} satisfies Template
