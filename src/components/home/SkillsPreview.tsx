import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { ArrowRightIcon } from '@/components/ui/Icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { skillGroups } from '@/data/skills'

export function SkillsPreview() {
  return (
    <section
      id="competences"
      className="section scroll-mt-24 border-y border-white/[0.06] bg-night/35"
    >
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              kicker="01 — Compétences"
              title="Une boîte à outils pensée pour construire."
              intro="Pas de pourcentages ni de badges décoratifs : les technologies que j’utilise dans mes projets, mes stages et ma formation."
            />
          </Reveal>
          <Reveal delay={0.1} className="shrink-0">
            <Link href="/about#competences" className="btn btn-secondary">
              Toutes mes compétences
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const visibleItems = group.items.slice(0, 5)
            const extraCount = group.items.length - visibleItems.length

            return (
              <Reveal key={group.id} delay={index * 0.05}>
                <article className="panel group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] p-6 transition-colors duration-300 hover:border-sakura/25">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-crimson via-sakura to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-sakura">
                        {group.index}
                      </p>
                      <h3 className="mt-3 font-display text-3xl font-medium leading-none text-paper">
                        {group.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 h-2 w-2 rounded-full bg-crimson shadow-[0_0_18px_rgba(193,18,31,0.85)]"
                    />
                  </div>
                  <p className="body-copy mt-4 text-sm">{group.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {visibleItems.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                    {extraCount > 0 ? (
                      <span className="chip" aria-label={`${extraCount} compétences supplémentaires`}>
                        +{extraCount}
                      </span>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
