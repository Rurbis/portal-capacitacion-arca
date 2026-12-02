import { Link, NavLink } from 'react-router'
import { motion } from 'motion/react'
import { sitio, videos } from '../content.js'
import { useVisto } from '../lib/visto.js'
import Burbujas from './Burbujas.jsx'
import Cinta from './Cinta.jsx'
import { IconoInicio, IconoVideo, IconoPalomita } from './Iconos.jsx'
import logoCoca from '../assets/logos/coca-cola-blanco.svg'
import logoArca from '../assets/logos/arca-continental-blanco.svg'
import './Cabina.css'

function Pestana({ to, etiqueta, Icono, slug }) {
  const visto = useVisto(slug ?? '')
  return (
    <li>
      <NavLink to={to} end className="pestana">
        {({ isActive }) => (
          <>
            {isActive && (
              <motion.span
                layoutId="pestana-activa"
                className="pestana-fondo"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <Icono className="pestana-icono" />
            <span className="pestana-texto">{etiqueta}</span>
            {slug && visto && (
              <span className="pestana-visto" title="Ya lo viste">
                <IconoPalomita size={16} />
                <span className="solo-lectores">(visto)</span>
              </span>
            )}
          </>
        )}
      </NavLink>
    </li>
  )
}

export default function Cabina() {
  return (
    <div className="cabina">
      <Burbujas className="cabina-burbujas" cantidad={16} semilla={11} />

      <div className="cabina-marca">
        <Burbujas className="cabina-burbujas-movil" cantidad={7} semilla={3} />
        <Link to="/" className="cabina-logo" aria-label={`${sitio.nombre}: ir al inicio`}>
          <img src={logoCoca} alt="Coca-Cola" width="176" height="55" />
        </Link>
        <img className="cabina-arca" src={logoArca} alt="Arca Continental" width="104" height="44" />
      </div>

      <nav className="cabina-nav" aria-label="Secciones">
        <ul>
          <Pestana to="/" etiqueta="Inicio" Icono={IconoInicio} />
          {videos.map((v) => (
            <Pestana key={v.slug} to={`/${v.slug}`} etiqueta={v.etiqueta} Icono={IconoVideo} slug={v.slug} />
          ))}
        </ul>
      </nav>

      <Cinta className="cabina-cinta" color="#ffffff" />
      <p className="cabina-nota">{sitio.notaCabina}</p>
    </div>
  )
}
