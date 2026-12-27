"use client"

import { useId, useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const frameworks = ["Next.js", "Vite", "Remix", "Astro"]

function ProjectForm() {
  const id = useId()
  const [draft, setDraft] = useState("")
  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const fields = new FormData(event.currentTarget)
        const name = String(fields.get("name") ?? "").trim()
        if (name)
          setDraft(`Project draft: ${name} · ${fields.get("framework")}`)
      }}
    >
      <Field>
        <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
        <Input
          id={`${id}-name`}
          name="name"
          placeholder="Name of your project"
          required
        />
      </Field>
      <Field>
        <FieldLabel id={`${id}-framework-label`} htmlFor={`${id}-framework`}>
          Framework
        </FieldLabel>
        <Select name="framework" defaultValue="Next.js">
          <SelectTrigger
            id={`${id}-framework`}
            aria-labelledby={`${id}-framework-label`}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {frameworks.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Button type="submit">Deploy</Button>
      {draft && (
        <output className="text-xs text-muted-foreground">{draft}</output>
      )}
    </form>
  )
}

export { ProjectForm }
