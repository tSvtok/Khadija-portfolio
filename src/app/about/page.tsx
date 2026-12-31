import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageHeader } from '@/components/ui/PageHeader'
import { ArrowRightIcon, DownloadIcon } from '@/components/ui/Icons'
import { artworks } from '@/data/art'
import { education, experiences } from '@/data/experience'
import { skillGroups } from '@/data/skills'
import { siteConfig } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'À propos',
  description:
    'Le parcours de Khadija El Haddad : des sciences des données au développement full-stack, de l’UMP Oujda à YouCode Safi, en passant par Landmark Agency et TracX.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="À propos"
        title={
          <>
            Des données au code, <span className="italic text-sakura">sans détour.</span>
          </>
        }
        intro="Un parcours en deux temps : comprendre les données, puis construire les applications qui les rendent utiles."
      />

      <section className="section scroll-mt-24 pt-14! sm:pt-20!" aria-labelledby="parcours-titre">
        <div className="container-page grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[23rem] lg:sticky lg:top-28 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] border border-sakura/10"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-white/10 bg-night-soft shadow-[0_36px_100px_-50px_rgba(0,0,0,0.95)]">
                <Image
                  src={artworks.about.src}
                  alt={artworks.about.alt}
                  fill
                  sizes="(max-width: 1024px) 80vw, 32vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-sakura">
                    Portrait
                  </p>
                  <p className="mt-1 font-display text-2xl italic text-paper">
                    Le calme avant la prochaine ligne de code.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading
              kicker="Le chemin"
              title="Pourquoi le full-stack."
              titleId="parcours-titre"
            />
            <div className="article-copy mt-6 max-w-3xl space-y-4">
              <p>
                Ma Licence Sciences des Données à l’UMP Oujda m’a appris à regarder un problème
                sous l’angle des données. C’était une base solide, mais il manquait le moment où
                une idée devient un produit utilisable.
              </p>
              <p>
                J’ai choisi YouCode Safi pour apprendre le développement full-stack sur le terrain.
                J’y construis des applications complètes, de l’interface au déploiement.
              </p>
              <p>
                Mes stages ont confirmé ce goût pour les projets concrets : AL ANDALOUS chez
                Landmark Agency, puis CARGOVA chez TracX.
              </p>
              <p>
                Aujourd’hui, je suis à l’aise avec React, Vue.js et Nuxt.js côté interface, et
                avec Node.js, NestJS, Laravel ou Python côté serveur. Ce portfolio en est un
                exemple.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="competences"
        className="section scroll-mt-24 border-y border-white/[0.06] bg-night/35"
        aria-labelledby="competences-titre"
      >
        <div className="container-page">
          <Reveal>
            <SectionHeading
              kicker="Compétences"
              title="Ce que je sais mettre en œuvre."
              titleId="competences-titre"
              intro="Chaque ligne vient d’un projet, d’un stage ou de ma formation. Pas de niveau inventé, pas de score décoratif."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 0.05}>
                <article className="panel flex h-full flex-col rounded-[1.25rem] p-6">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-sakura">
                    {group.index}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-medium leading-none text-paper">
                    {group.title}
                  </h3>
                  <p className="body-copy mt-4 text-sm">{group.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Compétences en ${group.title}`}>
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="formation-titre">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              kicker="Formation"
              title="Les bases, puis la pratique."
              titleId="formation-titre"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ol className="relative space-y-8 border-l border-white/10 pl-6 sm:pl-8">
              {education.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.78rem] top-1.5 h-2.5 w-2.5 rounded-full border border-night bg-sakura shadow-[0_0_18px_rgba(255,183,197,0.5)] sm:-left-[2.28rem]"
                  />
                  {item.period ? (
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-sakura">
                      {item.period}
                    </p>
                  ) : null}
                  <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-paper">
                    {item.degree}
                  </h3>
                  {item.school ? (
                    <p className="mt-1 text-sm text-paper/65">
                      {item.school}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                  ) : null}
                  <p className="body-copy mt-3 max-w-2xl text-sm">{item.description}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section
        className="section border-y border-white/[0.06] bg-night/35"
        aria-labelledby="experience-titre"
      >
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              kicker="Expérience"
              title="Apprendre en conditions réelles."
              titleId="experience-titre"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ol className="relative space-y-10 border-l border-white/10 pl-6 sm:pl-8">
              {experiences.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.78rem] top-1.5 h-2.5 w-2.5 rounded-full border border-night bg-crimson shadow-[0_0_18px_rgba(193,18,31,0.7)] sm:-left-[2.28rem]"
                  />
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-sakura">
                    {item.period} · {item.location}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-paper">
                    {item.company}
                  </h3>
                  <p className="mt-1 text-sm text-paper/65">{item.role}</p>
                  <p className="body-copy mt-3 max-w-2xl text-sm">{item.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {item.projectSlug ? (
                    <div className="mt-5">
                      <Link
                        href={`/projects/${item.projectSlug}`}
                        className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-sakura transition-colors hover:text-white"
                        aria-label={`Voir l’étude de cas ${item.projectName}`}
                      >
                        Étude de cas {item.projectName}
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={siteConfig.resumePath} download className="btn btn-primary">
                <DownloadIcon className="h-4 w-4" />
                Télécharger le CV (PDF)
              </a>
              <Link href="/contact" className="btn btn-secondary">
                Me contacter
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-page py-14">
        <p className="text-center text-sm text-paper/50">
          Basée au {siteConfig.location}. Vous pouvez aussi consulter{' '}
          <Link href="/projects" className="link-inline">
            les projets
          </Link>{' '}
          ou télécharger{' '}
          <a href={siteConfig.resumePath} className="link-inline" download>
            le CV en PDF
          </a>
          .
        </p>
      </div>
    </>
  )
}
