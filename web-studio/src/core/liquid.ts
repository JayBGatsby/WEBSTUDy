/** Ola SVG repetible (color dinámico) para el efecto líquido. */
export const wave = (color: string, opacity: number, flip = false) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 200' preserveAspectRatio='none'><path d='M0 14Q30 ${flip ? 28 : 0} 60 14T120 14V200H0Z' fill='${color}' fill-opacity='${opacity}'/></svg>`)}")`
export const waves = (color: string, opacity: number) => `${wave(color, opacity)}, ${wave(color, opacity * .7, true)}`
