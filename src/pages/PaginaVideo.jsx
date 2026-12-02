import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { motion } from 'motion/react'
import { videos } from '../content.js'
import { transicionPagina, useTitulo } from '../lib/pagina.js'
import { formatoDuracion, formatoTiempo, useVisto } from '../lib/visto.js'
import Reproductor from '../components/Reproductor.jsx'
import { IconoFlechaIzq, IconoFlechaDer, IconoPalomita } from '../components/Iconos.jsx'
import NoEncontrada from './NoEncontrada.jsx'
import './PaginaVideo.css'

export default function PaginaVideo() {
  const { slug } = useParams()
  const indice = videos.findIndex((v) => v.slug === slug)
  if (indice === -1) return <NoEncontrada />
  return <VistaVideo video={videos[indice]} siguiente={videos[indice + 1] ?? null} />
}

function VistaVideo({ video, siguiente }) {
  useTitulo(video.etiqueta)
  const reproductor = useRef(null)
  const [tiempo, setTiempo] = useState(0)
  const visto = useVisto(video.slug)
  const hayVideo = Boolean(video.src)

  const pasoActivo = useMemo(() => {
    if (tiempo <= 0) return -1
    let activo = -1
    video.pasos.forEach((p, i) => {
      if (p.tiempo <= tiempo) activo = i
    })
    return activo
  }, [tiempo, video.pasos])

  const datos = [
    { etiqueta: 'Duración', valor: formatoDuracion(video.duracion) || 'Pendiente' },
    { etiqueta: 'Área', valor: video.area },
    video.subtitulos && { etiqueta: 'Subtítulos', valor: 'Español' },
  ].filter(Boolean)

  return (
    <motion.div className="pagina video" {...transicionPagina}>
      <header className="video-cabecera">
        <Link to="/" className="volver">
          <IconoFlechaIzq size={18} />
          Inicio
        </Link>
        <h1 className="video-titulo">
          <span className="video-num">{video.numero}</span>
          <span>{video.titulo}</span>
        </h1>
      </header>

      <Reproductor ref={reproductor} video={video} alCambiarTiempo={setTiempo} />

      <div className="pie-video">
        <section className="pie-descripcion" aria-labelledby="sobre-video">
          <h2 id="sobre-video" className="pie-titulo">
            Sobre este video
          </h2>
          <p className="texto">{video.descripcion}</p>

          {video.pasos.length > 0 && (
            <>
              <h2 className="pie-titulo pie-titulo--pasos">Paso a paso</h2>
              <ol className="pasos">
                {video.pasos.map((p, i) => (
                  <li key={`${p.tiempo}-${i}`}>
                    <button
                      type="button"
                      className="paso"
                      aria-current={i === pasoActivo ? 'step' : undefined}
                      onClick={() => reproductor.current?.irA(p.tiempo)}
                      disabled={!hayVideo}
                    >
                      <span className="paso-tiempo">{formatoTiempo(p.tiempo)}</span>
                      <span className="paso-titulo">{p.titulo}</span>
                    </button>
                  </li>
                ))}
              </ol>
              {!hayVideo && <p className="pasos-nota">Podrás saltar a cada paso cuando el video esté disponible.</p>}
            </>
          )}
        </section>

        <aside className="pie-lado" aria-label="Datos del video">
          <dl className="ficha">
            {datos.map((d) => (
              <div className="ficha-fila" key={d.etiqueta}>
                <dt>{d.etiqueta}</dt>
                <dd>{d.valor}</dd>
              </div>
            ))}
            <div className="ficha-fila">
              <dt>Estado</dt>
              <dd className={visto ? 'estado estado--visto' : 'estado'}>
                {visto && <IconoPalomita size={18} />}
                {visto ? 'Visto' : 'Sin ver'}
              </dd>
            </div>
          </dl>

          <Link className="siguiente" to={siguiente ? `/${siguiente.slug}` : '/'}>
            <span className="siguiente-titulo">
              {siguiente ? `Sigue con el ${siguiente.etiqueta}` : 'Volver al inicio'}
            </span>
            <IconoFlechaDer size={24} />
          </Link>
        </aside>
      </div>
    </motion.div>
  )
}
