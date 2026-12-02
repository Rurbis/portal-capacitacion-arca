import { useMemo } from 'react'
import './Burbujas.css'

// Generador pseudoaleatorio con semilla: las burbujas salen igual en cada carga.
function aleatorio(semilla) {
  let s = semilla
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

export default function Burbujas({ cantidad = 14, semilla = 7, className = '' }) {
  const burbujas = useMemo(() => {
    const r = aleatorio(semilla)
    return Array.from({ length: cantidad }, (_, i) => {
      const tam = 0.25 + r() * 0.85
      const duracion = 11 + r() * 13
      return {
        id: i,
        estilo: {
          '--x': `${4 + r() * 88}%`,
          '--t': `${tam}rem`,
          '--d': `${duracion}s`,
          '--r': `${-r() * duracion}s`,
          '--w': `${(r() - 0.5) * 2.2}rem`,
          '--o': (0.35 + r() * 0.45).toFixed(2),
        },
        llena: r() > 0.62,
      }
    })
  }, [cantidad, semilla])

  return (
    <div className={`burbujas ${className}`} aria-hidden="true">
      {burbujas.map((b) => (
        <span key={b.id} className={`burbuja${b.llena ? ' burbuja--llena' : ''}`} style={b.estilo} />
      ))}
    </div>
  )
}
