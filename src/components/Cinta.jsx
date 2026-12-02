// La cinta del camión: una sola curva que cruza las dos cortinas.
// "tramo" decide qué parte de la cinta se dibuja: 'completa', 'izquierda' o 'derecha'.
const TRAZO = 'M0 58 C 210 70, 430 96, 640 62 S 900 4, 1000 10 L1000 21 C 900 16, 820 70, 640 76 S 210 84, 0 70 Z'

const VENTANAS = {
  completa: '0 0 1000 100',
  izquierda: '0 0 500 100',
  derecha: '500 0 500 100',
}

export default function Cinta({ tramo = 'completa', className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox={VENTANAS[tramo]}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={TRAZO} fill={color} />
    </svg>
  )
}
