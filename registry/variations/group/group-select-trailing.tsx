/**
 * @title Group with a trailing select
 * @description Choose a domain extension after entering the name.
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

const choices = [".dev", ".app", ".io", ".org"].map((value) => ({
  value,
  label: value,
}))
export default function DomainFinder() {
  return (
    <ButtonGroup aria-label="Web address" className="w-full">
      <Input
        name="host"
        aria-label="Host name"
        autoCapitalize="none"
        placeholder="studio"
        spellCheck={false}
      />
      <Select items={choices} defaultValue={choices[0].value} name="trailing">
        <SelectTrigger className="w-fit" aria-label="Domain extension">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {choices.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </ButtonGroup>
  )
}
