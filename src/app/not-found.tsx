import Image from 'next/image'
import Link from 'next/link'
import { ArrowRightIcon } from '@/components/ui/Icons'
import { artworks } from '@/data/art'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="not-found-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[32rem] w-[32rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(193,18,31,0.4) 0%, rgba(122,12,20,0.14) 45%, transparent 70%)',
        }}
      />

      <div className="container-page relative grid min-h-[calc(100svh-10rem)] items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-20">
        <div className="relative z-10">
          <p className="kicker">Erreur 404</p>
          <p className="display-title mt-4 text-[7rem] font-semibold leading-none text-crimson sm:text-[9rem] lg:text-[11rem]">
            404
          </p>
          <h1
            id="not-found-title"
            className="display-title mt-2 max-w-2xl text-balance text-4xl text-paper sm:text-5xl lg:text-6xl"
          >
            Cette page s’est{" "}
            <span className="italic text-sakura">évanouie dans la nuit.</span>
          </h1>
          <p className="body-copy mt-5 max-w-lg text-pretty">
            Le lien n’existe plus, ou l’adresse contient une erreur. Revenez sur le chemin
            principal : le portfolio et les études de cas sont juste à côté.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/" className="btn btn-primary">
              Retour à l’accueil
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/projects" className="btn btn-secondary">
              Voir les projets
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[24rem] lg:max-w-[27rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.1rem] border border-sakura/12"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-sakura/20 bg-night-soft shadow-[0_40px_110px_-45px_rgba(193,18,31,0.7)]">
            <Image
              src={artworks.notFound.src}
              alt={artworks.notFound.alt}
              fill
              sizes="(max-width: 1024px) 82vw, 36vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-night/5"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
              <div>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-sakura">
                  Même sous la lune rouge
                </p>
                <p className="mt-1 font-display text-2xl italic text-paper">
                  Le chemin reste introuvable.
                </p>
              </div>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/60">
                03 / 03
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
