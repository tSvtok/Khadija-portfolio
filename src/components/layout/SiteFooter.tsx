import Link from 'next/link'
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons'
import { navItems, siteConfig } from '@/data/site'

export function SiteFooter() {
  return (
    <footer className="no-print relative z-10 border-t border-white/[0.07]">
      <div className="container-page py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full"
              aria-label={`${siteConfig.name} — Accueil`}
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-crimson shadow-[0_0_24px_rgba(193,18,31,0.45)]">
                <span className="font-display text-lg font-semibold italic leading-none text-white">
                  K
                </span>
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-paper">
                {siteConfig.name}
              </span>
            </Link>
            <p className="body-copy mt-5 max-w-sm text-sm">
              Développeuse full-stack au Maroc. Des API solides, des interfaces nettes et une
              attention particulière portée aux détails.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-paper/75 transition-colors hover:border-sakura/50 hover:text-sakura"
                aria-label="GitHub de Khadija El Haddad (ouvre un nouvel onglet)"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-paper/75 transition-colors hover:border-sakura/50 hover:text-sakura"
                aria-label="LinkedIn de Khadija El Haddad (ouvre un nouvel onglet)"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-paper/75 transition-colors hover:border-sakura/50 hover:text-sakura"
                aria-label="Envoyer un e-mail à Khadija El Haddad"
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-sakura">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-paper/65 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-sakura">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-paper/65">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="break-all transition-colors hover:text-paper">
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.location}</li>
              <li>
                <a
                  href={siteConfig.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  github.com/{siteConfig.github.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. Tous droits réservés.</p>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em]">
            Next.js · Three.js · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
