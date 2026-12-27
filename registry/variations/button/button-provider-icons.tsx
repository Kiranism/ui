/**
 * @title Icon-only sign-in buttons
 * @description Use compact, accessible buttons for four sign-in providers.
 * @tags controls, authentication
 */
"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"

const providers = [
  { name: "Google", mark: "G" },
  { name: "X", mark: "𝕏" },
  { name: "Facebook", mark: "f" },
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
            size="icon"
            aria-label={`Continue with ${provider.name}`}
            onClick={() => setSelected(provider.name)}
          >
            <span aria-hidden="true" className="text-xs font-bold">
              {provider.mark}
            </span>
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
