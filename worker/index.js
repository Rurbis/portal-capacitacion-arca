// Worker de Cloudflare: sirve los videos de /media/* con soporte de rangos (HTTP 206).
// Los iPhone (Safari) solo reproducen un MP4 si el servidor entrega pedazos del archivo
// cuando el navegador los pide con el encabezado "Range". El resto del sitio lo sirve
// Cloudflare directamente desde dist/ (ver wrangler.jsonc).

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname.startsWith('/media/') && (request.method === 'GET' || request.method === 'HEAD')) {
      return servirConRango(request, env)
    }
    return env.ASSETS.fetch(request)
  },
}

async function servirConRango(request, env) {
  // Se pide el archivo completo al almacén de archivos estáticos
  const original = await env.ASSETS.fetch(new Request(request.url, { method: 'GET' }))
  if (!original.ok || !original.body) return original

  const headers = new Headers(original.headers)
  headers.set('Accept-Ranges', 'bytes')
  headers.delete('Content-Encoding')

  let cuerpo = original.body
  let total = Number(original.headers.get('Content-Length'))
  if (!Number.isFinite(total) || total <= 0) {
    const datos = await original.arrayBuffer()
    total = datos.byteLength
    cuerpo = new Blob([datos]).stream()
  }

  const rango = request.headers.get('Range')
  if (!rango) {
    headers.set('Content-Length', String(total))
    return new Response(request.method === 'HEAD' ? null : cuerpo, { status: 200, headers })
  }

  const limites = interpretarRango(rango, total)
  if (!limites) {
    await cuerpo.cancel()
    headers.set('Content-Range', `bytes */${total}`)
    headers.delete('Content-Length')
    return new Response(null, { status: 416, headers })
  }

  const [inicio, fin] = limites
  const largo = fin - inicio + 1
  headers.set('Content-Range', `bytes ${inicio}-${fin}/${total}`)
  headers.set('Content-Length', String(largo))

  if (request.method === 'HEAD') {
    await cuerpo.cancel()
    return new Response(null, { status: 206, headers })
  }
  return new Response(recortar(cuerpo, inicio, largo), { status: 206, headers })
}

// Acepta "bytes=inicio-fin", "bytes=inicio-" y "bytes=-ultimos". Solo un rango.
function interpretarRango(valor, total) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(valor.trim())
  if (!m || (m[1] === '' && m[2] === '')) return null
  let inicio
  let fin
  if (m[1] === '') {
    const ultimos = Number(m[2])
    if (ultimos === 0) return null
    inicio = Math.max(total - ultimos, 0)
    fin = total - 1
  } else {
    inicio = Number(m[1])
    fin = m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1)
  }
  if (inicio >= total || fin < inicio) return null
  return [inicio, fin]
}

// Deja pasar solo los bytes [inicio, inicio + largo) de un stream
function recortar(stream, inicio, largo) {
  const lector = stream.getReader()
  let saltar = inicio
  let faltan = largo
  return new ReadableStream({
    async pull(controlador) {
      while (true) {
        const { done, value } = await lector.read()
        if (done) {
          controlador.close()
          return
        }
        let trozo = value
        if (saltar > 0) {
          if (trozo.byteLength <= saltar) {
            saltar -= trozo.byteLength
            continue
          }
          trozo = trozo.subarray(saltar)
          saltar = 0
        }
        if (trozo.byteLength >= faltan) {
          controlador.enqueue(trozo.subarray(0, faltan))
          faltan = 0
          controlador.close()
          await lector.cancel()
          return
        }
        faltan -= trozo.byteLength
        controlador.enqueue(trozo)
        return
      }
    },
    cancel() {
      return lector.cancel()
    },
  })
}
