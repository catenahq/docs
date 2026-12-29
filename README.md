# catenahq/docs -- docs.catena.run

Astro + Starlight client wiki for the catena stack. Public-facing
docs (EN + FR), served at `docs.catena.run`.

Standalone build (`npm run build` -> `dist/`); deployed to GitHub
Pages via `.github/workflows/deploy-pages.yml` on push to `release`. The deploy
builds the site itself.
No chained-build coupling with the marketing site.

## Develop

```bash
npm install
npm run dev       # -> http://localhost:4321/
npm run build     # -> dist/
npm run check     # astro check + starlight-links-validator
```

## Adding a page

1. Create the EN file: `src/content/docs/en/<slug>.md`. A page that uses a
   component (Steps, Tabs, a card grid) is `.mdx`, which imports the
   component from `@astrojs/starlight/components`.
2. Create the FR mirror: `src/content/docs/fr/<slug>.md` (`.mdx` when the
   EN page is). Both locales in the same commit (parity rule).
3. If the page belongs to a sidebar nav group, add the slug to
   `astro.config.mjs::sidebar` under the matching group.
4. `npm run build` validates frontmatter, internal links
   (starlight-links-validator), and missing locales.

## Showing a panel page

A page that shows a panel screenshot is `.mdx` and imports
`src/components/Screenshot.astro` by its relative path:

```mdx
<Screenshot name="apps" locale="en" alt="What the panel shows, in the page's language." />
```

`name` is an image of catenahq/contracts `screenshots/`, and `locale` is the
page's language. Put it after the sentence that introduces the screen, outside
any `Steps` item, on the EN page and its FR mirror. The component shows the
light or dark image with the theme, and a name with no image fails the build.

## Site layout

The sidebar follows the panel: a home page, one page per capability
under `features/`, `installation`, the pages under `configuration/` in the
order of the panel menu areas (monitoring, security, backups, restore,
maintenance, people, server settings), and the Apps group: `catalog`, the
apps of the catalog, and `configure-apps` for the labels an app carries.

The home page is a splash page (`template: splash`, no sidebar): a hero,
then a grid of cards that link to the main pages. The catalog page renders
`AppCatalog.astro`, which reads the catalog document of the sibling
`../catena-templates` (uv runs it); `ci/run site` and the build need uv and
that sibling. Without it the build prints one warning and the page shows a
sentence saying the list is unavailable. `src/pages/catalog-logos/[file].ts`
serves each card's logo file, because `astro:assets` cannot take a file
outside the project.

`astro.config.mjs` maps the addresses of removed pages to the page
that covers their subject, so outside links keep resolving.

A long code example used by both locales lives once in `src/examples/`
and is rendered with Starlight's `Code` component from an `.mdx` page,
so the duplication gate never sees two copies.

Per-application documentation does not live here. A catalog app's
description and setup steps are in its `app.json` in
catenahq/catena-templates (`blueprints/<id>/app.json`); the catalog page
shows only each app's card and logo. Panel screenshots are images read from
catenahq/contracts (see [Showing a panel page](#showing-a-panel-page)), not
page text generated from the bench.

## The client's domain

Every page writes the client's domain as the literal
`yourdomain.com`.

## Adding a language

Mirror the default-locale tree under `src/content/docs/<lang>/`,
register the locale in this repo's `astro.config.mjs::locales`,
then add a third locale to each sidebar group's `translations`
block.

## Brand assets

Brand tokens come from `@catenahq/contracts/brand`, consumed via
sibling-directory read (`file:../contracts` in `package.json`). Edit
`catena/contracts/` and the change shows up on the next build. CI
checks out catenahq/contracts and catenahq/catena-templates as siblings
before running npm install. `src/styles/global.css` maps Starlight's colors
onto the palette tiers of `brand/tokens/colors.css`, so a theme change is
made there once for both themes.

## CI

`.github/workflows/ci.yml` calls the shared PR workflow of catenahq/contracts,
which reads `.github/checks.yml`. `ci/run <name>` runs one check, the same in CI
and on a workstation.

- the `gates` of the shared workflow: unicode hygiene (no em dashes, smart
  quotes, decorative Unicode, plus a scan for the names of systems Catena
  stopped shipping), repo rules, comment prose (comments describe the code as
  it stands, with its history in the commit message) and duplication
  (`.jscpd.json`)
- `site` (`bash ci/run site`): `npm ci`, versions (`npm run check:versions` --
  the documentation names no product version, with placeholder versions
  allowed in examples), Astro typecheck (`npm run check`) and the Starlight
  build (catches broken internal links)
- `scan`: the scanctl security scan, configured by `scanctl.yml` and
  `.scanctl/`

The gates live in catenahq/contracts and run from the sibling checkout, so
this repo holds no copy of them. What it owns is the prose debt list,
`.github/prose-debt.txt`. An entry that has become clean FAILS the gate and
must be deleted.
