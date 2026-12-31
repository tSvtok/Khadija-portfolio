# Portfolio — Khadija El Haddad

Portfolio personnel de **Khadija El Haddad**, développeuse full-stack au Maroc.
Direction artistique « crimson night » : nuit presque noire, cramoisi, sakura, lune rouge, pluie binaire et pétales 3D. Le portrait réel de Khadija sous la lune rouge accompagne les pages Accueil, À propos et 404, et la vidéo d’introduction se lance en plein écran au chargement de l’accueil.

Le site est en français, prêt à déployer sur Vercel, avec un formulaire de contact fonctionnel (Resend), un CV téléchargeable et une image Open Graph.

## Stack

- **Next.js 16** (App Router) et **React 19**
- **TypeScript** en mode strict
- **Tailwind CSS 4**
- **React Three Fiber**, **drei** et **three** pour les pétales de sakura 3D (instanciés)
- **Framer Motion** pour les entrées, révélations au scroll, cartes inclinables et transitions
- **Resend** (API REST) pour l'envoi des messages
- Contenu typé dans `src/data/`

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Hero, à propos, compétences, projets sélectionnés, expérience, contact |
| `/projects` | Tous les projets, filtrables par technologie |
| `/projects/[slug]` | Étude de cas : contexte, problème, rôle, architecture, stack, défis, solution, résultats |
| `/about` | Parcours des données au full-stack, formation, compétences |
| `/resume` | CV web et bouton de téléchargement du PDF |
| `/contact` | Formulaire validé et liens sociaux |
| 404 | Page personnalisée avec illustration |

Les projets CARGOVA et AL ANDALOUS sont des projets de stage **confidentiels** : ils restent en texte seul. Aucune capture d'écran, aucun code privé, aucune donnée client n'est publié. Les informations manquantes sont affichées comme « À compléter ».

## Démarrage

Prérequis : **Node.js 20.9 ou plus récent** et npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Sans clé Resend, le site et le formulaire fonctionnent en mode local : la validation passe, puis un message explique que l'envoi d'e-mail n'est pas encore configuré.

Vérifications utiles :

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Variables d'environnement

Copier `.env.example` vers `.env.local` (ou renseigner les variables dans Vercel).

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique complète, sans slash final. Sert au `canonical`, au sitemap, à `robots.txt`, à Open Graph et aux données structurées. |
| `RESEND_API_KEY` | Clé API Resend. **Secret serveur uniquement**, jamais préfixée `NEXT_PUBLIC_`. |
| `CONTACT_TO_EMAIL` | Adresse qui reçoit les messages. Par défaut : `01el.haddad.khadija@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Expéditeur vérifié dans Resend, par exemple `Portfolio Khadija <contact@votre-domaine.com>`. |

Après avoir changé `NEXT_PUBLIC_SITE_URL`, relancez le serveur ou relancez le build : la valeur est intégrée aux pages générées.

## Formulaire de contact

Le formulaire envoie un `POST` JSON vers `/api/contact` (`src/app/api/contact/route.ts`).

- Les champs `name`, `email`, `subject`, `message` et `consent` sont validés côté client **et** côté serveur (`src/lib/contact-schema.ts`).
- Le champ piège `website`, invisible pour les visiteurs, ignore les robots sans envoyer d'e-mail.
- Limite simple de **5 messages par 10 minutes et par IP** (mémoire du processus ; elle se réinitialise au redémarrage ou au froid serverless).
- Les messages sont envoyés via `POST https://api.resend.com/emails`, avec `reply_to` réglé sur l'adresse du visiteur.
- Le site ne stocke pas les messages dans une base de données.

Mettre en service l'envoi réel :

1. Créer un compte sur [Resend](https://resend.com) et une clé API.
2. Pour un test rapide, utiliser `onboarding@resend.dev` comme expéditeur : Resend n'autorise l'envoi que vers l'adresse e-mail du compte. Pour la production, vérifier un domaine et utiliser une adresse de ce domaine.
3. Renseigner `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` et `CONTACT_TO_EMAIL`.
4. Envoyer un message test et vérifier la réception ainsi que la réponse directe (`reply_to`).

Réponses de l'API : `200` si le message est accepté (ou si le pot de miel est rempli), `400` si le corps JSON est invalide, `422` avec le détail des champs, `429` en cas de limite atteinte, `503` avec `EMAIL_NOT_CONFIGURED` si la clé manque, `502` si Resend refuse l'envoi.

## Modifier le contenu

Tout le contenu est centralisé dans `src/data/` :

| Fichier | À modifier pour… |
| --- | --- |
| `src/data/site.ts` | Nom, titre, e-mail, localisation, liens GitHub et LinkedIn, navigation, description SEO, URL. |
| `src/data/projects.ts` | Projets, filtres, études de cas, ordre d'affichage, projets « sélectionnés », dépôts publics, éléments à compléter. |
| `src/data/skills.ts` | Familles de compétences et technologies. |
| `src/data/experience.ts` | Expériences et formations (affichées aussi sur `/about` et `/resume`). |
| `src/data/art.ts` | Chemins, dimensions, textes alternatifs et prompts des illustrations. |

### Projets

Chaque projet est un objet de `src/data/projects.ts` :

- `featured: true` : apparaît dans la section « Projets sélectionnés » de l'accueil.
- `confidential: true` : badge confidentiel, aucun bouton de dépôt, section « Informations à compléter » si `todo` n'est pas vide.
- `filterTags` : technologies utilisées par les boutons de filtre de `/projects`. Elles doivent correspondre à des noms affichés dans `stackGroups` ou dans les tags.
- `architecture: null` ou `challenges: []` : affiche le libellé « À compléter » dans l'étude de cas.
- `repoUrl` : lien vers le dépôt public ; à ne renseigner que pour les projets publics.

Pour ajouter un projet public, dupliquer un objet existant, changer le `slug` (unique), renseigner les textes à partir de faits vérifiés, puis ajouter éventuellement `repoUrl`. Pour un projet confidentiel, laisser `architecture: null` et lister les manques dans `todo` plutôt que d'inventer des détails.

### CARGOVA et AL ANDALOUS

Les deux études de cas contiennent déjà les faits confirmés (entreprise, période, lieu, contexte, stack, rôle général). Il reste à compléter, dans `src/data/projects.ts` :

- l'architecture technique détaillée et les flux ;
- les défis techniques rencontrés et les solutions ;
- les résultats mesurables ou retours de stage.

Ne publier une capture, un extrait de code ou une donnée client qu'après avoir obtenu l'accord de l'entreprise. Sinon, laisser ces sections en « À compléter ».

## Illustrations, CV et image Open Graph

### Visuels

Les visuels sont dans `public/art/` et `public/media/` :

- `portrait.jpg` — portrait réel de Khadija sous la lune rouge (1121 × 1403), utilisé dans le hero, la section À propos, la page À propos, la page 404 et l'image Open Graph ;
- `intro-poster.jpg` — image d'attente de l'intro (1920 × 1080) ;
- `../media/khadija-portfolio-intro.mp4` — vidéo d'introduction (1920 × 1080, 20 s), lancée en plein écran avant le hero.

Le portrait est une photo de Khadija détourée, placée sur un décor de temple au clair de lune rouge ; le visage n'est pas retouché. Détails dans [`public/art/README.md`](public/art/README.md). Pour remplacer le visuel, déposer le nouveau fichier dans `public/art/` puis mettre à jour `src`, `width`, `height` et `alt` dans `src/data/art.ts`.

### CV PDF

Le PDF est généré par `scripts/generate-resume.mjs` avec PDFKit :

```bash
npm run resume
```

Sortie : `public/resume/cv-khadija-el-haddad.pdf`. Les expériences et formations du PDF sont recopiées dans le script ; si vous modifiez `src/data/experience.ts`, mettez aussi à jour le script et régénérez le PDF. Le bouton de `/resume` pointe vers `siteConfig.resumePath`.

### Image Open Graph

```bash
npm run og
```

Sortie : `public/og-image.png` (1200 × 630). Le script `scripts/generate-og.mjs` utilise `sharp` et `opentype.js` avec les polices TTF fournies dans `scripts/fonts/` (licences OFL, voir `scripts/fonts/README.md`). Le texte est converti en tracés vectoriels pour ne pas dépendre des polices du système. Pour modifier le texte ou les couleurs de l'image, éditer le script puis relancer la commande.

## Déploiement sur Vercel

1. Pousser le dépôt sur GitHub (ou importer le dossier dans Vercel).
2. Dans Vercel : **Add New → Project**, sélectionner le dépôt. Le framework Next.js est détecté automatiquement ; les réglages par défaut (`npm run build`) conviennent.
3. Ajouter les variables d'environnement dans **Settings → Environment Variables** :
   - `NEXT_PUBLIC_SITE_URL` = l'URL finale du site, par exemple `https://votre-projet.vercel.app` (ou le domaine personnalisé) ;
   - `RESEND_API_KEY` ;
   - `CONTACT_TO_EMAIL` ;
   - `CONTACT_FROM_EMAIL`.
4. Déployer, puis vérifier `/sitemap.xml`, `/robots.txt`, les métadonnées Open Graph, le téléchargement du CV et l'envoi réel d'un message.
5. Si un domaine personnalisé est ajouté plus tard, mettre à jour `NEXT_PUBLIC_SITE_URL` et redéployer.

Aucun secret n'est commité. `.env.local` et les fichiers `.env*.local` sont ignorés par Git ; seul `.env.example` est versionné. Le PDF et l'image Open Graph sont déjà générés dans `public/` : les scripts `og` et `resume` ne sont pas nécessaires dans la commande de build Vercel.

## Structure du projet

```text
public/
  art/                    Illustrations originales + prompts
  resume/                 CV PDF
  og-image.png            Image Open Graph
scripts/
  generate-og.mjs         Génération de l'image Open Graph
  generate-resume.mjs     Génération du CV PDF
  fonts/                  Polices TTF (OFL) pour l'image Open Graph
src/
  app/
    layout.tsx            Métadonnées, JSON-LD, en-tête, pied de page
    template.tsx          Transition de page
    page.tsx              Accueil
    projects/             Liste et études de cas
    about/, resume/, contact/
    api/contact/route.ts  Envoi du formulaire
    sitemap.ts, robots.ts, not-found.tsx, icon.svg
    globals.css           Thème, composants utilitaires, impression, reduced motion
  components/
    backgrounds/          Pluie binaire et atmosphère
    three/                Pétales 3D instanciés
    motion/               Reveal, Typewriter, TiltCard
    home/, projects/, layout/, contact/, ui/
  data/                   Contenu typé (site, projets, compétences, expérience, art)
  lib/                    Projets, SEO, validation du contact, utilitaires
```

## Animations, accessibilité et performances

- La 3D (pétales) est chargée en import dynamique avec `ssr: false`. Le canvas interactif n'est monté que si WebGL est disponible ; sinon, des pétales CSS statiques prennent le relais.
- Moins de pétales sur mobile (22 au lieu de 56).
- La pluie binaire et les pétales se mettent en pause quand l'onglet est masqué (`document.visibilityState`).
- `prefers-reduced-motion: reduce` désactive les animations d'entrée, la machine à écrire, le parallaxe, le tilt et les pétales 3D ; le contenu reste immédiatement visible et les pétales deviennent statiques.
- Le menu mobile gère `aria-expanded`, le focus, la touche Échap et le verrouillage du scroll.
- Navigation au clavier, lien d'évitement, textes alternatifs, contrastes élevés, formulaire avec résumé d'erreurs et messages `aria-live`.
- Les pages utilisent les métadonnées Next.js, Open Graph, Twitter Card, JSON-LD (`Person`), sitemap et `robots.txt`.
- Les en-têtes de sécurité sont définis dans `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

Le score Lighthouse dépend aussi de l'hébergement, des polices et du réseau : mesurez-le après le déploiement, puis ajustez si nécessaire.

## Scripts

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification TypeScript |
| `npm run og` | Régénère `public/og-image.png` |
| `npm run resume` | Régénère `public/resume/cv-khadija-el-haddad.pdf` |

## Dépannage

- **Le formulaire affiche « Le formulaire n'est pas encore configuré »** : `RESEND_API_KEY` est absente ou vide. Ajouter la clé et redémarrer le serveur.
- **Resend répond par une erreur** : vérifier que `CONTACT_FROM_EMAIL` utilise un expéditeur autorisé (domaine vérifié, ou `onboarding@resend.dev` vers l'adresse du compte Resend) et que `CONTACT_TO_EMAIL` est correct.
- **Le sitemap ou les balises Open Graph contiennent `localhost`** : `NEXT_PUBLIC_SITE_URL` n'est pas définie. La définir puis reconstruire.
- **Développement derrière un tunnel ou un proxy de prévisualisation** : si Next.js bloque les ressources de développement à cause de l'origine, lancer avec `NEXT_DEV_ORIGIN=mon-hote-proxy.example npm run dev`. Cette variable ne s'applique qu'en développement et n'est pas nécessaire sur Vercel. La variable est optionnelle et n'est pas requise en local.

## À compléter avant la mise en ligne

- [ ] Renseigner les trois rubriques manquantes de CARGOVA et AL ANDALOUS dans `src/data/projects.ts` (ou les laisser en « À compléter » si l'information n'est pas confirmée).
- [ ] Configurer Resend et envoyer un message réel avec `RESEND_API_KEY`.
- [ ] Définir `NEXT_PUBLIC_SITE_URL` avec l'URL finale.
- [ ] Vérifier le CV PDF après toute modification des expériences ou formations.
- [ ] Relancer `npm run build`, `npm run typecheck` et `npm run lint` après les modifications de contenu.
