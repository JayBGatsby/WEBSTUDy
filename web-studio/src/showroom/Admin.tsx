import { useState, type FormEvent } from 'react'
import { resolve } from '../core/registry'
import { update, useStore } from '../core/store'
import type { Item } from '../core/types'
import { changeProducts, lowStock, recordSale, sellable, soldOut, voidSale } from '../core/inventory'
import { img } from '../core/art'
import { isDemoNumber, money, waUrl } from '../site/kit'
import { useDrafts } from './drafts'
import { Picture } from './Editor'
import { btn, primary, Confirm } from './ui'

const input = 'mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base font-normal text-zinc-900 md:text-sm'
const whole = (v: string | number) => Math.max(0, Math.floor(Number(v) || 0))
const box = 'rounded-2xl border border-zinc-200 bg-white'
type Tab = 'productos' | 'venta' | 'historial'

export function Admin({ id }: { id: string }) {
  const s = useStore(); const drafts = useDrafts(); const r = resolve(s, id)
  const [tab, setTab] = useState<Tab>('productos')
  const [q, setQ] = useState('')
  const [form, setForm] = useState<Item | null>(null)
  const [ticket, setTicket] = useState<Record<string, number>>({})
  const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null)
  const [preview, setPreview] = useState('')
  if (!r || !sellable(r.tpl)) return <main className="p-10">Este diseño no maneja inventario. <a className="underline" href="#/biblioteca">Volver</a></main>
  const { tpl } = r
  const cfg = drafts[id] ?? r.cfg
  const products = cfg.products
  const out = soldOut(cfg), low = lowStock(cfg)
  const sales = s.sales[id] ?? []
  const today = sales.filter(x => new Date(x.date).toDateString() === new Date().toDateString())
  const seller = s.sellers[id] ?? ''
  const pic = (v: string) => img(v.replace(/@p/g, cfg.theme.primary).replace(/@s/g, cfg.theme.secondary))
  const found = products.filter(p => (p.name + ' ' + p.category).toLowerCase().includes(q.toLowerCase()))
  const failed = () => setMsg({ text: 'El navegador no permitió guardar. Exporta la configuración desde Personalizar.', bad: true })
  const change = async (fn: (p: Item[]) => Item[], text: string) => { if (await changeProducts(id, tpl, fn)) setMsg({ text }); else failed() }
  const blank = (): Item => ({ id: 'n' + Date.now().toString(36), name: '', desc: '', price: 0, category: cfg.categories[0] ?? '', image: tpl.defaults.products[0].image, variants: [], stock: 10, min: 3 })
  const save = async (e: FormEvent) => {
    e.preventDefault()
    const f = { ...form!, name: form!.name.trim(), variants: form!.variants.map(v => v.trim()).filter(Boolean) }
    if (!f.name) return
    const exists = products.some(p => p.id === f.id)
    setForm(null)
    await change(ps => ps.some(p => p.id === f.id) ? ps.map(p => p.id === f.id ? f : p) : [...ps, f], exists ? `Se actualizó «${f.name}».` : `Se registró «${f.name}».`)
  }
  const lines = products.filter(p => ticket[p.id]).map(p => ({ id: p.id, name: p.name, price: p.price, qty: Math.min(ticket[p.id], p.stock) })).filter(l => l.qty > 0)
  const sell = async () => {
    const res = await recordSale(id, tpl, 'mostrador', lines)
    if ('error' in res) return setMsg({ text: res.error, bad: true })
    setTicket({})
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (!res.saved) return failed()
    setMsg(res.finished.length ? { text: `Venta ${res.folio} registrada. ¡Se terminó: ${res.finished.join(', ')}!`, bad: true } : { text: `Venta ${res.folio} registrada.` })
  }
  const notice = `Aviso de inventario de ${cfg.brand.name}: ${out.length ? 'se terminó ' + out.map(p => p.name).join(', ') + '.' : ''}${low.length ? ' Queda poco de ' + low.map(p => `${p.name} (${p.stock})`).join(', ') + '.' : ''}`

  return <div className="liquid min-h-screen bg-zinc-50 text-zinc-900">
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-3 py-2">
        <a href="#/biblioteca" className={btn}>← Biblioteca</a>
        <h1 className="min-w-0 flex-1 truncate font-bold">Inventario · {cfg.brand.name}</h1>
        <a href={`#/ver/${id}`} className={btn}>Ver tienda</a>
      </div>
      <nav className="mx-auto grid max-w-5xl grid-cols-3 text-sm" aria-label="Secciones del inventario">{([['productos', 'Productos'], ['venta', 'Registrar venta'], ['historial', `Ventas (${sales.length})`]] as const).map(([k, l]) =>
        <button key={k} aria-current={tab === k ? 'page' : undefined} onClick={() => { setTab(k); setMsg(null) }} className={`min-h-11 border-b-2 ${tab === k ? 'border-zinc-900 font-semibold' : 'border-transparent'}`}>{l}</button>)}</nav>
    </header>
    <main className="mx-auto max-w-5xl px-3 py-5">
      {msg && <p role="status" className={`mb-4 rounded-xl border p-3 text-sm font-medium ${msg.bad ? 'border-red-300 bg-red-50 text-red-900' : 'border-emerald-300 bg-emerald-50 text-emerald-900'}`}>{msg.text}</p>}
      {(out.length > 0 || low.length > 0) && <section aria-label="Avisos para el vendedor" className={`mb-4 rounded-2xl border p-4 text-sm ${out.length ? 'border-red-300 bg-red-50' : 'border-amber-300 bg-amber-50'}`}>
        <h2 className="font-bold">Avisos para el vendedor</h2>
        {out.length > 0 && <p className="mt-1 text-red-900"><b>Se terminó:</b> {out.map(p => p.name).join(', ')}</p>}
        {low.length > 0 && <p className="mt-1 text-amber-900"><b>Queda poco:</b> {low.map(p => `${p.name} (${p.stock})`).join(', ')}</p>}
        <div className="mt-3 flex flex-wrap items-end gap-2"><label className="text-xs font-medium">WhatsApp del vendedor<input inputMode="tel" placeholder="10 dígitos" className={input} value={seller} onChange={e => { const v = e.target.value; setPreview(''); update(st => ({ sellers: { ...st.sellers, [id]: v } })) }} /></label>
          {isDemoNumber(seller) ? <button className={btn} onClick={() => setPreview(notice)}>Avisar por WhatsApp</button>
            : <a className={btn} target="_blank" rel="noopener noreferrer" href={waUrl(seller, notice)}>Avisar por WhatsApp</a>}</div>
        {preview && <p className="mt-2">Escribe el número del vendedor para enviarlo. Mensaje que se enviaría: «{preview}»</p>}
      </section>}
      <dl className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">{[['Productos', products.length], ['Piezas en existencia', products.reduce((a, p) => a + p.stock, 0)], ['Agotados', out.length], ['Vendido hoy', money(today.reduce((a, x) => a + x.total, 0))]].map(([l, v]) =>
        <div key={l} className={box + ' p-4'}><dt className="text-xs text-zinc-500">{l}</dt><dd className="text-2xl font-bold">{v}</dd></div>)}</dl>

      {tab !== 'historial' && <input type="search" aria-label="Buscar en el inventario" placeholder="Buscar producto o categoría…" className={input + ' !mt-0 mb-3'} value={q} onChange={e => setQ(e.target.value)} />}

      {tab === 'productos' && <>
        {!form && <button className={primary + ' mb-3'} onClick={() => { setForm(blank()); setMsg(null) }}>+ Nuevo producto</button>}
        {form && <form onSubmit={save} aria-label="Datos del producto" className={box + ' mb-4 grid gap-3 p-4 text-xs font-medium text-zinc-600 sm:grid-cols-2'}>
          <h2 className="text-base font-bold text-zinc-900 sm:col-span-2">{products.some(p => p.id === form.id) ? 'Modificar producto' : 'Nuevo producto'}</h2>
          <label>Nombre<input required autoFocus className={input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
          <label>Categoría<select className={input} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{cfg.categories.map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Precio<input type="number" required min="0" step="0.01" className={input} value={form.price} onChange={e => setForm({ ...form, price: Math.max(0, +e.target.value || 0) })} /></label>
          <label>Existencias<input type="number" required min="0" step="1" className={input} value={form.stock} onChange={e => setForm({ ...form, stock: whole(e.target.value) })} /></label>
          <label>Avisar cuando queden<input type="number" min="0" step="1" className={input} value={form.min} onChange={e => setForm({ ...form, min: whole(e.target.value) })} /></label>
          <label>Variantes (separadas por coma)<input className={input} value={form.variants.join(',')} onChange={e => setForm({ ...form, variants: e.target.value ? e.target.value.split(',') : [] })} /></label>
          <label className="sm:col-span-2">Descripción<input className={input} value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} /></label>
          <div className="sm:col-span-2"><Picture label="Foto" theme={cfg.theme} value={form.image} original={tpl.defaults.products.find(x => x.id === form.id)?.image} on={v => setForm(f => f && { ...f, image: v })} /></div>
          <div className="flex gap-2 sm:col-span-2"><button className={primary}>Guardar producto</button><button type="button" className={btn} onClick={() => setForm(null)}>Cancelar</button></div>
        </form>}
        <ul className="grid gap-2">{found.map(p => <li key={p.id} data-product={p.name} className={box + ' flex flex-wrap items-center gap-3 p-3'}>
          <img alt="" src={pic(p.image)} className="h-14 w-14 rounded-lg object-cover" />
          <div className="min-w-0 flex-1 basis-40"><p className="truncate font-semibold">{p.name}</p><p className="text-xs text-zinc-500">{p.category} · {money(p.price)}</p></div>
          <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${p.stock <= 0 ? 'bg-red-700 text-white' : p.stock <= p.min ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'}`}>{p.stock <= 0 ? 'Agotado' : `${p.stock} en existencia`}</span>
          <div className="flex gap-1"><button className={btn} aria-label={'Sumar 10 piezas a ' + p.name} onClick={() => change(ps => ps.map(x => x.id === p.id ? { ...x, stock: x.stock + 10 } : x), `Se sumaron 10 piezas a «${p.name}».`)}>+10</button>
            <button className={btn} onClick={() => { setForm({ ...p }); setMsg(null); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Modificar</button>
            <Confirm onYes={() => { if (form?.id === p.id) setForm(null); change(ps => ps.filter(x => x.id !== p.id), `Se eliminó «${p.name}».`) }}>Eliminar</Confirm></div>
        </li>)}</ul>
      </>}

      {tab === 'venta' && <div className="grid gap-4 md:grid-cols-[1fr_18rem]">
        <ul className="grid content-start gap-2">{found.map(p => { const n = ticket[p.id] ?? 0; return <li key={p.id} data-product={p.name} className={box + ' flex items-center gap-3 p-3'}>
          <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.name}</p><p className="text-xs text-zinc-500">{money(p.price)} · {p.stock > 0 ? `${p.stock} disponibles` : 'Agotado'}</p></div>
          <button className={btn} aria-label={'Quitar ' + p.name} disabled={!n} onClick={() => setTicket({ ...ticket, [p.id]: n - 1 })}>−</button><span className="w-6 text-center font-bold" aria-live="polite">{n}</span>
          <button className={btn} aria-label={'Vender ' + p.name} disabled={n >= p.stock} onClick={() => { setMsg(null); setTicket({ ...ticket, [p.id]: n + 1 }) }}>+</button>
        </li> })}</ul>
        <aside className={box + ' sticky bottom-2 h-fit p-4 shadow-lg md:top-28'}><h2 className="font-bold">Venta actual</h2>
          {lines.length ? <ul className="mt-2 text-sm">{lines.map(l => <li key={l.id} className="flex justify-between gap-2"><span>{l.qty} × {l.name}</span><span>{money(l.qty * l.price)}</span></li>)}</ul> : <p className="mt-2 text-sm text-zinc-500">Agrega productos con el botón +.</p>}
          <p className="mt-3 flex justify-between text-lg font-bold"><span>Total</span><span>{money(lines.reduce((a, l) => a + l.qty * l.price, 0))}</span></p>
          <button className={primary + ' mt-3 w-full'} disabled={!lines.length} onClick={sell}>Registrar venta</button>
          <p className="mt-2 text-xs text-zinc-500">Solo descuenta inventario; no cobra nada.</p></aside>
      </div>}

      {tab === 'historial' && (sales.length ? <ul className="grid gap-2">{sales.map(x => <li key={x.folio} className={box + ' flex flex-wrap items-center gap-3 p-3 text-sm'}>
        <div className="min-w-0 flex-1"><p className="font-semibold">{x.folio} · {x.via === 'tienda' ? 'Pedido en línea' : 'Mostrador'}</p><p className="text-xs text-zinc-500">{new Date(x.date).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })}</p><p>{x.items.map(i => `${i.qty} × ${i.name}`).join(', ')}</p></div>
        <b>{money(x.total)}</b><Confirm onYes={async () => { await voidSale(id, tpl, x.folio); setMsg({ text: `Venta ${x.folio} anulada; las piezas regresaron al inventario.` }) }}>Anular</Confirm>
      </li>)}</ul> : <p className="text-zinc-500">Todavía no hay ventas registradas.</p>)}
      <p className="mt-6 text-xs text-zinc-500">Demostración: el inventario se guarda solo en este navegador y este panel no pide contraseña.</p>
    </main>
  </div>
}
