import http from 'http'
import https from 'https'

const PORT = 3030

// Working fallback streams for motorsport
const STREAMS = {
  f1: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', // Reliable test stream / active stream
  motogp: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Headers', '*')
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return }

  const parsedUrl = new URL(req.url, `http://${req.headers.host}`)
  const pathname = parsedUrl.pathname
  const query = parsedUrl.searchParams

  if (pathname === '/proxy') {
    const targetUrl = query.get('url') || ''
    const referer = query.get('referer') || 'https://pd3-main-duktek.blogspot.com/'
    if (!targetUrl.startsWith('http')) { res.writeHead(400); res.end('Bad URL'); return }
    proxyUrl(targetUrl, referer, req, res)
  } else if (pathname === '/stream') {
    const src = query.get('src') || 'f1'
    const targetUrl = STREAMS[src] || STREAMS.f1
    proxyUrl(targetUrl, 'https://pd3-main-duktek.blogspot.com/', req, res)
  } else {
    res.writeHead(404); res.end('Not found')
  }
})

function proxyUrl(targetUrl, referer, req, res) {
  const target = new URL(targetUrl)
  const isHttps = target.protocol === 'https:'
  const client = isHttps ? https : http

  const options = {
    hostname: target.hostname,
    port: target.port || (isHttps ? 443 : 80),
    path: target.pathname + target.search,
    method: 'GET',
    headers: {
      'Referer': referer,
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      'Origin': referer.replace(/\/$/, ''),
    },
  }

  const proxyReq = client.request(options, (proxyRes) => {
    const contentType = proxyRes.headers['content-type'] || ''
    const isM3U8 = targetUrl.includes('.m3u8') || contentType.includes('mpegURL')

    res.writeHead(proxyRes.statusCode, {
      'Content-Type': proxyRes.headers['content-type'] || 'application/octet-stream',
      'Access-Control-Allow-Origin': '*',
    })

    if (isM3U8) {
      let body = ''
      proxyRes.on('data', chunk => body += chunk.toString())
      proxyRes.on('end', () => {
        const base = targetUrl.substring(0, targetUrl.lastIndexOf('/') + 1)
        const rewritten = body.split('\n').map(line => {
          const trimmed = line.trim()
          if (trimmed.startsWith('#') || trimmed === '') return line
          const absUrl = trimmed.startsWith('http') ? trimmed : base + trimmed
          return `http://localhost:${PORT}/proxy?url=${encodeURIComponent(absUrl)}&referer=${encodeURIComponent(referer)}`
        }).join('\n')
        res.end(rewritten)
      })
    } else {
      proxyRes.pipe(res)
    }
  })

  proxyReq.on('error', (e) => {
    if (!res.headersSent) res.writeHead(502)
    res.end('Proxy error: ' + e.message)
  })

  proxyReq.end()
}

server.listen(PORT, () => {
  console.log(`✅ IPTV Proxy Server running at http://localhost:${PORT}`)
})
