import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"

import { ClientPreview } from "@/components/client-preview"
import { AgentPreview } from "@/components/docs/agent-preview"
import { cn } from "@/lib/utils"
import { readRegistrySource } from "@/lib/registry"
import { exampleFiles, examples } from "@/registry/__index__"

export async function ComponentPreview({
  name,
  className,
  defaultTab = "preview",
}: {
  /** File name in registry/examples, without the extension. */
  name: string
  className?: string
  defaultTab?: "preview" | "code"
}) {
  const load = examples[name]
  const file = exampleFiles[name]
  if (!load || !file) {
    throw new Error(
      `[registry] Example "${name}" not found. Run \`bun run registry:index\`.`
    )
  }

  // Pro source stays private: the preview runs, the code tab is locked.
  const [{ default: Example }, code] = await Promise.all([
    load(),
    file.pro ? Promise.resolve(null) : readRegistrySource(file.path),
  ])
  const preview = (
    <div
      className={cn(
        "not-prose flex min-h-87.5 w-full items-center justify-center p-4 sm:p-10",
        className
      )}
    >
      <Example />
    </div>
  )

  return (
    <Tabs
      items={["Preview", "Code"]}
      defaultIndex={defaultTab === "code" ? 1 : 0}
    >
      <Tab value="Preview" className="p-0">
        <ClientPreview fallback={<div className="min-h-87.5" />}>
          {file.pro ? (
            preview
          ) : (
            <AgentPreview name={name}>{preview}</AgentPreview>
          )}
        </ClientPreview>
      </Tab>
      <Tab value="Code">
        {code === null ? (
          <div className="not-prose flex min-h-40 flex-col items-center justify-center gap-1 p-6 text-center text-sm">
            <p className="font-medium">Pro block</p>
            <p className="text-fd-muted-foreground">
              The source comes with Pro. Install it with your Pro token.
            </p>
          </div>
        ) : (
          <ServerCodeBlock lang="tsx" code={code} />
        )}
      </Tab>
    </Tabs>
  )
}
