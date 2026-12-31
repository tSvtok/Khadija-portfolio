import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectExplorer } from '@/components/projects/ProjectExplorer'
import { projects } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Projets',
  description:
    'Tous les projets de Khadija El Haddad : ToolShare, FactoryFlow, MachineCare, GuideFlow, CodeBlueprint, QuizCore API, B-SSAHTY et Quizy. Filtrez par technologie.',
  path: '/projects',
})

export default function ProjectsPage() {
  const publicCount = projects.filter((project) => !project.confidential).length

  return (
    <>
      <PageHeader
        kicker="Projets"
        title={
          <>
            Huit projets, huit problèmes <span className="italic text-sakura">à résoudre.</span>
          </>
        }
        intro="Huit projets publics : chaque projet a son étude de cas. Filtrez par technologie pour voir ce qui vous intéresse."
      >
        <span className="chip">{publicCount} dépôts publics</span>
        <span className="chip">Études de cas détaillées</span>
      </PageHeader>

      <section className="pb-24 pt-12 sm:pb-32 sm:pt-16" aria-label="Liste des projets">
        <div className="container-page">
          <ProjectExplorer />
        </div>
      </section>
    </>
  )
}
