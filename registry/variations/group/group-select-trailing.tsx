/**
 * @title Group with a trailing select
 * @description Choose a domain extension after entering the name.
 * @tags form, controls
 */
"use client"

import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const domains = [
  { label: ".com", value: "com" },
  { label: ".org", value: "org" },
  { label: ".net", value: "net" },
]

export default function Particle() {
  return (
    <ButtonGroup aria-label="Domain input">
      <Input aria-label="Domain name" placeholder="example" type="text" />
      <ButtonGroupSeparator />
      <Select defaultValue="com" items={domains}>
        <SelectTrigger
          aria-label="Domain extension"
          className="min-w-none w-fit"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {domains.map(({ label, value }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </ButtonGroup>
  )
}
