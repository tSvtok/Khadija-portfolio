'use client'

import { useEffect, useRef } from 'react'

const DIM_CRIMSON = 'rgba(193, 18, 31, 0.34)'
const HEAD_CRIMSON = 'rgba(255, 116, 132, 0.5)'
const STATIC_CRIMSON = 'rgba(193, 18, 31, 0.3)'
const STATIC_HEAD = 'rgba(255, 128, 143, 0.38)'
const FADE = 'rgba(10, 10, 15, 0.17)'

/**
 * Pluie binaire en canvas 2D.
 * - s’arrête quand l’onglet est caché ;
 * - dessine une image fixe si prefers-reduced-motion est actif ;
 * - limite la densité et le DPR sur mobile.
 */
export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvasElement = canvasRef.current
    if (!canvasElement) return

    const contextResult = canvasElement.getContext('2d', { alpha: true })
    if (!contextResult) return

    const canvas: HTMLCanvasElement = canvasElement
    const context: CanvasRenderingContext2D = contextResult

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    let width = 0
    let height = 0
    let fontSize = 16
    let step = 26
    let columns = 0
    let drops: number[] = []
    let speeds: number[] = []
    let rafId = 0
    let lastDraw = 0
    let resizeTimer: number | undefined
    let reduced = motionQuery.matches
    let running = !document.hidden

    function drawStatic() {
      context.clearRect(0, 0, width, height)
      context.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`
      context.textBaseline = 'top'

      const rows = Math.ceil(height / (fontSize + 5))

      for (let column = 0; column < columns; column += 1) {
        const x = column * step + 3

        for (let row = 0; row < rows; row += 1) {
          // Laisse des trous pour éviter un motif trop dense.
          if (Math.random() > 0.42) continue

          const glyph = Math.random() > 0.5 ? '1' : '0'
          const y = row * (fontSize + 5)
          context.fillStyle = row % 7 === 0 ? STATIC_HEAD : STATIC_CRIMSON
          context.fillText(glyph, x, y)
        }
      }
    }

    function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight

      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))

      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, height)

      const isMobile = width < 640
      fontSize = isMobile ? 18 : 16
      step = isMobile ? 36 : 26
      columns = Math.ceil(width / step) + 1

      drops = Array.from({ length: columns }, () => Math.random() * -32)
      speeds = Array.from({ length: columns }, () => 0.45 + Math.random() * 0.6)

      if (reduced) {
        drawStatic()
      }
    }

    function drawFrame(now: number) {
      rafId = 0
      if (reduced || !running) return

      rafId = window.requestAnimationFrame(drawFrame)

      // Environ 12 images par seconde : assez pour l’ambiance, léger pour le CPU.
      if (now - lastDraw < 72) return
      lastDraw = now

      context.fillStyle = FADE
      context.fillRect(0, 0, width, height)

      context.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`
      context.textBaseline = 'top'

      for (let column = 0; column < columns; column += 1) {
        const x = column * step + 3
        const currentDrop = drops[column] ?? 0
        const speed = speeds[column] ?? 0.6
        const y = currentDrop * fontSize

        // Tête plus claire, caractère précédent plus sombre.
        context.fillStyle = HEAD_CRIMSON
        context.fillText(Math.random() > 0.5 ? '1' : '0', x, y)

        context.fillStyle = DIM_CRIMSON
        context.fillText(Math.random() > 0.5 ? '1' : '0', x, y - fontSize)

        if (y > height + fontSize && Math.random() > 0.965) {
          drops[column] = -6 - Math.random() * 16
        } else {
          drops[column] = currentDrop + speed
        }
      }
    }

    function start() {
      if (rafId || reduced || !running) return
      rafId = window.requestAnimationFrame(drawFrame)
    }

    function stop() {
      if (!rafId) return
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }

    function handleVisibility() {
      running = !document.hidden
      if (running) {
        start()
      } else {
        stop()
      }
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      reduced = event.matches
      stop()
      if (reduced) {
        drawStatic()
      } else {
        setup()
        start()
      }
    }

    function handleResize() {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        stop()
        setup()
        start()
      }, 160)
    }

    setup()
    start()

    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', handleMotionChange)
    window.addEventListener('resize', handleResize)

    return () => {
      stop()
      window.clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', handleMotionChange)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.62]"
    />
  )
}
