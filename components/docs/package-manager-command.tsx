import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"

const runners = {
  dlx: {
    npm: "npx",
    pnpm: "pnpm dlx",
    yarn: "yarn dlx",
    bun: "bunx --bun",
  },
  add: {
    npm: "npm install",
    pnpm: "pnpm add",
    yarn: "yarn add",
    bun: "bun add",
  },
} as const

const managers = ["npm", "pnpm", "yarn", "bun"] as const

export function PackageManagerCommand({
  command,
  kind = "dlx",
}: {
  /** Command without the runner, e.g. `shadcn@latest add card`. */
  command: string
  /** `dlx` runs a package binary, `add` installs dependencies. */
  kind?: keyof typeof runners
}) {
  const copyKind =
    kind === "add"
      ? "dependency"
      : command.startsWith("shadcn@latest add ")
        ? "install"
        : "command"

  return (
    <Tabs groupId="package-manager" persist items={[...managers]}>
      {managers.map((manager) => (
        <Tab
          key={manager}
          value={manager}
          data-copy-kind={copyKind}
          data-manager={manager}
        >
          <ServerCodeBlock
            lang="bash"
            code={`${runners[kind][manager]} ${command}`}
          />
        </Tab>
      ))}
    </Tabs>
  )
}
