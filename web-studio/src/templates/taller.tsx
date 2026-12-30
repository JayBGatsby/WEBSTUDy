import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

const grid = { backgroundImage: 'linear-gradient(#ffffff14 1px,transparent 1px),linear-gradient(90deg,#ffffff14 1px,transparent 1px)', backgroundSize: '32px 32px' }
function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const t = cfg.texts
  return <>
    <K.Nav className="border-b border-ink/10 bg-card" strip={t.banner} links={[['servicios', 'Servicios'], ['proceso', 'Proceso'], ['trabajos', 'Trabajos'], ['cotizar', 'Cotizar']]} action={<a href="#cotizar" onClick={e => K.go(e, 'cotizar')} className="inline-flex min-h-11 items-center bg-s px-4 text-sm font-bold text-ons">{cfg.buttons.nav}</a>} />
    <main>
    {show('hero') && <section className="bg-p text-onp" style={grid}><div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.1fr_.9fr]">
      <div><p className="font-mono text-sm">[ {t.eyebrow} ]</p><h1 className="mt-4 text-5xl font-extrabold leading-none md:text-7xl">{t.title}</h1><p className="mt-5 max-w-md text-lg opacity-90">{t.subtitle}</p><K.Img src={cfg.images.hero} alt="Taller" className="mt-8 aspect-[16/9] w-full border-4 border-current" /></div>
      <div className="self-center bg-card p-6 text-ink shadow-[12px_12px_0_var(--s)]"><h2 className="text-2xl font-extrabold">{t.formTitle}</h2><p className="mb-4 text-sm opacity-70">{t.formText}</p><K.Form title="Diagnóstico" buttonClass="bg-s text-ons" fields={[{ name: 'auto', label: 'Auto y año' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'sintoma', label: 'Síntoma', type: 'select', options: ['Ruido extraño', 'No enciende', 'Frenos', 'Se calienta', 'Mantenimiento'] }]} /></div>
    </div></section>}
    {show('servicios') && <section data-sec="servicios" className="mx-auto max-w-7xl px-5 py-20"><h2 className="text-4xl font-extrabold">{t.catalogTitle}</h2><div className="mt-8 grid border-l border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-3">{cfg.services.map((s, i) => <article key={s.id} className="group border-b border-r border-ink/20 p-6 transition hover:bg-card"><p className="font-mono text-xs text-p">SRV-{String(i + 1).padStart(2, '0')}</p><K.Img src={s.image} className="mt-3 h-24 w-24" /><h3 className="mt-3 text-xl font-extrabold">{s.name}</h3><p className="mt-2 text-sm opacity-70">{s.desc}</p><p className="mt-3 font-bold">{s.price}</p><K.WaButton msg={`Quiero cotizar: ${s.name}`} className="text-sm font-bold text-p underline">Cotizar este servicio</K.WaButton></article>)}</div></section>}
    {show('proceso') && <section data-sec="proceso" className="bg-ink px-5 py-20 text-page"><div className="mx-auto max-w-7xl"><h2 className="text-4xl font-extrabold">{cfg.lists.proceso.label}</h2><ol className="mt-10 grid gap-8 md:grid-cols-4">{cfg.lists.proceso.rows.map((r, i) => <li key={i} className="border-t-4 border-[var(--s)] pt-4"><b className="font-mono text-4xl opacity-40">{i + 1}</b><h3 className="mt-2 text-xl font-extrabold">{r[0]}</h3><p className="mt-1 text-sm opacity-70">{r[1]}</p></li>)}</ol></div></section>}
    {show('trabajos') && <section data-sec="trabajos" className="mx-auto max-w-7xl px-5 py-20"><h2 className="text-4xl font-extrabold">{t.extraTitle}</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{cfg.gallery.map(g => <figure key={g.id} className="relative"><K.Img src={g.image} alt={g.caption} className="aspect-[4/3] w-full" /><figcaption className="absolute bottom-0 left-0 bg-card px-4 py-2 text-sm font-bold">{g.caption}</figcaption></figure>)}</div></section>}
    {show('cotizar') && <section data-sec="cotizar" className="bg-card px-5 py-20"><div className="mx-auto max-w-3xl"><h2 className="mb-6 text-4xl font-extrabold">{t.aboutTitle}</h2><K.Form title="Cotización de taller" buttonClass="bg-p text-onp" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'auto', label: 'Marca, modelo y año' }, { name: 'fecha', label: 'Día preferido', type: 'date', optional: true }, { name: 'detalle', label: 'Describe el problema', type: 'textarea' }]} /></div></section>}
    {show('testimonios') && <K.Testimonials />}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer />
  </>
}
export default {
  id: 'taller', order: 19, sector: 'Taller mecánico', group: 'Servicios y otros negocios', type: 'informativa', name: 'Plano técnico', style: 'Ingeniería: plano azul, fichas numeradas y proceso', Page,
  sections: [['hero', 'Portada'], ['servicios', 'Servicios'], ['proceso', 'Proceso'], ['trabajos', 'Trabajos'], ['cotizar', 'Cotización'], ['testimonios', 'Testimonios'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'TORQUE', tagline: 'Taller mecánico automotriz', theme: ['#14467a', '#f36b21', '#f0f2f5', '#141a22', '#ffffff', 'Libre Franklin', 'Inter'],
    texts: { banner: 'Presupuesto por escrito antes de reparar', eyebrow: 'Mecánica general', title: 'Sabemos qué le suena a tu auto', subtitle: 'Diagnóstico claro, piezas explicadas y sin sorpresas.', catalogTitle: 'Servicios', extraTitle: 'En el taller', formTitle: 'Diagnóstico rápido', formText: 'Cuéntanos qué hace tu auto.', aboutTitle: 'Solicita tu cotización' },
    buttons: { nav: 'Cotizar', send: 'Pedir diagnóstico' }, hero: ['room', 'car,wrench,oil,tire,battery', '#2b5c91'], tint: ['#e3e8ef'],
    services: [['Afinación', 'Bujías, filtros y revisión de sensores.', 'Desde $900', 'plug'], ['Frenos', 'Balatas, discos y líquido.', 'Desde $750', 'disc'], ['Cambio de aceite', 'Aceite, filtro y niveles.', 'Desde $550', 'oil'], ['Sistema eléctrico', 'Batería, alternador y marcha.', 'Cotizar', 'battery'], ['Suspensión', 'Amortiguadores y rótulas.', 'Cotizar', 'tire'], ['Revisión previa a viaje', 'Puntos clave antes de salir a carretera.', 'Desde $350', 'car']],
    gallery: [['car,wrench,drill', 'Revisión general'], ['disc,wrench,tire', 'Servicio de frenos'], ['battery,plug,oil', 'Sistema eléctrico']],
    testimonials: [['Cliente de ejemplo', 'Me enseñaron la pieza dañada antes de cambiarla.'], ['Persona ficticia', 'Entregaron el día acordado.'], ['Usuario demo', 'El presupuesto coincidió con el cobro.']],
    lists: { proceso: { label: 'Cómo trabajamos', cols: ['Paso', 'Detalle'], rows: [['Recepción', 'Anotamos síntomas y estado del auto.'], ['Diagnóstico', 'Revisamos y explicamos la causa.'], ['Autorización', 'Apruebas el presupuesto.'], ['Entrega', 'Probamos y entregamos con nota.']] } },
  }),
} satisfies Template
