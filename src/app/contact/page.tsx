import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { PageHeader } from '@/components/ui/PageHeader'
import { GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from '@/components/ui/Icons'
import { siteConfig } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Écrire à Khadija El Haddad, développeuse full-stack : formulaire de contact validé, adresse e-mail, GitHub et LinkedIn.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title={
          <>
            Laissez un message, <span className="italic text-sakura">je le lirai.</span>
          </>
        }
        intro="Une question, une opportunité ou un projet à présenter ? Le formulaire envoie votre message directement par e-mail."
      />

      <section className="pb-24 pt-12 sm:pb-32 sm:pt-16" aria-label="Formulaire et coordonnées">
        <div className="container-page grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <section className="space-y-5" aria-labelledby="coordonnees-titre">
            <div className="panel rounded-[1.25rem] p-6">
              <h2
                id="coordonnees-titre"
                className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-sakura"
              >
                Coordonnées
              </h2>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-night/60 text-sakura">
                    <MailIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper/60">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="link-inline mt-1 inline-block break-all text-sm"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-night/60 text-sakura">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper/60">
                      Localisation
                    </p>
                    <p className="mt-1 text-sm text-paper/85">{siteConfig.location}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper/60">
                  Réseaux
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary min-h-[2.65rem]! px-4! py-2! normal-case! tracking-normal!"
                    aria-label="GitHub de Khadija El Haddad (ouvre un nouvel onglet)"
                  >
                    <GitHubIcon className="h-4 w-4 text-sakura" />
                    GitHub
                  </a>
                  <a
                    href={siteConfig.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary min-h-[2.65rem]! px-4! py-2! normal-case! tracking-normal!"
                    aria-label="LinkedIn de Khadija El Haddad (ouvre un nouvel onglet)"
                  >
                    <LinkedInIcon className="h-4 w-4 text-sakura" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[1.25rem] border border-white/[0.08] bg-night/35 p-6 text-sm leading-relaxed text-paper/70">
              <p>
                Les messages arrivent dans ma boîte e-mail. Le site ne les stocke pas dans une base
                de données. Vos coordonnées servent uniquement à vous répondre.
              </p>
            </div>
          </section>

          <div className="panel rounded-[1.5rem] p-6 sm:p-8 lg:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
