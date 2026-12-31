'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { CloseIcon, MailIcon, MenuIcon } from '@/components/ui/Icons'
import { navItems, siteConfig } from '@/data/site'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [projectsInView, setProjectsInView] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const target = document.getElementById('projets')
    if (!target) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setProjectsInView(entry.isIntersecting))
      },
      { threshold: 0.35 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      const firstLink = menuRef.current?.querySelector<HTMLElement>('a, button')
      firstLink?.focus()
    }, 60)

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
        'no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open
          ? 'border-b border-white/[0.07] bg-night/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-page flex h-[4.75rem] items-center justify-between gap-4 sm:h-[5.25rem]">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group inline-flex items-center gap-3 rounded-full"
          aria-label={`${siteConfig.name} — Accueil`}
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-crimson shadow-[0_0_28px_rgba(193,18,31,0.55)] transition-transform duration-500 group-hover:scale-110" />
            <span className="absolute -inset-1 rounded-full border border-sakura/20" aria-hidden="true" />
            <span className="relative font-display text-xl font-semibold italic leading-none text-white">
              K
            </span>
          </span>
          <span className="hidden flex-col leading-none min-[390px]:flex">
            <span className="font-display text-[1.35rem] font-semibold leading-none tracking-tight text-paper">
              Khadija
            </span>
            <span className="mt-1 font-mono text-[8px] font-medium uppercase tracking-[0.3em] text-paper/55">
              El Haddad
            </span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href) || (item.href === '/projects' && projectsInView)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] transition-colors duration-200',
                  active ? 'text-paper' : 'text-paper/60 hover:text-paper',
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gradient-to-r from-crimson to-sakura transition-transform duration-300',
                    active ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href="/contact" className="btn btn-primary min-h-[2.5rem]! px-5! py-2!">
            Me contacter
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-night/60 text-paper transition-colors hover:border-sakura/50 hover:text-sakura lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>
      </header>

      {open ? (
        <div
          id="menu-mobile"
          ref={menuRef}
          className="fixed inset-x-0 bottom-0 top-[4.75rem] z-40 overflow-y-auto border-t border-white/[0.07] bg-night/97 backdrop-blur-2xl sm:top-[5.25rem] lg:hidden"
        >
          <div className="container-page flex min-h-full flex-col py-8">
            <nav aria-label="Navigation mobile" className="flex flex-col">
              {navItems.map((item, index) => {
                const active = isActive(pathname, item.href) || (item.href === '/projects' && projectsInView)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-baseline gap-4 border-b border-white/[0.07] py-5 transition-colors',
                      active ? 'text-paper' : 'text-paper/65 hover:text-paper',
                    )}
                  >
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-crimson-bright">
                      0{index + 1}
                    </span>
                    <span className="font-display text-4xl font-medium leading-none">
                      {item.label}
                    </span>
                  </Link>
                )
              })}
            </nav>

            <div className="mt-auto space-y-5 pt-10">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full"
              >
                <MailIcon className="h-4 w-4" />
                Me contacter
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-paper/55">
                <a href={`mailto:${siteConfig.email}`} className="link-inline break-all">
                  {siteConfig.email}
                </a>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em]">
                  {siteConfig.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
