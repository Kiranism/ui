# kiranism/ui

[kiranism/ui](https://ui.kiranism.dev) is an open-source UI SDK component library for React. [UI SDK](https://ui-sdk.dev) powers the interactions and Tailwind CSS provides the styles. Try a [live variation](https://ui.kiranism.dev/variations), then use the [shadcn registry](https://ui.kiranism.dev/docs) to add its source to your project.

```bash
npx shadcn@latest add https://ui.kiranism.dev/r/stat-card.json
```

## Local development

```bash
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000) to browse components and variations and try Agent View.

## Stack

- Next.js 16 (App Router), Tailwind CSS v4, bun
- Registry items on `@ui-sdk/react` + `@ui-sdk/core` (pinned beta)
- Docs site chrome: shadcn/ui `base-nova` on `@base-ui/react`
- Fumadocs (`fumadocs-ui` aliased to `@fumadocs/base-ui`, MDX via the macro API)

## Scripts

| Script                    | What it does                                                    |
| ------------------------- | --------------------------------------------------------------- |
| `bun dev`                 | Regenerates the example index, then starts the docs site        |
| `bun run build`           | Builds the registry (`public/r/*.json`), then the site          |
| `bun run build:pages`     | Exports and verifies the static site in `out/` for Pages         |
| `bun run registry:build`  | Only the registry: `registry/__index__.tsx` + `shadcn build`    |
| `bun run registry:index`  | Only the example index used by `<ComponentPreview />`           |
| `bun scripts/check-sdk-coverage.ts` | Checks the installed React catalog against the docs and lead example imports |
| `bun run test` | Runs the interaction tests and checks the SDK bridge in each variation |
| `bun run benchmark:agent` | Measures input, switch and checkbox snapshot sizes and local action times |

After `bun run build:pages`, run `bunx playwright install chromium` once, then
`bun run benchmark:agent --all` to check every variation in an isolated browser
context. See the [benchmark method](https://ui.kiranism.dev/docs/agents) for
what the measurements include and how to save a report.

## Cloudflare Pages

Connect the public `Kiranism/ui` repository in Pages with production branch
`main`, build command `bun run build:pages` and output directory `out`.
Set `NEXT_PUBLIC_APP_URL=https://ui.kiranism.dev` at build time so the
registry dependencies and install commands use the canonical domain.
Use Node 22.22.0 and Bun 1.3.3. The build exports the documentation search
index and preview routes, including the isolated frames used by Agent View.

Verify the Pages deployment before changing DNS. Add `ui.kiranism.dev` in
Pages under Custom domains, then point just the `ui` CNAME at the assigned
`pages.dev` hostname. Confirm that `/r/registry.json` returns JSON and try
`npx shadcn@latest view https://ui.kiranism.dev/r/input-basic.json`.

## Search and AI discovery

`bun run dev` and `bun run build` generate the public Markdown files from
`content/docs`, the component catalog, and the public examples. Run
`bun scripts/write-discovery.ts` after editing a guide during development.
Edit the source docs or `skills/kiranism-ui/SKILL.md` and keep the generated
files out of Git.

- [Sitemap](https://ui.kiranism.dev/sitemap.xml) lists canonical HTML pages. Search parameters, embedded preview modes, and demo-only routes do not get separate entries.
- [AI tools](https://ui.kiranism.dev/docs/agents) explains Agent View, the skill, and the difference between a component family and its registry item.
- [llms.txt](https://ui.kiranism.dev/llms.txt) indexes the guides. [llms-full.txt](https://ui.kiranism.dev/llms-full.txt) combines them with links to individual variation sources. Append `.md` to any docs or variation detail URL.
- [Agent skill index](https://ui.kiranism.dev/.well-known/agent-skills/index.json) contains the SHA-256 digest of the published skill.

`bun run build:pages` verifies the exported HTML, metadata, sitemap, internal
links, Markdown and skill digest before deployment. To recheck an existing
export, run `bun scripts/check-discovery.ts` with the same `NEXT_PUBLIC_APP_URL`.

## Optional analytics

Leave `NEXT_PUBLIC_CLARITY_PROJECT_ID` empty to disable Clarity. To enable it:

1. Create a [Clarity project](https://clarity.microsoft.com/) for `https://ui.kiranism.dev`.
2. In **Settings → Masking**, select Strict and mask the URL query parameter
   `q` before enabling the tag. Gallery searches use this parameter. Keep
   advertising integrations off. In **Settings → Setup**, turn off setting
   cookies by default to enable [Consent Mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode)
   before the tag loads.
3. Set the public project ID as `NEXT_PUBLIC_CLARITY_PROJECT_ID` for the Pages
   production build. Rebuild the site. No API key is needed.
4. Copy a command and inspect Smart events in Clarity. The tag starts
   automatically on top-level pages, except for previously saved opt-outs.
   Both storage signals are denied. Verify cookies and network requests
   in a fresh browser after changing the project settings. Without cookies,
   separate page loads may count as separate sessions.

Use `component_view` or `variation_view` → `cli_open` or `manual_open` →
`copy_install` or `copy_source` as a starting funnel. A variation can go
straight to a copy. `copy_click` counts attempts. A copy event requires the
button to enter its success state, so rapid clicks during that state count
as attempts only. A copy does not confirm installation.
Use `copy_dependency`, `copy_imports`, `copy_command` and `copy_snippet` to
distinguish other documentation copies.

Use Clarity's referring site, channel and UTM filters for acquisition. For
internal navigation, `view_path` records the previous and current section
(e.g. `gallery>variation`). `entry` is the first page observed in the tab.
`copy_path` captures the same two sections when a visitor copies source or
an install command. These tags omit search text and page URLs.

For confirmed command and source copies, `copied_component` groups related
items across docs and variations, and `copied_item` identifies the exact
registry item. Filter with `component_copy=input:install` or
`item_copy=input-basic:source` to keep the copy kind tied to its target.
Tags filter sessions. Repeated copies in one session may share a tag.
Use the copy events for totals.

Filter by the session tag `item_event` (for example `button:copy_install`)
or `manager_event` (for example `pnpm:copy_install`). For Agent View, look at
`agent_open`, `agent_run`, `agent_success`, `agent_failure`, `agent_timeout`
and `copy_snapshot`, `copy_call`, `copy_response`. The `agent_action` tag pairs
the SDK action name with its outcome. Custom events omit clipboard contents,
prompts, choices entered into demos, search strings and trace payloads.

### Search analytics

In Clarity, use **Filters → Custom tags** for sessions and **Smart events**
for event totals. The search tags use published component IDs.

| Event | When it fires |
| --- | --- |
| `component_searched` | A settled docs or gallery query matches a component ID, ignoring case, spaces, hyphens and underscores. |
| `search_result_selected` | A search leads to a component doc or a variation detail page. Partial queries can lead to a selection too. |
| `search_no_results` | An actual search returns no results. The query is omitted. |
| `search_to_copy` | The first successful install command or source copy on the selected result in the same tab. |

For example, filter by `component_searched=date-picker` or
`search_to_copy=input`. To narrow a specific step to one search surface,
use `search_event=docs:button:search_result_selected`,
`search_event=gallery:input:search_to_copy` or
`search_event=gallery:search_no_results`. A new search, navigating away,
reloading or stopping analytics clears copy attribution. A selection
credits the result opened, even when the original search was a partial match.
Tag counts represent sessions, so repeated actions in one session can share a tag.

## Layout

```
registry.json                 # registry catalog: the source of truth for every item
registry/
  blocks/<name>/<name>.tsx    # blocks (registry:block), e.g. notification-center
  components/<name>.tsx       # components (registry:component)
  ui/<name>.tsx               # primitives installed into components/ui (registry:ui)
  hooks/<name>.ts             # hooks (registry:hook)
  examples/<name>-demo.tsx    # demos for docs and /view/<name> (default export)
  __index__.tsx               # generated: example name -> lazy import
content/docs/                 # Fumadocs MDX pages
  components/<name>.mdx
components/docs/              # <ComponentPreview />, <BlockPreview />, <ComponentInstallation />, <PackageManagerCommand />
app/(home)/variations/        # searchable live examples
app/view/[name]/              # a block rendered alone, framed by the gallery
scripts/postbuild-registry.ts # @kiranism/* deps -> URLs, @/registry/* imports -> install paths
lib/registry.ts               # reads registry.json + source files for the docs
lib/site.ts                   # site name, URL, namespace
public/r/                     # generated by `shadcn build` (gitignored)
```

## Adding a component

1. Write the component in `registry/components/<name>.tsx`. Import base components from `@/registry/base/*` and `cn` from `@/lib/utils` (the build rewrites these to `@/components/kiranism/*` and the user's aliases). List them as `@kiranism/<name>` in `registryDependencies`.
2. Add an item to `registry.json` with `dependencies` (npm) and `registryDependencies` (shadcn primitives such as `card`).
3. Add a demo in `registry/examples/<name>-demo.tsx` with a default export.
4. Add `content/docs/components/<name>.mdx` and list it in `content/docs/components/meta.json`:

   ```mdx
   ---
   title: My Component
   description: One line about it.
   ---

   <ComponentPreview name="my-component-demo" />

   ## Installation

   <ComponentInstallation name="my-component" />
   ```

5. `bun run build`. Preview, code, CLI command and manual steps are all derived from `registry.json`.

## Deploying

Set `NEXT_PUBLIC_APP_URL` to the deployed origin (defaults to `https://ui.kiranism.dev`). The same URL is hardcoded in `registry.json` (`homepage`) and `content/docs/installation.mdx`, so update those too if the domain changes.

Users can then register the namespace in their `components.json`:

```json
{
  "registries": {
    "@kiranism": "https://ui.kiranism.dev/r/{name}.json"
  }
}
```
