import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

const BLANK = '<!doctype html><html lang="es"><meta charset="utf-8"><title>Demostración</title><body></body></html>'
/** Dibuja el sitio dentro de un iframe: así responde al ancho real del dispositivo elegido. */
export function Frame({ children, width, className = '', thumb }: { children: ReactNode; width?: number; className?: string; thumb?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [body, setBody] = useState<HTMLElement | null>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = box.current!
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el); return () => ro.disconnect()
  }, [])
  const logical = width ?? size.w
  const scale = logical ? Math.min(1, size.w / logical) : 1
  return <div ref={box} className={'relative overflow-hidden ' + className}>
    <iframe title="Vista previa del sitio" srcDoc={BLANK} tabIndex={thumb ? -1 : 0} aria-hidden={thumb}
      onLoad={e => {
        const doc = e.currentTarget.contentDocument!
        document.querySelectorAll('style, link[rel="stylesheet"]').forEach(n => doc.head.appendChild(n.cloneNode(true)))
        if (thumb) doc.body.className = 'thumb'
        setBody(doc.body)
      }}
      style={{ position: 'absolute', top: 0, left: Math.max(0, (size.w - logical * scale) / 2), width: logical || '100%', height: scale ? size.h / scale : '100%', transform: `scale(${scale})`, transformOrigin: 'top left', border: 0, background: '#fff', pointerEvents: thumb ? 'none' : 'auto' }} />
    {body && createPortal(children, body)}
  </div>
}
