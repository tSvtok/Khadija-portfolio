import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, JetBrains_Mono, Manrope } from 'next/font/google'
import { Atmosphere } from '@/components/backgrounds/Atmosphere'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { PersonJsonLd } from '@/components/seo/PersonJsonLd'
import { siteConfig } from '@/data/site'
import { absoluteUrl } from '@/lib/seo'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

const defaultTitle = `${siteConfig.name} — ${siteConfig.title}`
const defaultDescription = siteConfig.description

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s · ${siteConfig.name}`,
  },
  description: defaultDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.github.url }],
  creator: siteConfig.name,
  keywords: [
    'Khadija El Haddad',
    'Développeuse Full-Stack',
    'développeuse web Maroc',
    'Next.js',
    'TypeScript',
    'React',
    'Vue.js',
    'Nuxt.js',
    'NestJS',
    'Python',
    'YouCode',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    locale: 'fr_FR',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: absoluteUrl(siteConfig.ogImage),
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.title}, thème Crimson Night`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [absoluteUrl(siteConfig.ogImage)],
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0F',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <head>
        <link rel="preload" as="image" href="/art/intro-poster.jpg" fetchPriority="high" />
        <link rel="preload" as="image" href="/art/portrait.jpg" fetchPriority="high" />
      </head>
      <body className="min-h-screen bg-night font-sans text-paper antialiased">
        <a className="skip-link no-print" href="#contenu">
          Aller au contenu
        </a>

        <Atmosphere />
        <SiteHeader />

        <div className="relative z-10 flex min-h-screen flex-col">
          <main id="contenu" className="flex-1 pt-[4.75rem] sm:pt-[5.25rem]">
            {children}
          </main>
          <SiteFooter />
        </div>

        <PersonJsonLd />
      </body>
    </html>
  )
}
