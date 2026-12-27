/**
 * @title Sign-in buttons with provider labels
 * @description Keep the provider name visible on each sign-in button.
 * @tags controls, authentication
 */
"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"

const providers = [
  { name: "Google", mark: "G" },
  { name: "X", mark: "𝕏" },
  { name: "GitHub", mark: "GH" },
]

export default function ProviderButtons() {
  const [selected, setSelected] = React.useState("")

  return (
    <div className="space-y-2">
      <div
        role="group"
        aria-label="Sign-in provider options"
        className="flex flex-wrap gap-2"
      >
        {providers.map((provider) => (
          <Button
            key={provider.name}
            variant="outline"
            aria-label={`Continue with ${provider.name}`}
            onClick={() => setSelected(provider.name)}
          >
            <span aria-hidden="true" className="text-xs font-bold">
              {provider.mark}
            </span>
            {provider.name}
          </Button>
        ))}
      </div>
      {selected && (
        <p role="status" className="text-xs text-muted-foreground">
          {selected} selected in this preview.
        </p>
      )}
    </div>
  )
}
