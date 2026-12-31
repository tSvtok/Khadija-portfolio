export const siteConfig = {
  name: 'Khadija El Haddad',
  firstName: 'Khadija',
  title: 'Développeuse Full-Stack',
  email: '01el.haddad.khadija@gmail.com',
  location: 'Maroc',
  github: {
    label: 'GitHub',
    handle: 'tSvtok',
    url: 'https://github.com/tSvtok',
  },
  linkedin: {
    label: 'LinkedIn',
    handle: 'khadijaelhaddad',
    url: 'https://linkedin.com/in/khadijaelhaddad',
  },
  resumePath: '/resume/cv-khadija-el-haddad.pdf',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  description:
    'Portfolio de Khadija El Haddad, développeuse full-stack au Maroc. API solides, interfaces soignées et huit projets publics.',
  ogImage: '/og-image.png',
} as const

export const navItems = [
  { href: '/', label: 'Accueil' },
  { href: '/projects', label: 'Projets' },
  { href: '/about', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
] as const
