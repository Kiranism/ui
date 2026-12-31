# Contributing to Kiranism UI

Use Node.js 22.22.0 and Bun 1.3.3 to match the Pages build. Run these commands from the repository root.

## Local development

```bash
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000) to browse components and variations and try Agent View.

The site uses the Next.js App Router, Fumadocs and Tailwind CSS v4. The registry uses pinned versions of `@ui-sdk/react` and `@ui-sdk/core`. See [AGENTS.md](AGENTS.md) for the interaction and styling conventions.

## Add a variation

1. Start with [Basic input](registry/variations/input/input-basic.tsx). Create `registry/variations/<family>/<name>.tsx` and give it a unique filename. The filename becomes the install name.
2. Add `@title`, `@description` and `@tags` to the opening comment. Default-export a named function. The preview runs the same component that developers install.
3. Use UI SDK primitives and behaviors for interaction. Add tests beside the example in `<name>.test.tsx`.
4. Run `bun run registry:index` to sync the manifest, dependencies, example index and Markdown. Review changes to `registry.json` and `registry/__index__.tsx`. Include those files when they change.
5. Test the variation at `/variation-preview/<name>` with the keyboard and in Agent View. Run the checks below.

## Add a component

1. Write `registry/components/<name>.tsx`. Import shadcn primitives from `@/components/ui/*`, shared registry components from `@/registry/components/*` and `cn` from `@/lib/utils`.
2. Add the item and its files to [registry.json](registry.json). Follow the entry for `stat-card`. The dependency script reads your imports.
3. Add a default export to `registry/examples/<name>-demo.tsx`. For a family of variations, you can use a variation as the lead example instead.
4. Create `content/docs/components/<name>.mdx` and list it in [the docs index](content/docs/components/meta.json). See [Stat Card](content/docs/components/stat-card.mdx) for a standalone component and [Slider](content/docs/components/slider.mdx) for a family of variations.
5. Run `bun run registry:index` and check the preview, source, CLI and manual installation in the local docs. Run `bun run registry:build` and inspect the generated JSON in `public/r/`. The [postbuild script](scripts/postbuild-registry.ts) resolves registry dependencies and rewrites imports for the installed project.

## Checks

```bash
bun run lint
bun run typecheck
bun run test
bun scripts/check-sdk-coverage.ts
```

See [CI](.github/workflows/ci.yml) for the full set of checks and [site operations](docs/operations.md) for Cloudflare Pages, search, AI discovery and optional analytics.

## Scripts

| Script                              | What it does                                                                 |
| ----------------------------------- | ---------------------------------------------------------------------------- |
| `bun dev`                           | Regenerates the example index, then starts the docs site                     |
| `bun run build`                     | Builds the registry (`public/r/*.json`), then the site                       |
| `bun run build:pages`               | Exports and verifies the static site in `out/` for Pages                     |
| `bun run registry:build`            | Builds the registry files without building the site                          |
| `bun run registry:index`            | Syncs variations, dependencies, the example index and discovery files        |
| `bun scripts/check-sdk-coverage.ts` | Checks the installed React catalog against the docs and lead example imports |
| `bun run test`                      | Runs the interaction tests and checks the SDK bridge in each variation       |
| `bun run benchmark:agent`           | Measures input, switch and checkbox snapshot sizes and local action times    |

After `bun run build:pages`, run `bunx playwright install chromium` once, then
`bun run benchmark:agent --all` to check every variation in an isolated browser
context. See the [benchmark method](https://ui.kiranism.dev/docs/agents) for
what the measurements include and how to save a report.
