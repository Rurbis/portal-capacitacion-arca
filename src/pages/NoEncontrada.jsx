import { Link } from 'react-router'
import { motion } from 'motion/react'
import { transicionPagina, useTitulo } from '../lib/pagina.js'
import { IconoFlechaIzq } from '../components/Iconos.jsx'

export default function NoEncontrada() {
  useTitulo('Página no encontrada')
  return (
    <motion.div className="pagina no-encontrada" {...transicionPagina}>
      <h1 className="portada-titulo" style={{ paddingTop: 'clamp(2.5rem, 8vh, 5rem)' }}>
        Esta parada no está en la ruta
      </h1>
      <p className="texto" style={{ marginTop: '1rem', color: 'var(--tinta-2)' }}>
        La dirección que abriste no existe. Revisa el enlace o regresa al inicio para elegir un video.
      </p>
      <p style={{ marginTop: '1.75rem' }}>
        <Link to="/" className="volver">
          <IconoFlechaIzq size={18} />
          Volver al inicio
        </Link>
      </p>
    </motion.div>
  )
}
