import { useState, type ReactNode, type ChangeEvent } from 'react'
import type { SiteConfig, Template } from '../core/types'
import { FONTS } from '../core/fonts'
import { img, OBJECTS } from '../core/art'
import { parseConfig } from '../core/merge'
import { update } from '../core/store'
import { setDraft, useDrafts } from './drafts'
import { btn, primary, Confirm } from './ui'

const input = 'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 md:text-sm'
const LABELS: Record<string, string> = {
  eyebrow: 'Antetítulo', title: 'Título principal', subtitle: 'Subtítulo', banner: 'Aviso o cinta', catalogTitle: 'Título del catálogo o servicios', extraTitle: 'Título secundario', extraText: 'Texto secundario',
  aboutTitle: 'Título de bloque', aboutText: 'Descripción', contactTitle: 'Título de ubicación', galleryTitle: 'Título de galería', formTitle: 'Título del formulario', formText: 'Texto del formulario',
  primary: 'Botón principal', whatsapp: 'Botón de WhatsApp', add: 'Botón de agregar', send: 'Botón de enviar formulario', nav: 'Botón del encabezado',
  name: 'Nombre comercial', tagline: 'Lema', phone: 'Teléfono', email: 'Correo', address: 'Dirección', hours: 'Horarios', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok',
}
const Block = ({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) =>
  <details open={open} className="border-b border-zinc-200"><summary className="flex min-h-12 items-center px-4 text-sm font-semibold">{title}</summary><div className="grid gap-3 px-4 pb-4">{children}</div></details>
const Text = ({ label, value, on, area, placeholder }: { label: string; value: string; on: (v: string) => void; area?: boolean; placeholder?: string }) =>
  <label className="block text-xs font-medium text-zinc-600">{label}{area ? <textarea rows={3} className={input + ' mt-1'} value={value} placeholder={placeholder} onChange={e => on(e.target.value)} /> : <input className={input + ' mt-1'} value={value} placeholder={placeholder} onChange={e => on(e.target.value)} />}</label>

/** Reduce la foto antes de guardarla para no llenar el navegador. */
export async function shrink(file: File, max: number, type: string): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const im = new Image(); im.src = url; await im.decode()
    const k = Math.min(1, max / Math.max(im.width || max, im.height || max))
    const c = document.createElement('canvas'); c.width = Math.round((im.width || max) * k); c.height = Math.round((im.height || max) * k)
    c.getContext('2d')!.drawImage(im, 0, 0, c.width, c.height)
    return c.toDataURL(type, .84)
  } finally { URL.revokeObjectURL(url) }
}
export function Picture({ label, value, on, theme, original, logo }: { label: string; value: string; on: (v: string) => void; theme: SiteConfig['theme']; original?: string; logo?: boolean }) {
  const [err, setErr] = useState('')
  const file = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; e.target.value = ''
    if (!f) return
    try { on(await shrink(f, logo ? 500 : 1400, logo || f.type === 'image/png' ? 'image/png' : 'image/jpeg')); setErr('') } catch { setErr('No se pudo leer la imagen.') }
  }
  const art = value.startsWith('art|') ? value.split('|') : null
  return <div className="text-xs font-medium text-zinc-600">{label}
    <div className="mt-1 flex items-start gap-2">{value ? <img alt="" className="h-16 w-16 rounded-lg border border-zinc-200 object-cover" src={img(value.replace(/@p/g, theme.primary).replace(/@s/g, theme.secondary))} /> : <span className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-zinc-300">Sin</span>}
      <div className="grid min-w-0 flex-1 gap-1">
        <div className="flex flex-wrap gap-1"><label className={btn + ' focus-within:ring-2'}>Subir imagen<input type="file" accept="image/*" className="sr-only" onChange={file} /></label>
          {original !== undefined && value !== original && <button type="button" className={btn} onClick={() => on(original)}>Original</button>}
          {logo && value && <button type="button" className={btn} onClick={() => on('')}>Quitar</button>}</div>
        <input aria-label={label + ': dirección URL'} className={input} placeholder="o pega una URL https://" value={value.startsWith('http') ? value : ''} onChange={e => on(e.target.value || original || '')} />
        {art && <select aria-label="Ilustración" className={input} value={art[1]} onChange={e => on(['art', e.target.value, ...art.slice(2)].join('|'))}>{OBJECTS.map(o => <option key={o}>{o}</option>)}</select>}
      </div></div>{err && <p className="text-red-600">{err}</p>}
  </div>
}
const move = <T,>(a: T[], i: number, d: number) => { const b = [...a]; const [x] = b.splice(i, 1); b.splice(i + d, 0, x); return b }
const uid = () => Math.random().toString(36).slice(2, 9)

export function Editor({ id, tpl, cfg, isVariant }: { id: string; tpl: Template; cfg: SiteConfig; isVariant: boolean }) {
  const dirty = !!useDrafts()[id]
  const [msg, setMsg] = useState('')
  const [json, setJson] = useState('')
  const set = (patch: Partial<SiteConfig>) => { setDraft(id, { ...cfg, ...patch }); setMsg('') }
  const part = <K extends 'brand' | 'theme' | 'texts' | 'buttons' | 'contact' | 'images'>(k: K, key: string, v: string) => set({ [k]: { ...cfg[k], [key]: v } } as Partial<SiteConfig>)
  const at = <T,>(list: T[], i: number, patch: Partial<T>) => list.map((x, j) => j === i ? { ...x, ...patch } : x)
  const save = async () => {
    const ok = await update(s => ({ overrides: { ...s.overrides, [id]: cfg } }))
    if (ok) { setDraft(id, null); setMsg('Guardado en este navegador.') } else setMsg('El navegador no permitió guardar (almacenamiento lleno o bloqueado). Exporta el JSON.')
  }
  const restore = async () => {
    // Una variante vuelve al original de su plantilla; la plantilla base elimina sus cambios.
    await update(s => { const o = { ...s.overrides }; if (isVariant) o[id] = tpl.defaults; else delete o[id]; return { overrides: o } })
    setDraft(id, null); setMsg('Diseño original restaurado.')
  }
  const exported = () => JSON.stringify({ app: 'web-studio', template: tpl.id, config: cfg }, null, 2)
  const download = async () => {
    const filename = `${tpl.id}-configuracion.json`, data = exported()
    setJson(data)
    const claude = (window as unknown as { claude?: { use: (n: string) => Promise<any> } }).claude
    if (claude?.use) { // versión publicada en claude.ai: la descarga pasa por la plataforma
      const d = await claude.use('downloads')
      if (d) try { await d.save({ filename, data }); setMsg('Archivo guardado.'); return } catch { /* rechazado: queda el texto */ }
      setMsg('No se descargó. Copia el texto de abajo.'); return
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }))
    a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    setMsg('Si la descarga no inicia, copia el texto de abajo.')
  }
  const load = (text: string) => {
    try {
      const d = JSON.parse(text)
      if (d?.app !== 'web-studio' || !d.config) throw new Error('El archivo no es una configuración de Web Studio.')
      if (d.template !== tpl.id) throw new Error(`Esa configuración es de la plantilla «${d.template}», no de «${tpl.id}».`)
      set(parseConfig(tpl.defaults, d.config)); setMsg('Configuración importada. Revisa y guarda.')
    } catch (e) { setMsg((e as Error).message) }
  }
  return <div className="flex h-full flex-col bg-white text-zinc-900">
    <div className="border-b border-zinc-200 p-3">
      <div className="flex gap-2"><button className={primary + ' flex-1'} disabled={!dirty} onClick={save}>Guardar cambios</button><button className={btn} disabled={!dirty} onClick={() => setDraft(id, null)}>Descartar</button><Confirm onYes={restore}>Restaurar</Confirm></div>
      <p role="status" className={`mt-1 min-h-4 text-xs ${dirty ? 'text-amber-700' : 'text-emerald-700'}`}>{msg || (dirty ? 'Cambios sin guardar' : '')}</p>
    </div>
    <div className="min-h-0 flex-1 overflow-y-auto">
      <Block title="Marca y logotipo" open>
        <Text label={LABELS.name} value={cfg.brand.name} on={v => part('brand', 'name', v)} />
        <Text label={LABELS.tagline} value={cfg.brand.tagline} on={v => part('brand', 'tagline', v)} />
        <Picture label="Logotipo" logo theme={cfg.theme} value={cfg.brand.logo} on={v => part('brand', 'logo', v)} />
      </Block>
      <Block title="Colores y tipografías">
        {([['primary', 'Principal'], ['secondary', 'Secundario'], ['bg', 'Fondo'], ['ink', 'Texto'], ['card', 'Tarjetas']] as const).map(([k, l]) =>
          <label key={k} className="flex items-center justify-between text-sm">{l}<input type="color" value={cfg.theme[k]} onChange={e => part('theme', k, e.target.value)} className="h-10 w-20" /></label>)}
        {([['fontHead', 'Tipografía de títulos'], ['fontBody', 'Tipografía de texto']] as const).map(([k, l]) =>
          <label key={k} className="block text-xs font-medium text-zinc-600">{l}<select className={input + ' mt-1'} value={cfg.theme[k]} onChange={e => part('theme', k, e.target.value)}>{FONTS.map(f => <option key={f}>{f}</option>)}</select></label>)}
      </Block>
      <Block title="Animación líquida">
        <label className="flex min-h-10 items-center gap-3 text-sm"><input type="checkbox" className="h-5 w-5" checked={cfg.liquid !== false} onChange={e => set({ liquid: e.target.checked })} />Olas en botones, pie y formas fluidas</label>
      </Block>
      <Block title="Textos">{Object.entries(cfg.texts).filter(([k]) => !k.startsWith('nav_')).map(([k, v]) => <Text key={k} area={v.length > 45} label={LABELS[k] ?? k} value={v} on={x => part('texts', k, x)} />)}</Block>
      <Block title="Textos de botones y menú">
        {Object.entries(cfg.buttons).map(([k, v]) => <Text key={k} label={LABELS[k] ?? k} value={v} on={x => part('buttons', k, x)} />)}
        {tpl.sections.filter(([s]) => !['hero', 'cinta', 'urgencias', 'testimonios', 'cifras'].includes(s)).map(([s, l]) => <Text key={s} label={'Menú: ' + l} placeholder="(texto original)" value={cfg.texts['nav_' + s] ?? ''} on={x => part('texts', 'nav_' + s, x)} />)}
      </Block>
      <Block title="Contacto, horarios y redes">
        <Text label="WhatsApp (con código de país, ej. 52 55…)" value={cfg.contact.whatsapp} on={v => part('contact', 'whatsapp', v)} />
        {(['phone', 'email', 'address', 'hours', 'instagram', 'facebook', 'tiktok'] as const).map(k => <Text key={k} label={LABELS[k]} value={cfg.contact[k]} on={v => part('contact', k, v)} />)}
        <p className="text-xs text-zinc-500">En redes, pega el enlace completo (https://…) para que abra el perfil real.</p>
      </Block>
      <Block title="Fotografías principales">
        <Picture label="Portada" theme={cfg.theme} value={cfg.images.hero} original={tpl.defaults.images.hero} on={v => part('images', 'hero', v)} />
        <Picture label="Foto secundaria" theme={cfg.theme} value={cfg.images.about} original={tpl.defaults.images.about} on={v => part('images', 'about', v)} />
      </Block>
      {tpl.defaults.categories.length > 0 && <Block title="Categorías">
        {cfg.categories.map((c, i) => <div key={i} className="flex gap-1">
          <input key={c} aria-label={'Categoría ' + (i + 1)} className={input} defaultValue={c} onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()} onBlur={e => {
            const v = e.target.value.trim()
            if (!v || v === 'Todos' || (v !== c && cfg.categories.includes(v))) { e.target.value = c; return }
            if (v !== c) set({ categories: cfg.categories.map((x, j) => j === i ? v : x), products: cfg.products.map(p => p.category === c ? { ...p, category: v } : p) })
          }} />
          <button className={btn} aria-label="Subir" disabled={!i} onClick={() => set({ categories: move(cfg.categories, i, -1) })}>↑</button>
          <Confirm onYes={() => { const rest = cfg.categories.filter((_, j) => j !== i); set({ categories: rest, products: cfg.products.map(p => p.category === c ? { ...p, category: rest[0] ?? '' } : p) }) }}>✕</Confirm>
        </div>)}
        <button className={btn} onClick={() => { let n = 1; while (cfg.categories.includes('Categoría ' + n)) n++; set({ categories: [...cfg.categories, 'Categoría ' + n] }) }}>+ Categoría</button>
      </Block>}
      {tpl.defaults.products.length > 0 && <Block title={`Productos y precios (${cfg.products.length})`}>
        {cfg.products.map((p, i) => <details key={p.id} className="rounded-lg border border-zinc-200"><summary className="flex min-h-11 items-center justify-between gap-2 px-3 text-sm"><span className="truncate">{p.name || 'Sin nombre'}</span><span>${p.price}</span></summary><div className="grid gap-2 p-3">
          <Text label="Nombre" value={p.name} on={v => set({ products: at(cfg.products, i, { name: v }) })} />
          <Text label="Descripción" value={p.desc} on={v => set({ products: at(cfg.products, i, { desc: v }) })} />
          <label className="text-xs font-medium text-zinc-600">Precio<input type="number" min="0" step="0.5" className={input + ' mt-1'} value={p.price} onChange={e => set({ products: at(cfg.products, i, { price: Math.max(0, +e.target.value || 0) }) })} /></label>
          {tpl.type !== 'informativa' && <label className="text-xs font-medium text-zinc-600">Existencias<input type="number" min="0" step="1" className={input + ' mt-1'} value={p.stock} onChange={e => set({ products: at(cfg.products, i, { stock: Math.max(0, Math.floor(+e.target.value || 0)) }) })} /></label>}
          <label className="text-xs font-medium text-zinc-600">Categoría<select className={input + ' mt-1'} value={p.category} onChange={e => set({ products: at(cfg.products, i, { category: e.target.value }) })}>{cfg.categories.map(c => <option key={c}>{c}</option>)}</select></label>
          <Text label="Variantes (separadas por coma)" value={p.variants.join(',')} on={v => set({ products: at(cfg.products, i, { variants: v ? v.split(',') : [] }) })} />
          <Picture label="Foto" theme={cfg.theme} value={p.image} original={tpl.defaults.products.find(x => x.id === p.id)?.image} on={v => set({ products: at(cfg.products, i, { image: v }) })} />
          <div className="flex gap-1"><button className={btn} disabled={!i} onClick={() => set({ products: move(cfg.products, i, -1) })}>↑ Subir</button><Confirm onYes={() => set({ products: cfg.products.filter((_, j) => j !== i) })}>Eliminar</Confirm></div>
        </div></details>)}
        <button className={btn} onClick={() => set({ products: [...cfg.products, { id: uid(), name: 'Producto nuevo', desc: '', price: 100, category: cfg.categories[0] ?? '', image: tpl.defaults.products[0].image, variants: [], stock: 10, min: 3 }] })}>+ Producto</button>
      </Block>}
      {tpl.defaults.services.length > 0 && <Block title={`Servicios (${cfg.services.length})`}>
        {cfg.services.map((s, i) => <div key={s.id} className="grid gap-2 rounded-lg border border-zinc-200 p-3">
          <Text label="Servicio" value={s.name} on={v => set({ services: at(cfg.services, i, { name: v }) })} />
          <Text label="Descripción" value={s.desc} on={v => set({ services: at(cfg.services, i, { desc: v }) })} />
          <Text label="Precio o nota" value={s.price} on={v => set({ services: at(cfg.services, i, { price: v }) })} />
          <Picture label="Foto" theme={cfg.theme} value={s.image} original={tpl.defaults.services.find(x => x.id === s.id)?.image} on={v => set({ services: at(cfg.services, i, { image: v }) })} />
          <Confirm onYes={() => set({ services: cfg.services.filter((_, j) => j !== i) })}>Eliminar servicio</Confirm>
        </div>)}
        <button className={btn} onClick={() => set({ services: [...cfg.services, { id: uid(), name: 'Servicio nuevo', desc: '', price: 'Cotizar', image: tpl.defaults.services[0].image }] })}>+ Servicio</button>
      </Block>}
      {tpl.defaults.gallery.length > 0 && <Block title="Galería">
        {cfg.gallery.map((g, i) => <div key={g.id} className="grid gap-2 rounded-lg border border-zinc-200 p-3">
          <Picture label={'Foto ' + (i + 1)} theme={cfg.theme} value={g.image} original={tpl.defaults.gallery.find(x => x.id === g.id)?.image} on={v => set({ gallery: at(cfg.gallery, i, { image: v }) })} />
          <Text label="Pie de foto" value={g.caption} on={v => set({ gallery: at(cfg.gallery, i, { caption: v }) })} />
          <Confirm onYes={() => set({ gallery: cfg.gallery.filter((_, j) => j !== i) })}>Eliminar foto</Confirm>
        </div>)}
        <button className={btn} onClick={() => set({ gallery: [...cfg.gallery, { id: uid(), caption: 'Nueva foto', image: tpl.defaults.gallery[0].image }] })}>+ Foto</button>
      </Block>}
      {tpl.defaults.testimonials.length > 0 && <Block title="Testimonios (de demostración)">
        {cfg.testimonials.map((t, i) => <div key={t.id} className="grid gap-2"><Text label="Nombre" value={t.name} on={v => set({ testimonials: at(cfg.testimonials, i, { name: v }) })} /><Text area label="Texto" value={t.text} on={v => set({ testimonials: at(cfg.testimonials, i, { text: v }) })} /></div>)}
      </Block>}
      {Object.entries(cfg.lists).map(([key, l]) => {
        const rows = (r: string[][]) => set({ lists: { ...cfg.lists, [key]: { ...l, rows: r } } })
        return <Block key={key} title={l.label}>
          <Text label="Título del bloque" value={l.label} on={v => set({ lists: { ...cfg.lists, [key]: { ...l, label: v } } })} />
          {l.rows.map((r, i) => <div key={i} className="grid gap-1 rounded-lg border border-zinc-200 p-2">{l.cols.map((c, j) => <input key={c} aria-label={c} placeholder={c} className={input} value={r[j] ?? ''} onChange={e => rows(l.rows.map((x, n) => n === i ? x.map((y, m) => m === j ? e.target.value : y) : x))} />)}<Confirm onYes={() => rows(l.rows.filter((_, n) => n !== i))}>Eliminar</Confirm></div>)}
          <button className={btn} onClick={() => rows([...l.rows, l.cols.map(c => c.startsWith('Precio') ? '0' : c)])}>+ Fila</button>
        </Block>
      })}
      <Block title="Secciones visibles">{tpl.sections.map(([s, l]) => <label key={s} className="flex min-h-10 items-center gap-3 text-sm"><input type="checkbox" className="h-5 w-5" checked={!cfg.hidden.includes(s)} onChange={e => set({ hidden: e.target.checked ? cfg.hidden.filter(x => x !== s) : [...cfg.hidden, s] })} />{l}</label>)}</Block>
      <Block title="Exportar e importar (JSON)">
        <div className="flex flex-wrap gap-2"><button className={btn} onClick={download}>Exportar</button><label className={btn}>Importar archivo<input type="file" accept=".json,application/json" className="sr-only" onChange={async e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) load(await f.text()) }} /></label></div>
        <textarea aria-label="Configuración JSON" rows={4} className={input + ' font-mono !text-xs'} placeholder="También puedes pegar aquí un JSON" value={json} onChange={e => setJson(e.target.value)} />
        <div className="flex gap-2"><button className={btn} disabled={!json} onClick={() => load(json)}>Aplicar texto</button><button className={btn} onClick={() => { setJson(exported()); navigator.clipboard?.writeText(exported()).then(() => setMsg('JSON copiado.'), () => setMsg('Selecciona y copia el texto.')) }}>Copiar</button></div>
      </Block>
    </div>
  </div>
}
