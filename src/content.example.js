// Contenido de EJEMPLO. Es el que se ve en el repositorio público.
// El contenido real (nombres, correos y textos de la empresa) vive en
// src/content.private.js, que no se sube a GitHub. Para usarlo, copia este
// archivo como src/content.private.js y reemplaza los textos.

export const sitio = {
  nombre: 'Capacitación en video',
  empresa: 'Arca Continental',
  notaCabina: 'Capital Humano',
}

// Franja fija en la parte superior de todas las páginas
export const aviso = {
  titulo: 'Sitio no oficial.',
  texto: 'Propuesta desarrollada como proyecto de prácticas profesionales.',
  // Versión para celular
  textoCorto: 'Proyecto de prácticas profesionales.',
}

export const inicio = {
  titulo: 'Conoce los puestos en dos videos',
  intro:
    'Dos videos en los que un colaborador con experiencia muestra las actividades, funciones y responsabilidades de cada puesto.',

  queEs: {
    titulo: '¿Qué es este proyecto?',
    texto: 'Texto de ejemplo. Explica en dos o tres líneas qué es esta página y para quién es.',
  },
  paraQue: {
    titulo: '¿Para qué sirve?',
    texto: 'Texto de ejemplo. Cuenta qué problema resuelve y cómo ayuda a quien la usa.',
  },

  // Datos cortos que aparecen en la ficha junto a "¿Qué es este proyecto?"
  ficha: [
    { etiqueta: 'Proyecto', valor: 'Prácticas profesionales' },
    { etiqueta: 'Área', valor: 'Área de ejemplo' },
    { etiqueta: 'Dirigido a', valor: 'Público de ejemplo' },
    { etiqueta: 'Periodo', valor: 'Fechas de ejemplo' },
  ],

  uso: {
    titulo: 'Cómo usar esta página',
    pasos: [
      { titulo: 'Elige un video', texto: 'Desde la barra lateral o desde las cortinas de arriba.' },
      { titulo: 'Reprodúcelo a tu ritmo', texto: 'Activa los subtítulos y cambia la velocidad si lo necesitas.' },
      { titulo: 'Repasa paso a paso', texto: 'Debajo de cada video, la lista de pasos salta al momento exacto.' },
    ],
  },

  equipo: {
    titulo: 'Quiénes lo hicimos',
    texto: 'Texto de ejemplo sobre el equipo y las instituciones que participaron.',
    integrantes: [
      { nombre: 'Nombre Apellido', rol: 'Rol de ejemplo' },
      { nombre: 'Nombre Apellido', rol: 'Rol de ejemplo' },
      { nombre: 'Nombre Apellido', rol: 'Rol de ejemplo' },
    ],
  },
}

// Cada video:
// - slug: la dirección de su página (/video-1)
// - src: el MP4 dentro de /public/media (se publica junto con la página)
// - poster: imagen que se ve antes de reproducir
// - preview: clip corto en silencio para la vista previa al pasar el cursor
// - subtitulos: archivo .vtt dentro de /public/subtitulos
// - duracion: en segundos
// - pasos: tiempo en segundos y título de cada etapa (si la lista está vacía, no se muestra)
export const videos = [
  {
    slug: 'video-1',
    etiqueta: 'Video 1',
    numero: '01',
    titulo: 'Título del video 1',
    descripcion: 'Descripción de ejemplo: qué enseña el video y qué podrá hacer la persona al terminar de verlo.',
    area: 'Área de ejemplo',
    duracion: 0,
    src: '',
    poster: '',
    preview: '',
    subtitulos: '',
    pasos: [
      { tiempo: 0, titulo: 'Paso de ejemplo' },
      { tiempo: 30, titulo: 'Paso de ejemplo' },
    ],
  },
  {
    slug: 'video-2',
    etiqueta: 'Video 2',
    numero: '02',
    titulo: 'Título del video 2',
    descripcion: 'Descripción de ejemplo: qué enseña el video y qué podrá hacer la persona al terminar de verlo.',
    area: 'Área de ejemplo',
    duracion: 0,
    src: '',
    poster: '',
    preview: '',
    subtitulos: '',
    pasos: [
      { tiempo: 0, titulo: 'Paso de ejemplo' },
      { tiempo: 30, titulo: 'Paso de ejemplo' },
    ],
  },
]

export const footer = {
  descripcion: 'Portal de capacitación en video.',
  contacto: {
    titulo: 'Contacto',
    personas: [
      { rol: 'Rol de ejemplo', nombre: 'Nombre Apellido', correos: ['correo@ejemplo.com'] },
      { rol: 'Rol de ejemplo', nombre: 'Nombre Apellido', correos: ['correo@ejemplo.com'] },
    ],
  },
  escuela: {
    titulo: 'Escuela',
    lineas: ['Nombre de la escuela', 'Carrera'],
  },
  empresa: {
    titulo: 'Empresa',
    lineas: ['Arca Continental', 'Planta o ciudad'],
  },
  base: 'Proyecto de prácticas profesionales',
  aviso: 'Uso interno',
}
