import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const t = cfg.texts
  return <>
    <K.Nav className="bg-page" links={[['servicios', 'Servicios'], ['galeria', 'Trabajos'], ['cita', 'Reservar']]} action={<K.WaButton className="rounded-full bg-p px-5 text-sm text-onp">{cfg.buttons.nav}</K.WaButton>} />
    <main>
    {show('hero') && <section className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-[1fr_1.2fr_.8fr] md:items-stretch">
      <div className="order-2 flex flex-col justify-center py-8 md:order-1 md:pr-6"><p className="text-xs uppercase tracking-[.35em] text-p">{t.eyebrow}</p><h1 className="mt-4 text-5xl font-medium leading-[1] md:text-7xl">{t.title}</h1><p className="mt-5 opacity-75">{t.subtitle}</p><a href="#cita" onClick={e => K.go(e, 'cita')} className="mt-8 inline-flex min-h-12 w-fit items-center rounded-full border border-ink px-8">{cfg.buttons.primary}</a></div>
      <K.Img src={cfg.images.hero} alt="Productos de salón" className="order-1 h-[46vh] w-full rounded-[10rem] md:order-2 md:h-[75vh]" />
      <div className="order-3 hidden flex-col gap-4 md:flex">{cfg.gallery.slice(0, 2).map(g => <K.Img key={g.id} src={g.image} alt={g.caption} className="min-h-0 w-full flex-1 rounded-3xl" />)}</div>
    </section>}
    {show('servicios') && <section data-sec="servicios" className="mx-auto max-w-4xl px-5 py-24"><h2 className="text-center text-5xl">{t.catalogTitle}</h2><div className="mt-10">{cfg.services.map((s, i) => <details key={s.id} name="srv" open={i === 0} className="group border-b border-ink/20"><summary className="flex list-none items-center gap-4 py-5"><span className="font-head text-lg text-p">0{i + 1}</span><span className="flex-1 font-head text-3xl">{s.name}</span><span>{s.price}</span><span aria-hidden className="text-2xl transition group-open:rotate-45">+</span></summary><div className="flex flex-col gap-5 pb-6 sm:flex-row"><K.Img src={s.image} className="h-36 w-36 rounded-full" /><div><p className="max-w-md opacity-75">{s.desc}</p><K.WaButton msg={`Hola, quiero agendar: ${s.name}`} className="mt-3 underline underline-offset-4">Agendar este servicio</K.WaButton></div></div></details>)}</div></section>}
    {show('galeria') && <section data-sec="galeria" className="bg-card px-4 py-20"><h2 className="text-center text-5xl">{t.extraTitle}</h2><div className="mx-auto mt-10 max-w-6xl columns-2 gap-4 md:columns-3">{cfg.gallery.map((g, i) => <figure key={g.id} className="mb-4 break-inside-avoid"><K.Img src={g.image} alt={g.caption} className={`w-full rounded-2xl ${['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]'][i % 3]}`} /><figcaption className="mt-2 font-head text-lg italic">{g.caption}</figcaption></figure>)}</div></section>}
    {show('testimonios') && <K.Testimonials variant="quote" />}
    {show('cita') && <section data-sec="cita" className="mx-auto max-w-6xl px-4 py-16"><div className="grid gap-10 rounded-[3rem] bg-p p-6 text-onp md:grid-cols-2 md:p-12"><div><h2 className="text-5xl">{t.aboutTitle}</h2><p className="mt-4 opacity-90">{t.aboutText}</p></div><div className="rounded-3xl bg-card p-5 text-ink"><K.Form title="Reserva de salón" fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'servicio', label: 'Servicio', type: 'select', options: cfg.services.map(s => s.name) }, { name: 'fecha', label: 'Fecha', type: 'date' }]} /></div></div></section>}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer variant="big" />
  </>
}
export default {
  id: 'estetica', order: 17, sector: 'Estética y salón', group: 'Belleza y cuidado personal', type: 'informativa', name: 'Aura serena', style: 'Elegante y femenino: óvalos, servicios desplegables y mosaico', Page,
  sections: [['hero', 'Portada'], ['servicios', 'Servicios'], ['galeria', 'Trabajos'], ['testimonios', 'Testimonios'], ['cita', 'Reservar'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Aura Studio', tagline: 'Estética y salón de belleza', theme: ['#8e5b63', '#d8b4a0', '#f8f1ee', '#3b2a2d', '#fffaf8', 'Cormorant Garamond', 'DM Sans'],
    texts: { eyebrow: 'Salón de belleza', title: 'Un rato para ti', subtitle: 'Cabello, uñas y piel en un espacio tranquilo.', catalogTitle: 'Servicios', extraTitle: 'Nuestro trabajo', aboutTitle: 'Reserva tu momento', aboutText: 'Elige servicio y fecha; te confirmamos el horario disponible.' },
    buttons: { nav: 'Reservar', primary: 'Reservar cita', send: 'Solicitar horario' }, hero: ['arch', 'mirror,serum,perfume', '#ead7d1'], tint: ['#efdfd9', '#e8d6cc', '#f1e4e2', '#e6dbd6'],
    services: [['Corte y peinado', 'Asesoría de forma, lavado, corte y secado.', 'Desde $250', 'scissors'], ['Color', 'Tinte, mechas o balayage según diagnóstico.', 'Desde $700', 'bottle'], ['Uñas', 'Manicura, gel y diseño.', 'Desde $200', 'polish'], ['Faciales', 'Limpieza e hidratación.', 'Desde $380', 'cream']],
    gallery: [['polish,lipstick,cream', 'Manicura en tonos nude'], ['mirror,comb,scissors', 'Corte en capas'], ['serum,cream,plant', 'Cuidado facial'], ['bottle,comb,mirror', 'Color cálido'], ['perfume,lipstick,mirror', 'Maquillaje'], ['polish,polish,cream', 'Diseño de uñas']],
    testimonials: [['Clienta de ejemplo', 'Salí sintiéndome yo, pero mejor.'], ['Persona ficticia', 'Me explicaron cada paso del color.']],
  }),
} satisfies Template
