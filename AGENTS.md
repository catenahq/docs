# catenahq/docs -- catena client wiki

Astro + Starlight. Client-facing documentation served at
`docs.catena.run` via GitHub Pages (`.github/workflows/
deploy-pages.yml`, deploys on push to `release`). Builds standalone
(`npm run build` -> `dist/`).

## Build flow

- `npm run dev` -- Starlight dev server.
- `npm run build` -- standalone Starlight build into `dist/`.
- `npm run check` -- typecheck (Astro check).

## Brand assets (sibling read)

`@catenahq/contracts` is consumed via sibling-directory read, NOT a
vendored tarball. `package.json` declares it as
`"@catenahq/contracts": "file:../contracts"`, so npm symlinks
`node_modules/@catenahq/contracts` to the sibling `catena/contracts/`
checkout. Edits in `contracts/` are visible immediately on the next
`npm run dev` / `npm run build`.

Local dev assumes the standard `catena/docs/` + `catena/contracts/` +
`catena/catena-templates/` sibling layout. CI mirrors this: the `site`
check runs with docs in `ws/docs`, catenahq/contracts in `ws/contracts`
and catenahq/catena-templates in `ws/catena-templates`, and the deploy
checks out docs into `docs/`, catenahq/contracts into `contracts/` and
catenahq/catena-templates into `catena-templates/` under
`$GITHUB_WORKSPACE`, with uv set up for the catalog reader.

catenahq/contracts and catenahq/catena-templates are public: the
sibling-checkout steps need no token.

## The catalog page

`src/components/AppCatalog.astro` renders `readCatalog()` of
`@catenahq/contracts/catalog/read.mjs`, which runs the catalog document of
the sibling `../catena-templates` with uv. When the read fails it prints one
warning and returns null, and the catalog page shows the sentence in its
slot instead of the cards. `src/pages/catalog-logos/[file].ts` serves the
logo files the cards show.

## Content rules

- Client-facing. Never reference the internal operator documentation,
  operator-side paths, Ansible roles, or filesystem paths.
- Standing rule: Catena is fully self-hosted. The
  READER is the admin who owns and runs the VPS. Address the reader
  ("you", "your"; "vous", "votre" in French) and give steps in the
  imperative ("Open **Overview**", "Ouvrez **Vue d'ensemble**"). What the system
  does stays in the third person. Point at the
  concrete tool or another doc (Tailscale SSH, the recovery keyset +
  self-restore, provider rescue mode, credential regeneration in the
  provider console, the catena-admin panel). Do NOT write "we" / "us" /
  "contact us" / "get in touch" / "ask us" as the primary path, and do
  not imply a managed service performs recovery. Human help is OPTIONAL
  and a last resort only: at most a single light fallback like "a hand
  is available from the Catena contact" AFTER the self-service steps --
  never the first instruction. "operator" stays banned. Use "Catena" for
  the product/system, not as an entity that acts on the reader's behalf.
- Never write "playbook" in client-facing copy. Use "automation flow"
  or "managed operation".
- Bilingual parity is required: every page exists in EN and FR.
  Canadian English + Quebec French.
- Cross-page references must be real hyperlinks (Starlight handles
  link validation via `starlight-links-validator`); verify targets
  exist before linking.
- No emojis or em-dashes in copy or code, except U+2705 (full presence) and
  U+274C (absence) in a comparison table. Plain hyphens and straight quotes only.
- Recommend OVHcloud BHS for the server and hot storage and eazybackup for the
  cold Object Lock copy, at a provider other than the hot one; the hot bucket
  stays plain.

## Working on Astro / Starlight

Use the Astro MCP (`mcp__Astro_docs__search_astro_docs`) for any
Astro / Starlight feature question rather than guessing.

## Security invariants (machine-enforced -- do not weaken silently)

- Client docs never reference operator paths, internal tooling or
  scenario names.
- Every page is hand-written, except the catalog page, which lists each
  app's card and logo from the catalog document of catenahq/catena-templates
  (`build/catalog.py`). A catalog app's description and setup steps stay in
  its `app.json` (`blueprints/<id>/app.json`). Nothing here is generated
  from the maintainers' test bench, so a claim about what is tested carries
  no automatic anchor: make it only when the gate behind it is named in
  catenahq/catena-ce SPEC.md. Panel screenshots are images read from
  catenahq/contracts, not page text generated from the bench.
- No secrets in tree or history (gitleaks). Never push the
  backup-pre-reroot-* branches: they hold the history from before the
  repo was published.
