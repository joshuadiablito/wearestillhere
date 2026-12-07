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
src/
  components/   Shared UI (Layout, Navigation, Seo, …)
  data/         Story list and interview transcripts
  hooks/        React hooks
  images/       Source images, processed by gatsby-plugin-image
  pages/        File-based routes
  templates/    Story page template (one page per story)
  utils/        Shared styles
static/         Copied as-is to the site root (audio, og image)
```

### Adding a story

1. Add the main photo to `src/images/` and the gallery photos to `src/images/<name>/`. Every filename must be unique across `src/images`.
2. Add the audio to `static/audio/<name>.mp3`.
3. Add the transcript to `src/data/transcripts/<name>.js`.
4. Add an entry to `src/data/stories.js`.

Each story becomes a `Story` GraphQL node (see `gatsby-node.js`) and gets a page at `/story/<slug>/`.
