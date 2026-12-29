# Portfolio CI/CD

This is a copy of my portfolio website, made for DevOps Lab 2. Every push to `main` is checked, built, tested and deployed to GitHub Pages by GitHub Actions. No files are uploaded by hand.

- Website: https://mirzaahsanali.github.io/portfolio-ci-cd/
- Repository: https://github.com/mirzaahsanali/portfolio-ci-cd

## Tools

- React, TypeScript and Tailwind CSS for the site
- Vite for the build
- TypeScript and ESLint for the source check
- The Node.js test runner for the smoke tests
- GitHub Actions and GitHub Pages for the pipeline and hosting

## Local commands

Node.js 24 is required.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs the exact versions in `package-lock.json` |
| `npm run check` | Runs TypeScript and ESLint |
| `npm run build` | Builds the site into `dist` and writes the page content into `dist/index.html` |
| `npm test` | Runs the smoke tests on `dist`, so build first |
| `npx vite preview` | Serves the built site at http://localhost:4173/portfolio-ci-cd/ |

## Pipeline

The workflow is in `.github/workflows/pages.yml`. It starts on:

- a push to `main`
- a pull request to `main`
- a manual run from the Actions tab

The build job installs, checks, builds and tests the site. The deploy job runs only if the build job passes, the event is not a pull request, and the branch is `main`. Pull requests are therefore tested but never published.

## Smoke tests

The tests in `tests/site.test.mjs` check that the built page:

- has a title, a viewport tag and a description
- has the `about`, `skills`, `projects` and `contact` sections
- refers only to local files that exist and whose paths start with `/portfolio-ci-cd/`

They do not open a browser, so they miss layout problems, JavaScript errors, broken external links, files loaded only from CSS or JavaScript, and wrong text.

## Key runs

| Run | Result |
| --- | --- |
| [First deployment](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52603320511) | Deployed |
| [Visible update](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52603573574) | Deployed |
| [Failing pull request](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52603856246) | Build failed, deploy skipped |
| [Repaired pull request](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52604024184) | Build passed, deploy skipped |
| [Feature pull request](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52603947673) | Build passed, deploy skipped |
| [Merge of the feature](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52604280784) | Deployed |
| [Manual run](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52604466125) | Deployed |
| [Rollback](https://github.com/mirzaahsanali/portfolio-ci-cd/actions/runs/52604763697) | Deployed |

## AI use

Claude Code was used for this lab. [AI-USAGE.md](AI-USAGE.md) lists what it did.
