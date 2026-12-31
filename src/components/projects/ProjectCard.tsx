'use client'

import Link from 'next/link'
import type { ElementType } from 'react'
import { TiltCard } from '@/components/motion/TiltCard'
import { ArrowUpRightIcon } from '@/components/ui/Icons'
import type { Project } from '@/data/projects'
import { getProjectTechnologies } from '@/lib/projects'
import { ProjectArtwork } from './ProjectArtwork'

interface ProjectCardProps {
  project: Project
  titleAs?: 'h2' | 'h3'
}

export function ProjectCard({ project, titleAs = 'h3' }: ProjectCardProps) {
  const Heading = titleAs as ElementType
  const technologies = getProjectTechnologies(project)
  const visibleTechnologies = technologies.slice(0, 4)
  const extraCount = technologies.length - visibleTechnologies.length

  return (
    <TiltCard className="h-full">
      <article className="panel relative flex h-full flex-col overflow-hidden rounded-[1.25rem] transition-[border-color,box-shadow] duration-300 group-hover:border-sakura/30 group-hover:shadow-[0_34px_90px_-42px_rgba(193,18,31,0.72)]">
        <Link
          href={`/projects/${project.slug}`}
          className="absolute inset-0 z-10 rounded-[1.25rem]"
          aria-label={`Voir l’étude de cas : ${project.title}`}
        />

        <ProjectArtwork project={project} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <Heading className="sr-only">{project.title}</Heading>
          <p className="text-sm text-paper/60">{project.subtitle}</p>
          <p className="body-copy mt-4 text-sm">{project.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {visibleTechnologies.map((technology) => (
              <span key={technology} className="chip">
                {technology}
              </span>
            ))}
            {extraCount > 0 ? (
              <span className="chip" aria-label={`${extraCount} technologies supplémentaires`}>
                +{extraCount}
              </span>
            ) : null}
          </div>

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <span className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-sakura transition-colors group-hover:text-white">
              Voir l’étude de cas
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-30 rounded-full px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/55 transition-colors hover:text-paper"
                aria-label={`Voir le dépôt GitHub de ${project.title} (ouvre un nouvel onglet)`}
              >
                Code
              </a>
            ) : (
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/60">
                Stage
              </span>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  )
}
