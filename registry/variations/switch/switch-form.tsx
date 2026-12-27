/**
 * @title Switch in a form
 * @description Submit a preference and display its saved value.
 * @tags form, settings
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

export default function SavePreference() {
  const [saved, setSaved] = React.useState<boolean | null>(null)

  return (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(new FormData(event.currentTarget).has("enabled"))
      }}
    >
      <label className="flex items-center gap-2 text-sm">
        <Switch
          aria-label="Weekly email summary"
          name="enabled"
          defaultChecked
        />
        Weekly email summary
      </label>
      <Button size="sm" type="submit">
        Save preference
      </Button>
      {saved !== null && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved: {saved ? "On" : "Off"}
        </p>
      )}
    </form>
  )
}
