export interface Experience {
  id: string
  role: string
  company: string
  location: string
  period: string
  summary: string
  highlights: string[]
  stack: string[]
  projectSlug?: string
  projectName?: string
}

export const experiences: Experience[] = [
  {
    id: 'tracx',
    role: 'Stagiaire Développeuse Full-Stack',
    company: 'TracX',
    location: 'Casablanca',
    period: 'Juil. 2026 – Sept. 2026',
    summary:
      'Développement de CARGOVA, une plateforme de gestion du transport de marchandises et de mise en relation entre clients et transporteurs.',
    highlights: [
      'Clients entreprises, dépôts et particuliers mis en relation avec des transporteurs indépendants et des sociétés de transport.',
      'API REST en Python et interfaces en TypeScript avec Vue.js / Nuxt.js.',
      'Environnement de travail avec bases de données, Docker et AWS.',
    ],
    stack: ['Python', 'API REST', 'TypeScript', 'Vue.js', 'Nuxt.js', 'Docker', 'AWS'],
  },
  {
    id: 'landmark',
    role: 'Stagiaire Développeuse Full-Stack',
    company: 'Landmark Agency',
    location: 'Oujda',
    period: 'Mai 2026 – Juil. 2026',
    summary:
      'Développement d’AL ANDALOUS, une application de gestion de stock et de matières premières avec un chatbot IA / NLP.',
    highlights: [
      'Le chatbot analyse les requêtes des utilisateurs et renvoie des retours, des statistiques et des informations sur l’activité en cours.',
      'API REST en Python et interfaces en TypeScript avec Vue.js / Nuxt.js.',
      'Intégration d’une brique d’intelligence artificielle et d’un chatbot.',
    ],
    stack: ['Python', 'API REST', 'TypeScript', 'Vue.js', 'Nuxt.js', 'IA / NLP', 'Chatbot'],
  },
]

export interface Education {
  id: string
  degree: string
  school?: string
  location?: string
  period?: string
  description: string
}

export const education: Education[] = [
  {
    id: 'youcode',
    degree: 'Développement Full-Stack',
    school: 'YouCode',
    location: 'Safi',
    period: '2025 – présent',
    description:
      'Formation intensive au développement web. Je construis des applications complètes, avec des API, des bases de données, des tests et des déploiements conteneurisés.',
  },
  {
    id: 'licence',
    degree: 'Licence Sciences des Données',
    school: 'UMP',
    location: 'Oujda',
    period: '2021 – 2024',
    description:
      'Trois années consacrées aux données, aux statistiques et aux bases de la programmation. Un socle qui m’aide encore à structurer les problèmes avant d’écrire le code.',
  },
  {
    id: 'bac',
    degree: 'Baccalauréat Sciences Mathématiques A',
    description:
      'Un parcours scientifique, tourné vers le raisonnement et la résolution de problèmes.',
  },
]
