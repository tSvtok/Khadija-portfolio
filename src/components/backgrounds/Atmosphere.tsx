'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { MatrixRain } from '@/components/backgrounds/MatrixRain'
import { StaticPetals } from '@/components/backgrounds/StaticPetals'

// Les pétales 3D ne sont jamais rendus côté serveur.
const PetalField = dynamic(() => import('@/components/three/PetalField'), {
  ssr: false,
  loading: () => null,
})

let webglCache: boolean | null = null

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ??
      (canvas.getContext('webgl') as WebGLRenderingContext | null)

    if (!gl) return false

    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

function getWebGLSnapshot(): boolean {
  if (webglCache === null) webglCache = detectWebGL()
  return webglCache
}

function subscribeNoop(): () => void {
  return () => {}
}

function subscribeReducedMotion(onChange: () => void): () => void {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)')
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getReducedMotionServerSnapshot(): boolean {
  return false
}

function getWebGLServerSnapshot(): boolean {
  return false
}

/**
 * Calque d’ambiance derrière le contenu :
 * - pluie Matrix en canvas 2D ;
 * - voile sombre pour garder le texte lisible ;
 * - pétales 3D (ou fallback SVG sans WebGL / avec mouvement réduit).
 */
export function Atmosphere() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  )
  const hasWebGL = useSyncExternalStore(subscribeNoop, getWebGLSnapshot, getWebGLServerSnapshot)
  const [show3D, setShow3D] = useState(false)

  useEffect(() => {
    if (reducedMotion || !hasWebGL || show3D) return

    let started = false
    const start = () => {
      if (started) return
      started = true
      setShow3D(true)
    }

    // Laisse le premier rendu se terminer avant de charger le chunk Three.js.
    const timer = window.setTimeout(start, 1500)
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll', 'touchstart']

    events.forEach((eventName) => {
      window.addEventListener(eventName, start, { once: true, passive: true })
    })

    return () => {
      window.clearTimeout(timer)
      events.forEach((eventName) => window.removeEventListener(eventName, start))
    }
  }, [hasWebGL, reducedMotion, show3D])

  const showWebGLPetals = hasWebGL && !reducedMotion && show3D

  return (
    <>
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night atmosphere-matrix"
      >
        <MatrixRain />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 72% 0%, rgba(193,18,31,0.18), transparent 65%), radial-gradient(ellipse 60% 50% at 5% 95%, rgba(122,12,20,0.16), transparent 70%)',
          }}
        />
        <div className="absolute inset-0 bg-night/55" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(245,240,240,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,240,0.9) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-[2] overflow-hidden atmosphere-petals"
      >
        {showWebGLPetals ? (
          <div className="absolute inset-0 opacity-90">
            <PetalField />
          </div>
        ) : (
          <StaticPetals animated={!reducedMotion} />
        )}
      </div>
    </>
  )
}
