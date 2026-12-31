import { ChevronDownIcon, TerminalIcon } from "lucide-react"

import { ManualInstallation } from "@/components/docs/component-installation"
import { CodeBlockCopyButton } from "@/components/ui/code-block"
import { registryItemUrl } from "@/lib/site"

export function VariationInstall({ name }: { name: string }) {
  const command = `npx shadcn@latest add ${registryItemUrl(name)}`

  return (
    <div id="installation" className="min-w-0 rounded-lg border bg-background">
      <div className="grid gap-2 p-2.5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-3">
        <div className="flex items-center gap-2 px-1 text-sm font-medium">
          <TerminalIcon
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          Install
        </div>
        <div className="flex min-w-0 items-center gap-2 rounded-md bg-muted/50 p-1 ps-2.5">
          <code className="min-w-0 flex-1 overflow-x-auto text-xs whitespace-nowrap">
            {command}
          </code>
          <CodeBlockCopyButton
            data-copy-kind="install"
            data-manager="npm"
            value={command}
            size="icon-sm"
            aria-label="Copy install command"
          />
        </div>
      </div>
      <details className="group border-t">
        <summary
          data-manual=""
          className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-sm font-medium hover:bg-muted/50 [&::-webkit-details-marker]:hidden"
        >
          Manual installation
          <ChevronDownIcon
            aria-hidden="true"
            className="size-4 text-muted-foreground group-open:rotate-180"
          />
        </summary>
        <div className="prose max-w-none min-w-0 px-3.5 pt-2 pb-4 text-sm sm:px-5">
          <ManualInstallation name={name} />
        </div>
      </details>
    </div>
  )
}
