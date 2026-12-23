# manoel-nohra.fr

Bilingual (EN/FR) game portfolio and resume. Static Astro 6 site; see README.md for the file layout.

- `npm run dev` to work locally, `npm run check` to check a change (types, then the content tests in `tests/`). There is no linter.
- Every push to `main` deploys to production (GitHub Pages). `npm run build` runs the checks first, so a failing check blocks the deploy. Pull requests are built and checked, not deployed.
- `@astrojs/language-server` is pinned in `package.json` because 2.17.5 crashed `astro check`. Drop the override once a newer version works.
- This is a small portfolio: keep it simple, and don't add tools or abstractions it doesn't need.

## Workflow

- Components, scripts, styles, dependencies or the deploy workflow: work on a branch and open a PR. Before merging, the checks must pass, and visual changes need a look on desktop and mobile, in both languages.
- Text, a new game or a new CV: committing straight to `main` is fine, after `npm run check`.
- Pushing to `main` or merging a PR puts the site live, so only do it when asked.

## Content

- English is served at `/`, French at `/fr`. Both routes render the same components, so any visible text needs both languages.
- Text lives in `src/data/`, not in components: `projects.ts` (games), `resume.ts` (experience, education, skills), `translations.ts` (UI strings and contact links). Page titles and SEO descriptions are the exception: they are set in `src/pages/`.
- Games are sorted automatically (featured, then ongoing, then newest), so their order in the array doesn't matter.
- The CVs, `public/Manoel_Nohra_CV.pdf` and `public/Manoel_Nohra_CV_FR.pdf`, are not generated from this repo. When a change to the site makes them disagree, say so.
- Content is about a real person's career. Don't invent or embellish dates, roles, figures or awards; ask.

## Style

- Plain CSS in each component's `<style>` block, using the color variables from `src/layouts/BaseLayout.astro`.
- Icons are Iconify names from the sets in `package.json` (via `astro-icon`), or an image path such as `/images/Logo/...` for skills.
- Check layout changes at mobile width too.
