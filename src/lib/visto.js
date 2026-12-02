import { useEffect, useState } from 'react'

// Guarda en el navegador qué videos ya se vieron (no se envía a ningún lado).
const clave = (slug) => `visto:${slug}`
const EVENTO = 'visto-cambio'

function leer(slug) {
  try {
    return localStorage.getItem(clave(slug)) === '1'
  } catch {
    return false
  }
}

export function marcarVisto(slug) {
  if (leer(slug)) return
  try {
    localStorage.setItem(clave(slug), '1')
  } catch {
    /* almacenamiento bloqueado: no pasa nada */
  }
  window.dispatchEvent(new Event(EVENTO))
}

export function useVisto(slug) {
  const [visto, setVisto] = useState(() => leer(slug))

  useEffect(() => {
    const actualizar = () => setVisto(leer(slug))
    actualizar()
    window.addEventListener(EVENTO, actualizar)
    window.addEventListener('storage', actualizar)
    return () => {
      window.removeEventListener(EVENTO, actualizar)
      window.removeEventListener('storage', actualizar)
    }
  }, [slug])

  return visto
}

// Duración legible: "48 s" o "1:39 min"
export function formatoDuracion(segundos) {
  if (!Number.isFinite(segundos) || segundos <= 0) return ''
  return segundos < 60 ? `${Math.round(segundos)} s` : `${formatoTiempo(segundos)} min`
}

export function formatoTiempo(segundos) {
  if (!Number.isFinite(segundos) || segundos < 0) return '0:00'
  const s = Math.floor(segundos)
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = String(s % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`
}
