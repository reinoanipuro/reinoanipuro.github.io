# Adding content

All content is Markdown files with front matter in `src/content/<collection>/`. Add a file and
the site picks it up on the next build: no code changes. Fields are validated by Zod schemas
in [`src/content.config.ts`](../src/content.config.ts), so a typo (wrong date format, missing
field, bad URL) fails the build with a clear message instead of publishing something broken.

Template entries are named `placeholder-*.md` and have `placeholder: true`. Copy one, edit it,
and delete the `placeholder` line (or delete the template file once you have real entries).

Dates are always `YYYY-MM` (quote them: `'2025-09'`).

## Project

`src/content/projects/my-project.md`

```md
---
title: 'Sales forecasting with LSTM'
description: 'Forecasted weekly sales for a retailer; cut error by 18% vs. the baseline.'
category: school # school | hackathon | personal
tags: ['Python', 'PyTorch']
images: # one or more; several turn the card into a swipeable gallery
  - src: ../../assets/projects/sales-forecast-1.png # see "Project images" below
    alt: 'Line chart comparing forecast with actual sales'
  - src: ../../assets/projects/sales-forecast-2.png
    alt: 'Dashboard showing weekly error per store'
repo: https://github.com/reinoanipuro/sales-forecast # optional
demo: https://example.com/demo # optional
video: https://www.youtube.com/watch?v=XXXX # optional, shown as a "Demo video" link
imagePosition: top # optional: top | center (default) | bottom; which part stays visible when cover crops
imageFit: contain # optional: cover (default, crops to 16:9) or contain (whole image, for charts / phone screenshots)
date: '2025-04'
featured: true # shown on the home page (max 3, newest first)
# draft: true      # hides it from the site
---

Optional longer write-up. Not shown on the card; also useful as chatbot knowledge later.
```

### Project images

Put screenshots in **`src/assets/projects/`**, named after the project
(`sales-forecast-1.png`, `sales-forecast-2.png`). The first image is the cover. With more
than one image the card becomes a gallery: swipe on touch devices, arrow buttons or the
keyboard elsewhere. Astro optimizes them (resizes, converts to WebP/AVIF) at build time.

- Recommended: **16:9, about 1280×720** or larger. Cards crop to 16:9.
- Formats: PNG, JPG, WebP, SVG.
- Always give meaningful `alt` text describing what the image shows.
- No images? Leave out `images` and a neutral gradient is used instead.
- Files starting with `_` (like `_placeholder.svg`) are reserved for the site itself.

## Experience (work)

`src/content/experience/crosskey-summer-2024.md`: fields `role`, `organization`, `type`
(`internship | summer-job | part-time | full-time`), `start`, `end` (omit if current),
`location`, `url`, `summary`, `tags`. The Markdown body (bullets) is rendered under the entry.

## Education

`src/content/education/*.md`: `institution`, `title`, `kind` (`degree | exchange | course`),
`start`, `end`, `location`, `summary`. Entries whose start date is in the future appear under
"Coming up" on the Experience page (evaluated at build time).

## Military service

`src/content/military/*.md`: `role`, `organization`, `unit`, `start`, `end`, `location`,
`summary`. Write the role in plain English for an international reader, and use the Markdown
body to explain what Finnish conscription is.

Work, education and military entries are merged into one timeline on `/experience/`.

## Certificates

`src/content/certificates/*.md`: `title`, `issuer`, `date` (optional), `skills`, and either/both of:

- `credentialUrl`: link to the online credential, or
- `pdf`: put the file in `public/certificates/` and reference it as
  `/certificates/my-cert.pdf`.

## Sports

`src/content/sports/*.md`: `sport`, `level`, `from` (year), `to` (year, omit if ongoing),
`summary`, `achievements` (list). Shown on the About page.

## Site-wide settings

Name, links (LinkedIn, email, CV), navigation and the `indexable` switch are in
[`src/config/site.ts`](../src/config/site.ts).

- **CV:** copy the PDF to `public/cv/` and set `links.cv` (e.g. `'/cv/Reino-Anipuro-CV.pdf'`).
- **Search engines:** the site is `noindex` while `indexable: false`. Set it to `true` when the
  placeholders are gone.
