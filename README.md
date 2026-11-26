# Gourav Phakatkar — Portfolio

A one-page static portfolio built with React, Vite, TypeScript and Tailwind CSS. It is deployed to GitHub Pages with GitHub Actions.

## Run locally

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

To check the production build:

```bash
npm run build
npm run preview
```

## Edit content

All visible copy and asset paths are in [`src/content.ts`](src/content.ts). Edit that file to change names, figures, roles, skills, education, contact details or asset filenames. Page metadata (title, description, Open Graph tags and `Person` structured data) is in [`index.html`](index.html).

Assets are in `public/`:

- `photo.jpg` — portrait. The supplied original is 781×1189 and the page never upscales it beyond its native width. Replace the file with a larger original when one is available; keep the same filename.
- `Gourav_Phakatkar_Resume.pdf` — public résumé served by the **Download résumé** buttons. Replace this file with your own public version if you have one; keep the same filename.
- `favicon.svg` — the “GP” favicon.

Files in `public/` are referenced through `import.meta.env.BASE_URL` in `src/content.ts` and `%BASE_URL%` in `index.html`, so links keep working when the site is served from a repository sub-path.

### Site URL placeholder

`index.html` contains a clearly marked `PLACEHOLDER — SITE URL` comment. If the live Pages URL is not `https://gouravphakatkar555.github.io/Gourav-M-Phakatkar-Portfolio/`, update it in the `og:url`, `og:image` and `Person` JSON-LD fields.

## Deploy to GitHub Pages

1. Push the code to the `main` branch. The workflow in `.github/workflows/deploy.yml` installs dependencies with `npm ci`, builds with `npm run build` and publishes `dist/`.
2. In the repository, go to **Settings → Pages → Build and deployment**.
3. Under **Source**, select **GitHub Actions**.

No other Pages configuration is required. There is no backend, form, CMS, database or analytics on this site.
