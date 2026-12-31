import { mkdir } from 'node:fs/promises'
import { createWriteStream } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import PDFDocument from 'pdfkit'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputPath = path.join(root, 'public/resume/cv-khadija-el-haddad.pdf')

const PAGE_WIDTH = 595.28
const PAGE_HEIGHT = 841.89
const MARGIN = 50
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2
const BOTTOM_LIMIT = PAGE_HEIGHT - 58

const COLORS = {
  ink: '#14141C',
  body: '#2F2F3A',
  muted: '#63636D',
  soft: '#85858F',
  crimson: '#C1121F',
  line: '#DDDDE4',
  panel: '#F5F5F7',
}

const content = {
  name: 'Khadija El Haddad',
  title: 'Développeuse Full-Stack',
  email: '01el.haddad.khadija@gmail.com',
  location: 'Maroc',
  github: 'github.com/tSvtok',
  linkedin: 'linkedin.com/in/khadijaelhaddad',
  profile:
    'Développeuse full-stack formée en sciences des données. Je construis des API claires, des interfaces soignées et des applications complètes, de la base de données au déploiement. À l’aise avec React, Vue.js / Nuxt.js, Node.js, NestJS, Laravel, Python et Docker.',
  experiences: [
    {
      company: 'TracX',
      location: 'Casablanca',
      period: 'Juil. 2026 – Sept. 2026',
      role: 'Stagiaire Développeuse Full-Stack',
      summary:
        'Développement de CARGOVA, une plateforme de gestion du transport de marchandises et de mise en relation.',
      highlights: [
        'Mise en relation de clients entreprises, dépôts et particuliers avec des transporteurs indépendants et des sociétés de transport.',
        'API REST en Python et interfaces en TypeScript avec Vue.js / Nuxt.js.',
        'Environnement de travail avec bases de données, Docker et AWS.',
      ],
      stack: 'Python · API REST · TypeScript · Vue.js · Nuxt.js · Docker · AWS',
    },
    {
      company: 'Landmark Agency',
      location: 'Oujda',
      period: 'Mai 2026 – Juil. 2026',
      role: 'Stagiaire Développeuse Full-Stack',
      summary:
        'Développement d’AL ANDALOUS, une application de gestion de stock et de matières premières avec un chatbot IA / NLP.',
      highlights: [
        'Le chatbot analyse les requêtes et renvoie des retours, des statistiques et des informations sur l’activité en cours.',
        'API REST en Python et interfaces en TypeScript avec Vue.js / Nuxt.js.',
        'Intégration d’une brique d’intelligence artificielle et d’un chatbot.',
      ],
      stack: 'Python · API REST · TypeScript · Vue.js · Nuxt.js · IA / NLP · Chatbot',
    },
  ],
  education: [
    {
      degree: 'Développement Full-Stack',
      school: 'YouCode · Safi',
      period: '2025 – présent',
      description:
        'Formation intensive au développement web : applications complètes, API, bases de données, tests et déploiements conteneurisés.',
    },
    {
      degree: 'Licence Sciences des Données',
      school: 'UMP · Oujda',
      period: '2021 – 2024',
      description:
        'Données, statistiques et bases de la programmation. Un socle pour structurer les problèmes avant d’écrire le code.',
    },
    {
      degree: 'Baccalauréat Sciences Mathématiques A',
      school: '',
      period: '',
      description: 'Parcours scientifique, tourné vers le raisonnement et la résolution de problèmes.',
    },
  ],
  skillGroups: [
    {
      title: 'Front-end',
      items: 'React · React Router · Vite · Tailwind CSS · TanStack Query · Vue.js · Nuxt.js · Leaflet · Recharts',
    },
    {
      title: 'Back-end',
      items: 'Node.js · Express · NestJS · Laravel · API REST · Python · JWT & rôles · Swagger / OpenAPI · Chatbot IA / NLP',
    },
    {
      title: 'Données',
      items: 'MongoDB · Mongoose · PostgreSQL / PostGIS · GeoJSON · Turf.js',
    },
    {
      title: 'Langages',
      items: 'JavaScript · TypeScript · Python · PHP · HTML / CSS',
    },
    {
      title: 'DevOps & outils',
      items: 'Docker · Docker Compose · AWS · Nginx · Git / GitHub',
    },
    {
      title: 'Qualité & sécurité',
      items: 'Jest · Supertest · Vitest · React Testing Library · Joi · express-validator · Helmet',
    },
  ],
  projects: [
    {
      title: 'CARGOVA',
      text: 'Plateforme de gestion du transport de marchandises et de mise en relation entre clients et transporteurs. Stage TracX.',
      stack: 'Python · API REST · TypeScript · Vue.js · Nuxt.js · Docker · AWS',
    },
    {
      title: 'AL ANDALOUS',
      text: 'Gestion de stock et de matières premières avec un chatbot IA / NLP pour interroger l’activité. Stage Landmark Agency.',
      stack: 'Python · API REST · TypeScript · Vue.js · Nuxt.js · IA / NLP',
    },
    {
      title: 'GeoAssist',
      text: 'Application d’interventions techniques géolocalisées : carte, secteurs GeoJSON, rôles et API REST.',
      stack: 'React · Leaflet · Express · MongoDB · Turf.js · Docker',
    },
    {
      title: 'FactoryFlow',
      text: 'Ordres de production et matières premières, avec transactions MongoDB et garde-fous sur le stock.',
      stack: 'React · Vite · Express · MongoDB · JWT · Docker',
    },
    {
      title: 'QuizCore API',
      text: 'API REST de gestion de classes, quiz, tentatives et correction, avec rôles et documentation Swagger.',
      stack: 'NestJS · TypeScript · MongoDB · JWT · Jest · Docker',
    },
    {
      title: 'FactoryPulse',
      text: 'Tableau de bord, Kanban et liste filtrable pour suivre l’état d’un parc de machines.',
      stack: 'React · Vite · Tailwind CSS · React Router · Recharts',
    },
  ],
}

await mkdir(path.dirname(outputPath), { recursive: true })

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: MARGIN, bottom: 50, left: MARGIN, right: MARGIN },
  bufferPages: true,
  info: {
    Title: 'CV — Khadija El Haddad, Développeuse Full-Stack',
    Author: 'Khadija El Haddad',
    Subject: 'CV en ligne et PDF',
    Keywords: 'développeuse full-stack, React, Vue.js, Nuxt.js, NestJS, Python, Docker, Maroc',
  },
})

const stream = createWriteStream(outputPath)
doc.pipe(stream)

let y = MARGIN

function ensureSpace(height) {
  if (y + height > BOTTOM_LIMIT) {
    doc.addPage()
    y = MARGIN
  }
}

function sectionTitle(title) {
  ensureSpace(46)
  y += 8
  doc
    .font('Helvetica-Bold')
    .fontSize(8.5)
    .fillColor(COLORS.crimson)
    .text(title.toUpperCase(), MARGIN, y, { characterSpacing: 1.3, lineBreak: false })
  y += 15
  doc.moveTo(MARGIN, y).lineTo(PAGE_WIDTH - MARGIN, y).lineWidth(0.7).strokeColor(COLORS.line).stroke()
  y += 11
}

function paragraph(text, options = {}) {
  const { size = 9.5, width = CONTENT_WIDTH, color = COLORS.body, gap = 5, indent = 0 } = options
  ensureSpace(24)
  doc
    .font('Helvetica')
    .fontSize(size)
    .fillColor(color)
    .text(text, MARGIN + indent, y, { width, lineGap: 2.4 })
  y = doc.y + gap
}

function bullet(text) {
  ensureSpace(24)
  doc.circle(MARGIN + 3.2, y + 4, 1.5).fill(COLORS.crimson)
  doc
    .font('Helvetica')
    .fontSize(9)
    .fillColor(COLORS.body)
    .text(text, MARGIN + 12, y, { width: CONTENT_WIDTH - 12, lineGap: 2.4 })
  y = doc.y + 3.5
}

function entryHeader(title, subtitle, period) {
  ensureSpace(52)
  doc
    .font('Helvetica-Bold')
    .fontSize(11.5)
    .fillColor(COLORS.ink)
    .text(title, MARGIN, y, { width: CONTENT_WIDTH - 152, lineBreak: false })
  if (period) {
    doc
      .font('Helvetica')
      .fontSize(8)
      .fillColor(COLORS.muted)
      .text(period, PAGE_WIDTH - MARGIN - 150, y + 2.5, { width: 150, align: 'right', lineBreak: false })
  }
  y += 15.5
  if (subtitle) {
    doc
      .font('Helvetica')
      .fontSize(9.3)
      .fillColor(COLORS.muted)
      .text(subtitle, MARGIN, y, { width: CONTENT_WIDTH, lineGap: 2 })
    y = doc.y + 4
  }
}

// ---------- En-tête ----------
doc
  .font('Times-Bold')
  .fontSize(27)
  .fillColor(COLORS.ink)
  .text(content.name, MARGIN, y, { lineBreak: false })
y += 31
doc
  .font('Helvetica')
  .fontSize(8.5)
  .fillColor(COLORS.crimson)
  .text(content.title.toUpperCase(), MARGIN, y, { characterSpacing: 1.6, lineBreak: false })
y += 19

const contactLine = `${content.email}  ·  ${content.location}  ·  ${content.github}  ·  ${content.linkedin}`
doc
  .font('Helvetica')
  .fontSize(8.3)
  .fillColor(COLORS.muted)
  .text(contactLine, MARGIN, y, { width: CONTENT_WIDTH, lineGap: 2 })
y = doc.y + 8

doc.moveTo(MARGIN, y).lineTo(PAGE_WIDTH - MARGIN, y).lineWidth(1.4).strokeColor(COLORS.crimson).stroke()
y += 12

// ---------- Profil ----------
sectionTitle('Profil')
paragraph(content.profile)

// ---------- Expérience ----------
sectionTitle('Expérience')
for (const job of content.experiences) {
  entryHeader(job.company, `${job.role} · ${job.location}`, job.period)
  paragraph(job.summary, { size: 9.2, gap: 4 })
  for (const highlight of job.highlights) bullet(highlight)
  paragraph(job.stack, { size: 8.1, color: COLORS.muted, gap: 9 })
}

// ---------- Formation ----------
sectionTitle('Formation')
for (const item of content.education) {
  entryHeader(item.degree, item.school, item.period)
  paragraph(item.description, { size: 9.2, gap: 8 })
}

// ---------- Compétences ----------
sectionTitle('Compétences')
for (const group of content.skillGroups) {
  ensureSpace(30)
  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.ink)
    .text(`${group.title} : `, MARGIN, y, { continued: true, lineGap: 2.4 })
    .font('Helvetica')
    .fillColor(COLORS.body)
    .text(group.items, { width: CONTENT_WIDTH, lineGap: 2.4 })
  y = doc.y + 4.5
}

// ---------- Projets ----------
sectionTitle('Projets sélectionnés')
for (const project of content.projects) {
  ensureSpace(50)
  doc
    .font('Helvetica-Bold')
    .fontSize(9.6)
    .fillColor(COLORS.ink)
    .text(project.title, MARGIN, y, { lineBreak: false })
  y += 13
  doc
    .font('Helvetica')
    .fontSize(8.8)
    .fillColor(COLORS.body)
    .text(project.text, MARGIN, y, { width: CONTENT_WIDTH, lineGap: 2.2 })
  y = doc.y + 2
  doc
    .font('Helvetica')
    .fontSize(7.9)
    .fillColor(COLORS.muted)
    .text(project.stack, MARGIN, y, { width: CONTENT_WIDTH, lineGap: 2 })
  y = doc.y + 8
}

// ---------- Pieds de page ----------
const range = doc.bufferedPageRange()
for (let index = range.start; index < range.start + range.count; index += 1) {
  doc.switchToPage(index)
  // Sans marge basse nulle, PDFKit ajoute une page vide sous le pied de page.
  doc.page.margins.bottom = 0
  doc
    .font('Helvetica')
    .fontSize(7.5)
    .fillColor(COLORS.soft)
    .text('Khadija El Haddad — Développeuse Full-Stack', MARGIN, PAGE_HEIGHT - 34, { lineBreak: false })
  doc
    .font('Helvetica')
    .fontSize(7.5)
    .fillColor(COLORS.soft)
    .text(`${index + 1} / ${range.count}`, PAGE_WIDTH - MARGIN - 60, PAGE_HEIGHT - 34, {
      width: 60,
      align: 'right',
      lineBreak: false,
    })
  doc.page.margins.bottom = 50
}

doc.end()

await new Promise((resolve, reject) => {
  stream.on('finish', resolve)
  stream.on('error', reject)
})

console.log('CV PDF généré : public/resume/cv-khadija-el-haddad.pdf')
