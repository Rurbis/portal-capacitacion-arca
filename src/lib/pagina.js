import { useEffect } from 'react'
import { sitio } from '../content.js'

// Entrada y salida de cada página al cambiar de pestaña
export const transicionPagina = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } },
}

export function useTitulo(titulo) {
  useEffect(() => {
    document.title = `${titulo} · ${sitio.nombre} · ${sitio.empresa}`
  }, [titulo])
}
