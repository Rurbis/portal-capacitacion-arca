import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { formatoDuracion, useVisto } from '../lib/visto.js'
import Cinta from './Cinta.jsx'
import { IconoPlay, IconoPalomita } from './Iconos.jsx'
import './Bahia.css'

const RESORTE = { type: 'spring', stiffness: 240, damping: 26, mass: 0.9 }

const CORTINA = {
  cerrada: { y: '0%', transition: RESORTE },
  asomada: { y: '-19%', transition: RESORTE },
  abierta: { y: '-102%', transition: { duration: 0.55, ease: [0.65, 0, 0.2, 1] } },
}

// Una bahía del camión: el video espera detrás de una cortina de aluminio.
// Al pasar el cursor la cortina sube un poco (vista previa); al hacer clic sube toda.
export default function Bahia({ video, tramo, retrasoCinta = 0.2 }) {
  const navigate = useNavigate()
  const reducir = useReducedMotion()
  const visto = useVisto(video.slug)
  const [estado, setEstado] = useState('cerrada')
  const previa = useRef(null)
  const destino = `/${video.slug}`

  const asomar = () => {
    if (estado === 'abierta') return
    setEstado('asomada')
    const v = previa.current
    if (v) v.play().catch(() => {})
  }

  const cerrar = () => {
    if (estado === 'abierta') return
    setEstado('cerrada')
    const v = previa.current
    if (v) v.pause()
  }

  const abrir = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    if (reducir) {
      navigate(destino)
      return
    }
    setEstado('abierta')
  }

  const meta = [formatoDuracion(video.duracion), video.subtitulos && 'con subtítulos'].filter(Boolean).join(' · ')

  return (
    <Link
      to={destino}
      className="bahia"
      data-estado={estado}
      onPointerEnter={(e) => e.pointerType === 'mouse' && asomar()}
      onPointerLeave={cerrar}
      onFocus={asomar}
      onBlur={cerrar}
      onClick={abrir}
    >
      <div className="bahia-interior" aria-hidden="true">
        {video.poster && <img src={video.poster} alt="" loading="lazy" />}
        {video.preview && (
          <video ref={previa} src={video.preview} muted loop playsInline preload="none" tabIndex={-1} />
        )}
      </div>

      <motion.div
        className="cortina"
        variants={CORTINA}
        initial={false}
        animate={estado}
        onAnimationComplete={(definicion) => {
          if (definicion === 'abierta') navigate(destino)
        }}
      >
        <motion.div
          className="cortina-cinta"
          initial={reducir ? false : { clipPath: 'inset(0% 100% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ delay: retrasoCinta, duration: 0.55, ease: tramo === 'izquierda' ? [0.45, 0, 1, 1] : [0, 0, 0.2, 1] }}
        >
          <Cinta className="cortina-cinta-trazo cortina-cinta--tramo" tramo={tramo} />
          <Cinta className="cortina-cinta-trazo cortina-cinta--completa" tramo="completa" />
        </motion.div>

        <div className="calcomania">
          <h2 className="calcomania-titulo">{video.etiqueta}</h2>
          <p className="calcomania-sub">{video.titulo}</p>
          {meta && <p className="calcomania-meta">{meta}</p>}
        </div>

        {visto && (
          <span className="sello-visto">
            <IconoPalomita size={18} />
            Visto
          </span>
        )}

        <span className="bahia-play" aria-hidden="true">
          <IconoPlay size={26} />
        </span>
        <span className="bahia-asa" aria-hidden="true" />
      </motion.div>
    </Link>
  )
}
