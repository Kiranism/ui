/**
 * @title Input group with editor controls
 * @description Keep formatting toggles and a link action above the textarea.
 * @tags form, controls
 */
"use client"

import { useId, useState } from "react"
import { BoldIcon, ItalicIcon, LinkIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/components/input-group-control"
import { Textarea } from "@/registry/components/ui-sdk-textarea"
import { Toggle } from "@/components/ui/toggle"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function Example() {
  const linkId = useId()
  const [draft, setDraft] = useState("")
  const [open, setOpen] = useState(false)
  const [bold, setBold] = useState(false)
  const [italic, setItalic] = useState(false)
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon
        align="block-start"
        className="gap-1 rounded-t-lg border-b bg-muted p-2"
      >
        <Toggle
          aria-label="Toggle bold"
          size="sm"
          pressed={bold}
          onPressedChange={setBold}
        >
          <BoldIcon aria-hidden="true" />
        </Toggle>
        <Toggle
          aria-label="Toggle italic"
          size="sm"
          pressed={italic}
          onPressedChange={setItalic}
        >
          <ItalicIcon aria-hidden="true" />
        </Toggle>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <InputGroupButton aria-label="Insert link" size="icon-sm" />
            }
          >
            <LinkIcon aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Insert a link</PopoverTitle>
            <form
              className="grid gap-2"
              onSubmit={(event) => {
                event.preventDefault()
                const url = String(
                  new FormData(event.currentTarget).get("url") ?? ""
                )
                setDraft((current) => (current ? `${current} ${url}` : url))
                setOpen(false)
              }}
            >
              <Label htmlFor={linkId}>Link URL</Label>
              <Input id={linkId} type="url" name="url" required />
              <Button type="submit">Insert link</Button>
            </form>
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
      <Textarea
        data-slot="input-group-control"
        aria-label="Bio"
        placeholder="Tell us about yourself…"
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
        className={`min-h-20 resize-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 dark:bg-transparent ${bold ? "font-bold" : ""} ${italic ? "italic" : ""}`}
      />
    </InputGroup>
  )
}
