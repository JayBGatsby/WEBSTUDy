import { useState } from 'react'
import type { Template } from '../core/types'
import { make } from '../core/make'
import * as K from '../site/kit'

const Rule = () => <div aria-hidden className="mx-auto my-4 flex w-48 items-center gap-3 text-p"><span className="h-px flex-1 bg-p" />✂<span className="h-px flex-1 bg-p" /></div>
function Page() {
  const { cfg } = K.useSite(); const show = K.useShow(); const t = cfg.texts
  const barbers = cfg.lists.barberos.rows
  const [b, setB] = useState(''); const [s, setS] = useState('')
  return <>
    <K.Nav variant="center" className="border-b border-p/40 bg-page" links={[['precios', 'Precios'], ['equipo', 'Barberos'], ['trabajos', 'Cortes'], ['cita', 'Cita']]} action={<a href="#cita" onClick={e => K.go(e, 'cita')} className="inline-flex min-h-11 items-center bg-p px-4 text-xs font-bold uppercase text-onp">{cfg.buttons.nav}</a>} />
    <main>
    {show('hero') && <section className="px-5 py-10"><div className="mx-auto max-w-5xl border-2 border-p p-2"><div className="border border-p/50 px-5 py-12 text-center">
      <p className="uppercase tracking-[.5em] text-p">{t.eyebrow}</p><h1 className="mt-4 text-5xl font-bold uppercase leading-none md:text-8xl">{t.title}</h1><Rule /><p className="mx-auto max-w-md opacity-80">{t.subtitle}</p>
      <K.Img src={cfg.images.hero} alt="Herramientas de barbería" className="mt-8 aspect-[21/9] w-full grayscale-[.35]" /></div></div></section>}
    {show('precios') && <section data-sec="precios" className="mx-auto max-w-3xl px-5 py-16"><h2 className="text-center text-4xl uppercase">{t.catalogTitle}</h2><Rule />
      <ul>{cfg.services.map(x => <li key={x.id} className="border-b border-ink/15"><button onClick={e => { setS(x.name); K.go(e, 'cita') }} className="flex w-full items-center gap-4 py-5 text-left hover:text-p"><span className="flex-1"><span className="block font-head text-2xl uppercase">{x.name}</span><span className="text-sm opacity-75">{x.desc}</span></span><span className="font-head text-3xl text-p">{x.price}</span></button></li>)}</ul></section>}
    {show('equipo') && <section data-sec="equipo" className="bg-card px-5 py-16"><h2 className="text-center text-4xl uppercase">{cfg.lists.barberos.label}</h2><div className="mx-auto mt-8 grid max-w-4xl gap-5 md:grid-cols-3">{barbers.map(r => <button key={r[0]} onClick={e => { setB(r[0]); K.go(e, 'cita') }} className="border border-p/40 p-6 text-center hover:bg-p hover:text-onp"><span aria-hidden className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-current font-head text-4xl">{r[0][0]}</span><span className="mt-4 block font-head text-2xl uppercase">{r[0]}</span><span className="text-sm">{r[1]}</span></button>)}</div></section>}
    {show('trabajos') && <section data-sec="trabajos" className="mx-auto max-w-6xl px-5 py-16"><h2 className="text-center text-4xl uppercase">{t.extraTitle}</h2><Rule /><div className="grid gap-3 sm:grid-cols-3">{cfg.gallery.map(g => <figure key={g.id} className="border border-p/30 p-2"><K.Img src={g.image} alt={g.caption} className="aspect-[3/4] w-full grayscale transition hover:grayscale-0" /><figcaption className="py-2 text-center text-sm uppercase tracking-widest">{g.caption}</figcaption></figure>)}</div></section>}
    {show('cita') && <section data-sec="cita" className="mx-auto max-w-2xl px-5 py-16"><h2 className="text-center text-4xl uppercase">{t.aboutTitle}</h2><Rule /><K.Form title="Cita de barbería" buttonClass="bg-p text-onp uppercase" values={{ servicio: s, barbero: b }} fields={[{ name: 'nombre', label: 'Nombre' }, { name: 'tel', label: 'Teléfono', type: 'tel' }, { name: 'servicio', label: 'Servicio', type: 'select', options: cfg.services.map(x => x.name) }, { name: 'barbero', label: 'Barbero', type: 'select', options: ['El primero disponible', ...barbers.map(r => r[0])] }, { name: 'fecha', label: 'Fecha', type: 'date' }, { name: 'hora', label: 'Hora', type: 'time' }]} /></section>}
    {show('testimonios') && <K.Testimonials />}
    {show('ubicacion') && <K.Location className="bg-card" />}
    </main>
    <K.Footer variant="center" className="border-t-2 border-p" />
  </>
}
export default {
  id: 'barberia', order: 16, sector: 'Barbería', group: 'Belleza y cuidado personal', type: 'informativa', name: 'Navaja clásica', style: 'Retro negro y dorado: lista de precios y cita', Page,
  sections: [['hero', 'Portada'], ['precios', 'Precios'], ['equipo', 'Barberos'], ['trabajos', 'Galería'], ['cita', 'Agendar cita'], ['testimonios', 'Testimonios'], ['ubicacion', 'Ubicación']],
  defaults: make({
    name: 'NAVAJA & CO.', tagline: 'Barbería de oficio', theme: ['#c9a45c', '#8c2f24', '#121110', '#ede6d8', '#1c1a18', 'Oswald', 'Libre Franklin'],
    texts: { eyebrow: 'Barbería', title: 'Corte, barba y buena plática', subtitle: 'Toalla caliente, navaja y puntualidad.', catalogTitle: 'La lista', extraTitle: 'Estilos', aboutTitle: 'Aparta tu silla' },
    buttons: { nav: 'Agendar', send: 'Solicitar cita' }, hero: ['flat', 'pole,razor,comb,scissors,mirror,pole', '#2a2622'], tint: ['#2a2621', '#25211e', '#2e2820', '#221f1c'],
    services: [['Corte clásico', 'Tijera o máquina, lavado incluido', '$160', 'scissors'], ['Arreglo de barba', 'Perfilado con navaja y toalla caliente', '$120', 'razor'], ['Corte y barba', 'El servicio completo', '$250', 'comb'], ['Afeitado tradicional', 'Espuma, navaja y bálsamo', '$140', 'razor']],
    gallery: [['scissors,comb,mirror', 'Degradado'], ['razor,comb,pole', 'Barba perfilada'], ['mirror,scissors,comb', 'Clásico']],
    testimonials: [['Cliente de ejemplo', 'Llegué sin cita y aun así me atendieron bien.'], ['Persona ficticia', 'El mejor perfilado de barba.'], ['Usuario demo', 'Ambiente tranquilo y puntual.']],
    lists: { barberos: { label: 'En las sillas', cols: ['Nombre', 'Especialidad'], rows: [['Toño', 'Degradados'], ['Ramiro', 'Barba y navaja'], ['Iván', 'Estilos modernos']] } },
  }),
} satisfies Template
