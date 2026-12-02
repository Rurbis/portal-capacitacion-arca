// Punto de entrada del contenido.
// Si existe src/content.private.js (contenido real, fuera de GitHub), se usa ese.
// Si no existe (por ejemplo, al clonar el repositorio), se usa el contenido de ejemplo.
import * as ejemplo from './content.example.js'

const privados = import.meta.glob('./content.private.js', { eager: true })
const contenido = Object.values(privados)[0] ?? ejemplo

export const { sitio, aviso, inicio, videos, footer } = contenido
