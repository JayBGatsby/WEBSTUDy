import { useState, type ReactNode } from 'react'
export const btn = 'inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-800 hover:bg-zinc-100 disabled:opacity-40'
export const primary = 'lq-app inline-flex min-h-10 items-center justify-center rounded-lg bg-zinc-900 px-4 text-sm font-semibold text-white hover:bg-zinc-700 disabled:opacity-40'
/** Confirmación en dos pasos (sin ventanas emergentes del navegador). */
export function Confirm({ children, onYes, className = btn }: { children: ReactNode; onYes: () => void; className?: string }) {
  const [ask, setAsk] = useState(false)
  return <button type="button" className={className + (ask ? ' !border-red-600 !bg-red-600 !text-white' : '')} onBlur={() => setAsk(false)}
    onClick={() => { if (ask) { setAsk(false); onYes() } else setAsk(true) }}>{ask ? 'Confirmar' : children}</button>
}
