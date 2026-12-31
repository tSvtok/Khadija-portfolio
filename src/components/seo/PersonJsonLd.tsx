import { siteConfig } from '@/data/site'
import { skillGroups } from '@/data/skills'
import { absoluteUrl } from '@/lib/seo'

export function PersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl('/art/portrait.jpg'),
    jobTitle: siteConfig.title,
    email: `mailto:${siteConfig.email}`,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'MA',
    },
    sameAs: [siteConfig.github.url, siteConfig.linkedin.url],
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Université Mohammed Premier (UMP), Oujda',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'YouCode, Safi',
      },
    ],
    knowsAbout: [...new Set(skillGroups.flatMap((group) => group.items))],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
