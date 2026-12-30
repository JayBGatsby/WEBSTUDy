import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const t = cfg.texts
  const [sel, setSel] = useState<string[]>([])
  return <>
    <K.Nav className="border-b border-ink/10 bg-page" links={[['servicios', 'Servicios'], ['casos', 'Casos'], ['propuesta', 'Propuesta'], ['ubicacion', 'Oficina']]} action={<a href="#propuesta" onClick={e => K.go(e, 'propuesta')} className="inline-flex min-h-11 items-center bg-p px-5 text-sm font-semibold text-onp">{cfg.buttons.nav}</a>} />
    <main>
    {show('hero') && <section className="mx-auto max-w-7xl px-5"><div className="grid gap-10 py-20 lg:grid-cols-12"><h1 className="text-5xl font-medium leading-[1.05] md:text-7xl lg:col-span-8">{t.title}</h1><div className="self-end border-t-2 border-[var(--s)] pt-5 lg:col-span-4"><p className="text-lg opacity-80">{t.subtitle}</p><a href="#servicios" onClick={e => K.go(e, 'servicios')} className="mt-4 inline-block py-2 font-semibold underline underline-offset-8">{cfg.buttons.primary} ↓</a></div></div>
      <K.Img src={cfg.images.hero} alt="Oficina" className="aspect-[21/9] w-full" /></section>}
    {show('cifras') && <section className="mx-auto max-w-7xl px-5 py-14"><dl className="grid divide-ink/15 md:grid-cols-3 md:divide-x">{cfg.lists.cifras.rows.map((r, i) => <div key={i} className="py-4 md:px-8"><dt className="font-head text-6xl text-p">{r[0]}</dt><dd className="mt-2">{r[1]}</dd></div>)}</dl><p className="text-xs opacity-75">Cifras ficticias de demostración.</p></section>}
    {show('servicios') && <section data-sec="servicios" className="bg-p px-5 py-24 text-onp"><div className="mx-auto max-w-7xl"><h2 className="text-4xl">{t.catalogTitle}</h2><div className="mt-12">{cfg.services.map((s, i) => <article key={s.id} className="grid gap-4 border-t border-current/25 py-8 md:grid-cols-[100px_1fr_1.4fr_auto] md:items-center"><span className="font-head text-4xl opacity-50">0{i + 1}</span><h3 className="text-2xl">{s.name}</h3><p className="opacity-85">{s.desc}</p><p className="font-semibold">{s.price}</p></article>)}</div></div></section>}
    {show('casos') && <section data-sec="casos" className="mx-auto max-w-7xl px-5 py-24"><h2 className="text-4xl">{t.extraTitle}</h2><p className="mt-2 text-sm opacity-75">Casos ilustrativos, no corresponden a clientes reales.</p>{cfg.gallery.map((g, i) => <figure key={g.id} className="mt-10 grid items-center gap-8 md:grid-cols-2"><K.Img src={g.image} alt={g.caption} className={`aspect-[4/3] w-full ${i % 2 ? 'md:order-2' : ''}`} /><figcaption><p className="text-xs uppercase tracking-widest text-p">Caso 0{i + 1}</p><p className="mt-3 font-head text-3xl leading-snug">{g.caption}</p></figcaption></figure>)}</section>}
    {show('testimonios') && <K.Testimonials variant="quote" className="bg-card" />}
    {show('propuesta') && <section data-sec="propuesta" className="mx-auto max-w-6xl px-5 py-24"><h2 className="text-4xl">{t.aboutTitle}</h2><p className="mt-3 opacity-75">{t.aboutText}</p><div className="mt-10 grid gap-10 md:grid-cols-2"><div className="grid content-start gap-2">{cfg.services.map(s => <label key={s.id} className={`flex min-h-14 items-center gap-3 border p-4 ${sel.includes(s.name) ? 'border-p bg-card' : 'border-ink/20'}`}><input type="checkbox" checked={sel.includes(s.name)} onChange={() => setSel(sel.includes(s.name) ? sel.filter(x => x !== s.name) : [...sel, s.name])} className="h-5 w-5 accent-[var(--p)]" />{s.name}</label>)}<p aria-live="polite" className="mt-2 font-semibold">{sel.length} servicio(s) seleccionados</p></div>
      <K.Form title={`Propuesta (${sel.join(', ') || 'por definir'})`} buttonClass="bg-p text-onp" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'empresa', label: 'Empresa' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'reto', label: '¿Qué quieres resolver?', type: 'textarea' }]} /></div></section>}
    {show('ubicacion') && <K.Location className="bg-card" />}
    </main>
    <K.Footer />
  </>
}
export default {
  id: 'servicios', order: 24, sector: 'Servicios profesionales', group: 'Servicios y otros negocios', type: 'informativa', name: 'Meridiano', style: 'Corporativo sobrio: rejilla editorial, cifras y armador de propuesta', Page,
  sections: [['hero', 'Portada'], ['cifras', 'Cifras'], ['servicios', 'Servicios'], ['casos', 'Casos'], ['testimonios', 'Testimonios'], ['propuesta', 'Propuesta'], ['ubicacion', 'Oficina']],
  defaults: make({
    name: 'Meridiano Consultores', tagline: 'Contabilidad y administración para negocios', theme: ['#16324f', '#c08a3e', '#f6f3ee', '#18202a', '#ffffff', 'Fraunces', 'Libre Franklin'],
    texts: { title: 'Claridad para las decisiones de tu negocio', subtitle: 'Ordenamos números, procesos y obligaciones para que te concentres en vender.', catalogTitle: 'Cómo ayudamos', extraTitle: 'Casos de trabajo', aboutTitle: 'Arma tu propuesta', aboutText: 'Selecciona lo que necesitas y te respondemos con un alcance claro.' },
    buttons: { nav: 'Hablemos', primary: 'Conocer servicios', send: 'Solicitar propuesta' }, hours: 'Lunes a viernes · 9:00 a 18:00', hero: ['room', 'briefcase,chart,doc,plant,doc', '#d9d3c7'], tint: ['#e8e3da', '#dfe4ea', '#eee6d6', '#e3e6df'],
    services: [['Contabilidad mensual', 'Registro, conciliaciones y reportes entendibles.', 'Desde $1,800/mes', 'doc'], ['Asesoría fiscal', 'Acompañamiento en obligaciones y calendario.', 'Por proyecto', 'briefcase'], ['Control administrativo', 'Flujo de efectivo, inventarios y costos.', 'Cotizar', 'chart']],
    gallery: [['chart,doc,briefcase', 'Un comercio ordenó su flujo de efectivo y dejó de comprar a ciegas.'], ['doc,briefcase,plant', 'Un taller puso al día su documentación y su calendario de pagos.']],
    testimonials: [['Cliente ficticio', 'Por fin entiendo en qué se va el dinero del negocio.']],
    lists: { cifras: { label: 'Cifras destacadas', cols: ['Cifra', 'Texto'], rows: [['10+', 'años de experiencia (ejemplo)'], ['48 h', 'para responder tu solicitud'], ['1', 'responsable asignado por cuenta']] } },
  }),
} satisfies Template
