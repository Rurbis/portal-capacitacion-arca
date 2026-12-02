import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { inicio, videos } from '../content.js'
import { transicionPagina, useTitulo } from '../lib/pagina.js'
import Bahia from '../components/Bahia.jsx'
import { CARGA_INICIAL, DURACION_CARGA_S } from '../components/Cargando.jsx'
import Aparecer from '../components/Aparecer.jsx'
import './Inicio.css'

// Nombre + apellido paterno: "Ana María López García" → "AL"
const iniciales = (nombre) => {
  const partes = nombre.split(/\s+/).filter(Boolean)
  const apellido = partes.length >= 3 ? partes[partes.length - 2] : partes[1]
  return [partes[0], apellido]
    .filter(Boolean)
    .map((p) => p[0].toUpperCase())
    .join('')
}

const TRAZO = { duration: 1.1, ease: [0.65, 0, 0.2, 1] }
const VISTA = { once: true, margin: '0px 0px -15% 0px' }

// La primera vez, la cinta se dibuja cuando termina la pantalla de carga
let inicioMostrado = false

export default function Inicio() {
  useTitulo('Inicio')
  const { queEs, paraQue, ficha, uso, equipo } = inicio
  const retrasoCinta = useRef(CARGA_INICIAL && !inicioMostrado ? DURACION_CARGA_S - 0.2 : 0.35).current
  useEffect(() => {
    inicioMostrado = true
  }, [])

  return (
    <motion.div className="pagina inicio" {...transicionPagina}>
      <section className="portada" aria-labelledby="titulo-inicio">
        <h1 id="titulo-inicio" className="portada-titulo">
          {inicio.titulo}
        </h1>
        <p className="portada-intro">{inicio.intro}</p>

        <div className="caja">
          <div className="caja-bahias">
            {videos.map((video, i) => (
              <Bahia
                key={video.slug}
                video={video}
                tramo={i === 0 ? 'izquierda' : 'derecha'}
                retrasoCinta={retrasoCinta + i * 0.55}
              />
            ))}
          </div>
          <div className="caja-chasis" aria-hidden="true" />
        </div>
      </section>

      <section className="seccion acerca" aria-labelledby="acerca-titulo">
        <div className="acerca-texto">
          <Aparecer como="h2" forma="cortina" id="acerca-titulo" className="titulo-seccion">
            {queEs.titulo}
          </Aparecer>
          <Aparecer como="p" className="texto" retraso={0.08}>
            {queEs.texto}
          </Aparecer>
          <Aparecer como="h2" forma="cortina" className="titulo-seccion acerca-segundo">
            {paraQue.titulo}
          </Aparecer>
          <Aparecer como="p" className="texto" retraso={0.08}>
            {paraQue.texto}
          </Aparecer>
        </div>

        <Aparecer como="dl" className="ficha" retraso={0.15}>
          {ficha.map((f) => (
            <div className="ficha-fila" key={f.etiqueta}>
              <dt>{f.etiqueta}</dt>
              <dd>{f.valor}</dd>
            </div>
          ))}
        </Aparecer>
      </section>

      <section className="seccion uso" aria-labelledby="uso-titulo">
        <Aparecer como="h2" forma="cortina" id="uso-titulo" className="titulo-seccion">
          {uso.titulo}
        </Aparecer>
        <div className="ruta-contenedor">
          <motion.span
            className="ruta-linea ruta-linea--h"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VISTA}
            transition={TRAZO}
          />
          <motion.span
            className="ruta-linea ruta-linea--v"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={VISTA}
            transition={TRAZO}
          />
          <ol className="ruta">
            {uso.pasos.map((paso, i) => (
              <Aparecer como="li" key={paso.titulo} className="ruta-parada" retraso={0.2 + i * 0.22}>
                <span className="ruta-punto" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </Aparecer>
            ))}
          </ol>
        </div>
      </section>

      <section className="seccion equipo" aria-labelledby="equipo-titulo">
        <div className="equipo-intro">
          <Aparecer como="h2" forma="cortina" id="equipo-titulo" className="titulo-seccion">
            {equipo.titulo}
          </Aparecer>
          <Aparecer como="p" className="texto" retraso={0.08}>
            {equipo.texto}
          </Aparecer>
        </div>
        <ul className="tripulacion">
          {equipo.integrantes.map((persona, i) => (
            <Aparecer como="li" key={i} className="integrante" retraso={0.1 + i * 0.1}>
              <span className="integrante-iniciales" aria-hidden="true">
                {iniciales(persona.nombre)}
              </span>
              <div>
                <p className="integrante-nombre">{persona.nombre}</p>
                <p className="integrante-rol">{persona.rol}</p>
              </div>
            </Aparecer>
          ))}
        </ul>
      </section>
    </motion.div>
  )
}
