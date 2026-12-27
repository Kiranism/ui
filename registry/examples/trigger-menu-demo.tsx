"use client"

import { Field, FieldLabel } from "@/components/ui/field"
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuInput,
  TriggerMenuStatus,
} from "@/registry/components/trigger-menu"

const people = [
  { value: "ava", label: "Ava Patel" },
  { value: "noah", label: "Noah Kim" },
  { value: "mia", label: "Mia Garcia" },
  { value: "liam", label: "Liam Chen" },
  { value: "sofia", label: "Sofia Rossi" },
]

export default function TriggerMenuDemo() {
  return (
    <TriggerMenu triggers={[{ char: "@", items: people }]}>
      <Field className="w-full max-w-sm">
        <FieldLabel htmlFor="note">Note</FieldLabel>
        <TriggerMenuInput id="note" placeholder="Type @ to mention someone" />
      </Field>
      <TriggerMenuContent />
      <TriggerMenuStatus />
    </TriggerMenu>
  )
}
