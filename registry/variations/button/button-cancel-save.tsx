/**
 * @title Cancel and save buttons
 * @description Pair a secondary cancel action with a primary save action in a form.
 * @tags controls, form
 */
"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"

import { Input } from "@/components/ui/input"

export default function SaveCancelButtons() {
  const [saved, setSaved] = React.useState("Weekly summary")
  const [draft, setDraft] = React.useState(saved)

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(draft.trim())
      }}
    >
      <label className="grid gap-1.5 text-sm font-medium">
        Report name
        <Input
          value={draft}
          required
          onChange={(event) => setDraft(event.currentTarget.value)}
        />
      </label>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={() => setDraft(saved)}>
          Cancel changes
        </Button>
        <Button
          type="submit"
          disabled={!draft.trim() || draft.trim() === saved}
        >
          Save report
        </Button>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        Saved name: {saved}
      </p>
    </form>
  )
}
