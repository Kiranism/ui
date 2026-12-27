/**
 * @title Select in a form
 * @description Submit the selected framework ID from a required select.
 * @tags form, validation
 */
"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "astro", label: "Astro" },
  { value: "vite", label: "Vite" },
  { value: "svelte", label: "SvelteKit" },
]

export default function RequiredFrameworkSelect() {
  const id = React.useId()
  const errorId = `${id}-error`
  const [saved, setSaved] = React.useState("")
  const [error, setError] = React.useState(false)

  return (
    <form
      className="grid w-full max-w-xs gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const next = String(
          new FormData(event.currentTarget).get("framework") ?? ""
        )
        setError(!next)
        if (next) setSaved(next)
      }}
      noValidate
    >
      <label htmlFor={id} className="text-sm font-medium">
        Framework
      </label>
      <Select
        items={frameworks}
        name="framework"
        required
        onValueChange={() => setError(false)}
      >
        <SelectTrigger
          id={id}
          className="w-full"
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
        >
          <SelectValue placeholder="Choose a framework" />
        </SelectTrigger>
        <SelectContent>
          {frameworks.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <FieldError id={errorId}>Choose a framework.</FieldError>}
      <Button type="submit" size="sm" className="justify-self-start">
        Save framework
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved framework: {saved}
        </p>
      )}
    </form>
  )
}
