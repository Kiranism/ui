"use client"

import * as React from "react"
import {
  CheckIcon,
  CodeIcon,
  CopyIcon,
  EyeIcon,
  ExternalLinkIcon,
  MonitorIcon,
  SmartphoneIcon,
  TabletIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const viewports = [
  { value: "100%", label: "Desktop", icon: MonitorIcon },
  { value: "768px", label: "Tablet", icon: TabletIcon },
  { value: "390px", label: "Phone", icon: SmartphoneIcon },
] as const

export type BlockViewerFile = { target: string; code: React.ReactNode }

export function BlockViewer({
  name,
  title,
  description,
  command,
  iframeHeight,
  files,
  showHeader = true,
}: {
  name: string
  title?: string
  description?: string
  command: string
  iframeHeight: number
  files: BlockViewerFile[]
  showHeader?: boolean
}) {
  const [view, setView] = React.useState<"preview" | "code">("preview")
  const [viewport, setViewport] = React.useState<string>("100%")
  const [activeFile, setActiveFile] = React.useState(0)
  const [copied, setCopied] = React.useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section id={name} className="flex scroll-mt-20 flex-col gap-3">
      {showHeader && (
        <div className="flex flex-col gap-1">
          <a
            href={`#${name}`}
            className="w-fit text-lg font-semibold tracking-tight hover:underline"
          >
            {title}
          </a>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-0.5 rounded-lg bg-muted p-0.5">
          <ToolbarButton
            active={view === "preview"}
            onClick={() => setView("preview")}
          >
            <EyeIcon />
            Preview
          </ToolbarButton>
          <ToolbarButton
            active={view === "code"}
            onClick={() => setView("code")}
          >
            <CodeIcon />
            Code
          </ToolbarButton>
        </div>
        {view === "preview" && (
          <div className="hidden items-center gap-0.5 rounded-lg bg-muted p-0.5 md:flex">
            {viewports.map(({ value, label, icon: Icon }) => (
              <ToolbarButton
                key={value}
                active={viewport === value}
                onClick={() => setViewport(value)}
                aria-label={label}
                title={label}
              >
                <Icon />
              </ToolbarButton>
            ))}
          </div>
        )}
        <div className="ml-auto flex min-w-0 items-center gap-1">
          <button
            type="button"
            onClick={copy}
            className="flex h-8 min-w-0 items-center gap-2 rounded-lg border bg-background px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {copied ? (
              <CheckIcon className="size-3.5 shrink-0" />
            ) : (
              <CopyIcon className="size-3.5 shrink-0" />
            )}
            <span className="truncate">{command}</span>
          </button>
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            render={
              <a href={`/view/${name}`} target="_blank" rel="noreferrer" />
            }
            aria-label="Open in new tab"
          >
            <ExternalLinkIcon />
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-muted/40">
        {view === "preview" ? (
          <div className="flex justify-center bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]">
            <iframe
              src={`/view/${name}`}
              title={title ?? name}
              loading="lazy"
              className={cn(
                "bg-background transition-[width] duration-300 ease-out",
                viewport !== "100%" && "border-x"
              )}
              style={{ width: viewport, height: iframeHeight }}
            />
          </div>
        ) : (
          <div className="flex flex-col md:flex-row">
            <div className="flex shrink-0 gap-1 overflow-x-auto border-b p-2 md:w-56 md:flex-col md:border-r md:border-b-0">
              {files.map((file, index) => (
                <button
                  key={file.target}
                  type="button"
                  onClick={() => setActiveFile(index)}
                  className={cn(
                    "truncate rounded-md px-2 py-1.5 text-left font-mono text-xs whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
                    index === activeFile && "bg-background text-foreground"
                  )}
                >
                  {file.target}
                </button>
              ))}
            </div>
            <div
              className="min-w-0 flex-1 overflow-auto bg-background [&_figure]:my-0 [&_figure]:rounded-none [&_figure]:border-0"
              style={{ height: iframeHeight }}
            >
              {files[activeFile]?.code}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function ToolbarButton({
  active,
  className,
  ...props
}: React.ComponentProps<"button"> & { active: boolean }) {
  return (
    <button
      type="button"
      data-active={active}
      className={cn(
        "flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground data-[active=true]:bg-background data-[active=true]:text-foreground data-[active=true]:shadow-xs [&_svg]:size-3.5",
        className
      )}
      {...props}
    />
  )
}
