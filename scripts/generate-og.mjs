import { readFileSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const width = 1200
const height = 630
const artWidth = 470

function loadFont(fileName) {
  const buffer = readFileSync(path.join(root, 'scripts/fonts', fileName))
  const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength)
  return opentype.parse(arrayBuffer)
}

const fonts = {
  display: loadFont('CormorantGaramond-SemiBold.ttf'),
  displayItalic: loadFont('CormorantGaramond-MediumItalic.ttf'),
  sans: loadFont('Manrope-Medium.ttf'),
  sansBold: loadFont('Manrope-Bold.ttf'),
  mono: loadFont('JetBrainsMono-Medium.ttf'),
}

/**
 * Convertit un texte en tracés SVG avec opentype.js.
 * Le rendu ne dépend donc pas des polices installées sur la machine.
 */
function textAsPath(font, text, { x, y, size, letterSpacing = 0, fill, opacity = 1 }) {
  const glyphs = font.stringToGlyphs(text)
  const scale = size / font.unitsPerEm
  let cursor = 0
  let pathData = ''

  glyphs.forEach((glyph, index) => {
    if (glyph.name !== 'space') {
      pathData += `${glyph.getPath(cursor, 0, size).toPathData(2)} `
    }

    const nextGlyph = glyphs[index + 1]
    cursor += glyph.advanceWidth * scale + letterSpacing
    if (nextGlyph && typeof font.getKerningValue === 'function') {
      cursor += font.getKerningValue(glyph, nextGlyph) * scale
    }
  })

  const opacityAttribute = opacity < 1 ? ` fill-opacity="${opacity}"` : ''
  return `<g transform="translate(${x} ${y})"><path d="${pathData.trim()}" fill="${fill}"${opacityAttribute}/></g>`
}

const hero = await sharp(path.join(root, 'public/art/portrait.jpg'))
  .resize(artWidth, height, { fit: 'cover', position: 'top' })
  .png()
  .toBuffer()

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="glow" cx="18%" cy="28%" r="72%">
      <stop offset="0" stop-color="#C1121F" stop-opacity="0.42"/>
      <stop offset="0.5" stop-color="#7A0C14" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#0A0A0F" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#F5F0F0" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="#0A0A0F"/>
  <rect width="${width}" height="${height}" fill="url(#grid)"/>
  <rect width="${width}" height="${height}" fill="url(#glow)"/>
  <circle cx="965" cy="260" r="250" fill="none" stroke="#FFB7C5" stroke-opacity="0.16" stroke-width="2"/>
  <circle cx="965" cy="260" r="300" fill="none" stroke="#FFB7C5" stroke-opacity="0.07" stroke-width="2"/>
  <rect x="26" y="26" width="1148" height="578" rx="26" fill="none" stroke="#F5F0F0" stroke-opacity="0.13" stroke-width="2"/>
</svg>
`)

const blend = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="fadeRight" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0A0A0F" stop-opacity="1"/>
      <stop offset="0.55" stop-color="#0A0A0F" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#0A0A0F" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.45" stop-color="#0A0A0F" stop-opacity="0"/>
      <stop offset="1" stop-color="#0A0A0F" stop-opacity="0.92"/>
    </linearGradient>
  </defs>
  <rect x="650" y="0" width="260" height="${height}" fill="url(#fadeRight)"/>
  <rect x="700" y="250" width="500" height="380" fill="url(#bottom)"/>
</svg>
`)

const typography = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <line x1="72" y1="112" x2="124" y2="112" stroke="#C1121F" stroke-width="3"/>
  <line x1="72" y1="506" x2="660" y2="506" stroke="#F5F0F0" stroke-opacity="0.13" stroke-width="1"/>
  <circle cx="80" cy="552" r="5" fill="#C1121F"/>
  ${textAsPath(fonts.mono, 'PORTFOLIO · DÉVELOPPEUSE FULL-STACK', {
    x: 138,
    y: 117,
    size: 13.5,
    letterSpacing: 2.35,
    fill: '#FFB7C5',
  })}
  ${textAsPath(fonts.display, 'Khadija', {
    x: 64,
    y: 242,
    size: 104,
    letterSpacing: -1.6,
    fill: '#F5F0F0',
  })}
  ${textAsPath(fonts.displayItalic, 'El Haddad', {
    x: 64,
    y: 348,
    size: 104,
    letterSpacing: -1.2,
    fill: '#FFB7C5',
  })}
  ${textAsPath(fonts.sans, 'Des API solides. Des interfaces soignées.', {
    x: 72,
    y: 406,
    size: 23.5,
    fill: '#F5F0F0',
    opacity: 0.87,
  })}
  ${textAsPath(fonts.sans, 'CARGOVA · AL ANDALOUS · GeoAssist · FactoryFlow', {
    x: 72,
    y: 443,
    size: 17.5,
    fill: '#F5F0F0',
    opacity: 0.62,
  })}
  ${textAsPath(fonts.mono, 'REACT · VUE / NUXT · NESTJS · PYTHON · DOCKER', {
    x: 98,
    y: 557,
    size: 12.5,
    letterSpacing: 0.95,
    fill: '#F5F0F0',
    opacity: 0.72,
  })}
  ${textAsPath(fonts.mono, 'Développeuse Full-Stack · Maroc', {
    x: 72,
    y: 588,
    size: 12.5,
    letterSpacing: 0.6,
    fill: '#FFB7C5',
    opacity: 0.85,
  })}
</svg>
`)

await mkdir(path.join(root, 'public'), { recursive: true })

await sharp({
  create: {
    width,
    height,
    channels: 4,
    background: '#0A0A0F',
  },
})
  .composite([
    { input: background, left: 0, top: 0 },
    { input: hero, left: width - artWidth, top: 0 },
    { input: blend, left: 0, top: 0 },
    { input: typography, left: 0, top: 0 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'public/og-image.png'))

console.log('Image Open Graph générée : public/og-image.png (1200 × 630).')
