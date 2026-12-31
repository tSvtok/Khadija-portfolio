export type ProjectAccent = 'crimson' | 'sakura' | 'moon' | 'ember'
export type ProjectKind = 'stage' | 'fullstack' | 'backend' | 'frontend'

export interface StackGroup {
  label: string
  items: string[]
}

export interface Challenge {
  title: string
  problem: string
  solution: string
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  kind: ProjectKind
  kindLabel: string
  period: string
  location?: string
  year: string
  featured: boolean
  confidential: boolean
  accent: ProjectAccent
  summary: string
  context: string[]
  problem: string
  role: string
  architecture: string | null
  architectureFlow: string[]
  stackGroups: StackGroup[]
  filterTags: ProjectFilter[]
  challenges: Challenge[]
  solution: string[]
  results: string[]
  todo: string[]
  repoUrl?: string
  coverImage?: string
}

export const PROJECT_FILTERS = [
  'Python',
  'TypeScript',
  'React',
  'Vue.js',
  'Express',
  'NestJS',
  'MongoDB',
  'Docker',
  'AWS',
] as const

export type ProjectFilter = (typeof PROJECT_FILTERS)[number]

export const projects: Project[] = [
  {
    slug: 'toolshare',
    title: 'ToolShare',
    subtitle: 'Partage et gestion d’outils entre utilisateurs',
    kind: 'fullstack',
    kindLabel: 'Projet full-stack',
    period: 'Projet public',
    year: '2026',
    featured: true,
    confidential: false,
    accent: 'ember',
    summary:
      'Une application full-stack pour partager et gérer des outils entre utilisateurs, avec authentification JWT et API documentée.',
    context: [
      'ToolShare est une application de partage et de gestion d’outils entre utilisateurs.',
      'Le dépôt sépare une API Node.js / Express / Mongoose et une interface React / Vite.',
    ],
    problem:
      'Permettre à des utilisateurs de proposer, réserver et gérer des outils partagés, avec des rôles et une authentification sécurisée.',
    role:
      'Développement full-stack : API REST, authentification JWT, modèles Mongoose et interface React.',
    architecture:
      'L’interface React consomme l’API REST Express. Les routes passent par les middlewares d’authentification, de rôles et de validation, puis par les contrôleurs et les services. MongoDB stocke les utilisateurs et les outils. Swagger documente l’API.',
    architectureFlow: ['React + Vite', 'API REST Express', 'Services & validation', 'MongoDB'],
    stackGroups: [
      { label: 'Front-end', items: ['React', 'Vite', 'React Router', 'TanStack Query'] },
      { label: 'Back-end', items: ['Node.js', 'Express', 'JWT', 'bcrypt', 'Swagger / OpenAPI'] },
      { label: 'Données', items: ['MongoDB', 'Mongoose'] },
      { label: 'Infrastructure & tests', items: ['Docker Compose', 'Vitest'] },
    ],
    filterTags: ['React', 'Express', 'MongoDB', 'Docker'],
    challenges: [],
    solution: [
      'Une API REST avec authentification JWT et une interface React pour gérer le partage d’outils.',
    ],
    results: [],
    todo: [],
    repoUrl: 'https://github.com/tSvtok/toolShare-fullStack',
    coverImage: '/projects/toolshare.png',
  },
  {
    slug: 'factoryflow',
    title: 'FactoryFlow',
    subtitle: 'Ordres de production et matières premières',
    kind: 'fullstack',
    kindLabel: 'Projet full-stack',
    period: 'Projet public',
    year: '2026',
    featured: true,
    confidential: false,
    accent: 'crimson',
    summary:
      'Une application de gestion des ordres de production et des matières premières, avec des règles strictes pour protéger le stock.',
    context: [
      'FactoryFlow gère des ordres de production et des matières premières. Le backend est une API Node.js / Express avec MongoDB ; le frontend est construit avec React et Vite.',
      'Docker Compose lance l’ensemble. MongoDB tourne en replica set pour prendre en charge les transactions.',
    ],
    problem:
      'Suivre les ordres de production et le stock de matières premières sans risquer un stock négatif, un double démarrage d’ordre ou une recette modifiée après coup.',
    role:
      'Développement full-stack : API, règles métier, sécurité, tests et environnement Docker.',
    architecture:
      'Routes → middlewares (JWT, rôles, validation) → contrôleurs → services → dépôts → modèles MongoDB. Le démarrage d’un ordre — changement de statut, déduction du stock et mouvements — s’exécute dans une transaction MongoDB.',
    architectureFlow: ['React + Vite', 'API Express', 'Services & dépôts', 'MongoDB (replica set)'],
    stackGroups: [
      { label: 'Front-end', items: ['React', 'Vite'] },
      {
        label: 'Back-end',
        items: ['Node.js', 'Express', 'JWT', 'express-validator', 'Swagger / OpenAPI'],
      },
      { label: 'Données', items: ['MongoDB', 'Mongoose', 'Transactions'] },
      { label: 'Tests & infrastructure', items: ['Jest', 'Docker Compose'] },
    ],
    filterTags: ['React', 'Express', 'MongoDB', 'Docker'],
    challenges: [
      {
        title: 'Empêcher un stock négatif',
        problem:
          'Deux ordres lancés en même temps ne doivent pas consommer plus de matière que le stock disponible.',
        solution:
          'La déduction utilise une garde conditionnelle : la quantité disponible doit être supérieure ou égale au besoin. L’opération échoue sinon, dans la même transaction que le changement de statut.',
      },
      {
        title: 'Empêcher un double démarrage',
        problem: 'Un ordre ne doit passer de « planifié » à « en cours » qu’une seule fois.',
        solution:
          'Le changement de statut est une mise à jour conditionnelle. Un second démarrage ne trouve plus l’ordre dans l’état attendu et il est refusé.',
      },
      {
        title: 'Figer la recette des produits',
        problem: 'Modifier un produit ne doit pas changer la composition d’un ordre déjà créé.',
        solution:
          'Chaque ordre conserve un instantané de la composition de ses produits au moment de sa création.',
      },
    ],
    solution: [
      'Une API en couches avec des transactions MongoDB pour les opérations sensibles, des statuts explicites (planifié → en cours → terminé, ou planifié → annulé) et une gestion des rôles administrateur / opérateur.',
      'Des alertes de stock bas, un historique des mouvements et une documentation Swagger complètent l’ensemble.',
    ],
    results: [
      'Démarrage d’ordre atomique et stock jamais négatif.',
      'Un seul démarrage possible par ordre.',
      'Suivi des mouvements de stock et alertes de stock bas.',
      'API documentée avec Swagger et tests backend Jest.',
      'Installation complète via Docker Compose, avec création du premier administrateur.',
    ],
    todo: [],
    repoUrl: 'https://github.com/tSvtok/factoryflow-fullStack',
    coverImage: '/projects/factoryflow.png',
  },
  {
    slug: 'machinecaire',
    title: 'MachineCare',
    subtitle: 'Maintenance industrielle et suivi des incidents',
    kind: 'backend',
    kindLabel: 'Projet back-end',
    period: 'Projet public',
    year: '2026',
    featured: false,
    confidential: false,
    accent: 'moon',
    summary:
      'Une API REST pour la maintenance industrielle : utilisateurs authentifiés, gestion des machines et cycle de vie des incidents.',
    context: [
      'MachineCare est une API REST de gestion de la maintenance industrielle.',
      'Les utilisateurs authentifiés gèrent des fiches machines et signalent, suivent et résolvent des incidents.',
    ],
    problem:
      'Centraliser le suivi des machines et des incidents, avec des rôles, une authentification sécurisée et une documentation de l’API.',
    role:
      'Développement back-end : API REST Express, authentification JWT, modèles Mongoose, gestion des machines et des incidents, documentation Swagger.',
    architecture:
      'Routes HTTP → contrôleurs → modèles MongoDB, avec un middleware JWT pour protéger les routes utilisateur et maintenance. Une gestion centralisée des erreurs et une documentation Swagger / OpenAPI complètent l’API.',
    architectureFlow: ['Client HTTP', 'Routes Express', 'Contrôleurs', 'MongoDB / Mongoose'],
    stackGroups: [
      { label: 'Back-end', items: ['Node.js', 'Express', 'JWT', 'Swagger / OpenAPI'] },
      { label: 'Données', items: ['MongoDB', 'Mongoose'] },
    ],
    filterTags: ['Express', 'MongoDB'],
    challenges: [],
    solution: [
      'Une API REST avec authentification JWT, gestion des machines et cycle de vie des incidents, documentée avec Swagger.',
    ],
    results: [],
    todo: [
      'Détails des endpoints et des rôles.',
      'Défis techniques rencontrés et solutions apportées.',
      'Résultats mesurables ou retours.',
    ],
    repoUrl: 'https://github.com/tSvtok/machinecaire',
    coverImage: '/projects/machinecaire.png',
  },
  {
    slug: 'guideflow',
    title: 'GuideFlow',
    subtitle: 'Application de guidage et de parcours',
    kind: 'frontend',
    kindLabel: 'Projet front-end',
    period: 'Projet public',
    year: '2026',
    featured: false,
    confidential: false,
    accent: 'sakura',
    summary:
      'Une application pour guider des utilisateurs à travers des parcours et des étapes.',
    context: [
      'GuideFlow est un projet d’application de guidage.',
      'Les détails techniques et fonctionnels restent à préciser.',
    ],
    problem:
      'Aider des utilisateurs à suivre un parcours étape par étape.',
    role:
      'Développement de l’application. Le détail des contributions reste à préciser.',
    architecture: null,
    architectureFlow: [],
    stackGroups: [],
    filterTags: [],
    challenges: [],
    solution: [],
    results: [],
    todo: [
      'Stack technique et architecture détaillées.',
      'Fonctionnalités et parcours utilisateur.',
      'Défis techniques rencontrés et solutions apportées.',
      'Résultats mesurables ou retours.',
    ],
    repoUrl: undefined,
    coverImage: '/projects/guideflow.png',
  },
  {
    slug: 'codeblueprint',
    title: 'CodeBlueprint',
    subtitle: 'Modèles et gabarits de code',
    kind: 'frontend',
    kindLabel: 'Projet front-end',
    period: 'Projet public',
    year: '2026',
    featured: false,
    confidential: false,
    accent: 'ember',
    summary:
      'Un dépôt de modèles et de gabarits de code pour démarrer des projets rapidement.',
    context: [
      'CodeBlueprint est un dépôt de modèles et de gabarits de code.',
      'Le dépôt est actuellement vide ; les détails restent à préciser.',
    ],
    problem:
      'Fournir des points de départ réutilisables pour de nouveaux projets.',
    role:
      'Conception et mise en place des gabarits. Le détail des contributions reste à préciser.',
    architecture: null,
    architectureFlow: [],
    stackGroups: [],
    filterTags: [],
    challenges: [],
    solution: [],
    results: [],
    todo: [
      'Contenu et structure des gabarits.',
      'Stack technique et usage.',
      'Défis techniques rencontrés et solutions apportées.',
    ],
    repoUrl: 'https://github.com/tSvtok/CodeBlueprint',
    coverImage: '/projects/codeblueprint.png',
  },
  {
    slug: 'quizcore-api',
    title: 'QuizCore API',
    subtitle: 'Évaluations pédagogiques, de la classe à la note finale',
    kind: 'backend',
    kindLabel: 'Projet back-end',
    period: 'Projet public',
    year: '2026',
    featured: false,
    confidential: false,
    accent: 'moon',
    summary:
      'Une API REST NestJS / TypeScript qui gère les classes, les invitations, les quiz, les tentatives et la correction.',
    context: [
      'QuizCore est une API REST de gestion des évaluations pédagogiques. Elle gère les classes, les invitations internes, les quiz, les tentatives et la correction.',
      'Le projet suit un brief de sprint : « QuizCore — API REST de gestion des évaluations pédagogiques ».',
    ],
    problem:
      'Encadrer le cycle complet d’un quiz : créer une classe, inviter des apprenants, publier un quiz, recevoir une seule tentative et calculer une note juste, avec des droits stricts.',
    role:
      'Conception et développement de l’API : modules NestJS, schémas Mongoose, DTO, guards de rôles, règles métier, documentation Swagger et tests.',
    architecture:
      'API NestJS modulaire : auth, users, classes, invitations, quizzes, questions, attempts et grading. Les contrôleurs exposent HTTP, les services portent les règles métier, les DTO valident les entrées et les guards vérifient JWT et rôles. MongoDB / Mongoose stocke les données ; Swagger documente l’API.',
    architectureFlow: ['Client HTTP', 'Contrôleurs NestJS', 'Services & règles métier', 'MongoDB / Mongoose'],
    stackGroups: [
      {
        label: 'Back-end',
        items: [
          'NestJS',
          'TypeScript',
          'Passport',
          'JWT',
          'class-validator',
          'Swagger / OpenAPI',
        ],
      },
      { label: 'Données', items: ['MongoDB', 'Mongoose'] },
      { label: 'Tests & infrastructure', items: ['Jest', 'Supertest', 'Docker'] },
    ],
    filterTags: ['TypeScript', 'NestJS', 'MongoDB', 'Docker'],
    challenges: [
      {
        title: 'Une seule tentative par apprenant',
        problem: 'Un apprenant ne doit pas pouvoir soumettre plusieurs fois le même quiz.',
        solution:
          'Un index unique sur le couple (quiz, apprenant) protège la règle. La tentative est immuable une fois soumise.',
      },
      {
        title: 'Ne pas divulguer les bonnes réponses',
        problem:
          'Les apprenants ont besoin des questions, mais pas des réponses ni des guides de correction.',
        solution:
          'Un quiz publié est nettoyé avant d’être envoyé aux apprenants. Les réponses et les guides restent côté formateur.',
      },
      {
        title: 'Corriger QCM et réponses libres',
        problem:
          'Les QCM demandent une correction exacte, tandis que les réponses libres demandent une correction manuelle.',
        solution:
          'Les QCM ne donnent des points que si l’ensemble coché est exactement le bon ensemble, sans point partiel. Les réponses EXPLAIN sont notées entre 0 et le maximum. La note finale est calculée quand toutes les réponses sont corrigées.',
      },
    ],
    solution: [
      'Un workflow de quiz en trois états — brouillon → publié → clôturé — avec des règles de publication, un contenu figé après publication et des invitations internes par e-mail.',
      'Deux rôles, formateur et apprenant, avec des guards JWT et de rôles. Une seed de démonstration crée les comptes, une classe et des quiz d’exemple.',
    ],
    results: [
      'Couverture du cycle complet : classes, invitations, quiz, questions, tentatives et correction.',
      'Une tentative unique et immuable par apprenant et par quiz.',
      'Correction automatique des QCM et correction manuelle des réponses libres.',
      'Documentation Swagger sur /api et validation globale des DTO.',
    ],
    todo: [],
    repoUrl: 'https://github.com/tSvtok/quizCoreAPI',
    coverImage: '/projects/quizcore-api.png',
  },
  {
    slug: 'bsahty',
    title: 'B-SSAHTY',
    subtitle: 'Plateforme sociale pour les sportifs',
    kind: 'fullstack',
    kindLabel: 'Projet full-stack',
    period: 'Projet public',
    year: '2026',
    featured: true,
    confidential: false,
    accent: 'sakura',
    summary:
      'Une plateforme sociale pour les sportifs : partage de parcours, matchs locaux et découverte de spots sportifs.',
    context: [
      'B-SSAHTY est une plateforme sociale pour les sportifs : partage de parcours sportifs, organisation de matchs locaux et découverte de spots sportifs.',
      'Le backend est une API Laravel 12 ; le frontend est une SPA Vue 3 avec Vite et Tailwind CSS. Docker Compose lance l’ensemble.',
    ],
    problem:
      'Permettre aux sportifs de se connecter, de partager leur parcours, de trouver des matchs à proximité et de découvrir des spots sportifs.',
    role:
      'Développement full-stack : API Laravel, modèles, authentification et interface Vue 3.',
    architecture:
      'Backend Laravel 12 exposant une API REST, frontend Vue 3 SPA avec Vite et Tailwind CSS. PostgreSQL ou MySQL stocke les données. Laravel Reverb gère le temps réel. Docker Compose lance l’ensemble.',
    architectureFlow: ['Vue 3 + Vite', 'API Laravel 12', 'PostgreSQL / MySQL'],
    stackGroups: [
      { label: 'Front-end', items: ['Vue 3', 'Vite', 'Tailwind CSS', 'Pinia'] },
      { label: 'Back-end', items: ['Laravel 12', 'PHP 8.4', 'Laravel Reverb'] },
      { label: 'Données', items: ['PostgreSQL', 'MySQL'] },
      { label: 'Infrastructure', items: ['Docker', 'Docker Compose'] },
    ],
    filterTags: ['Vue.js', 'Docker'],
    challenges: [],
    solution: [
      'Une plateforme sociale avec fil d’actualité, profils sportifs, matchs locaux et carte interactive des spots sportifs.',
    ],
    results: [],
    todo: [
      'Détails des modules et des rôles.',
      'Défis techniques rencontrés et solutions apportées.',
      'Résultats mesurables ou retours.',
    ],
    repoUrl: 'https://github.com/tSvtok/bsahty',
    coverImage: '/projects/bsahty.png',
  },
  {
    slug: 'quizy',
    title: 'Quizy',
    subtitle: 'Quiz interactif à niveaux',
    kind: 'frontend',
    kindLabel: 'Projet front-end',
    period: 'Projet public',
    year: '2026',
    featured: false,
    confidential: false,
    accent: 'moon',
    summary:
      'Une application de quiz interactive avec trois niveaux, un minuteur global et un historique des scores.',
    context: [
      'Quizy est une application de quiz construite avec Vue 3, TypeScript et Tailwind CSS.',
      'Elle propose trois niveaux de cinq questions, un minuteur global de cinq minutes, un système de score et un historique persistant.',
    ],
    problem:
      'Proposer une expérience de quiz ludique et chronométrée, avec des niveaux de difficulté et un suivi des scores.',
    role:
      'Développement front-end : composants Vue 3, gestion d’état Pinia, routage et effets sonores.',
    architecture:
      'Application Vue 3 avec Composition API et <script setup>, routage Vue Router, état Pinia et styles Tailwind CSS. Les données de quiz sont simulées avec Axios et un adaptateur mock. Les scores sont persistés dans le navigateur.',
    architectureFlow: ['Vue 3 + Vite', 'Vue Router', 'Pinia', 'Tailwind CSS'],
    stackGroups: [
      { label: 'Front-end', items: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Pinia', 'Vue Router', 'Vite'] },
      { label: 'Stockage', items: ['localStorage'] },
    ],
    filterTags: ['Vue.js', 'TypeScript'],
    challenges: [],
    solution: [
      'Un quiz à trois niveaux avec minuteur global, score par question, seuils de réussite et effets sonores.',
    ],
    results: [
      'Trois niveaux de cinq questions.',
      'Minuteur global de cinq minutes.',
      'Historique persistant des meilleurs scores.',
    ],
    todo: [],
    repoUrl: 'https://github.com/tSvtok/quizy',
    coverImage: '/projects/quizy.png',
  },
]
