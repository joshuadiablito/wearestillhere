# We Are Still Here

Website for _We Are Still Here_, a photography exhibition in Bristol, UK, inviting you into the homes of the HIV/AIDS community through photographs and personal stories.

Built with [Gatsby 5](https://www.gatsbyjs.com/) and React 19.

## Getting started

Requires Node.js 20 or later (see [`.nvmrc`](.nvmrc)).

```sh
nvm use
npm install
npm run develop
```

The site runs at http://localhost:8000.

## Scripts

| Command                | Description                        |
| ---------------------- | ---------------------------------- |
| `npm run develop`      | Start the development server       |
| `npm run build`        | Build the production site          |
| `npm run serve`        | Serve the production build locally |
| `npm run clean`        | Clear Gatsby's cache and `public/` |
| `npm run lint`         | Lint with ESLint                   |
| `npm run lint:fix`     | Lint and auto-fix                  |
| `npm run format`       | Format everything with Prettier    |
| `npm run format:check` | Check formatting without writing   |

## Project structure

```
content/
  stories/      One Markdown file per story (details, photos, transcript)
  drafts/       Stories not yet published (not built)
src/
  components/   Shared UI (Layout, Navigation, Seo, …)
  hooks/        React hooks
  images/       Source images, processed by gatsby-plugin-image
  pages/        File-based routes
  templates/    Story page template (one page per story)
  utils/        Shared styles, analytics and cookie consent
static/         Copied as-is to the site root (audio, robots.txt, og image)
```

### Adding a story

1. Add the main photo to `src/images/` and the gallery photos to `src/images/<name>/`. Every filename must be unique across `src/images`. Keep photos under about 2,500px on the longest side; the site never shows them larger.
2. Add the audio to `static/audio/<name>.mp3`.
3. Create `content/stories/<name>.md`:

   ```md
   ---
   title: Alan
   slug: alan
   audio: /audio/alan.mp3
   mainImage:
     src: alan.jpg
     alt: Alan smiling in his greenhouse
   images:
     - src: photo-12.jpg
       alt: Alan in a Superman costume in front of pink curtains
   ---

   The transcript goes here. Separate paragraphs with a blank line.
   ```

The story gets a page at `/story/<slug>/` and a tile on the home page. Stories are ordered by slug. Describe each photo in `alt` for people using screen readers.

## Analytics and cookies

Google Analytics (GA4) is only loaded after a visitor accepts the cookie notice. The choice is stored in the `cookie-policy` cookie, and visitors can change it with "Cookie settings" in the footer. See `src/utils/consent.js` and `src/utils/analytics.js`.
