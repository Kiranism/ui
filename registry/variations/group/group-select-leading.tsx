/**
 * @title Group with a leading select
 * @description Choose the protocol before entering an address.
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

const choices = ["https://", "http://", "wss://"].map((value) => ({
  value,
  label: value,
}))
export default function ServiceEndpoint() {
  return (
    <ButtonGroup aria-label="Web address" className="w-full">
      <Select items={choices} defaultValue={choices[0].value} name="leading">
        <SelectTrigger className="w-fit" aria-label="Protocol">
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
      <Input
        name="host"
        aria-label="Host name"
        autoCapitalize="none"
        placeholder="status.example.org"
        spellCheck={false}
      />
    </ButtonGroup>
  )
}
