export interface Artwork {
  src: string
  alt: string
  width: number
  height: number
  title: string
}

/**
 * Portrait unique du portfolio : la photo de Khadija El Haddad, détourée puis
 * placée sur un décor de temple au clair de lune rouge (halo rouge, nuages
 * dessinés, braises). Le visage n’est pas retouché.
 */
const portrait: Artwork = {
  src: '/art/portrait.jpg',
  width: 1121,
  height: 1403,
  title: 'Portrait sous la lune rouge',
  alt: 'Portrait de Khadija El Haddad, développeuse full-stack : hijab et sweat noir, bras croisés, devant une grande lune rouge avec un halo rouge, des nuages rouges dessinés et un temple au clair de lune.',
}

export const artworks = {
  hero: portrait,
  about: portrait,
  notFound: portrait,
} as const satisfies Record<string, Artwork>
