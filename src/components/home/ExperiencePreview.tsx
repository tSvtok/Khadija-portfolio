import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@/components/ui/Icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { experiences } from '@/data/experience'

export function ExperiencePreview() {
  return (
    <section
      id="experience"
      className="section scroll-mt-24 border-y border-white/[0.06] bg-night/35"
    >
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              kicker="03 — Expérience"
              title="Deux stages, deux terrains d’application."
              intro="Des applications réelles, avec leurs contraintes : des données à protéger, des rôles à respecter et des interfaces à rendre lisibles."
            />
          </Reveal>
          <Reveal delay={0.1} className="shrink-0">
            <Link href="/about" className="btn btn-secondary">
              Voir le parcours complet
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {experiences.map((experience, index) => (
            <Reveal key={experience.id} delay={index * 0.08}>
              <article className="panel relative flex h-full flex-col overflow-hidden rounded-[1.25rem] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-crimson/15 blur-3xl"
                />
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-sakura">
                  {experience.period}
                </p>
                <h3 className="mt-4 font-display text-4xl font-medium leading-none text-paper">
                  {experience.company}
                </h3>
                <p className="mt-2 text-sm text-paper/65">
                  {experience.role} · {experience.location}
                </p>

                <p className="body-copy mt-5 text-sm">{experience.summary}</p>

                <ul className="mt-5 space-y-3">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-paper/72">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sakura" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.stack.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>

                {experience.projectSlug ? (
                  <div className="mt-7 border-t border-white/[0.08] pt-5">
                    <Link
                      href={`/projects/${experience.projectSlug}`}
                      className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-sakura transition-colors hover:text-white"
                      aria-label={`Voir l’étude de cas ${experience.projectName}`}
                    >
                      Étude de cas {experience.projectName}
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
