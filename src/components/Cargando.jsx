import { useEffect } from 'react'
import { motion } from 'motion/react'
import logoCoca from '../assets/logos/coca-cola-blanco.svg'
import logoArca from '../assets/logos/arca-continental-blanco.svg'
import './Cargando.css'

const BOTELLA =
  'M37,3 Q37,0 40,0 L60,0 Q63,0 63,3 L63,18 L62,22 C62.1,30 61.43,56.17 62.6,70 C63.77,83.83 65.27,93.33 69,105 C72.73,116.67 81.25,130 85,140 C88.75,150 91.08,156.67 91.5,165 C91.92,173.33 89,181.67 87.5,190 C86,198.33 82.67,206.67 82.5,215 C82.33,223.33 84.83,230 86.5,240 C88.17,250 91.75,264.17 92.5,275 C93.25,285.83 92,296.5 91,305 C90,313.5 88.17,320.83 86.5,326 C84.83,331.17 81.92,334.33 81,336 Q81,340 74,340 L26,340 Q19,340 19,336 C18.08,334.33 15.17,331.17 13.5,326 C11.83,320.83 10,313.5 9,305 C8,296.5 6.75,285.83 7.5,275 C8.25,264.17 11.83,250 13.5,240 C15.17,230 17.67,223.33 17.5,215 C17.33,206.67 14,198.33 12.5,190 C11,181.67 8.08,173.33 8.5,165 C8.92,156.67 11.25,150 15,140 C18.75,130 27.27,116.67 31,105 C34.73,93.33 36.23,83.83 37.4,70 C38.57,56.17 37.9,30 38,22 L37,18 Z'

const OLA = 'M0 6 Q 12.5 0 25 6 T 50 6 T 75 6 T 100 6 T 125 6 T 150 6 T 175 6 T 200 6 V 320 H 0 Z'

const BURBUJAS = [
  { x: 36, r: 2.2, d: 1.9, t: 0.2 },
  { x: 58, r: 1.5, d: 1.5, t: 0.5 },
  { x: 47, r: 2.8, d: 2.3, t: 0.9 },
  { x: 68, r: 1.7, d: 1.7, t: 1.2 },
  { x: 28, r: 1.3, d: 1.4, t: 0.7 },
  { x: 53, r: 2.0, d: 2.0, t: 1.5 },
  { x: 41, r: 1.2, d: 1.3, t: 1.8 },
  { x: 74, r: 1.4, d: 1.8, t: 0.4 },
]

const CLAVE = 'cargando-visto'
const DURACION_MS = 2300

// Se muestra una vez por visita y nunca si la persona pidió menos movimiento.
export function debeMostrarCarga() {
  if (typeof window === 'undefined') return false
  try {
    if (sessionStorage.getItem(CLAVE)) return false
  } catch {
    /* sin acceso a sessionStorage: se muestra */
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Se calcula una sola vez al abrir la página
export const CARGA_INICIAL = debeMostrarCarga()
export const DURACION_CARGA_S = (DURACION_MS + 750) / 1000

export default function Cargando({ alTerminar }) {
  useEffect(() => {
    try {
      sessionStorage.setItem(CLAVE, '1')
    } catch {
      /* nada */
    }
    const raiz = document.documentElement
    raiz.style.overflow = 'hidden'
    const t = setTimeout(alTerminar, DURACION_MS)
    return () => {
      clearTimeout(t)
      raiz.style.overflow = ''
    }
  }, [alTerminar])

  return (
    <motion.div
      className="cargando"
      role="status"
      aria-live="polite"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.65, 0, 0.2, 1] }}
    >
      <span className="solo-lectores">Cargando la página</span>

      <svg className="cargando-botella" viewBox="-4 -4 108 348" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="botella-recorte">
            <path d={BOTELLA} />
          </clipPath>
        </defs>
        <g clipPath="url(#botella-recorte)">
          <rect x="0" y="0" width="100" height="340" fill="rgb(255 255 255 / 0.07)" />
          <motion.g
            initial={{ y: 345 }}
            animate={{ y: 62 }}
            transition={{ duration: 1.7, ease: [0.33, 1, 0.68, 1], delay: 0.15 }}
          >
            <g className="cargando-ola">
              <path d={OLA} fill="#3b0a06" />
              <path d="M0 6 Q 12.5 0 25 6 T 50 6 T 75 6 T 100 6 T 125 6 T 150 6 T 175 6 T 200 6" fill="none" stroke="rgb(255 255 255 / 0.55)" strokeWidth="1.4" />
            </g>
            {BURBUJAS.map((b, i) => (
              <circle
                key={i}
                className="cargando-burbuja"
                cx={b.x}
                cy={262}
                r={b.r}
                style={{ animationDuration: `${b.d}s`, animationDelay: `${b.t}s` }}
              />
            ))}
          </motion.g>
        </g>
        <path d={BOTELLA} fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M17 150 C 14 160, 14 178, 17 190" fill="none" stroke="rgb(255 255 255 / 0.45)" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 255 C 13 270, 13 292, 16 310" fill="none" stroke="rgb(255 255 255 / 0.3)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <motion.div
        className="cargando-marcas"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={logoCoca} alt="" width="176" height="55" />
        <img className="cargando-arca" src={logoArca} alt="" width="104" height="44" />
      </motion.div>
    </motion.div>
  )
}
