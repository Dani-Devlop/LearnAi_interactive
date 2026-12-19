'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * 3D hero (v1.1):
 * - probes WebGL support BEFORE constructing the renderer, so GPU-less
 *   environments never log three.js console errors and never break hydration
 * - defers scene init ~900ms so the lazy three.js chunk cannot become the
 *   LCP element on slow connections (text content paints first)
 * - renders a single static frame when the user prefers reduced motion
 */
export default function Hero3D() {
  const ref = useRef(null)
  const disposeRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // WebGL probe (no console noise — three.js never gets a chance to log)
    const probe = document.createElement('canvas')
    const gl = probe.getContext('webgl2') || probe.getContext('webgl')
    if (!gl) {
      setFailed(true)
      return
    }

    let cancelled = false
    let cleanup = null

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const init = () => {
      if (cancelled) return
      const width = el.clientWidth || window.innerWidth
      const height = el.clientHeight || 600

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100)
      camera.position.z = 4.2

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(width, height)
      el.appendChild(renderer.domElement)

      const group = new THREE.Group()
      scene.add(group)

      const ico = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.35, 1),
        new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.85 })
      )
      group.add(ico)

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.62, 2),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.35 })
      )
      group.add(core)

      const N = 1100
      const pos = new Float32Array(N * 3)
      const col = new Float32Array(N * 3)
      const c1 = new THREE.Color(0x8b5cf6)
      const c2 = new THREE.Color(0x22d3ee)
      for (let i = 0; i < N; i++) {
        const r = 2.1 + Math.random() * 1.6
        const th = Math.random() * Math.PI * 2
        const ph = Math.acos(2 * Math.random() - 1)
        pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
        pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
        pos[i * 3 + 2] = r * Math.cos(ph)
        const mix = c1.clone().lerp(c2, Math.random())
        col[i * 3] = mix.r
        col[i * 3 + 1] = mix.g
        col[i * 3 + 2] = mix.b
      }
      const pg = new THREE.BufferGeometry()
      pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      pg.setAttribute('color', new THREE.BufferAttribute(col, 3))
      const stars = new THREE.Points(
        pg,
        new THREE.PointsMaterial({ size: 0.03, vertexColors: true, transparent: true, opacity: 0.9 })
      )
      group.add(stars)

      let mx = 0
      let my = 0
      const onMove = (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2
        my = (e.clientY / window.innerHeight - 0.5) * 2
      }
      window.addEventListener('mousemove', onMove)

      const onResize = () => {
        const w = el.clientWidth || window.innerWidth
        const h = el.clientHeight || 600
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize)

      let raf = null
      let alive = true
      const tick = () => {
        if (!alive) return
        group.rotation.y += 0.0022
        group.rotation.x = my * 0.15
        group.rotation.z = mx * 0.06
        camera.position.x += (mx * 0.5 - camera.position.x) * 0.04
        camera.position.y += (-my * 0.4 - camera.position.y) * 0.04
        camera.lookAt(0, 0, 0)
        core.rotation.x -= 0.005
        renderer.render(scene, camera)
        raf = requestAnimationFrame(tick)
      }
      if (reduced) {
        group.rotation.y = 0.7
        renderer.render(scene, camera) // one static frame, no loop
      } else {
        tick()
      }

      cleanup = () => {
        alive = false
        if (raf) cancelAnimationFrame(raf)
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('resize', onResize)
        scene.traverse((o) => {
          if (o.geometry) o.geometry.dispose()
          if (o.material) o.material.dispose()
        })
        renderer.dispose()
        if (renderer.domElement && renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
      }
    }

    // defer so first paint (text) wins the LCP slot
    const t = setTimeout(init, 900)

    return () => {
      cancelled = true
      clearTimeout(t)
      if (cleanup) cleanup()
    }
  }, [])

  if (failed) return null
  return <div ref={ref} className="hero-canvas" aria-hidden="true" />
}
