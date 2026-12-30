import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

const skew = { clipPath: 'polygon(0 0,100% 0,100% 88%,0 100%)' }
function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const t = cfg.texts
  const rows = cfg.lists.clases.rows; const days = [...new Set(rows.map(r => r[0]))]
  const [day, setDay] = useState(''); const d = days.includes(day) ? day : days[0]
  const [plan, setPlan] = useState('')
  return <>
    <K.Nav className="bg-page" links={[['areas', 'Entrenamiento'], ['galeria', 'Instalaciones'], ['horarios', 'Horarios'], ['planes', 'Planes'], ['inscripcion', 'Clase muestra']]} action={<a href="#inscripcion" onClick={e => K.go(e, 'inscripcion')} className="inline-flex min-h-11 -skew-x-12 items-center bg-p px-5 text-sm font-bold uppercase text-onp">{cfg.buttons.nav}</a>} />
    <main>
    {show('hero') && <section className="relative" style={skew}><K.Img src={cfg.images.hero} alt="Equipo de entrenamiento" className="absolute inset-0 h-full w-full opacity-35" /><div className="relative px-5 py-28 md:py-40"><div className="mx-auto max-w-7xl"><h1 className="text-6xl uppercase italic leading-[.88] md:text-[8.5rem]"><span className="block">{t.title}</span><span className="block text-p">{t.eyebrow}</span></h1><p className="mt-6 max-w-md text-lg">{t.subtitle}</p></div></div></section>}
    {show('areas') && <section data-sec="areas" className="grid md:grid-cols-3">{cfg.services.map(s => <article key={s.id} className="group relative min-h-96 overflow-hidden"><K.Img src={s.image} className="absolute inset-0 h-full w-full opacity-75 transition duration-500 group-hover:scale-110" /><div className="relative flex h-full flex-col justify-end bg-gradient-to-t from-page to-transparent p-7"><h2 className="text-3xl uppercase italic">{s.name}</h2><p className="mt-2 opacity-80">{s.desc}</p><p className="mt-2 font-bold text-p">{s.price}</p></div></article>)}</section>}
    {show('galeria') && <K.Gallery title={t.aboutTitle} />}
    {show('horarios') && <section data-sec="horarios" className="mx-auto max-w-4xl px-5 py-24"><h2 className="text-5xl uppercase italic">{t.catalogTitle}</h2><div role="tablist" className="noscroll mt-8 flex gap-1 overflow-x-auto">{days.map(x => <button key={x} role="tab" aria-selected={x === d} onClick={() => setDay(x)} className={`min-h-12 flex-1 px-4 font-bold uppercase ${x === d ? 'bg-p text-onp' : 'bg-card'}`}>{x}</button>)}</div>
      <ul className="border-t-4 border-p">{rows.filter(r => r[0] === d).map((r, i) => <li key={i} className="flex items-center gap-4 border-b border-ink/15 py-4"><b className="w-20 font-head text-2xl text-p">{r[1]}</b><span className="flex-1 text-lg font-bold uppercase">{r[2]}</span><span className="text-sm opacity-70">{r[3]}</span></li>)}</ul></section>}
    {show('planes') && <section data-sec="planes" className="bg-card px-5 py-24"><h2 className="text-center text-5xl uppercase italic">{cfg.lists.planes.label}</h2><div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">{cfg.lists.planes.rows.map((r, i) => <article key={i} className={`flex flex-col p-8 ${i === 1 ? 'bg-p text-onp md:-my-4' : 'border border-ink/20'}`}><h3 className="text-xl uppercase">{r[0]}</h3><p className="mt-4 font-head text-6xl">{r[1]}</p><p className="mb-8 mt-4 flex-1">{r[2]}</p><button onClick={e => { setPlan(r[0]); K.go(e, 'inscripcion') }} className="min-h-12 border-2 border-current font-bold uppercase">Elegir plan</button></article>)}</div></section>}
    {show('inscripcion') && <section data-sec="inscripcion" className="mx-auto max-w-2xl px-5 py-24"><h2 className="mb-6 text-5xl uppercase italic">{t.extraTitle}</h2><K.Form title="Clase muestra" buttonClass="bg-p text-onp uppercase" values={{ plan }} fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'plan', label: 'Plan de interés', type: 'select', options: cfg.lists.planes.rows.map(r => r[0]) }, { name: 'objetivo', label: 'Tu objetivo', type: 'textarea', optional: true }]} /></section>}
    {show('testimonios') && <K.Testimonials />}
    {show('ubicacion') && <K.Location />}
    </main>
    <K.Footer variant="big" className="bg-p text-onp" />
  </>
}
export default {
  id: 'gimnasio', order: 20, sector: 'Gimnasio', group: 'Servicios y otros negocios', type: 'informativa', name: 'Forja', style: 'Alto contraste: cortes diagonales, horarios y planes', Page,
  sections: [['hero', 'Portada'], ['areas', 'Entrenamiento'], ['horarios', 'Horarios'], ['planes', 'Planes'], ['inscripcion', 'Clase muestra'], ['testimonios', 'Testimonios'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'FORJA', tagline: 'Gimnasio de fuerza', theme: ['#c8ff1e', '#ff4d2e', '#0d0e0c', '#f4f6ef', '#1a1c17', 'Archivo Black', 'Inter'],
    texts: { title: 'Más fuerte', eyebrow: 'que ayer', subtitle: 'Entrenamiento con guía para principiantes y avanzados.', catalogTitle: 'Clases', extraTitle: 'Prueba una clase', aboutTitle: 'Instalaciones' },
    buttons: { nav: 'Únete', send: 'Apartar mi clase' }, hours: 'Lunes a viernes 6:00–22:00 · Sábado 8:00–14:00', hero: ['flat', 'dumbbell,kettlebell,dumbbell,bottle,kettlebell,watch', '#23261c'], tint: ['#23261c', '#2a241f', '#1f2624', '#26261e'],
    services: [['Pesas', 'Zona libre y racks con instructor.', 'Acceso en todos los planes', 'dumbbell'], ['Funcional', 'Circuitos de fuerza y resistencia.', 'Grupos reducidos', 'kettlebell'], ['Acondicionamiento', 'Cardio e intervalos.', 'Todos los niveles', 'watch']],
    gallery: [['dumbbell,kettlebell,bottle', 'Zona libre'], ['kettlebell,watch,dumbbell', 'Área funcional'], ['bottle,dumbbell,backpack', 'Recepción']],
    testimonials: [['Socio de ejemplo', 'Me corrigieron la técnica desde el primer día.'], ['Persona ficticia', 'Los horarios sí me acomodan.'], ['Usuario demo', 'Sin presión y con buen ambiente.']],
    lists: {
      clases: { label: 'Horario de clases', cols: ['Día', 'Hora', 'Clase', 'Coach'], rows: [['Lun', '07:00', 'Fuerza', 'Coach Dani'], ['Lun', '19:00', 'Funcional', 'Coach Leo'], ['Mar', '07:00', 'Intervalos', 'Coach Sam'], ['Mar', '20:00', 'Técnica de pesas', 'Coach Dani'], ['Mié', '07:00', 'Fuerza', 'Coach Dani'], ['Mié', '19:00', 'Core', 'Coach Sam'], ['Jue', '19:00', 'Funcional', 'Coach Leo'], ['Vie', '18:00', 'Reto semanal', 'Todo el equipo']] },
      planes: { label: 'Planes', cols: ['Plan', 'Precio', 'Incluye'], rows: [['Día', '$80', 'Acceso por un día'], ['Mensual', '$550', 'Acceso libre y clases'], ['Trimestral', '$1,450', 'Todo lo mensual y rutina guiada']] },
    },
  }),
} satisfies Template
