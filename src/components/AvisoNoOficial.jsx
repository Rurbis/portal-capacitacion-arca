import { useLayoutEffect, useRef } from 'react'
import { aviso } from '../content.js'
import './AvisoNoOficial.css'

// Franja fija en la parte superior que aclara que el sitio no es oficial.
// Publica su altura en --aviso-alto para que el resto del diseño se acomode debajo.
export default function AvisoNoOficial() {
  const franja = useRef(null)

  useLayoutEffect(() => {
    const el = franja.current
    if (!el) return
    const raiz = document.documentElement
    const medir = () => raiz.style.setProperty('--aviso-alto', `${el.offsetHeight}px`)
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  return (
    <div ref={franja} className="aviso" role="note">
      <svg className="aviso-icono" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5.5M12 7.75v.01" />
      </svg>
      <p>
        <strong>{aviso.titulo}</strong> <span className="aviso-largo">{aviso.texto}</span>
        <span className="aviso-corto">{aviso.textoCorto}</span>
      </p>
    </div>
  )
}
