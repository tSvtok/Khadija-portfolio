'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/data/projects'

export function ProjectsScrollShowcase() {
  const [centerIndex, setCenterIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 640 : false))
  const [isTouch] = useState(() => (typeof window !== 'undefined' ? ('ontouchstart' in window || navigator.maxTouchPoints > 0) : false))
  const [reduceMotion, setReduceMotion] = useState(() => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false))

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', onResize)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqHandler = (e: MediaQueryListEvent) => setReduceMotion(e.matches)
    mq.addEventListener('change', mqHandler)
    return () => {
      window.removeEventListener('resize', onResize)
      mq.removeEventListener('change', mqHandler)
    }
  }, [])

  const n = projects.length
  const prev = useCallback(() => setCenterIndex((i) => (i - 1 + n) % n), [n])
  const next = useCallback(() => setCenterIndex((i) => (i + 1) % n), [n])

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  // Swipe
  useEffect(() => {
    let startX = 0
    const onTouchStart = (e: TouchEvent) => { startX = e.touches[0]!.clientX }
    const onTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0]!.clientX - startX
      if (Math.abs(dx) > 40) {
        if (dx < 0) next()
        else prev()
      }
    }
    window.addEventListener('touchstart', onTouchStart)
    window.addEventListener('touchend', onTouchEnd)
    return () => {
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [prev, next])

  const cardW = isMobile ? 200 : 260

  return (
    <section
      id="projets"
      className="relative w-full overflow-hidden rounded-2xl"
      style={{
        minHeight: isMobile ? 420 : 520,
        background:
          'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(193,18,31,0.45) 0%, rgba(92,13,20,0.25) 40%, #0a0508 100%)',
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/55 pointer-events-none" />

      {/* Section header */}
      <div className="relative z-30 pt-6 text-center">
        <p className="kicker" style={{ color: 'rgba(240,220,196,0.8)' }}>02 — Projets</p>
      </div>

      {/* Cards stage */}
      <div
        className="relative mx-auto"
        style={{ width: '100%', height: isMobile ? 360 : 460, maxWidth: 900 }}
      >
        {projects.map((p, i) => {
          let delta = i - centerIndex
          // wrap to shortest path
          if (delta > n / 2) delta -= n
          if (delta < -n / 2) delta += n
          const abs = Math.abs(delta)
          if (abs > (isMobile ? 1 : 2)) return null

          const isCenter = delta === 0
          const side = delta < 0 ? -1 : delta > 0 ? 1 : 0

          const transform = isCenter
            ? 'translateX(0) translateY(0) scale(1.1) rotate(0deg)'
            : abs === 1
            ? `translateX(${side * 85}%) translateY(8%) scale(0.85) rotate(${side > 0 ? 10 : -10}deg)`
            : `translateX(${side * 170}%) translateY(12%) scale(0.75) rotate(${side > 0 ? 14 : -14}deg)`

          const opacity = isCenter ? 1 : abs === 1 ? 0.62 : 0.35
          const zIndex = isCenter ? 20 : abs === 1 ? 10 : 5

          return (
            <div
              key={p.slug}
              onClick={() => !isCenter && setCenterIndex(i)}
              className="absolute top-1/2 left-1/2 cursor-pointer"
              style={{
                width: cardW,
                marginLeft: -cardW / 2,
                marginTop: -(cardW * 1.35) / 2,
                transform,
                opacity,
                zIndex,
                transition: reduceMotion ? 'none' : 'transform 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.35s',
                pointerEvents: abs > (isMobile ? 1 : 2) ? 'none' : 'auto',
              }}
            >
              <article
                className="rounded-xl overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, #1a0a0e 0%, #0d0508 100%)',
                  boxShadow: isCenter
                    ? '0 12px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(200,60,60,0.25)'
                    : '0 6px 20px rgba(0,0,0,0.5)',
                  border: '1px solid rgba(200,60,60,0.18)',
                }}
              >
                {/* Image */}
                <div className="relative w-full aspect-[16/9]">
                  {p.coverImage && (
                    <Image src={p.coverImage} alt={p.title} fill className="object-cover" sizes="260px" />
                  )}
                </div>
                {/* Title (always) */}
                <div className="px-3 py-2">
                  <h3 className="text-sm font-semibold" style={{ color: '#f5e6d0' }}>
                    {p.title}
                  </h3>
                  {isCenter && (
                    <>
                      <p className="text-xs mt-1" style={{ color: 'rgba(245,230,208,0.7)' }}>
                        {p.subtitle}
                      </p>
                      <p className="text-xs mt-2 line-clamp-3" style={{ color: 'rgba(245,230,208,0.6)' }}>
                        {p.summary}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {p.filterTags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-[10px] px-1.5 py-0.5 rounded"
                            style={{ background: 'rgba(200,60,60,0.18)', color: '#f5a0a0' }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Link
                          href={`/projects/${p.slug}`}
                          className="text-xs px-3 py-1.5 rounded font-semibold"
                          style={{ background: '#8c111a', color: '#f5e6d0' }}
                        >
                          Voir l&apos;étude de cas
                        </Link>
                        {p.repoUrl && (
                          <a
                            href={p.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs px-3 py-1.5 rounded font-semibold border"
                            style={{ borderColor: 'rgba(200,60,60,0.5)', color: '#f5a0a0' }}
                          >
                            Code
                          </a>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </article>
            </div>
          )
        })}
      </div>

      {/* Navigation */}
      <div className="relative z-30 flex items-center justify-center gap-4 pb-4">
        <button
          type="button"
          onClick={prev}
          className="w-9 h-9 rounded-full flex items-center justify-center border"
          style={{ color: '#f5e6d0', borderColor: 'rgba(240,220,196,0.4)', background: 'rgba(0,0,0,0.4)' }}
          aria-label="Projet précédent"
        >
          ‹
        </button>
        <span className="text-sm tabular-nums" style={{ color: '#f5e6d0' }}>
          {centerIndex + 1} / {projects.length}
        </span>
        <button
          type="button"
          onClick={next}
          className="w-9 h-9 rounded-full flex items-center justify-center border"
          style={{ color: '#f5e6d0', borderColor: 'rgba(240,220,196,0.4)', background: 'rgba(0,0,0,0.4)' }}
          aria-label="Projet suivant"
        >
          ›
        </button>
      </div>

      {!isTouch && (
        <p className="relative z-30 text-center text-xs tracking-[0.15em] uppercase pb-3" style={{ color: 'rgba(240,220,196,0.6)' }}>
          ← → NAVIGUER · CLIQUEZ UNE CARTE LATÉRALE POUR LA CENTRER
        </p>
      )}
    </section>
  )
}

export default ProjectsScrollShowcase
