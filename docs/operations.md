# Running the Kiranism UI site

For component installation, see the [README](../README.md#install). For the local setup and registry workflow, see [Contributing](../CONTRIBUTING.md).

## Cloudflare Pages

Connect the public `Kiranism/ui` repository in Pages with production branch
`main`, build command `bun run build:pages` and output directory `out`.
Set `NEXT_PUBLIC_APP_URL=https://ui.kiranism.dev` at build time so the
registry dependencies and source links use the canonical domain.
Use Node 22.22.0 and Bun 1.3.3. The build exports the documentation search
index and preview routes, including the isolated frames used by Agent View.

Verify the Pages deployment before changing DNS. Add `ui.kiranism.dev` in
Pages under Custom domains, then point just the `ui` CNAME at the assigned
`pages.dev` hostname. Confirm that `/r/registry.json` returns JSON and try
`npx shadcn@latest add @kiranism/input-basic --dry-run` in a UI SDK project
without a local `@kiranism` registry mapping.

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

Leave `NEXT_PUBLIC_CLARITY_PROJECT_ID` empty to disable Clarity. Follow these steps to enable it.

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

| Event                    | When it fires                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `component_searched`     | A settled docs or gallery query matches a component ID, ignoring case, spaces, hyphens and underscores.    |
| `search_result_selected` | A search leads to a component doc or a variation detail page. Partial queries can lead to a selection too. |
| `search_no_results`      | An actual search returns no results. The query is omitted.                                                 |
| `search_to_copy`         | The first successful install command or source copy on the selected result in the same tab.                |

For example, filter by `component_searched=date-picker` or
`search_to_copy=input`. To narrow a specific step to one search surface,
use `search_event=docs:button:search_result_selected`,
`search_event=gallery:input:search_to_copy` or
`search_event=gallery:search_no_results`. A new search, navigating away,
reloading or stopping analytics clears copy attribution. A selection
credits the result opened, even when the original search was a partial match.
Tag counts represent sessions, so repeated actions in one session can share a tag.

## Changing the public domain

Set `NEXT_PUBLIC_APP_URL` to the deployed origin. It defaults to `https://ui.kiranism.dev`.
Update the homepage in `registry.json`, the examples in `content/docs/installation.mdx`
and the public URLs in the README before rebuilding.
