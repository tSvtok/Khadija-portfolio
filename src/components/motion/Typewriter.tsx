'use client'

import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface TypewriterProps {
  text: string
  className?: string
  speed?: number
  startDelay?: number
}

export function Typewriter({ text, className, speed = 55, startDelay = 350 }: TypewriterProps) {
  const prefersReducedMotion = useReducedMotion()
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) return

    let index = 0
    let intervalId: number | undefined

    const startId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1
        setVisibleCount(Math.min(index, text.length))
        if (index >= text.length && intervalId !== undefined) {
          window.clearInterval(intervalId)
        }
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(startId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
  }, [prefersReducedMotion, speed, startDelay, text])

  const displayedCount = prefersReducedMotion ? text.length : visibleCount
  const isComplete = displayedCount >= text.length

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span className="grid" aria-hidden="true">
        <span className="invisible col-start-1 row-start-1">{text}</span>
        <span className="col-start-1 row-start-1">
          {text.slice(0, displayedCount)}
          <span className={isComplete ? 'typing-caret opacity-0' : 'typing-caret'} />
        </span>
      </span>
    </span>
  )
}
