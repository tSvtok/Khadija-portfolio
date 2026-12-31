'use client'

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, type PointerEvent } from 'react'
import { ArrowRightIcon, SparkIcon } from '@/components/ui/Icons'
import { Typewriter } from '@/components/motion/Typewriter'
import { artworks } from '@/data/art'
import { experiences } from '@/data/experience'
import { siteConfig } from '@/data/site'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 18, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 18, mass: 0.6 })
  const artX = useTransform(smoothX, [-1, 1], [-10, 10])
  const artY = useTransform(smoothY, [-1, 1], [-8, 8])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const scrollY = useTransform(scrollYProgress, [0, 1], ['0%', '9%'])

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1)
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  const initial = prefersReducedMotion ? false : { opacity: 0, y: 26 }
  const shown = { opacity: 1, y: 0 }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        className="hero-halo pointer-events-none absolute -right-40 top-8 h-[34rem] w-[34rem] rounded-full blur-3xl sm:-right-24 lg:right-[-6rem] lg:top-[-4rem] lg:h-[44rem] lg:w-[44rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(193,18,31,0.36) 0%, rgba(122,12,20,0.14) 45%, transparent 70%)',
        }}
      />

      <div className="container-page relative grid min-h-[calc(100svh-4.75rem)] items-center gap-12 py-10 sm:min-h-[calc(100svh-5.25rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:py-12">
        <div className="relative z-10 max-w-2xl">
          <motion.p
            className="kicker"
            initial={initial}
            animate={shown}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
          >
            Portfolio · {siteConfig.title}
          </motion.p>

          <motion.h1
            id="hero-title"
            className="display-title mt-6 text-balance text-[3.7rem] leading-[0.9] sm:text-7xl lg:text-[5.5rem] xl:text-[6.35rem]"
            initial={initial}
            animate={shown}
            transition={{ duration: 0.75, ease, delay: 0.12 }}
          >
            <span className="block font-semibold text-paper">Khadija</span>
            <span className="block font-medium italic text-sakura">El Haddad</span>
          </motion.h1>

          <motion.p
            className="mt-5 min-h-[2.4rem] font-display text-2xl italic text-paper/85 sm:text-3xl"
            initial={initial}
            animate={shown}
            transition={{ duration: 0.7, ease, delay: 0.24 }}
          >
            <Typewriter text={siteConfig.title} />
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={initial}
            animate={shown}
            transition={{ duration: 0.7, ease, delay: 0.4 }}
          >
            <Link href="/projects" className="btn btn-primary">
              Voir mes projets
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              <SparkIcon className="h-4 w-4 text-sakura" />
              Me contacter
            </Link>
          </motion.div>

          <motion.dl
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-6"
            initial={initial}
            animate={shown}
            transition={{ duration: 0.7, ease, delay: 0.5 }}
          >
            <div>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper/50">
                Basée
              </dt>
              <dd className="mt-1 font-display text-2xl font-medium text-paper sm:text-3xl">
                {siteConfig.location}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper/50">
                Projets
              </dt>
              <dd className="mt-1 font-display text-2xl font-medium text-paper sm:text-3xl">
                +25
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper/50">
                Stages
              </dt>
              <dd className="mt-1 font-display text-2xl font-medium text-paper sm:text-3xl">
                {String(experiences.length).padStart(2, '0')}
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[25rem] lg:max-w-[30rem]"
          style={prefersReducedMotion ? undefined : { y: scrollY }}
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x: artX, y: artY }}
            initial={initial}
            animate={shown}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
          >
            <div className="relative mx-auto aspect-[4/5] w-[86%] max-w-[24rem] sm:w-[74%] lg:w-full lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.3rem] border border-sakura/12 sm:-inset-5"
              />
              <div
                aria-hidden="true"
                className="absolute -right-6 top-16 h-24 w-24 rounded-full border border-crimson/30 sm:-right-10 sm:h-32 sm:w-32"
              />
              <div
                aria-hidden="true"
                className="absolute -left-5 bottom-24 h-3 w-3 rounded-full bg-sakura shadow-[0_0_24px_rgba(255,183,197,0.85)]"
              />

              <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-sakura/20 bg-night-soft shadow-[0_40px_110px_-45px_rgba(193,18,31,0.7)]">
                <Image
                  src={artworks.hero.src}
                  alt={artworks.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 52vw, 40vw"
                  className="object-cover object-top sm:object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-night/75 via-transparent to-night/5"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-sakura">
                      Crimson night
                    </p>
                    <p className="mt-1 font-display text-2xl italic text-paper">
                      Sous la lune rouge
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-night/50 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/70 backdrop-blur-md">
                    Portrait
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

    </section>
  )
}
