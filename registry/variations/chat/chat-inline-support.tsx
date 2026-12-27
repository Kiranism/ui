/**
 * @title Inline support conversation
 * @description A conversation embedded in a dashboard with quoted replies, reactions, and retry when a send fails.
 * @tags support, layout
 */
"use client"

import { SupportChat } from "@/registry/components/support-chat-content"

export default function ChatInlineSupport() {
  return (
    <section
      aria-label="Billing support"
      className="flex h-96 w-full max-w-md flex-col rounded-xl border bg-card"
    >
      <header className="border-b p-3">
        <h3 className="text-sm font-medium">Billing support</h3>
      </header>
      <SupportChat />
    </section>
  )
}
