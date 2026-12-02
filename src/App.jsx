import { useCallback, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Cargando, { CARGA_INICIAL } from './components/Cargando.jsx'
import AvisoNoOficial from './components/AvisoNoOficial.jsx'
import Cabina from './components/Cabina.jsx'
import Chasis from './components/Chasis.jsx'
import Inicio from './pages/Inicio.jsx'
import PaginaVideo from './pages/PaginaVideo.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

export default function App() {
  const location = useLocation()
  const [cargando, setCargando] = useState(CARGA_INICIAL)
  const principal = useRef(null)
  const terminarCarga = useCallback(() => setCargando(false), [])

  // Al cambiar de página: volver arriba y llevar el foco al contenido nuevo
  const alSalir = () => {
    window.scrollTo(0, 0)
    principal.current?.focus({ preventScroll: true })
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <AvisoNoOficial />
      <div className="app">
        <Cabina />
        <div className="cuerpo">
          <main id="contenido" ref={principal} tabIndex={-1}>
            <AnimatePresence mode="wait" onExitComplete={alSalir}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Inicio />} />
                <Route path="/:slug" element={<PaginaVideo />} />
                <Route path="*" element={<NoEncontrada />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Chasis />
        </div>
      </div>
      <AnimatePresence>{cargando && <Cargando alTerminar={terminarCarga} />}</AnimatePresence>
    </MotionConfig>
  )
}
