'use client'

import { AdaptiveDpr } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const DESKTOP_COUNT = 56
const MOBILE_COUNT = 22
const COLORS = ['#FFB7C5', '#FFD7DF', '#F58FA4', '#E85D75', '#FFC8D4'] as const
const FIELD = { x: 10, y: 6.4, zMin: -3, zMax: 2.4 }

interface PetalSeed {
  x: number
  y: number
  z: number
  fall: number
  sway: number
  swaySpeed: number
  phase: number
  spinX: number
  spinY: number
  spinZ: number
  scale: number
  depth: number
}

interface PetalState extends PetalSeed {
  currentX: number
  currentY: number
  angleX: number
  angleY: number
  angleZ: number
}

/** Générateur pseudo-aléatoire déterministe : mêmes pétales à chaque chargement. */
function createRandom(seed: number) {
  let value = seed >>> 0
  return () => {
    value += 0x6d2b79f5
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeSeeds(count: number): PetalSeed[] {
  const random = createRandom(0x5a4b17)

  return Array.from({ length: count }, () => {
    const depth = 0.55 + random() * 0.9
    return {
      x: (random() * 2 - 1) * FIELD.x,
      y: (random() * 2 - 1) * FIELD.y,
      z: FIELD.zMin + random() * (FIELD.zMax - FIELD.zMin),
      fall: 0.22 + random() * 0.5,
      sway: 0.16 + random() * 0.5,
      swaySpeed: 0.3 + random() * 0.55,
      phase: random() * Math.PI * 2,
      spinX: (random() - 0.5) * 0.9,
      spinY: (random() - 0.5) * 1.1,
      spinZ: (random() - 0.5) * 0.6,
      scale: (0.055 + random() * 0.11) * depth,
      depth,
    }
  })
}

function createPetalGeometry() {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0.38)
  shape.bezierCurveTo(0.12, 0.64, 0.44, 0.58, 0.47, 0.22)
  shape.bezierCurveTo(0.51, -0.18, 0.25, -0.52, 0, -0.62)
  shape.bezierCurveTo(-0.25, -0.52, -0.51, -0.18, -0.47, 0.22)
  shape.bezierCurveTo(-0.44, 0.58, -0.12, 0.64, 0, 0.38)

  const geometry = new THREE.ShapeGeometry(shape, 10)
  geometry.computeVertexNormals()
  return geometry
}

function PetalSystem({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const seeds = useMemo(() => makeSeeds(count), [count])
  const states = useMemo<PetalState[]>(
    () =>
      seeds.map((seed) => ({
        ...seed,
        currentX: seed.x,
        currentY: seed.y,
        angleX: seed.phase,
        angleY: seed.phase * 1.3,
        angleZ: seed.phase * 0.7,
      })),
    [seeds],
  )
  const geometry = useMemo(() => createPetalGeometry(), [])
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffffff',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.74,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  // Le canvas ignore les événements pointeur : on écoute la fenêtre.
  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const color = new THREE.Color()
    states.forEach((_, index) => {
      color.set(COLORS[index % COLORS.length] ?? '#FFB7C5')
      mesh.setColorAt(index, color)
    })

    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [states])

  useFrame((state, delta) => {
    const mesh = meshRef.current
    if (!mesh) return

    const dt = Math.min(delta, 0.05)
    const time = state.clock.elapsedTime
    const pointerX = pointer.current.x
    const pointerY = pointer.current.y

    states.forEach((petal, index) => {
      // Chute lente, vent latéral et léger balancement.
      petal.currentY -= petal.fall * dt
      petal.currentX += (0.07 + Math.sin(time * petal.swaySpeed + petal.phase) * petal.sway) * dt

      if (petal.currentY < -FIELD.y - 0.8) {
        petal.currentY = FIELD.y + 0.8
        petal.currentX = (Math.random() * 2 - 1) * FIELD.x
      }

      if (petal.currentX > FIELD.x + 1) {
        petal.currentX = -FIELD.x - 1
      } else if (petal.currentX < -FIELD.x - 1) {
        petal.currentX = FIELD.x + 1
      }

      petal.angleX += petal.spinX * dt
      petal.angleY += petal.spinY * dt
      petal.angleZ += petal.spinZ * dt

      // Réaction douce à la souris, plus forte pour les pétales proches.
      const offsetX = pointerX * 0.5 * petal.depth
      const offsetY = -pointerY * 0.3 * petal.depth

      dummy.position.set(petal.currentX + offsetX, petal.currentY + offsetY, petal.z)
      dummy.rotation.set(
        petal.angleX + pointerY * 0.16,
        petal.angleY + pointerX * 0.22,
        petal.angleZ + Math.sin(time * 0.6 + petal.phase) * 0.25,
      )
      dummy.scale.setScalar(petal.scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(index, dummy.matrix)
    })

    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, count]}
      frustumCulled={false}
      matrixAutoUpdate={false}
    />
  )
}

/**
 * Champ de pétales de sakura en instanciation Three.js.
 * Chargé uniquement côté client via next/dynamic (ssr: false).
 */
export default function PetalField() {
  const [isMobile, setIsMobile] = useState(false)
  const [active, setActive] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const updateMedia = () => setIsMobile(media.matches)
    const updateVisibility = () => setActive(!document.hidden)

    updateMedia()
    updateVisibility()

    media.addEventListener('change', updateMedia)
    document.addEventListener('visibilitychange', updateVisibility)

    return () => {
      media.removeEventListener('change', updateMedia)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 46, near: 0.1, far: 30 }}
        dpr={[1, isMobile ? 1.25 : 1.6]}
        frameloop={active ? 'always' : 'never'}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: 'low-power',
          preserveDrawingBuffer: false,
        }}
        style={{ pointerEvents: 'none', background: 'transparent' }}
      >
        <AdaptiveDpr pixelated />
        <PetalSystem count={isMobile ? MOBILE_COUNT : DESKTOP_COUNT} />
      </Canvas>
    </div>
  )
}
