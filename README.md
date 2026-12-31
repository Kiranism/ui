<p align="center">
  <a href="https://ui.kiranism.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.webp">
      <img src=".github/assets/hero-light.webp" width="100%" alt="Kiranism UI — An agentic React UI library">
    </picture>
  </a>
</p>

<h1 align="center">Kiranism UI</h1>

<p align="center">
  Accessible React components powered by <a href="https://ui-sdk.dev">UI&nbsp;SDK</a> and styled with Tailwind CSS.<br>
  Try a variation, inspect what an agent can do, and install the source with shadcn.
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2764b8?style=flat-square"></a>
  <a href="https://ui.kiranism.dev/docs/components/input"><img alt="97 component guides" src="https://img.shields.io/badge/component_guides-97-2764b8?style=flat-square"></a>
  <a href="https://ui.kiranism.dev/variations"><img alt="643 variations" src="https://img.shields.io/badge/variations-643-2764b8?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://ui.kiranism.dev/docs"><b>Docs</b></a> ·
  <a href="https://ui.kiranism.dev/variations"><b>Variations</b></a> ·
  <a href="#agent-view"><b>Agent&nbsp;View</b></a> ·
  <a href="#install"><b>Install</b></a>
</p>

## Showcase

Try a live example, read its source, or copy the install command.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ui.kiranism.dev/variation-preview/image-cropper-aspect">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset=".github/assets/crop-dark.webp">
          <img src=".github/assets/crop-light.webp" width="100%" alt="A landscape photo is cropped to a square, repositioned, then changed to widescreen.">
        </picture>
        <br><b>Image cropper</b>
      </a>
      <br><sub>Switch aspect ratios and drag the crop into place.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://ui.kiranism.dev/variation-preview/slider-price-histogram">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset=".github/assets/price-dark.webp">
          <img src=".github/assets/price-light.webp" width="100%" alt="Dragging both price limits narrows a histogram and updates the number of available rooms.">
        </picture>
        <br><b>Price range</b>
      </a>
      <br><sub>Filter rooms by nightly rate and see how many match.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ui.kiranism.dev/variation-preview/sortable-handle">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset=".github/assets/sort-dark.webp">
          <img src=".github/assets/sort-light.webp" width="100%" alt="Customers moves to the top of the sidebar list and the Reports switch turns on.">
        </picture>
        <br><b>Sortable sidebar</b>
      </a>
      <br><sub>Reorder sections and choose which ones appear.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://ui.kiranism.dev/variation-preview/stepper-setup">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset=".github/assets/setup-dark.webp">
          <img src=".github/assets/setup-light.webp" width="100%" alt="A three-step form collects the workspace name and team, then shows both for review.">
        </picture>
        <br><b>Workspace setup</b>
      </a>
      <br><sub>Move between steps without losing your entries.</sub>
    </td>
  </tr>
</table>

[Browse all variations →](https://ui.kiranism.dev/variations)

## Agent View

See the controls, state and actions that UI SDK exposes to an agent. Each demo runs in an isolated preview. You can try actions without an AI account.

<a href="https://ui.kiranism.dev/variation-preview/input-basic">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/agent-dark.webp">
    <img src=".github/assets/agent-light.webp" width="100%" alt="Agent View runs setValue with Orion. Both the project name field and the UI SDK snapshot update to Orion.">
  </picture>
</a>

1. Open [Basic input](https://ui.kiranism.dev/variation-preview/input-basic) and turn on **Agent View**.
2. Enter `Orion` under **Value to set** and choose **Set value**.
3. Expand **Last action** to inspect the call and response. Open **Snapshot JSON** to see the new state.

For coding agents, start with the [Kiranism UI skill](skills/kiranism-ui/SKILL.md) or [llms.txt](https://ui.kiranism.dev/llms.txt). Append `.md` to any guide or variation URL to read it as Markdown, like [Basic input](https://ui.kiranism.dev/variation-preview/input-basic.md).

## Install

Initialize a new project with the shadcn UI SDK base. Skip this step if your project already uses it.

```bash
npx shadcn@latest init --base ui-sdk
```

Add the same input shown in Agent View. The CLI copies the source and installs its dependencies.

```bash
npx shadcn@latest add https://ui.kiranism.dev/r/input-basic.json
```

<details>
<summary><b>Install by name with @kiranism</b></summary>

Merge this entry into the `registries` section of your existing `components.json`.

```json
{
  "registries": {
    "@kiranism": "https://ui.kiranism.dev/r/{name}.json"
  }
}
```

Preview an item, then add it to your project.

```bash
npx shadcn@latest view @kiranism/slider-price-histogram
npx shadcn@latest add @kiranism/slider-price-histogram
```

</details>

UI SDK is in beta. See the [installation guide](https://ui.kiranism.dev/docs/installation) for compatible versions, upgrades and manual setup.

## Contributing

Run the docs and previews locally with [Bun](https://bun.sh).

```bash
git clone https://github.com/Kiranism/ui.git
cd ui
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). See [Contributing](CONTRIBUTING.md) to add a variation or run the tests, and [Site operations](docs/operations.md) to deploy the registry.

## License

[MIT](LICENSE) © Kiranism UI
