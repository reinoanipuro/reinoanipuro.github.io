# Reino Anipuro: portfolio

Personal portfolio at **https://reinoanipuro.github.io**: projects, experience, education,
military service, certificates, skills and contact details. Static site, no backend, free to host.

## Stack

- [Astro](https://astro.build) 7 (static output), TypeScript in strict mode
- [Tailwind CSS](https://tailwindcss.com) 4 with semantic colour tokens (light and dark theme)
- Astro content collections with [Zod](https://zod.dev) schemas: all content is Markdown
- GitHub Actions deploys to GitHub Pages
- Tooling: ESLint, Prettier, `astro check`. No UI framework and no other runtime dependencies.

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev        # http://localhost:4321, live reload
```

To open it on your phone (same Wi-Fi), run `npx astro dev --host` and visit
`http://<your-computer-ip>:4321`.

| Command                           | What it does                          |
| --------------------------------- | ------------------------------------- |
| `npm run dev`                     | Dev server                            |
| `npm run build`                   | Production build into `dist/`         |
| `npm run preview`                 | Serve the production build locally    |
| `npm run check`                   | Type-check Astro and TypeScript files |
| `npm run lint` / `lint:fix`       | ESLint                                |
| `npm run format` / `format:check` | Prettier                              |

## Project structure

```text
src/
  config/site.ts      name, links, skills, navigation, the `indexable` switch
  content/            all content as Markdown (projects, experience, education, ...)
  content.config.ts   schemas: the single description of every content field
  pages/              index, projects, experience, certificates, about, contact, 404,
                      plus sitemap.xml and robots.txt endpoints
  components/         Header (nav + theme toggle), cards, timeline, carousel, ...
  layouts/Layout.astro  <head> metadata (SEO, Open Graph), theme script, page shell
  assets/             images that Astro optimizes (projects, portrait)
  styles/global.css   colour tokens for light and dark
public/               favicon, social preview image, CV and certificate PDFs
docs/                 adding-content.md, chatbot-plan.md
```

## Add or change content

Everything lives in `src/content/` as Markdown. Add a file and rebuild: no code changes.
A typo (bad date format, missing field, invalid URL) fails the build with a clear message.

- **Add a project:** create `src/content/projects/my-project.md`, put screenshots in
  `src/assets/projects/`.
- **Add a job, course, certificate or sport:** add a file to the matching folder.
- **Change name, links, skills or navigation:** edit `src/config/site.ts`.

The full field reference with examples is in [docs/adding-content.md](docs/adding-content.md).

## Theme and accessibility

The header toggle switches between light and dark. The choice is saved in the browser; before
any choice the site follows the operating system. Colours are tokens in `src/styles/global.css`.
Text contrast meets WCAG AA in both themes, animations respect `prefers-reduced-motion`, and
filters, carousel and menu fall back to plain links and lists without JavaScript.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: lint and type check, build, then deploy
to GitHub Pages. One-time setup: repository **Settings → Pages → Source: GitHub Actions**.

Before announcing the site, in `src/config/site.ts`:

1. Remove or fill in any entry that still has `placeholder: true` (they show a "Placeholder" badge).
2. Add a CV: copy the PDF to `public/cv/` and set `links.cv` (for example `'/cv/Reino-Anipuro-CV.pdf'`).
3. Set `indexable: true`. While it is `false` every page carries `noindex` and `robots.txt`
   blocks crawlers. When it is `true`, `robots.txt` points to `/sitemap.xml`.

## Planned: AI chatbot

A chatbot that answers questions about the content is planned, with a separate serverless
backend so no API keys ever reach the static site. The content files double as its knowledge
base and `Layout.astro` keeps an empty mount point for the widget. See
[docs/chatbot-plan.md](docs/chatbot-plan.md).

## Rules for this repository

- Never commit secrets. The site needs none.
- Keep dependencies minimal.
- Small, descriptive commits.
