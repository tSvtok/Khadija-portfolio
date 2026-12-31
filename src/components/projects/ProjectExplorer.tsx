'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { PROJECT_FILTERS, filterProjects } from '@/lib/projects'
import { cn } from '@/lib/utils'
import { ProjectCard } from './ProjectCard'

const FILTERS = ['Tous', ...PROJECT_FILTERS] as const

export function ProjectExplorer() {
  const prefersReducedMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState<string>('Tous')

  const counts = useMemo(
    () =>
      Object.fromEntries(
        FILTERS.map((filter) => [filter, filterProjects(filter).length]),
      ) as Record<string, number>,
    [],
  )

  const visibleProjects = useMemo(() => filterProjects(activeFilter), [activeFilter])

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div
          role="group"
          aria-label="Filtrer les projets par technologie"
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.13em] transition-colors duration-200',
                  active
                    ? 'border-crimson bg-crimson text-white shadow-[0_12px_34px_-16px_rgba(193,18,31,0.9)]'
                    : 'border-white/12 bg-night/45 text-paper/65 hover:border-sakura/40 hover:text-paper',
                )}
              >
                {filter}
                <span
                  className={cn(
                    'text-[0.6rem] tabular-nums',
                    active ? 'text-white/75' : 'text-paper/60',
                  )}
                  aria-hidden="true"
                >
                  {counts[filter] ?? 0}
                </span>
              </button>
            )
          })}
        </div>

        <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-paper/50" aria-live="polite">
          {visibleProjects.length} projet{visibleProjects.length > 1 ? 's' : ''}
          {activeFilter === 'Tous' ? ' au total' : ` · filtre ${activeFilter}`}
        </p>
      </div>

      {prefersReducedMotion ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} titleAs="h2" />
          ))}
        </div>
      ) : (
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} titleAs="h2" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
