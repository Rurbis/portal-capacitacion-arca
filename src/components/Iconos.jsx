// Iconos dibujados a mano, todos con el mismo trazo (1.75) y esquinas redondeadas.

function Icono({ children, size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export const IconoInicio = (p) => (
  <Icono {...p}>
    <path d="M3.5 10.5 12 4l8.5 6.5" />
    <path d="M5.5 9v10.5h13V9" />
    <path d="M10 19.5v-5h4v5" />
  </Icono>
)

export const IconoVideo = (p) => (
  <Icono {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor" />
  </Icono>
)

export const IconoPlay = (p) => (
  <Icono {...p} stroke="none">
    <path d="M8 5.6v12.8a.9.9 0 0 0 1.37.77l10.2-6.4a.9.9 0 0 0 0-1.54L9.37 4.83A.9.9 0 0 0 8 5.6Z" fill="currentColor" />
  </Icono>
)

export const IconoPausa = (p) => (
  <Icono {...p} stroke="none">
    <rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
    <rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
  </Icono>
)

export const IconoSubtitulos = (p) => (
  <Icono {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M10.5 10.3a2.3 2.3 0 1 0 0 3.4" />
    <path d="M17 10.3a2.3 2.3 0 1 0 0 3.4" />
  </Icono>
)

export const IconoVolumen = (p) => (
  <Icono {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    <path d="M15.5 9a4 4 0 0 1 0 6" />
    <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
  </Icono>
)

export const IconoSilencio = (p) => (
  <Icono {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    <path d="m16 9.5 5 5M21 9.5l-5 5" />
  </Icono>
)

export const IconoPantallaCompleta = (p) => (
  <Icono {...p}>
    <path d="M4 9V4.5h4.5M15.5 4.5H20V9M20 15v4.5h-4.5M8.5 19.5H4V15" />
  </Icono>
)

export const IconoSalirPantalla = (p) => (
  <Icono {...p}>
    <path d="M8.5 4v4.5H4M20 8.5h-4.5V4M15.5 20v-4.5H20M4 15.5h4.5V20" />
  </Icono>
)

export const IconoFlechaIzq = (p) => (
  <Icono {...p}>
    <path d="M19 12H5.5M11 6l-6 6 6 6" />
  </Icono>
)

export const IconoFlechaDer = (p) => (
  <Icono {...p}>
    <path d="M5 12h13.5M13 6l6 6-6 6" />
  </Icono>
)

export const IconoPalomita = (p) => (
  <Icono {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icono>
)
