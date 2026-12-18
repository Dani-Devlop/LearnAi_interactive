export const PYODIDE_VERSION = '0.26.2'
export const CDN = 'https://cdn.jsdelivr.net/pyodide/v' + PYODIDE_VERSION + '/full/'

const PKG_MAP = [
  ['numpy', /(^|\s)(import\s+numpy|from\s+numpy)/],
  ['pandas', /(^|\s)(import\s+pandas|from\s+pandas)/],
  ['matplotlib', /(^|\s)(import\s+matplotlib|from\s+matplotlib)/],
  ['scipy', /(^|\s)(import\s+scipy|from\s+scipy)/],
  ['sklearn', /(^|\s)(import\s+sklearn|from\s+sklearn)/]
]

const BOOTSTRAP = `
def install_mpl_patch():
    import io, base64
    import matplotlib
    matplotlib.use('AGG')
    import matplotlib.pyplot as plt
    def _patched_show(*args, **kwargs):
        for n in plt.get_fignums():
            fig = plt.figure(n)
            buf = io.BytesIO()
            fig.savefig(buf, format='png', dpi=110, bbox_inches='tight')
            print('__PLOT__' + base64.b64encode(buf.getvalue()).decode('ascii'))
            plt.close(fig)
    plt.show = _patched_show
`

let pyodidePromise = null
const loadedPkgs = new Set()

function injectScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = src
    s.onload = resolve
    s.onerror = () => reject(new Error('Failed to load pyodide.js'))
    document.head.appendChild(s)
  })
}

export function pyodideStatus() {
  return pyodidePromise ? 'ready-or-loading' : 'idle'
}

export function getPyodide(onStatus) {
  if (typeof window === 'undefined') return Promise.reject(new Error('browser only'))
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      onStatus && onStatus('boot')
      await injectScript(CDN + 'pyodide.js')
      onStatus && onStatus('init')
      const py = await window.loadPyodide({ indexURL: CDN })
      await py.runPythonAsync(BOOTSTRAP)
      onStatus && onStatus('ready')
      return py
    })().catch((e) => {
      pyodidePromise = null
      throw e
    })
  }
  return pyodidePromise
}

export async function warmPackages(pkgs, onStatus) {
  const py = await getPyodide(onStatus)
  const missing = pkgs.filter((p) => !loadedPkgs.has(p))
  if (missing.length) {
    onStatus && onStatus('packages:' + missing.join(','))
    await py.loadPackage(missing)
    missing.forEach((p) => loadedPkgs.add(p))
    onStatus && onStatus('ready')
  }
  return py
}

export async function runPython(code, opts = {}) {
  const { onStdout, onStderr, onStatus } = opts
  const py = await getPyodide(onStatus)
  const needs = []
  for (const [pkg, re] of PKG_MAP) if (re.test(code) && !loadedPkgs.has(pkg)) needs.push(pkg)
  if (needs.length) {
    onStatus && onStatus('packages:' + needs.join(','))
    await py.loadPackage(needs)
    needs.forEach((p) => loadedPkgs.add(p))
    onStatus && onStatus('ready')
  }
  if (loadedPkgs.has('matplotlib')) {
    try {
      await py.runPythonAsync('install_mpl_patch()')
    } catch {}
  }
  const out = []
  try {
    py.setStdout({ batched: (s) => { out.push(s); onStdout && onStdout(s) } })
    py.setStderr({ batched: (s) => onStderr && onStderr(s) })
  } catch {}
  try {
    await py.runPythonAsync(code)
    return { ok: true, output: out.join('\n') }
  } catch (e) {
    const msg = String((e && e.message) || e)
    return { ok: false, output: out.join('\n'), error: msg }
  }
}

export function splitOutput(output) {
  if (!output) return []
  const parts = []
  const chunks = String(output).split('__PLOT__')
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i]
    if (i === 0) {
      if (c.trim()) parts.push({ type: 'text', text: c })
      continue
    }
    const nl = c.indexOf('\n')
    let b64 = c
    let rest = ''
    if (nl >= 0) {
      b64 = c.slice(0, nl)
      rest = c.slice(nl)
    }
    b64 = b64.trim()
    if (b64) parts.push({ type: 'plot', data: 'data:image/png;base64,' + b64 })
    if (rest && rest.trim()) parts.push({ type: 'text', text: rest })
  }
  return parts
}

export function normalizeOutput(s) {
  return String(s || '')
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '')
    .trim()
}
