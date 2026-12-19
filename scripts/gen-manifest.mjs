import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

/**
 * F-10: generate the list of all lesson routes for the Service Worker precache.
 * Runs on prebuild so sw.js can cache every lesson for offline use.
 */
const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(here, '..')

const { LESSONS } = await import(path.join(root, 'src/lib/content.js'))

const routes = LESSONS.map((l) => './lesson/' + l.id + '/')
routes.push('./404.html')

const out = path.join(root, 'public', 'lessons-manifest.json')
writeFileSync(out, JSON.stringify(routes, null, 0))
console.log('lessons-manifest.json written:', routes.length, 'routes')
