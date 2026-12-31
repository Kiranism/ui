"use client"

import { createContext, useContext, type ReactNode } from "react"
import { notFound, useSearchParams } from "next/navigation"
import { Tabs } from "fumadocs-ui/components/tabs"

import { AgentPreviewBridge } from "@/components/docs/agent-preview"

const CodeTab = createContext(false)

// A single exported URL serves the detail page and isolated preview frames.
export function PreviewMode({
  demo,
  children,
}: {
  demo: ReactNode
  children: ReactNode
}) {
  const params = useSearchParams()
  const agent = params.get("agent") === "1"
  if (params.get("inline") === "1" && (children || agent)) {
    return (
      <main className="flex min-h-svh min-w-0 items-center justify-center bg-background p-2">
        {demo}
        {agent && <AgentPreviewBridge />}
      </main>
    )
  }
  if (!children) notFound()
  return (
    <CodeTab value={params.get("tab") === "code"}>
      {params.get("embed") === "1" ? (
        <div className="[&>main]:p-1 [&>main>header]:hidden [&>main>nav]:hidden">
          {children}
        </div>
      ) : (
        children
      )}
    </CodeTab>
  )
}

export function PreviewTabs({ children }: { children: ReactNode }) {
  const code = useContext(CodeTab)
  return (
    <Tabs
      key={String(code)}
      items={["Preview", "Code"]}
      defaultIndex={code ? 1 : 0}
    >
      {children}
    </Tabs>
  )
}
