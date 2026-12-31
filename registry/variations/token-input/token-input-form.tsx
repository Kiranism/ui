/**
 * @title Submit tags in a form
 * @description Read repeated values from FormData and preview the last submitted set of labels.
 * @tags tags, form, preview
 */
"use client"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { TagList, TagsInput } from "@/registry/components/token-input"

export default function TokenInputForm() {
  const id = React.useId()
  const [saved, setSaved] = React.useState<string[] | null>(null)
  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(new FormData(event.currentTarget).getAll("labels").map(String))
      }}
    >
      <span id={id} className="text-sm font-medium">
        Issue labels
      </span>
      <TagsInput
        aria-labelledby={id}
        name="labels"
        defaultValue={["Bug", "Checkout"]}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          Press Enter or comma to add.
        </span>
        <Button size="sm" type="submit">
          Save labels
        </Button>
      </div>
      {saved && (
        <div role="status" className="grid gap-2 border-t pt-3 text-sm">
          {saved.length ? "Saved labels" : "All labels cleared"}
          <TagList tags={saved} />
        </div>
      )}
    </form>
  )
}
