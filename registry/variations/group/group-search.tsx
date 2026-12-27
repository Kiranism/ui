/**
 * @title Group with a search form
 * @description Search using a protocol, address, and optional subdomain.
 * @tags form, controls
 */
"use client"

import { ButtonGroup } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"

function AddressPart({ name, options }: { name: string; options: string[] }) {
  return (
    <Select
      name={name}
      items={options.map((label) => ({ label, value: label }))}
      defaultValue={options[0]}
    >
      <SelectTrigger className="w-auto shrink-0 px-2" aria-label={name}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((part) => (
          <SelectItem key={part} value={part}>
            {part}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function SiteLookup() {
  const [result, setResult] = useState("")
  return (
    <form
      className="grid w-full min-w-0 gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        const prefix = form.get("Subdomain")
        const host = String(form.get("host")).trim()
        setResult(
          host
            ? `${form.get("Protocol")}://${prefix === "Root" ? "" : prefix + "."}${host}`
            : ""
        )
      }}
    >
      <ButtonGroup className="w-full" aria-label="Site lookup">
        <AddressPart name="Protocol" options={["https", "http"]} />
        <AddressPart
          name="Subdomain"
          options={["Root", "docs", "app", "status"]}
        />
        <Input
          className="min-w-0 flex-1"
          name="host"
          aria-label="Host name"
          placeholder="site.io"
          required
          defaultValue="site.io"
        />
        <Button type="submit" size="icon" aria-label="Search">
          <Search aria-hidden="true" />
        </Button>
      </ButtonGroup>
      {result && (
        <output className="text-sm wrap-anywhere text-muted-foreground">
          {result}
        </output>
      )}
    </form>
  )
}
