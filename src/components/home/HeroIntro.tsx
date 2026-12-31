'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'

type Phase = 'playing' | 'leaving' | 'done'

const FADE_MS = 700

/**
 * Intro cinématique du portfolio : la vidéo d’introduction (portrait réel de
 * Khadija, décor Akatsuki, titres portfolio) se lance en plein écran avant le
 * hero, puis s’efface pour révéler la page. « Passer l’intro » ou Échap
 * ferme l’intro immédiatement.
 */
export function HeroIntro() {
  const [phase, setPhase] = useState<Phase>('playing')
  const videoRef = useRef<HTMLVideoElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)
  // L’intro est montée dans <body> pour couvrir aussi l’en-tête fixe.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  const finish = useCallback(() => {
    setPhase((current) => (current === 'playing' ? 'leaving' : current))
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = window.requestAnimationFrame(() => setPhase('done'))
      return () => window.cancelAnimationFrame(frame)
    }

    const video = videoRef.current
    if (!video) return

    video.muted = true
    skipRef.current?.focus()

    const attempt = video.play()
    if (attempt) {
      attempt.catch(() => setPhase('done'))
    }
  }, [])

  useEffect(() => {
    if (phase !== 'leaving') return
    const timer = window.setTimeout(() => setPhase('done'), FADE_MS)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase === 'done') return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'playing') return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') finish()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [phase, finish])

  if (phase === 'done' || !mounted) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Introduction vidéo du portfolio de Khadija El Haddad"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-night transition-opacity duration-700 ease-out ${
        phase === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/media/khadija-portfolio-intro.mp4?v=7"
        poster="/art/intro-poster.jpg?v=7"
        autoPlay
        muted
        playsInline
        preload="metadata"
        tabIndex={-1}
        onEnded={finish}
        onError={finish}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-night/90 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5 sm:p-8">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-paper/60">
          Introduction · Portfolio 2026
        </p>
        <button
          ref={skipRef}
          type="button"
          onClick={finish}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-night/60 px-5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-paper backdrop-blur-md transition-colors hover:border-sakura/60 hover:text-sakura focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sakura"
        >
          Passer l’intro
        </button>
      </div>
    </div>,
    document.body,
  )
}
