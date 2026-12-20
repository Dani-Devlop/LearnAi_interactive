#!/usr/bin/env node
/**
 * v6 quality bar: curl-style 200 check for the 15 standard routes, served
 * statically from out/ (no external tools needed).
 * Usage: node scripts/curl-routes.mjs            -> local out/ check
 *        node scripts/curl-routes.mjs <base-url> -> live check (e.g. Pages URL)
 */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(root, 'out')
const BASE = '/LearnAi_interactive'

const ROUTES = [
  '',
  'learn/',
  'learn/python-basics/',
  'learn/numpy/',
  'learn/pandas/',
  'learn/matplotlib/',
  'lesson/python-01-variables/',
  'playground/',
  'animations/',
  'projects/',
  'challenges/',
  'dashboard/',
  'glossary/',
  'settings/',
  'onboarding/'
]

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json'
}

const target = process.argv[2] || null

function serveOnce(port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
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
        if (!existsSync(file)) {
          res.writeHead(404)
          res.end()
          return
        }
        res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' })
        res.end(readFileSync(file))
      } catch {
        res.writeHead(500)
        res.end()
      }
    })
    server.listen(port, () => resolve(server))
  })
}

async function main() {
  let base = target
  let server = null
  if (!base) {
    if (!existsSync(path.join(OUT, 'index.html'))) {
      console.error('FATAL: run npm run build first (out/ missing)')
      process.exit(1)
    }
    const port = 8185
    server = await serveOnce(port)
    base = 'http://127.0.0.1:' + port + BASE + '/'
  }

  let ok = 0
  const failures = []
  for (const r of ROUTES) {
    const url = base + r
    try {
      const res = await fetch(url)
      if (res.status === 200) ok++
      else failures.push(res.status + ' /' + r)
    } catch (e) {
      failures.push('ERR /' + r + ' ' + e.message)
    }
  }
  for (const f of failures) console.log('FAIL ' + f)
  console.log('ROUTES: ' + ok + '/15 return 200' + (failures.length ? ' — FAILURES ABOVE' : ''))
  if (server) server.close()
  process.exit(failures.length ? 1 : 0)
}

main()
