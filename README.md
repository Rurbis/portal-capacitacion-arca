# Capacitación en video · Arca Continental

Página interna para que candidatos y personal de nuevo ingreso de Arca Continental (embotelladora de Coca-Cola) conozcan dos puestos de trabajo a través de videos. Proyecto de prácticas profesionales.

La página tiene tres secciones, siempre accesibles desde la barra lateral:

- **Inicio**: qué es el proyecto, para qué sirve, cómo usar la página y quiénes lo hicimos.
- **Video 1** y **Video 2**: título, reproductor con subtítulos y descripción, con una lista de pasos que salta al momento exacto del video.

## Diseño

La idea visual es **el costado de un camión de reparto**: la barra lateral roja es la cabina (logos y navegación) y cada video espera detrás de una cortina de aluminio que se asoma al pasar el cursor y sube por completo al abrirlo. Una cinta roja delgada cruza las cortinas como la rotulación del camión.

- Pantalla de carga con una botella que se llena de refresco y burbujas (una vez por visita).
- Transiciones entre pestañas, aparición al hacer scroll, burbujas en la cabina y efectos al pasar el cursor.
- Se adapta a celular (barra superior con pestañas fijas), computadora y pantallas grandes o TV.
- Respeta la opción del sistema "reducir movimiento".

El sistema de diseño completo (colores, tipografía, componentes y reglas) está en [DESIGN.md](DESIGN.md).

## Tecnologías

- [Vite](https://vite.dev) + [React](https://react.dev)
- [React Router](https://reactrouter.com) para las páginas
- [Motion](https://motion.dev) para las animaciones
- CSS propio con variables (sin frameworks de estilos)
- Tipografía [Archivo](https://fonts.google.com/specimen/Archivo) autoalojada con `@fontsource-variable/archivo`
- Hosting: Cloudflare Workers con archivos estáticos; un Worker mínimo ([`worker/index.js`](worker/index.js)) sirve los videos con soporte de rangos para que se reproduzcan en iPhone

## Cómo correrlo

Requiere Node.js 20 o más reciente.

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión final en dist/
npm run preview  # revisa la versión final localmente
```

## Cómo publicar

La página se publica en Cloudflare Workers como sitio estático (configuración en [`wrangler.jsonc`](wrangler.jsonc)).

```bash
npx wrangler login   # solo la primera vez: autoriza tu cuenta de Cloudflare
npm run deploy       # compila y publica
```

## Videos y subtítulos

Los videos, portadas y subtítulos **no están en este repositorio** (son de la empresa). Para publicar, deben existir localmente en:

```
public/media/video-1.mp4, video-2.mp4          videos (H.264 + AAC, menos de 25 MB cada uno)
public/media/video-1.jpg, video-2.jpg          portadas
public/media/video-1-previa.mp4, ...           vistas previas en silencio (6 s)
public/subtitulos/video-1.vtt, video-2.vtt     subtítulos en español
```

Comandos de ffmpeg usados (Cloudflare acepta archivos de hasta 25 MB):

```bash
# Video comprimido y compatible con todos los navegadores
ffmpeg -i original.mp4 -c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -crf 22 \
  -maxrate 3600k -bufsize 7200k -c:a aac -b:a 128k -movflags +faststart public/media/video-2.mp4
# Portada
ffmpeg -ss 9 -i original.mp4 -frames:v 1 -q:v 3 public/media/video-2.jpg
# Vista previa en silencio
ffmpeg -ss 27 -t 6 -i original.mp4 -an -vf "scale=640:-2,fps=24" -c:v libx264 -crf 28 \
  -pix_fmt yuv420p -movflags +faststart public/media/video-2-previa.mp4
```

Los subtítulos se generaron con [faster-whisper](https://github.com/SYSTRAN/faster-whisper) (modelo `large-v3-turbo`) y se corrigieron a mano.

## Cómo cambiar el contenido

Todo el texto vive en un solo archivo: títulos, descripciones, pasos de cada video, equipo y datos del footer. No hace falta tocar los componentes.

- [`src/content.example.js`](src/content.example.js): contenido **de ejemplo**, el único que está en este repositorio.
- `src/content.private.js`: contenido **real** (nombres, correos y textos de la empresa). No se sube a GitHub. Si existe, la página lo usa automáticamente; si no, usa el de ejemplo.

Para crear el contenido real, copia `src/content.example.js` como `src/content.private.js` y reemplaza los textos.

Para cada video se llenan estos campos:

| Campo | Qué es |
|---|---|
| `src` | Dirección del MP4 en Cloudflare R2 |
| `poster` | Imagen que se ve antes de reproducir (opcional) |
| `preview` | Clip corto en silencio para la vista previa de la cortina (opcional) |
| `subtitulos` | Archivo `.vtt` dentro de `public/subtitulos/` |
| `duracion` | Texto como `6:30` |
| `pasos` | Lista de `{ tiempo, titulo }`, con el tiempo en segundos |

## Estructura

```
src/
  content.js          Todo el texto de la página
  App.jsx             Cabina, páginas, transiciones y footer
  components/         Cabina (barra lateral), Bahia (cortina), Reproductor, Cargando, Chasis (footer)...
  pages/              Inicio, PaginaVideo, NoEncontrada
  styles/global.css   Variables de color, tipografía y estructura
public/
  _headers            Encabezados de Cloudflare (no indexar)
  robots.txt          Evita que aparezca en buscadores
```

## Créditos

- Logotipos de Coca-Cola y Arca Continental tomados de Wikimedia Commons; son marcas de sus respectivos dueños y se usan solo para este proyecto interno.
- Proyecto de prácticas profesionales. Por acuerdo con la empresa, este repositorio no incluye datos personales, información interna ni los videos.
