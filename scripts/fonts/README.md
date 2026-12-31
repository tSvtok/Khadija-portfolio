# Polices pour l’image Open Graph

Ces fichiers TTF viennent de Google Fonts et servent uniquement à convertir le texte de `public/og-image.png` en tracés vectoriels avec `opentype.js`. Sans cela, librsvg dépend des polices du système, qui peuvent être absentes.

- **Cormorant Garamond** — Medium Italic et SemiBold — licence SIL Open Font License 1.1
- **Manrope** — Medium et Bold — licence SIL Open Font License 1.1
- **JetBrains Mono** — Medium — licence SIL Open Font License 1.1

Sources : `fonts.googleapis.com/css2` pour les familles Cormorant Garamond, Manrope et JetBrains Mono, puis les fichiers TTF servis par `fonts.gstatic.com`.

Le site charge ses polices avec `next/font/google`. Ces fichiers ne sont pas utilisés par l’application elle-même.
