import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const t = cfg.texts
  const [pet, setPet] = useState<'perro' | 'gato'>('perro')
  const plan = cfg.lists[pet]
  return <>
    {show('urgencias') && <aside aria-label="Urgencias" className="bg-s px-4 py-2 text-center text-sm font-bold text-ons">{t.banner} <K.WaButton className="ml-2 !min-h-8 underline" msg="Tengo una urgencia con mi mascota">Avisar ahora</K.WaButton></aside>}
    <K.Nav variant="pill" links={[['servicios', 'Servicios'], ['plan', 'Plan de cuidado'], ['cita', 'Citas'], ['ubicacion', 'Clínica']]} action={<a href="#cita" onClick={e => K.go(e, 'cita')} className="inline-flex min-h-11 items-center rounded-full bg-p px-5 text-sm font-bold text-onp">{cfg.buttons.nav}</a>} />
    <main>
    {show('hero') && <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2"><div><p className="w-fit rounded-full bg-p/15 px-4 py-1 font-bold">🐾 {t.eyebrow}</p><h1 className="mt-4 text-5xl font-extrabold leading-tight md:text-6xl">{t.title}</h1><p className="mt-4 text-lg opacity-75">{t.subtitle}</p><div className="mt-6 flex flex-wrap gap-3"><a href="#cita" onClick={e => K.go(e, 'cita')} className="inline-flex min-h-12 items-center rounded-full bg-p px-7 font-bold text-onp">{cfg.buttons.primary}</a><K.WaButton className="rounded-full border-2 border-p px-6 font-bold" /></div></div>
      <K.Img src={cfg.images.hero} alt="Mascotas" className="lq-morph aspect-square w-full rounded-[42%_58%_55%_45%/48%_42%_58%_52%]" /></section>}
    {show('servicios') && <section data-sec="servicios" className="bg-card px-5 py-16"><div className="mx-auto max-w-6xl"><h2 className="text-center text-4xl font-extrabold">{t.catalogTitle}</h2><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{cfg.services.map(s => <article key={s.id} className="rounded-[2rem] bg-page p-5 text-center"><K.Img src={s.image} className="mx-auto h-28 w-28 rounded-full" /><h3 className="mt-4 text-xl font-extrabold">{s.name}</h3><p className="mt-1 text-sm opacity-70">{s.desc}</p><p className="mt-3 font-bold">{s.price}</p></article>)}</div></div></section>}
    {show('galeria') && <K.Gallery title={t.galleryTitle} />}
    {show('plan') && plan && <section data-sec="plan" className="mx-auto max-w-4xl px-5 py-20 text-center"><h2 className="text-4xl font-extrabold">{t.extraTitle}</h2><div className="mx-auto mt-6 flex w-fit rounded-full bg-card p-1 shadow">{(['perro', 'gato'] as const).map(x => <button key={x} aria-pressed={pet === x} onClick={() => setPet(x)} className={`min-h-11 rounded-full px-8 font-bold capitalize ${pet === x ? 'bg-p text-onp' : ''}`}>{x}</button>)}</div>
      <div className="mt-8 grid gap-4 text-left md:grid-cols-3">{plan.rows.map((r, i) => <div key={i} className="rounded-3xl border-2 border-dashed border-p bg-card p-6"><h3 className="text-xl font-extrabold">{r[0]}</h3><p className="mt-2 text-sm opacity-75">{r[1]}</p></div>)}</div><p className="mt-4 text-xs opacity-75">Información orientativa de demostración. El plan de cada mascota lo define un médico veterinario.</p></section>}
    {show('cita') && <section data-sec="cita" className="mx-auto max-w-6xl px-5 pb-20"><div className="grid gap-8 rounded-[2.5rem] bg-p p-6 text-onp md:grid-cols-2 md:p-12"><div><h2 className="text-4xl font-extrabold">{t.aboutTitle}</h2><p className="mt-3">{t.aboutText}</p><K.Img src={cfg.images.about} className="mt-6 aspect-[4/3] w-full rounded-3xl" /></div><div className="rounded-3xl bg-card p-5 text-ink"><K.Form title="Cita veterinaria" fields={[{ name: 'nombre', label: 'Tu nombre' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'mascota', label: 'Nombre de tu mascota' }, { name: 'especie', label: 'Especie', type: 'select', options: ['Perro', 'Gato', 'Otra'] }, { name: 'fecha', label: 'Fecha', type: 'date' }, { name: 'motivo', label: 'Motivo', type: 'textarea' }]} /></div></div></section>}
    {show('testimonios') && <K.Testimonials />}
    {show('ubicacion') && <K.Location className="bg-card" />}
    </main>
    <K.Footer variant="center" />
  </>
}
export default {
  id: 'veterinaria', order: 21, sector: 'Veterinaria', group: 'Servicios y otros negocios', type: 'informativa', name: 'Huellitas', style: 'Cercano y redondeado: aviso de urgencias y plan por especie', Page,
  sections: [['urgencias', 'Aviso de urgencias'], ['hero', 'Portada'], ['servicios', 'Servicios'], ['galeria', 'Galería'], ['plan', 'Plan de cuidado'], ['cita', 'Citas'], ['testimonios', 'Testimonios'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'Huellitas Clínica', tagline: 'Medicina y cariño para tu mascota', theme: ['#0b766d', '#ffb4a2', '#eef8f6', '#14332f', '#ffffff', 'Nunito', 'Nunito'],
    texts: { banner: '¿Urgencia? Avisa antes de llegar.', eyebrow: 'Clínica veterinaria', title: 'Los cuidamos como de la familia', subtitle: 'Consulta, vacunas, cirugía y estética.', catalogTitle: 'Servicios', extraTitle: 'Plan de cuidado', galleryTitle: 'Nuestros pacientes', aboutTitle: 'Agenda una consulta', aboutText: 'Te confirmamos el horario y lo que debes llevar.' },
    buttons: { nav: 'Agendar', primary: 'Agendar consulta', send: 'Solicitar cita' }, hero: ['spot', 'dog', '#c6ebe4'], about: ['room', 'cat,stetho,bone,plant,fish'], tint: ['#d8f1ed', '#ffe5de', '#fff1cc', '#e3ecff'],
    services: [['Consulta', 'Revisión general y orientación.', 'Desde $250', 'stetho'], ['Vacunación', 'Cartilla y seguimiento.', 'Desde $300', 'paw'], ['Cirugía', 'Previa valoración.', 'Cotizar', 'stetho'], ['Baño y corte', 'Estética con trato paciente.', 'Desde $220', 'dog']],
    gallery: [['dog,bone,paw', 'Consulta de cachorro'], ['cat,fish,plant', 'Visita tranquila'], ['stetho,dog,cat', 'Sala de revisión']],
    testimonials: [['Familia de ejemplo', 'Nos explicaron todo con mucha calma.'], ['Persona ficticia', 'Mi gato ni se estresó.'], ['Usuario demo', 'Muy atentos con el seguimiento.']],
    lists: {
      perro: { label: 'Plan para perro', cols: ['Etapa', 'Cuidados'], rows: [['Cachorro', 'Primera valoración, esquema de vacunas y desparasitación.'], ['Adulto', 'Chequeo anual, refuerzos y cuidado dental.'], ['Senior', 'Revisiones más frecuentes y control de peso.']] },
      gato: { label: 'Plan para gato', cols: ['Etapa', 'Cuidados'], rows: [['Gatito', 'Valoración inicial, vacunas y pruebas sugeridas.'], ['Adulto', 'Chequeo anual, esterilización e hidratación.'], ['Senior', 'Control de riñón, dientes y peso.']] },
    },
  }),
} satisfies Template
