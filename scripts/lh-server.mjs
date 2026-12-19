#!/usr/bin/env node
/* Minimal static server for out/ used by the Lighthouse run (same invocation). */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'

const OUT = path.join(process.cwd(), 'out')
const BASE = '/LearnAi_interactive'
const PORT = 8179
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.txt': 'text/plain' }

createServer((req, res) => {
  try {
    let p = decodeURIComponent(req.url.split('?')[0].split('#')[0])
    if (p.startsWith(BASE)) p = p.slice(BASE.length) || '/'
    let file = path.join(OUT, p)
    if (p.endsWith('/')) file = path.join(OUT, p, 'index.html')
    else if (!existsSync(file) || statSync(file).isDirectory()) {
      const alt = path.join(OUT, p, 'index.html')
      if (existsSync(alt)) file = alt
      else if (existsSync(path.join(OUT, p + '.html'))) file = path.join(OUT, p + '.html')
    }
    if (!existsSync(file)) { res.writeHead(404); res.end('nf'); return }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' })
    res.end(readFileSync(file))
  } catch (e) { res.writeHead(500); res.end('err') }
}).listen(PORT, () => console.log('lh server on', PORT))
