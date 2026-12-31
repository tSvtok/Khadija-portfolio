import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons'
import { siteConfig } from '@/data/site'

export function ContactCta() {
  return (
    <section id="contact" className="section scroll-mt-24">
      <div className="container-page">
        <Reveal>
          <div className="panel relative overflow-hidden rounded-[1.75rem] p-8 sm:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full opacity-80 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(193,18,31,0.48) 0%, rgba(122,12,20,0.18) 45%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-sakura/10 blur-3xl"
            />

            <div className="relative max-w-3xl">
              <p className="kicker">04 — Contact</p>
              <h2 className="display-title mt-5 text-balance text-4xl text-paper sm:text-5xl lg:text-6xl">
                Un projet, un stage, une idée ?{" "}
                <span className="italic text-sakura">Écrivons-nous.</span>
              </h2>
              <p className="body-copy mt-5 max-w-2xl text-pretty">
                Le formulaire est le moyen le plus simple de me laisser un message. Vous pouvez
                aussi m’écrire directement par e-mail ou me retrouver sur GitHub et LinkedIn.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Ouvrir le formulaire
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a href={`mailto:${siteConfig.email}`} className="btn btn-secondary normal-case! tracking-normal!">
                  <MailIcon className="h-4 w-4 text-sakura" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6">
                <a
                  href={siteConfig.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-paper/65 transition-colors hover:text-sakura"
                  aria-label="GitHub de Khadija El Haddad (ouvre un nouvel onglet)"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={siteConfig.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-paper/65 transition-colors hover:text-sakura"
                  aria-label="LinkedIn de Khadija El Haddad (ouvre un nouvel onglet)"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-paper/50">
                  {siteConfig.location}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
