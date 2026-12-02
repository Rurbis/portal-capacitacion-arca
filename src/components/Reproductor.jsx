import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { formatoTiempo, marcarVisto } from '../lib/visto.js'
import {
  IconoPlay,
  IconoPausa,
  IconoSubtitulos,
  IconoVolumen,
  IconoSilencio,
  IconoPantallaCompleta,
  IconoSalirPantalla,
} from './Iconos.jsx'
import './Reproductor.css'

const VELOCIDADES = [1, 1.25, 1.5, 0.75]
const UMBRAL_VISTO = 0.9

export default function Reproductor({ video, alCambiarTiempo, ref }) {
  const marco = useRef(null)
  const v = useRef(null)
  const espera = useRef(null)
  const reducir = useReducedMotion()

  const [reproduciendo, setReproduciendo] = useState(false)
  const [iniciado, setIniciado] = useState(false)
  const [actual, setActual] = useState(0)
  const [duracion, setDuracion] = useState(0)
  const [cargado, setCargado] = useState(0)
  const [silencio, setSilencio] = useState(false)
  const [volumen, setVolumen] = useState(1)
  const [subtitulos, setSubtitulos] = useState(true)
  const [velocidad, setVelocidad] = useState(1)
  const [completa, setCompleta] = useState(false)
  const [controles, setControles] = useState(true)
  const [error, setError] = useState(false)

  const hayVideo = Boolean(video.src)

  useImperativeHandle(
    ref,
    () => ({
      irA(segundos) {
        const el = v.current
        if (!el || !hayVideo) return
        el.currentTime = segundos
        el.play().catch(() => {})
        marco.current?.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth', block: 'center' })
      },
    }),
    [hayVideo, reducir],
  )

  // Los controles se esconden solos mientras el video corre
  const despertar = useCallback(() => {
    setControles(true)
    clearTimeout(espera.current)
    if (v.current && !v.current.paused) {
      espera.current = setTimeout(() => setControles(false), 2600)
    }
  }, [])

  useEffect(() => {
    if (reproduciendo) despertar()
    else {
      clearTimeout(espera.current)
      setControles(true)
    }
    return () => clearTimeout(espera.current)
  }, [reproduciendo, despertar])

  useEffect(() => {
    const el = v.current
    if (!el) return
    el.muted = silencio
    el.volume = volumen
  }, [silencio, volumen])

  useEffect(() => {
    if (v.current) v.current.playbackRate = velocidad
  }, [velocidad])

  // Los subtítulos se dibujan cuatro renglones arriba del borde para no quedar bajo los controles
  const aplicarSubtitulos = useCallback(() => {
    const pista = v.current?.textTracks?.[0]
    if (!pista) return
    pista.mode = subtitulos ? 'showing' : 'hidden'
    for (const cue of Array.from(pista.cues ?? [])) {
      if ('line' in cue) cue.line = -4
    }
  }, [subtitulos])

  useEffect(aplicarSubtitulos, [aplicarSubtitulos])

  useEffect(() => {
    const alCambiar = () => setCompleta(document.fullscreenElement === marco.current)
    document.addEventListener('fullscreenchange', alCambiar)
    return () => document.removeEventListener('fullscreenchange', alCambiar)
  }, [])

  const alternar = () => {
    const el = v.current
    if (!el) return
    if (el.paused) el.play().catch(() => setError(true))
    else el.pause()
  }

  const moverA = (segundos) => {
    const el = v.current
    if (!el) return
    el.currentTime = Math.min(Math.max(segundos, 0), el.duration || segundos)
  }

  const pantallaCompleta = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
      return
    }
    if (marco.current?.requestFullscreen) marco.current.requestFullscreen().catch(() => {})
    else v.current?.webkitEnterFullscreen?.()
  }

  const cambiarVelocidad = () => {
    setVelocidad((actualV) => VELOCIDADES[(VELOCIDADES.indexOf(actualV) + 1) % VELOCIDADES.length])
  }

  const teclas = (e) => {
    const etiqueta = e.target.tagName
    const enRango = etiqueta === 'INPUT'
    const enBoton = etiqueta === 'BUTTON'
    switch (e.key) {
      case ' ':
        if (enBoton || enRango) return
        e.preventDefault()
        alternar()
        break
      case 'k':
        alternar()
        break
      case 'ArrowLeft':
        if (enRango) return
        e.preventDefault()
        moverA((v.current?.currentTime ?? 0) - 5)
        break
      case 'ArrowRight':
        if (enRango) return
        e.preventDefault()
        moverA((v.current?.currentTime ?? 0) + 5)
        break
      case 'f':
        pantallaCompleta()
        break
      case 'm':
        setSilencio((s) => !s)
        break
      case 'c':
        if (video.subtitulos) setSubtitulos((s) => !s)
        break
      default:
        return
    }
    despertar()
  }

  const alAvanzar = () => {
    const el = v.current
    if (!el) return
    setActual(el.currentTime)
    alCambiarTiempo?.(el.currentTime)
    if (el.duration && el.currentTime / el.duration >= UMBRAL_VISTO) marcarVisto(video.slug)
  }

  const alCargar = () => {
    const el = v.current
    if (!el || !el.buffered.length) return
    setCargado(el.buffered.end(el.buffered.length - 1))
  }

  const porcentaje = (valor) => (duracion ? `${(valor / duracion) * 100}%` : '0%')

  return (
    <div className="reproductor-marco">
      <div className="reproductor-rollo" aria-hidden="true" />
      <div
        ref={marco}
        id="reproductor"
        className="reproductor"
        data-controles={controles ? 'visibles' : 'ocultos'}
        role="region"
        aria-label={`Reproductor: ${video.titulo}`}
        tabIndex={hayVideo ? 0 : -1}
        onKeyDown={hayVideo ? teclas : undefined}
        onPointerMove={despertar}
      >
        {hayVideo ? (
          <video
            ref={v}
            src={video.src}
            poster={video.poster || undefined}
            preload="metadata"
            playsInline
            onClick={alternar}
            onDoubleClick={pantallaCompleta}
            onPlay={() => {
              setReproduciendo(true)
              setIniciado(true)
              setError(false)
            }}
            onPause={() => setReproduciendo(false)}
            onEnded={() => {
              setReproduciendo(false)
              marcarVisto(video.slug)
            }}
            onTimeUpdate={alAvanzar}
            onProgress={alCargar}
            onLoadedMetadata={(e) => {
              setDuracion(e.currentTarget.duration)
              aplicarSubtitulos()
            }}
            onError={() => setError(true)}
          >
            {video.subtitulos && (
              <track
                kind="subtitles"
                src={video.subtitulos}
                srcLang="es"
                label="Español"
                default
                onLoad={aplicarSubtitulos}
              />
            )}
          </video>
        ) : (
          <div className="reproductor-aviso">
            <p className="reproductor-aviso-titulo">Este video se agregará pronto</p>
            <p>Mientras tanto puedes revisar la descripción y los pasos del proceso.</p>
          </div>
        )}

        {hayVideo && error && (
          <div className="reproductor-aviso reproductor-aviso--error" role="alert">
            <p className="reproductor-aviso-titulo">No se pudo cargar el video</p>
            <p>Revisa tu conexión a internet y vuelve a intentarlo.</p>
          </div>
        )}

        {hayVideo && !reproduciendo && !error && (
          <button
            type="button"
            className="reproductor-play"
            onClick={alternar}
            aria-label={iniciado ? 'Continuar video' : 'Reproducir video'}
          >
            <IconoPlay size={34} />
          </button>
        )}

        {hayVideo && (
          <div className="controles">
            <input
              type="range"
              className="barra"
              min="0"
              max={duracion || 0}
              step="0.1"
              value={actual}
              onChange={(e) => moverA(Number(e.target.value))}
              aria-label="Posición del video"
              aria-valuetext={`${formatoTiempo(actual)} de ${formatoTiempo(duracion)}`}
              style={{ '--progreso': porcentaje(actual), '--cargado': porcentaje(cargado) }}
            />
            <div className="controles-fila">
              <button type="button" className="ctrl" onClick={alternar} aria-label={reproduciendo ? 'Pausar' : 'Reproducir'}>
                {reproduciendo ? <IconoPausa size={22} /> : <IconoPlay size={22} />}
              </button>
              <button
                type="button"
                className="ctrl"
                onClick={() => setSilencio((s) => !s)}
                aria-label={silencio ? 'Activar sonido' : 'Silenciar'}
              >
                {silencio || volumen === 0 ? <IconoSilencio size={22} /> : <IconoVolumen size={22} />}
              </button>
              <input
                type="range"
                className="barra volumen"
                min="0"
                max="1"
                step="0.05"
                value={silencio ? 0 : volumen}
                onChange={(e) => {
                  const nuevo = Number(e.target.value)
                  setVolumen(nuevo)
                  setSilencio(nuevo === 0)
                }}
                aria-label="Volumen"
                style={{ '--progreso': `${(silencio ? 0 : volumen) * 100}%`, '--cargado': '100%' }}
              />
              <span className="tiempo">
                {formatoTiempo(actual)} <span aria-hidden="true">/</span>
                <span className="solo-lectores">de</span> {formatoTiempo(duracion)}
              </span>
              <span className="controles-espacio" />
              <button type="button" className="ctrl ctrl-texto" onClick={cambiarVelocidad} aria-label={`Velocidad: ${velocidad} veces`}>
                {velocidad}×
              </button>
              {video.subtitulos && (
                <button
                  type="button"
                  className="ctrl"
                  onClick={() => setSubtitulos((s) => !s)}
                  aria-pressed={subtitulos}
                  aria-label="Subtítulos"
                >
                  <IconoSubtitulos size={22} />
                </button>
              )}
              <button
                type="button"
                className="ctrl"
                onClick={pantallaCompleta}
                aria-label={completa ? 'Salir de pantalla completa' : 'Pantalla completa'}
              >
                {completa ? <IconoSalirPantalla size={22} /> : <IconoPantallaCompleta size={22} />}
              </button>
            </div>
          </div>
        )}

        <motion.div
          className="reproductor-cortina"
          aria-hidden="true"
          initial={{ y: reducir ? (hayVideo ? '-102%' : '-58%') : '0%' }}
          animate={{ y: hayVideo ? '-102%' : '-58%' }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.65, 0, 0.2, 1] }}
        />
      </div>
    </div>
  )
}
