/**
 * @title Group with a search form
 * @description Search using a protocol, address, and optional subdomain.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const protocols = [
  { label: "http", value: "http" },
  { label: "https", value: "https" },
  { label: "http + https", value: "both" },
]

const subdomains = [
  { label: "Subdomains", value: null },
  { label: "www", value: "www" },
  { label: "api", value: "api" },
  { label: "cdn", value: "cdn" },
]

export default function Particle() {
  const [submitted, setSubmitted] = useState("")
  return (
    <form
      className="grid gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const value = String(data.get("address") ?? "").trim()
        if (value)
          setSubmitted(
            [data.get("protocol") || "both", value, data.get("subdomain")]
              .filter(Boolean)
              .join(" · ")
          )
      }}
    >
      <ButtonGroup aria-label="URL search">
        <Select name="protocol" defaultValue="both" items={protocols}>
          <SelectTrigger aria-label="Protocol" className="min-w-none w-fit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {protocols.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <ButtonGroupSeparator />
        <Input
          name="address"
          required
          aria-label="URL"
          className="flex-1"
          defaultValue="example.com"
          type="text"
        />
        <ButtonGroupSeparator />
        <Select name="subdomain" defaultValue={null} items={subdomains}>
          <SelectTrigger aria-label="Subdomain" className="min-w-none w-fit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {subdomains.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <ButtonGroupSeparator />
        <Button type="submit" aria-label="Search" size="icon" variant="outline">
          <SearchIcon aria-hidden="true" />
        </Button>
      </ButtonGroup>
      <output className="text-sm text-muted-foreground">
        {submitted && `Search: ${submitted}`}
      </output>
    </form>
  )
}
