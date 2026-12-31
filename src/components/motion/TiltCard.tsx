'use client'

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

export function TiltCard({ children, className, maxTilt = 5 }: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 24, mass: 0.4 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 24, mass: 0.4 })
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(50)
  const glowOpacity = useSpring(useMotionValue(0), { stiffness: 200, damping: 28 })
  const glowBackground = useMotionTemplate`radial-gradient(340px circle at ${glowX}px ${glowY}px, rgba(255, 183, 197, 0.16), transparent 68%)`

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const percentX = x / bounds.width
    const percentY = y / bounds.height

    rotateY.set((percentX - 0.5) * maxTilt * 2)
    rotateX.set((0.5 - percentY) * maxTilt * 2)
    glowX.set(x)
    glowY.set(y)
    glowOpacity.set(1)
  }

  function handlePointerLeave() {
    rotateX.set(0)
    rotateY.set(0)
    glowOpacity.set(0)
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn('group relative [transform-style:preserve-3d]', className)}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={{ z: 8 }}
      transition={{ duration: 0.2 }}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[1.25rem] mix-blend-screen"
        style={{ background: glowBackground, opacity: glowOpacity }}
      />
      {children}
    </motion.div>
  )
}
