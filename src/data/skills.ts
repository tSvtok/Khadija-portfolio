export interface SkillGroup {
  id: string
  index: string
  title: string
  summary: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Front-end',
    summary: 'Des interfaces réactives, accessibles et lisibles sur tous les écrans.',
    items: [
      'React',
      'React Router',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Vue.js',
      'Nuxt.js',
      'Leaflet',
      'Recharts',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Back-end',
    summary: 'Des API structurées, sécurisées et documentées.',
    items: [
      'Node.js',
      'Express',
      'NestJS',
      'Laravel',
      'API REST',
      'Python',
      'JWT & rôles',
      'Swagger / OpenAPI',
      'Chatbot IA / NLP',
    ],
  },
  {
    id: 'data',
    index: '03',
    title: 'Données',
    summary: 'Des modèles clairs, y compris pour les données géographiques.',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL / PostGIS', 'GeoJSON', 'Turf.js'],
  },
  {
    id: 'languages',
    index: '04',
    title: 'Langages',
    summary: 'Les langages que j’utilise pour construire les interfaces et les services.',
    items: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'HTML / CSS'],
  },
  {
    id: 'devops',
    index: '05',
    title: 'DevOps & outils',
    summary: 'Un environnement reproductible, du poste local au déploiement.',
    items: ['Docker', 'Docker Compose', 'AWS', 'Nginx', 'Git / GitHub'],
  },
  {
    id: 'quality',
    index: '06',
    title: 'Qualité & sécurité',
    summary: 'Valider les entrées, protéger les routes et vérifier le comportement.',
    items: [
      'Jest',
      'Supertest',
      'Vitest',
      'React Testing Library',
      'Joi',
      'express-validator',
      'Helmet',
    ],
  },
]
