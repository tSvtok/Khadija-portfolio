import Link from 'next/link'
import { TechCloud } from './TechCloud'
import { Reveal } from '@/components/motion/Reveal'
import { ArrowRightIcon } from '@/components/ui/Icons'

export function AboutPreview() {
  return (
    <section id="a-propos" className="section scroll-mt-24">
      <div className="container-page">
        <p className="kicker mb-8">01 — À propos</p>
        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[25rem] lg:max-w-none animate-[akatsuki-float_5s_ease-in-out_infinite]">
            <TechCloud />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.08}>
          <div className="article-copy mt-6 max-w-2xl space-y-4">
            <p>
              Formée en sciences des données à l’UMP Oujda, j’ai d’abord développé une
              compétence polyvalente, à la croisée de l’analyse et du développement. À YouCode
              Safi, je me suis ensuite spécialisée en développement full-stack, en apprenant à
              comprendre le problème avant de choisir la technologie. Cette trajectoire me permet
              aujourd’hui de passer du diagnostic à la mise en production, avec une expertise
              affirmée sur les applications web modernes.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/about" className="btn btn-secondary">
              Lire mon parcours
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/about#competences"
              className="inline-flex min-h-11 items-center px-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-sakura transition-colors hover:text-white"
            >
              Voir les compétences
            </Link>
            <a
              href="#competences"
              className="inline-flex items-center gap-3 rounded-full font-mono text-[0.62rem] uppercase tracking-[0.22em] text-paper/50 transition-colors hover:text-sakura"
            >
              <span aria-hidden="true" className="h-8 w-px bg-gradient-to-b from-sakura/70 to-transparent" />
              Défiler
            </a>
          </div>
        </Reveal>
      </div>
      </div>
    </section>
  )
}
