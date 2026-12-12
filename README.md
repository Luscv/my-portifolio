# Lucas Barros: Data Science, ML Engineering & AI Engineering

A static portfolio built with Astro, Markdown, and vanilla CSS, styled with the NEURAL//OPS design system. Orbitron, Rajdhani, and JetBrains Mono are self-hosted. There is no React, backend, database, CMS, analytics, or external font service. The background ambience and interface sounds live in `public/sfx/` (never in `dist/`, which each build erases); the footer player pauses the ambience and turns effects off. The downloadable résumé is `public/files/Lucas_Barros_Resume.pdf`. JavaScript only adds progressive enhancements: project filter tabs, the mobile menu, the skill map and interactive figures, and the click-to-load Tableau embed.

## Develop locally

Use Node.js **24** (see `.nvmrc`; minimum 22.22.0) and npm.

```sh
npm ci
npm run dev
```

The default development path is `/my-portifolio/`, matching the selected repository’s GitHub Pages path. Open the address printed by Astro and append that path if needed. The cloud onboarding interface does not offer a browser preview; an agent can still validate the server with local HTTP requests.

```sh
npm run check     # Astro and TypeScript diagnostics
npm run test      # GitHub Pages configuration contracts
npm run build     # Type-check, then generate dist/
npm run validate  # Tests, build, local routes, fragments, metadata, and assets
npm run preview   # Serve the production build locally
```

For a cloud workspace whose home directory is read-only, set `npm_config_cache=/workspace/.cache/npm` when installing dependencies. The small Node launcher in `scripts/astro.mjs` disables Astro CLI telemetry and avoids its writes to the home directory; it works on Windows and Unix. Neither setting is a website runtime requirement.

## Project structure

```text
config/deployment.mjs           GitHub Pages site/base resolution
src/content/projects/*.md      Project content and metadata
src/content.config.ts          Content validation schema
src/data/site.ts               Contact links, highlights, tracks, experience, education
src/components/                Navigation, footer, project cards, skill map, figures, embed
src/layouts/BaseLayout.astro   Shared HTML shell and SEO
src/pages/index.astro          Homepage
src/pages/work/[...id].astro   Reusable case-study page
src/pages/404.astro            Accessible not-found page
src/pages/sitemap.xml.ts       Automatic sitemap
src/styles/                   tokens.css, neural-ops.css (design system), layout, local fonts
public/                       Favicon, Open Graph image, .nojekyll
docs/project-template.md       Copyable project entry
scripts/check-build.mjs        Generated-site validation
.github/workflows/deploy.yml   Official Astro / GitHub Pages deployment
```

## Edit personal details

Edit `src/data/site.ts` for contact links, the home-page highlight figures, the three practice tracks, experience, and education. Keep every figure tied to work that can be explained: forecast and fulfillment numbers come from backtesting and simulation and are labeled that way. The hero sentence and the About text are in `src/pages/index.astro`.

## Add or edit a project

1. Copy `docs/project-template.md` to `src/content/projects/your-project.md`.
2. Edit the frontmatter and Markdown body.
3. Run `npm run validate`.

That single content file creates `/work/your-project/`, adds the project to the ordered homepage listing, includes it in the sitemap, and updates the next-project navigation. The filename is the URL identifier; use lowercase kebab-case and avoid renaming published files without a redirect plan.

Required frontmatter:

```yaml
title: A verified project title
abstract: A concise, factual overview.
discipline: Statistical modeling
order: 7
tier: common # weight: legendary > epic > rare > uncommon > common
track: statistics # forecasting | ai | risk | statistics | analytics
status: Work in progress
statusDetail: Summarize the project's objective, solution, and technical approach.
tags: [Python, Forecasting]
```

Optional fields:

| Field | Purpose |
| --- | --- |
| `tier` | Weight of the project, shown as the card stripe and tag: `legendary`, `epic`, `rare`, `uncommon`, or `common` (default) |
| `shortTitle` | Shorter title in the homepage listing |
| `metrics` | Up to two verified figures, `{ value, label }`, shown on the card and case page |
| `featured` | Defaults to `true`; `false` excludes only the homepage listing |
| `year` | A verified year or period, as a quoted string |
| `visual` | `credit`, `lending`, `stroke`, `classification`, `forecast`, `tableau`, `relational`, or `none` (default) |
| `cover`, `coverAlt`, `coverCaption` | Local cover image, meaningful alt text, and optional caption |
| `links` | List of `{ label, url }` objects using verified HTTPS URLs |
| `pendingLinks` | Names of resources not yet provided; rendered as text, never broken links |
| `downloads` | List of `{ label, file }` objects for actual files under `public/projects/`; use `/projects/...` paths |
| `figures` | Array of `{ image, alt, title, caption }` items; local images use paths relative to the content file |
| `galleryTitle`, `galleryNote` | Heading and source/quality note for the figure gallery |
| `galleryLayout` | `thumbnails` (default) or `full` for readable, stacked analytical plots |
| `tableau` | Set `true` to show the Tableau publication status before a public URL is available |
| `tableauUrl`, `tableauTitle` | Real Tableau Public view URL and accessible title |

Allowed statuses are `Completed project`, `Documented project`, `Work in progress`, and `Editable template`. Markdown `##` headings automatically generate the project table of contents. Present each entry as an applied project: its problem, objective, solution, technical decisions, validation, and constraints. Include results when supported by publishable evidence; an ongoing project can use a single `Work in progress` status without tracking each stage separately. Avoid framing projects as coursework or learning activities.

LendingClub and Home Credit are separate projects. Metric sources and reviewed commits for LendingClub and Stroke Prediction are recorded in [docs/project-evidence.md](docs/project-evidence.md). Stroke’s AUC is explicitly in-sample; preserve that evaluation context when updating the copy.

### Images and plots

Store figures in `src/assets/`, then reference them relatively from the project file:

```yaml
cover: ../../assets/my-project/overview.png
coverAlt: Describe the information shown in the real figure.
coverCaption: State the source and whether this is an actual result or an illustration.
```

The cover is validated by Astro, requires nonempty alt text, receives intrinsic dimensions and responsive sources, and loads lazily in the homepage listing. The case-study cover loads eagerly. Without a cover, a labeled method illustration or placeholder is rendered.

Use standard Markdown for inline figures:

```md
![Meaningful description of the actual plot](../../assets/my-project/plot.png)

*Figure 1. Explain the plot and its data source.*
```

Astro processes local Markdown images and infers dimensions. The build checker catches emitted images without dimensions or alt attributes. Avoid remote image dependencies. Export charts as SVG, PNG, or WebP with readable labels. Include a text explanation of their findings; images alone are not accessible evidence.

### Code and mathematics

Fenced code blocks support syntax highlighting via Astro/Shiki:

````md
```python
# Illustrative syntax only; replace with a verified project excerpt.
forecast = model.predict(horizon)
```
````

Write a literal dollar sign as `\# Lucas Barros: Data Science, ML Engineering & AI Engineering

A static portfolio built with Astro, Markdown, and vanilla CSS, styled with the NEURAL//OPS design system. Orbitron, Rajdhani, and JetBrains Mono are self-hosted. There is no React, backend, database, CMS, analytics, or external font service. JavaScript only adds progressive enhancements: project filter tabs, the mobile menu, interactive figures, and the click-to-load Tableau embed.

## Develop locally

Use Node.js **24** (see `.nvmrc`; minimum 22.22.0) and npm.

```sh
npm ci
npm run dev
```

The default development path is `/my-portifolio/`, matching the selected repository’s GitHub Pages path. Open the address printed by Astro and append that path if needed. The cloud onboarding interface does not offer a browser preview; an agent can still validate the server with local HTTP requests.

```sh
npm run check     # Astro and TypeScript diagnostics
npm run test      # GitHub Pages configuration contracts
npm run build     # Type-check, then generate dist/
npm run validate  # Tests, build, local routes, fragments, metadata, and assets
npm run preview   # Serve the production build locally
```

For a cloud workspace whose home directory is read-only, set `npm_config_cache=/workspace/.cache/npm` when installing dependencies. The small Node launcher in `scripts/astro.mjs` disables Astro CLI telemetry and avoids its writes to the home directory; it works on Windows and Unix. Neither setting is a website runtime requirement.

## Project structure

```text
config/deployment.mjs           GitHub Pages site/base resolution
src/content/projects/*.md      Project content and metadata
src/content.config.ts          Content validation schema
src/data/site.ts               Contact links, highlights, tracks, experience, education
src/components/                Navigation, footer, project cards, skill map, figures, embed
src/layouts/BaseLayout.astro   Shared HTML shell and SEO
src/pages/index.astro          Homepage
src/pages/work/[...id].astro   Reusable case-study page
src/pages/404.astro            Accessible not-found page
src/pages/sitemap.xml.ts       Automatic sitemap
src/styles/                   tokens.css, neural-ops.css (design system), layout, local fonts
public/                       Favicon, Open Graph image, .nojekyll
docs/project-template.md       Copyable project entry
scripts/check-build.mjs        Generated-site validation
.github/workflows/deploy.yml   Official Astro / GitHub Pages deployment
```

## Edit personal details

Edit `src/data/site.ts` for contact links, the home-page highlight figures, the three practice tracks, experience, and education. Keep every figure tied to work that can be explained: forecast and fulfillment numbers come from backtesting and simulation and are labeled that way. The hero sentence and the About text are in `src/pages/index.astro`.

## Add or edit a project

1. Copy `docs/project-template.md` to `src/content/projects/your-project.md`.
2. Edit the frontmatter and Markdown body.
3. Run `npm run validate`.

That single content file creates `/work/your-project/`, adds the project to the ordered homepage listing, includes it in the sitemap, and updates the next-project navigation. The filename is the URL identifier; use lowercase kebab-case and avoid renaming published files without a redirect plan.

Required frontmatter:

```yaml
title: A verified project title
abstract: A concise, factual overview.
discipline: Statistical modeling
order: 7
tier: common # weight: legendary > epic > rare > uncommon > common
track: statistics # forecasting | ai | risk | statistics | analytics
status: Work in progress
statusDetail: Summarize the project's objective, solution, and technical approach.
tags: [Python, Forecasting]
```

Optional fields:

| Field | Purpose |
| --- | --- |
| `tier` | Weight of the project, shown as the card stripe and tag: `legendary`, `epic`, `rare`, `uncommon`, or `common` (default) |
| `shortTitle` | Shorter title in the homepage listing |
| `metrics` | Up to two verified figures, `{ value, label }`, shown on the card and case page |
| `featured` | Defaults to `true`; `false` excludes only the homepage listing |
| `year` | A verified year or period, as a quoted string |
| `visual` | `credit`, `lending`, `stroke`, `classification`, `forecast`, `tableau`, `relational`, or `none` (default) |
| `cover`, `coverAlt`, `coverCaption` | Local cover image, meaningful alt text, and optional caption |
| `links` | List of `{ label, url }` objects using verified HTTPS URLs |
| `pendingLinks` | Names of resources not yet provided; rendered as text, never broken links |
| `downloads` | List of `{ label, file }` objects for actual files under `public/projects/`; use `/projects/...` paths |
| `figures` | Array of `{ image, alt, title, caption }` items; local images use paths relative to the content file |
| `galleryTitle`, `galleryNote` | Heading and source/quality note for the figure gallery |
| `galleryLayout` | `thumbnails` (default) or `full` for readable, stacked analytical plots |
| `tableau` | Set `true` to show the Tableau publication status before a public URL is available |
| `tableauUrl`, `tableauTitle` | Real Tableau Public view URL and accessible title |

Allowed statuses are `Completed project`, `Documented project`, `Work in progress`, and `Editable template`. Markdown `##` headings automatically generate the project table of contents. Present each entry as an applied project: its problem, objective, solution, technical decisions, validation, and constraints. Include results when supported by publishable evidence; an ongoing project can use a single `Work in progress` status without tracking each stage separately. Avoid framing projects as coursework or learning activities.

LendingClub and Home Credit are separate projects. Metric sources and reviewed commits for LendingClub and Stroke Prediction are recorded in [docs/project-evidence.md](docs/project-evidence.md). Stroke’s AUC is explicitly in-sample; preserve that evaluation context when updating the copy.

### Images and plots

Store figures in `src/assets/`, then reference them relatively from the project file:

```yaml
cover: ../../assets/my-project/overview.png
coverAlt: Describe the information shown in the real figure.
coverCaption: State the source and whether this is an actual result or an illustration.
```

The cover is validated by Astro, requires nonempty alt text, receives intrinsic dimensions and responsive sources, and loads lazily in the homepage listing. The case-study cover loads eagerly. Without a cover, a labeled method illustration or placeholder is rendered.

Use standard Markdown for inline figures:

```md
![Meaningful description of the actual plot](../../assets/my-project/plot.png)

*Figure 1. Explain the plot and its data source.*
```

Astro processes local Markdown images and infers dimensions. The build checker catches emitted images without dimensions or alt attributes. Avoid remote image dependencies. Export charts as SVG, PNG, or WebP with readable labels. Include a text explanation of their findings; images alone are not accessible evidence.

### Code and mathematics

Fenced code blocks support syntax highlighting via Astro/Shiki:

````md
```python
# Illustrative syntax only; replace with a verified project excerpt.
forecast = model.predict(horizon)
```
````

, or two prices in one paragraph will be read as a formula. Use `$...# Lucas Barros: Data Science, ML Engineering & AI Engineering

A static portfolio built with Astro, Markdown, and vanilla CSS, styled with the NEURAL//OPS design system. Orbitron, Rajdhani, and JetBrains Mono are self-hosted. There is no React, backend, database, CMS, analytics, or external font service. JavaScript only adds progressive enhancements: project filter tabs, the mobile menu, interactive figures, and the click-to-load Tableau embed.

## Develop locally

Use Node.js **24** (see `.nvmrc`; minimum 22.22.0) and npm.

```sh
npm ci
npm run dev
```

The default development path is `/my-portifolio/`, matching the selected repository’s GitHub Pages path. Open the address printed by Astro and append that path if needed. The cloud onboarding interface does not offer a browser preview; an agent can still validate the server with local HTTP requests.

```sh
npm run check     # Astro and TypeScript diagnostics
npm run test      # GitHub Pages configuration contracts
npm run build     # Type-check, then generate dist/
npm run validate  # Tests, build, local routes, fragments, metadata, and assets
npm run preview   # Serve the production build locally
```

For a cloud workspace whose home directory is read-only, set `npm_config_cache=/workspace/.cache/npm` when installing dependencies. The small Node launcher in `scripts/astro.mjs` disables Astro CLI telemetry and avoids its writes to the home directory; it works on Windows and Unix. Neither setting is a website runtime requirement.

## Project structure

```text
config/deployment.mjs           GitHub Pages site/base resolution
src/content/projects/*.md      Project content and metadata
src/content.config.ts          Content validation schema
src/data/site.ts               Contact links, highlights, tracks, experience, education
src/components/                Navigation, footer, project cards, skill map, figures, embed
src/layouts/BaseLayout.astro   Shared HTML shell and SEO
src/pages/index.astro          Homepage
src/pages/work/[...id].astro   Reusable case-study page
src/pages/404.astro            Accessible not-found page
src/pages/sitemap.xml.ts       Automatic sitemap
src/styles/                   tokens.css, neural-ops.css (design system), layout, local fonts
public/                       Favicon, Open Graph image, .nojekyll
docs/project-template.md       Copyable project entry
scripts/check-build.mjs        Generated-site validation
.github/workflows/deploy.yml   Official Astro / GitHub Pages deployment
```

## Edit personal details

Edit `src/data/site.ts` for contact links, the home-page highlight figures, the three practice tracks, experience, and education. Keep every figure tied to work that can be explained: forecast and fulfillment numbers come from backtesting and simulation and are labeled that way. The hero sentence and the About text are in `src/pages/index.astro`.

## Add or edit a project

1. Copy `docs/project-template.md` to `src/content/projects/your-project.md`.
2. Edit the frontmatter and Markdown body.
3. Run `npm run validate`.

That single content file creates `/work/your-project/`, adds the project to the ordered homepage listing, includes it in the sitemap, and updates the next-project navigation. The filename is the URL identifier; use lowercase kebab-case and avoid renaming published files without a redirect plan.

Required frontmatter:

```yaml
title: A verified project title
abstract: A concise, factual overview.
discipline: Statistical modeling
order: 7
tier: common # weight: legendary > epic > rare > uncommon > common
track: statistics # forecasting | ai | risk | statistics | analytics
status: Work in progress
statusDetail: Summarize the project's objective, solution, and technical approach.
tags: [Python, Forecasting]
```

Optional fields:

| Field | Purpose |
| --- | --- |
| `tier` | Weight of the project, shown as the card stripe and tag: `legendary`, `epic`, `rare`, `uncommon`, or `common` (default) |
| `shortTitle` | Shorter title in the homepage listing |
| `metrics` | Up to two verified figures, `{ value, label }`, shown on the card and case page |
| `featured` | Defaults to `true`; `false` excludes only the homepage listing |
| `year` | A verified year or period, as a quoted string |
| `visual` | `credit`, `lending`, `stroke`, `classification`, `forecast`, `tableau`, `relational`, or `none` (default) |
| `cover`, `coverAlt`, `coverCaption` | Local cover image, meaningful alt text, and optional caption |
| `links` | List of `{ label, url }` objects using verified HTTPS URLs |
| `pendingLinks` | Names of resources not yet provided; rendered as text, never broken links |
| `downloads` | List of `{ label, file }` objects for actual files under `public/projects/`; use `/projects/...` paths |
| `figures` | Array of `{ image, alt, title, caption }` items; local images use paths relative to the content file |
| `galleryTitle`, `galleryNote` | Heading and source/quality note for the figure gallery |
| `galleryLayout` | `thumbnails` (default) or `full` for readable, stacked analytical plots |
| `tableau` | Set `true` to show the Tableau publication status before a public URL is available |
| `tableauUrl`, `tableauTitle` | Real Tableau Public view URL and accessible title |

Allowed statuses are `Completed project`, `Documented project`, `Work in progress`, and `Editable template`. Markdown `##` headings automatically generate the project table of contents. Present each entry as an applied project: its problem, objective, solution, technical decisions, validation, and constraints. Include results when supported by publishable evidence; an ongoing project can use a single `Work in progress` status without tracking each stage separately. Avoid framing projects as coursework or learning activities.

LendingClub and Home Credit are separate projects. Metric sources and reviewed commits for LendingClub and Stroke Prediction are recorded in [docs/project-evidence.md](docs/project-evidence.md). Stroke’s AUC is explicitly in-sample; preserve that evaluation context when updating the copy.

### Images and plots

Store figures in `src/assets/`, then reference them relatively from the project file:

```yaml
cover: ../../assets/my-project/overview.png
coverAlt: Describe the information shown in the real figure.
coverCaption: State the source and whether this is an actual result or an illustration.
```

The cover is validated by Astro, requires nonempty alt text, receives intrinsic dimensions and responsive sources, and loads lazily in the homepage listing. The case-study cover loads eagerly. Without a cover, a labeled method illustration or placeholder is rendered.

Use standard Markdown for inline figures:

```md
![Meaningful description of the actual plot](../../assets/my-project/plot.png)

*Figure 1. Explain the plot and its data source.*
```

Astro processes local Markdown images and infers dimensions. The build checker catches emitted images without dimensions or alt attributes. Avoid remote image dependencies. Export charts as SVG, PNG, or WebP with readable labels. Include a text explanation of their findings; images alone are not accessible evidence.

### Code and mathematics

Fenced code blocks support syntax highlighting via Astro/Shiki:

````md
```python
# Illustrative syntax only; replace with a verified project excerpt.
forecast = model.predict(horizon)
```
````

 for inline mathematics and `$$...$$` on separate lines for display equations. `remark-math` and `rehype-katex` render accessible HTML and MathML at build time; KaTeX JavaScript is not sent to the browser. Untrusted HTML commands in mathematics are disabled. Wide equations and code blocks scroll inside their own containers.

The npm override keeps the math plugins on the same patched KaTeX version as the stylesheet dependency. Retest mathematical output when updating it.

### Tableau Public

Add a real view URL, without a user profile or a share redirect:

```yaml
tableauUrl: https://public.tableau.com/views/WORKBOOK/VIEW
tableauTitle: Replace with the actual dashboard title
links:
  - label: View on Tableau Public
    url: https://public.tableau.com/views/WORKBOOK/VIEW
```

The schema requires the `public.tableau.com` host and a `/views/workbook/view` path. The values above are **placeholders**, not an existing dashboard. Do not publish them. The embed adapts to the page width and is loaded only after the visitor chooses **Load interactive view**. A direct link remains available if JavaScript is disabled or Tableau cannot load. Cross-origin restrictions prevent the site from determining whether a dashboard actually rendered successfully.

Dashboard layout responsiveness is controlled in Tableau too: publish device layouts, provide a static fallback image through `cover`, and include a written interpretation in the Markdown. Without an embed URL, an explicit placeholder appears. No external Tableau requests are made on the initial portfolio page load.

## GitHub Pages

The workflow checks Pages availability with `actions/configure-pages@v6`, then uses the official `withastro/action@v6` to install, validate, build, and upload, followed by `actions/deploy-pages@v5`. It runs on pushes to **main** and through **Run workflow**. The included lockfile supports repeatable npm installs; commit it along with the code. The build job can read Pages settings; deployment write permissions are scoped to the deploy job.

1. Commit and push the project to `main` in your GitHub repository.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
3. In **Actions**, inspect **Deploy portfolio to GitHub Pages** and its deployment result.

### Publication troubleshooting

- **Deployment returns 404 / “Ensure GitHub Pages has been enabled”:** open **Settings → Pages** and select **GitHub Actions** under **Build and deployment → Source**. Pages must be enabled before the workflow can publish its artifact.
- **A workflow named “pages build and deployment” runs Jekyll:** Pages is using **Deploy from a branch**. Change the source to **GitHub Actions**. This repository contains Astro source; the website to publish is the `dist/` artifact produced by the Astro workflow.
- After changing the source, open **Actions → Deploy portfolio to GitHub Pages**, select the latest run, and choose **Re-run all jobs**, or use **Run workflow** on `main`. Do not rerun the Jekyll workflow.

The Pages configuration check fails early if the site has not been enabled. It reads the repository settings without requiring a personal access token or changing administrator settings.

The build reads `GITHUB_REPOSITORY` automatically on GitHub Actions:

| Repository | `site` | `base` |
| --- | --- | --- |
| `Luscv/my-portifolio` (default) | `https://luscv.github.io` | `/my-portifolio/` |
| `USERNAME/USERNAME.github.io` | `https://username.github.io` | `/` |
| `USERNAME/another-repository` | `https://username.github.io` | `/another-repository/` |

All navigation, static assets, canonical URLs, Open Graph URLs, and sitemap URLs respect this base. Internal project URLs use trailing slashes to match GitHub Pages directory routing. The custom `404.html` keeps its navigation within the configured base. GitHub Pages does not need a client-side routing fallback.

You can test the root-site configuration locally:

```sh
GITHUB_REPOSITORY=Luscv/Luscv.github.io npm run validate
npm run validate  # Restore the normal project-site output afterward.
```

### Custom domain or explicit override

Optional repository variables under **Settings → Secrets and variables → Actions → Variables**:

- `SITE_URL`: HTTPS origin only, such as `https://portfolio.example.org`.
- `BASE_PATH`: `/` for a custom root domain, or a path such as `/portfolio/`.

Empty variables preserve defaults. Set both values when using a custom root domain; changing the origin alone does not remove the repository base. Configure the custom domain and DNS in GitHub Pages separately. These settings are public configuration, not secrets. The website requires no API keys or runtime environment variables.

## Design and accessibility

`src/styles/tokens.css` and `src/styles/neural-ops.css` come from the NEURAL//OPS design system (the Google Fonts import is replaced by self-hosted files). `src/styles/global.css` adds page layout and figure styles using those tokens. The dark theme is the default; printing switches to the light "paper" theme.

The layout is three columns of project cards, two below 1100px, and one below 720px. The site includes a skip link, semantic landmarks, visible keyboard focus, reduced-motion support, accessible math, and a direct fallback for external embeds. Without JavaScript every project stays listed and the navigation stays visible.

The diagrams are original SVG method illustrations, explicitly labeled as illustrative. They are not analysis results. The Open Graph image is a 1200 × 630 capture of `docs/social-card.html`. Font licenses are included in their Fontsource packages (SIL Open Font License).

## Checks and remaining editorial work

`npm run validate` checks deployment settings, builds every page, checks local links and fragments, verifies generated assets and image dimensions, and checks metadata and the sitemap. Before publishing changes, also inspect mobile/desktop rendering and keyboard navigation in a browser. External sites and Tableau availability require their own checks; the static build cannot establish their uptime.

Still to supply: the Telco source repository/Quarto report and measured results, and the published Tableau Public view. The PBH case study includes the original TWB and its three embedded thumbnails; the Excel data and a packaged TWBX were not among the supplied files. Its source documentation identifies a prepared dataset derived from PBH data; reference-report findings are attributed separately from the workbook’s verified structure. Supporting third-party PDFs are not presented as Lucas’s own authored report.
