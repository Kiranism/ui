---
name: kiranism-ui
description: Find, install and adapt React components and variations from the kiranism/ui shadcn registry. Use for Kiranism UI, its UI SDK examples and Agent View workflows.
---

# Kiranism UI

1. Check `components.json`, the lockfile and existing `components/ui` files. The registry expects the shadcn UI SDK base (for example `ui-sdk-nova`), React and Tailwind CSS. For a new project use `npx shadcn@latest init --base ui-sdk`. Keep existing project settings and local customizations intact.
2. Read [the index](https://ui.kiranism.dev/llms.txt), then the specific component Markdown. The [Input guide](https://ui.kiranism.dev/docs/components/input.md) lists the available input variations. For a programmatic lookup, filter the [manifest](https://ui.kiranism.dev/r/registry.json) by title, name and categories.
3. Use the install address from that page. A component family and a registry name can differ. Button uses `button-primary` and Input uses `input-basic`. Prefer full URLs unless the project already maps `@kiranism` to `https://ui.kiranism.dev/r/{name}.json`.
4. Review the item JSON for files and dependencies. Preview changes with `npx shadcn@latest add https://ui.kiranism.dev/r/input-basic.json --dry-run`. Check UI SDK version changes and file conflicts before installing with the project's package manager. See [setup and manual installation](https://ui.kiranism.dev/docs/installation.md).
5. Adapt the installed example to the app's data, theme and aliases. Preserve the UI SDK primitives, accessible names, focus management and keyboard behavior. Type-check the project and test the relevant interactions.

For agent testing, open [Agent View](https://ui.kiranism.dev/docs/agents) on the matching example. Inspect the current snapshot before choosing an action. Use its exposed parameters and verify the response and resulting state. Snapshot references belong to the current preview.
