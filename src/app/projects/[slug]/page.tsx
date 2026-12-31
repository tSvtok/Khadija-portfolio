import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/motion/Reveal'
import { CaseSection, TodoNote } from '@/components/projects/CaseSection'
import { accentMap } from '@/components/projects/accent'
import { ProjectArtwork } from '@/components/projects/ProjectArtwork'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@/components/ui/Icons'
import { projects } from '@/data/projects'
import {
  getAdjacentProjects,
  getProject,
  getProjectTechnologies,
} from '@/lib/projects'
import { pageMetadata } from '@/lib/seo'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) return {}

  return pageMetadata({
    title: `${project.title} — ${project.kindLabel}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: 'article',
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) notFound()

  const accent = accentMap[project.accent]
  const technologies = getProjectTechnologies(project)
  const { previous, next } = getAdjacentProjects(project.slug)

  return (
    <article>
      <header className="relative overflow-hidden border-b border-white/[0.06] pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-52 h-[34rem] w-[34rem] rounded-full opacity-50 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${accent.wash} 0%, transparent 68%)`,
          }}
        />
        <div className="container-page relative">
          <nav aria-label="Fil d’Ariane">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/55">
              <li>
                <Link href="/" className="transition-colors hover:text-sakura">
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-sakura">
                  Projets
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-paper/80">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-night/50 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper/80">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accent.soft }}
              />
              {project.kindLabel}
            </span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/55">
              {project.period}
            </span>
            {project.location ? (
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/55">
                · {project.location}
              </span>
            ) : null}
          </div>

          <h1 className="display-title mt-6 text-balance text-5xl text-paper sm:text-7xl lg:text-8xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl font-display text-2xl italic text-sakura sm:text-3xl">
            {project.subtitle}
          </p>
          <p className="body-copy mt-6 max-w-3xl text-pretty text-base sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label={`Voir le dépôt GitHub de ${project.title} (ouvre un nouvel onglet)`}
              >
                Voir le dépôt GitHub
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            ) : null}
            <Link href="/projects" className="btn btn-secondary">
              <ArrowLeftIcon className="h-4 w-4" />
              Tous les projets
            </Link>
            {project.confidential ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-crimson/35 bg-crimson/[0.08] px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/75">
                Projet de stage · code non public
              </span>
            ) : null}
          </div>
        </div>
      </header>

      <div className="container-page py-10 sm:py-14">
        <Reveal>
          <div className="overflow-hidden rounded-[1.5rem] border border-white/10 shadow-[0_36px_110px_-55px_rgba(0,0,0,0.95)]">
            <ProjectArtwork project={project} variant="banner" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div className="min-w-0 space-y-14">
            <CaseSection index="01" title="Contexte" id="contexte">
              <div className="article-copy max-w-3xl space-y-4">
                {project.context.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </CaseSection>

            <CaseSection index="02" title="Le problème" id="probleme">
              <p className="body-copy max-w-3xl">{project.problem}</p>
            </CaseSection>

            <CaseSection index="03" title="Mon rôle" id="role">
              <p className="body-copy max-w-3xl">{project.role}</p>
            </CaseSection>

            <CaseSection index="04" title="Architecture" id="architecture">
              {project.architecture ? (
                <>
                  <p className="body-copy max-w-3xl">{project.architecture}</p>
                  {project.architectureFlow.length > 0 ? (
                    <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                      {project.architectureFlow.map((step, index) => (
                        <li
                          key={step}
                          className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-night/45 px-4 py-3.5"
                        >
                          <span className="font-mono text-[0.6rem] tracking-[0.12em] text-sakura">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm text-paper/85">{step}</span>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </>
              ) : (
                <TodoNote>
                  Le détail de l’architecture — services, modèles de données et flux principaux —
                  sera ajouté après validation.
                </TodoNote>
              )}
            </CaseSection>

            <CaseSection index="05" title="Stack technique" id="stack">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.stackGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-[1.1rem] border border-white/[0.08] bg-night/40 p-5"
                  >
                    <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-sakura">
                      {group.label}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CaseSection>

            <CaseSection index="06" title="Défis & solutions" id="defis">
              {project.challenges.length > 0 ? (
                <div className="space-y-4">
                  {project.challenges.map((challenge, index) => (
                    <article
                      key={challenge.title}
                      className="panel rounded-[1.25rem] p-5 sm:p-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-1 font-mono text-[0.62rem] tracking-[0.14em] text-sakura">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-2xl font-medium leading-tight text-paper sm:text-3xl">
                            {challenge.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-paper/65">
                            <span className="font-semibold text-paper/90">Le défi : </span>
                            {challenge.problem}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-paper/78">
                            <span className="font-semibold text-sakura">La solution : </span>
                            {challenge.solution}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <TodoNote>
                  Les défis techniques rencontrés et les solutions apportées seront ajoutés après
                  validation.
                </TodoNote>
              )}
            </CaseSection>

            <CaseSection index="07" title="La solution" id="solution">
              <div className="article-copy max-w-3xl space-y-4">
                {project.solution.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </CaseSection>

            <CaseSection index="08" title="Résultats" id="resultats">
              {project.results.length > 0 ? (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.results.map((result) => (
                    <li
                      key={result}
                      className="flex gap-3 rounded-xl border border-white/[0.08] bg-night/40 p-4 text-sm leading-relaxed text-paper/80"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sakura" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <TodoNote>
                  Les résultats mesurables ou les retours du stage seront ajoutés après validation.
                </TodoNote>
              )}
            </CaseSection>

            {project.todo.length > 0 ? (
              <section
                className="rounded-[1.25rem] border border-sakura/20 bg-sakura/[0.04] p-6"
                aria-labelledby="todo-titre"
              >
                <p className="kicker">Transparence</p>
                <h2 id="todo-titre" className="mt-3 font-display text-3xl font-medium text-paper">
                  Informations à compléter
                </h2>
                <p className="body-copy mt-3 text-sm">
                  Ce projet de stage est confidentiel. Aucun code, aucune donnée client et aucune
                  capture ne sont publiés. Les éléments suivants restent à compléter avant
                  publication :
                </p>
                <ul className="mt-4 space-y-2.5">
                  {project.todo.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-paper/78">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sakura" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="panel rounded-[1.25rem] p-6">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-sakura">
                Fiche projet
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/55">
                    Type
                  </dt>
                  <dd className="mt-1 text-paper/85">{project.kindLabel}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/55">
                    Période
                  </dt>
                  <dd className="mt-1 text-paper/85">{project.period}</dd>
                </div>
                {project.location ? (
                  <div>
                    <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/55">
                      Lieu
                    </dt>
                    <dd className="mt-1 text-paper/85">{project.location}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/55">
                    Année
                  </dt>
                  <dd className="mt-1 text-paper/85">{project.year}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/55">
                    Dépôt
                  </dt>
                  <dd className="mt-1">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-inline inline-flex items-center gap-1.5 text-sm"
                        aria-label={`Dépôt GitHub de ${project.title} (ouvre un nouvel onglet)`}
                      >
                        GitHub
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-paper/65">Non public</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="panel rounded-[1.25rem] p-6">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-sakura">
                Technologies
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <li key={technology} className="chip">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            {project.confidential ? (
              <div className="rounded-[1.25rem] border border-crimson/30 bg-crimson/[0.06] p-5 text-sm leading-relaxed text-paper/78">
                Projet de stage. Aucun code, aucune donnée client et aucune capture d’écran ne
                sont publiés.
              </div>
            ) : null}
          </div>
        </div>

        <nav
          aria-label="Autres projets"
          className="mt-16 grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="panel group rounded-[1.25rem] p-5 transition-colors hover:border-sakura/30 sm:p-6"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-paper/55 transition-colors group-hover:text-sakura">
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                Projet précédent
              </span>
              <span className="mt-2 block font-display text-3xl font-medium text-paper">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="panel group rounded-[1.25rem] p-5 text-right transition-colors hover:border-sakura/30 sm:p-6"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-paper/55 transition-colors group-hover:text-sakura">
                Projet suivant
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
              <span className="mt-2 block font-display text-3xl font-medium text-paper">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  )
}
