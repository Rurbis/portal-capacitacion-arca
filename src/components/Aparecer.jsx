import { motion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]

// Dos formas de entrar al hacer scroll:
// - 'cortina': el elemento se descubre de abajo hacia arriba, como una cortina que sube
// - 'subir': aparece y sube un poco
const VARIANTES = {
  cortina: {
    oculto: { clipPath: 'inset(100% 0% 0% 0%)', y: 14 },
    visible: { clipPath: 'inset(0% 0% 0% 0%)', y: 0 },
  },
  subir: {
    oculto: { opacity: 0, y: 26 },
    visible: { opacity: 1, y: 0 },
  },
}

export default function Aparecer({ como = 'div', forma = 'subir', retraso = 0, duracion = 0.75, children, ...resto }) {
  const Componente = motion[como]
  return (
    <Componente
      variants={VARIANTES[forma]}
      initial="oculto"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: duracion, ease: EASE, delay: retraso }}
      {...resto}
    >
      {children}
    </Componente>
  )
}
