<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# UI SDK

Registry items are built on shadcn/ui's UI SDK base (`@ui-sdk/react` + `@ui-sdk/core`, pinned beta). Before using it, read `node_modules/@ui-sdk/react/docs/llms.txt` and the page of each component you touch (`node_modules/@ui-sdk/react/docs/components/<name>.md`). To build a component UI SDK doesn't ship, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

- `components/ui/` is shadcn/ui's official UI SDK base (`components.json` style `ui-sdk-nova`), installed with `shadcn add`, never hand-edited. Registry code imports it as `@/components/ui/<name>` and it is published as a bare registry dependency (`"button"`), so installers get it from shadcn into their own `components/ui/`. Use shadcn's names (DropdownMenu, Sheet for side panels, TabsTrigger/TabsContent, `CommandGroup heading`). Official `Field` is a plain div: link labels with `htmlFor`/`id` (`aria-labelledby` for groups and select triggers), mark errors with `data-invalid` + `aria-invalid`, and pass `FieldError errors`.
- Our own parts (what shadcn doesn't ship: toolbar, tree, listbox, meter, kanban, date-picker...) live in `registry/components/<name>.tsx` → `@kiranism/<name>`, installed to `components/<name>.tsx`.
- No hand-written keyboard, pointer, focus, drag or shortcut code in `registry/`: use the `@ui-sdk/react` part, or build from the `@ui-sdk/core` behaviours (`createRovingFocus`, `createGridFocus`, `createSelection`, `createReorder`, `createMove`, `registerShortcut`...; see "All Behaviors" in `node_modules/@ui-sdk/react/docs/core.md`). `bun lint` enforces it (`no-restricted-syntax` in `eslint.config.mjs`): the only raw handlers are ones that feed a behaviour, like an `onPointerDown` that starts `bindDrag` or grid keys that run before `createGridFocus`, plus native drag events for files from the computer, each with an `eslint-disable-next-line` comment naming why. Gotchas: the shortcut registry skips events a part already `preventDefault`ed (Listbox Enter / Space come through `onValueChange` details instead), and a returned object property named `ref` trips the React Compiler lint (name it `target`). shadcn's `tailwind.css` redefines `data-selected:` to match only `data-selected="true"`, while UI SDK writes `data-selected=""`: use `data-[selected]:` on UI SDK parts. shadcn's `AlertDialogAction` is a plain button that never closes the dialog, so a `createConfirm` prompt answers with `AlertDialogClose value="confirm"` (rendered as a `Button`). A `definePrimitive` part's key is its `id` or `value` prop, so give every repeated part one (a row's content and actions too), or they share one part and binding one unbinds the others.
- `bun scripts/registry-deps.ts` derives every item's `dependencies` and `registryDependencies` from its imports; run it after changing imports (`--check` to verify).
- The dashboard starters consume this registry: `bun scripts/sync-to-starter.ts ../next-shadcn-uisdk` copies `registry/components` (and `registry/lib`) into the starter's `src/components` and `src/lib`.
- Style with Tailwind + shadcn CSS variables only; never import `@ui-sdk/core/web.css`.
- `@layer ui-sdk;` must stay the first statement in `app/globals.css`.
