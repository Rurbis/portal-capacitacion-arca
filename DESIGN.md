---
name: Capacitación en video · Arca Continental
description: Página interna de capacitación con el mundo visual de un camión de reparto Coca-Cola.
colors:
  rojo-cabina: "#e4000f"
  rojo-cabina-claro: "#ec0a16"
  rojo-cabina-oscuro: "#9e0009"
  rojo-tinta: "#b0000b"
  rojo-velo: "#fff0f0"
  rojo-barra-movil: "#b8000b"
  blanco-caja: "#ffffff"
  aluminio: "#f1f2f4"
  aluminio-linea: "#cdd1d6"
  aluminio-sombra: "#b9bec4"
  aluminio-asa: "#9aa0a7"
  interior-bahia: "#121212"
  tinta: "#141414"
  tinta-secundaria: "#4a4d52"
  chasis-texto: "#c9ccd1"
  chasis-texto-secundario: "#a9adb3"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 1.35rem + 3.4vw, 4.25rem)"
    fontWeight: 640
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 90"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 1.2rem + 1.2vw, 2.25rem)"
    fontWeight: 630
    lineHeight: 1.1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 92"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 630
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "'tnum' 1"
rounded:
  lamina: "3px"
  placa: "6px"
  pestana: "10px"
  pastilla: "999px"
spacing:
  margen: "clamp(1.25rem, 4vw, 4rem)"
  nervadura: "1.125rem"
  seccion: "clamp(4.5rem, 9vw, 7.5rem)"
  caja: "1rem"
components:
  pestana:
    textColor: "{colors.blanco-caja}"
    typography: "{typography.title}"
    rounded: "{rounded.pestana}"
    padding: "0 1rem"
    height: "3.375rem"
  boton-reproducir:
    backgroundColor: "{colors.rojo-cabina}"
    textColor: "{colors.blanco-caja}"
    rounded: "{rounded.pastilla}"
    size: "4.25rem"
  ficha:
    backgroundColor: "{colors.blanco-caja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.placa}"
    padding: "0.375rem 1.5rem"
  siguiente:
    backgroundColor: "{colors.aluminio}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.placa}"
    padding: "1.25rem 1.5rem"
  siguiente-hover:
    backgroundColor: "{colors.blanco-caja}"
---

# Design System: Capacitación en video · Arca Continental

## Overview

**Creative North Star: "El camión de reparto"**

La página es el costado de un camión de reparto de Arca Continental. La cabina roja es la barra lateral: ahí van los logos y la navegación. El resto es la caja blanca de aluminio, donde cada video espera detrás de una cortina enrollable. Una sola cinta roja, delgada, cruza las cortinas como la rotulación del camión. Es la cara de trabajo de la marca, no la de una campaña: rótulos, cortinas, manijas y chasis, sin botellas sonrientes ni lemas.

La densidad es baja y ordenada. El rojo se concentra en la cabina y en las acciones; el contenido vive sobre blanco y aluminio con líneas de 1 px. El movimiento es físico y amortiguado: cortinas que se asoman y suben con resorte, burbujas que suben despacio en la cabina y una cinta que se dibuja al entrar. Lo que el usuario descartó: demasiado rojo y trazos gruesos ("tosco"), cualquier cosa que parezca anuncio, plantilla, infantil o aburrida.

**Key Characteristics:**
- Rojo solo en la cabina, la cinta, los botones de reproducir y los estados activos (cerca de una cuarta parte de la pantalla).
- Aluminio con nervaduras de 1 px cada 1.125rem como material de las cortinas.
- Una sola familia tipográfica variable (Archivo), semicondensada en títulos.
- Movimiento con resortes, nunca de golpe; todo respeta "reducir movimiento".

## Colors

Rojo de cabina contra blanco y aluminio, con negro de chasis para cerrar.

### Primary
- **Rojo cabina** (#e4000f): barra lateral, botones de reproducir, la cinta, la línea de ruta y los aros de los pasos. Blanco sobre este rojo da 4.9:1.
- **Rojo cabina claro / oscuro** (#ec0a16 → #9e0009): degradado de la cabina y de la pantalla de carga, del brillo superior a la sombra inferior.
- **Rojo tinta** (#b0000b): rojo para texto sobre blanco o aluminio (tiempos activos, estado "Visto", flechas). Nunca uses el rojo cabina para texto chico sobre claro.
- **Rojo velo** (#fff0f0): fondo del paso activo en la lista de pasos.
- **Rojo barra móvil** (#b8000b): fondo de la barra de pestañas fija en celular, más oscuro para que el texto blanco pase AA a 16px.

### Neutral
- **Blanco caja** (#ffffff): fondo de toda la página.
- **Aluminio** (#f1f2f4): cortinas, enlace de siguiente video, hover de los pasos.
- **Línea de aluminio** (#cdd1d6): nervaduras, bordes de 1 px, separadores.
- **Sombra de aluminio** (#b9bec4) y **asa** (#9aa0a7): borde inferior de la cortina y manija.
- **Interior de bahía** (#121212): lo que hay detrás de la cortina; fondo del reproductor.
- **Tinta** (#141414): texto principal, chasis (footer) y franja negra bajo la caja.
- **Tinta secundaria** (#4a4d52): textos de apoyo, etiquetas de fichas, metadatos.
- **Texto de chasis** (#c9ccd1 / #a9adb3): texto del footer sobre negro.

### Named Rules
**La regla de la cabina.** El rojo pinta superficies solo en la cabina y la pantalla de carga. En la caja aparece únicamente como cinta, botón o señal de estado.

**La regla del rojo tinta.** Texto rojo sobre claro siempre en #b0000b, nunca en el rojo de la cabina.

## Typography

**Display Font:** Archivo Variable (respaldo: system-ui, sans-serif), autoalojada con @fontsource-variable.

**Character:** Una grotesca de trabajo con eje de ancho. Semicondensada y pesada en títulos, como la rotulación de una flotilla; normal y tranquila en el texto corrido.

### Hierarchy
- **Display** (640, clamp(2.375rem → 4.25rem), 1.02, -0.035em, ancho 90%): título de portada; máximo 17ch.
- **Headline** (630, clamp(1.625rem → 2.25rem), 1.1, -0.03em): títulos de sección.
- **Bahía** (620, clamp(1.875rem → 2.625rem), 1, -0.03em, ancho 88%): "Video 1 / Video 2" sobre la cortina.
- **Title** (630, 1.375rem, 1.2): subtítulos del pie de video; pestañas de la cabina en 1.375rem / 540.
- **Body** (400, 1.0625rem, 1.65): texto corrido, máximo 62ch.
- **Label** (400, 0.9375rem, números tabulares): etiquetas de fichas, tiempos, metadatos.

### Named Rules
**La regla sin etiquetas.** Nunca pongas una etiqueta pequeña (número, categoría, "Siguiente") encima de un título. El título habla solo.

## Layout

Escritorio: cabina fija a la izquierda de 16.5rem y la caja a la derecha con margen lateral fluido (clamp(1.25rem, 4vw, 4rem)). La portada pone el título, la introducción y la caja del camión dentro de la primera pantalla. La caja tiene dos bahías lado a lado y su alto se ajusta a la ventana (clamp(22rem, 100vh − 24.5rem, 36rem)). Las secciones se separan con clamp(4.5rem, 9vw, 7.5rem) y alternan texto con fichas a dos columnas.

Por debajo de 56.25em la cabina se convierte en una barra roja con logos y una fila de tres pestañas fija arriba. Las bahías se apilan, la ruta se vuelve vertical y las columnas pasan a una sola. Desde 100em el tamaño raíz crece (hasta ~30px) para leerse en TV.

## Elevation & Depth

Plano por defecto. La profundidad viene del material: la sombra bajo la cortina cuando se levanta (degradado de rgb(0 0 0 / 0.45) a transparente sobre el interior) y sombras neutras y suaves en los botones redondos.

### Shadow Vocabulary
- **Botón de bahía** (`box-shadow: 0 6px 14px rgb(0 0 0 / 0.2)`; al pasar el cursor `0 10px 20px rgb(0 0 0 / 0.24)`).
- **Botón grande del reproductor** (`box-shadow: 0 10px 24px rgb(0 0 0 / 0.35)`).
- **Barra de pestañas móvil** (`box-shadow: 0 6px 14px rgb(0 0 0 / 0.14)`).
- **Pantalla de carga al salir** (`box-shadow: 0 18px 40px rgb(0 0 0 / 0.28)`).

### Named Rules
**La regla sin brillo.** Ninguna sombra de color ni halo sin desplazamiento. Las sombras son neutras y tienen dirección.

## Shapes

Lámina recta: las bahías y el reproductor tienen esquinas de 3px. Las placas (fichas, marco del reproductor, enlace siguiente) usan 6px. La caja del camión tiene 4px salvo la esquina superior derecha (14px). Los círculos completos quedan para lo que se presiona (reproducir) o lo que marca una parada (pasos, iniciales). Los bordes son de 1px; la ficha de la portada usa borde de tinta, como una calcomanía de puerta.

## Components

### Bahía (componente insignia)
- **Forma:** interior oscuro (#121212) con una cortina de aluminio encima, nervaduras de 1px cada 1.125rem.
- **Contenido:** la calcomanía va abajo a la izquierda ("Video 1", título, duración · pasos); el botón rojo de reproducir va abajo a la derecha; la manija va al centro abajo. La cinta cruza a 24% de alto; en escritorio cada bahía dibuja su mitad de una sola curva.
- **Estados:** al pasar el cursor o con el foco, la cortina sube 19% con resorte (rigidez 240, amortiguación 26) y deja ver el póster o la vista previa en silencio. Al hacer clic sube toda (0.55s) y luego navega. Un video visto lleva el sello "Visto" girado −6°.

### Navegación (cabina)
- **Estilo:** pestañas blancas de 1.375rem / 540 con ícono de trazo 1.75. La activa lleva una pastilla blanca al 16% que se desliza entre pestañas (layoutId, resorte 420/36). Hover al 8%. Una palomita marca los videos vistos.
- **Móvil:** barra fija de tres pestañas iguales sobre #b8000b.

### Reproductor
- **Marco:** placa blanca con borde de aluminio, rollo de nervaduras planas arriba y video 16:9 dentro; ancho limitado para caber en la altura de la ventana.
- **Controles:** barra de avance roja sobre blanco translúcido, reproducir, volumen, tiempo tabular, velocidad (1×, 1.25×, 1.5×, 0.75×), subtítulos y pantalla completa. Se ocultan solos a los 2.6s mientras corre. Teclas: espacio/k, ←/→, f, m, c.
- **Entrada:** una cortina cubre el video y sube al abrir la página; sin video, se queda a medio subir con el aviso "Este video se agregará pronto".

### Fichas
- **Estilo:** filas de etiqueta (tinta secundaria) y valor (560) separadas por líneas de aluminio, dentro de una placa de 6px con borde.

### Pasos del proceso
- **Estilo:** filas con tiempo tabular y título; el paso que se está reproduciendo usa rojo velo y tiempo en rojo tinta. Cada fila salta al segundo exacto del video.

## Do's and Don'ts

### Do:
- **Do** mantener el rojo en la cabina, la cinta, los botones de reproducir y los estados activos (la regla de la cabina).
- **Do** dibujar el aluminio con líneas de 1px (#cdd1d6 sobre #f1f2f4) y nunca con biseles o degradados que imiten volumen.
- **Do** mover cortinas y pestañas con resortes y respetar `prefers-reduced-motion`.
- **Do** escribir todo el texto en `src/content.js`.

### Don't:
- **Don't** pintar fondos grandes de rojo fuera de la cabina; el usuario lo rechazó por ser "demasiado rojo".
- **Don't** usar trazos gruesos ni tipografía de cartel pesada (rechazado como "tosco").
- **Don't** poner etiquetas pequeñas o números encima de los títulos.
- **Don't** usar sombras de color ni halos.
- **Don't** convertir la página en anuncio: nada de lemas, botellas protagonistas ni gente sonriente de campaña.
