import type { CSSProperties } from 'react'
import Image from 'next/image'
import { projects, type Project } from '@/data/projects'
import { cn } from '@/lib/utils'
import { accentMap } from './accent'

interface ProjectArtworkProps {
  project: Project
  variant?: 'card' | 'banner'
  className?: string
}

/**
 * Visuel abstrait original pour chaque projet.
 * Aucune capture d’écran, aucun code et aucune donnée client ne sont exposés.
 */
export function ProjectArtwork({ project, variant = 'card', className }: ProjectArtworkProps) {
  const accent = accentMap[project.accent]
  const index = String(projects.findIndex((item) => item.slug === project.slug) + 1).padStart(2, '0')
  const isBanner = variant === 'banner'

  const style = project.coverImage
    ? undefined
    : ({
        background: `radial-gradient(circle at 84% 14%, ${accent.soft}45, transparent 24%), radial-gradient(circle at 8% 100%, ${accent.hex}55, transparent 44%), linear-gradient(140deg, #161621 0%, #0b0b11 58%, #08080c 100%)`,
      } satisfies CSSProperties)

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative isolate overflow-hidden',
        isBanner ? 'aspect-[16/10] sm:aspect-[21/9]' : 'aspect-[16/10]',
        className,
      )}
      style={style}
    >
      {project.coverImage ? (
        <>
          <Image
            src={project.coverImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority={false}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/20"
          />
        </>
      ) : (
        <>
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,240,240,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,240,0.9) 1px, transparent 1px)',
          backgroundSize: isBanner ? '56px 56px' : '40px 40px',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-night via-night/35 to-night/5"
      />

      <div
        aria-hidden="true"
        className={cn(
          'absolute rounded-full border',
          isBanner ? 'right-[8%] top-[10%] h-64 w-64 sm:h-[22rem] sm:w-[22rem]' : 'right-[9%] top-[8%] h-36 w-36 sm:h-44 sm:w-44',
        )}
        style={{ borderColor: `${accent.soft}40` }}
      />

      <div
        aria-hidden="true"
        className={cn(
          'absolute rounded-full',
          isBanner ? 'right-[12%] top-[16%] h-48 w-48 sm:h-[16rem] sm:w-[16rem]' : 'right-[13%] top-[14%] h-24 w-24 sm:h-32 sm:w-32',
        )}
        style={{
          background: `radial-gradient(circle at 34% 30%, ${accent.soft}, ${accent.hex} 56%, #3b0509 100%)`,
          boxShadow: `0 0 90px ${accent.hex}80`,
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 400 250"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-40"
      >
        <path
          d="M-20 222 C 86 176, 150 140, 214 92 S 334 30, 430 12"
          fill="none"
          stroke={accent.soft}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <path
          d="M-12 236 C 100 190, 166 154, 230 106 S 348 44, 436 26"
          fill="none"
          stroke={accent.soft}
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <circle cx="214" cy="92" r="3.5" fill={accent.soft} fillOpacity="0.7" />
        <circle cx="322" cy="46" r="2" fill={accent.soft} fillOpacity="0.55" />
      </svg>

      <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 p-4 sm:p-5">
        <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-night/55 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper/80 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent.soft }}
          />
          {project.kindLabel}
        </span>
        {project.confidential ? (
          <span className="shrink-0 whitespace-nowrap text-right font-mono text-[0.55rem] uppercase tracking-[0.18em] text-paper/60">
            {isBanner ? 'Dossier confidentiel' : 'Confidentiel'}
          </span>
        ) : null}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-4 sm:p-5">
        <div className="min-w-0">
          <p
            className="font-mono text-[0.58rem] uppercase tracking-[0.22em]"
            style={{ color: accent.soft }}
          >
            {project.featured ? 'Sélection' : 'Projet'} · {project.year}
          </p>
          <p
            className={cn(
              'display-title mt-2 text-paper',
              isBanner ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl',
            )}
          >
            {project.title}
          </p>
          {isBanner ? (
            <p className="mt-2 max-w-xl text-sm text-paper/65 sm:text-base">{project.subtitle}</p>
          ) : null}
        </div>
        <span
          aria-hidden="true"
          className={cn(
            'display-title shrink-0 leading-none text-paper/15',
            isBanner ? 'hidden text-8xl sm:block sm:text-9xl' : 'text-6xl sm:text-7xl',
          )}
        >
          {index}
        </span>
      </div>
        </>
      )}
    </div>
  )
}
