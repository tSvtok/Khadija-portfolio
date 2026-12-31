import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ArrowRightIcon } from '@/components/ui/Icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { featuredProjects, projects } from '@/lib/projects'

export function FeaturedProjects() {
  return (
    <section id="projets" className="section scroll-mt-24">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              kicker="02 — Projets"
              title="Des projets qui vont jusqu’au bout."
              intro="Huit projets publics : chaque projet a son étude de cas, ses choix techniques et ses limites clairement posés."
            />
          </Reveal>
          <Reveal delay={0.1} className="shrink-0">
            <Link href="/projects" className="btn btn-secondary">
              Voir les {projects.length} projets
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} titleAs="h3" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
