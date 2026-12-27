/**
 * @title Single line
 * @description A task field where @ assigns someone; Enter only picks after an arrow key.
 * @tags form, assign, mention
 */
"use client"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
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
]

export default function TriggerMenuSingleLine() {
  return (
    <TriggerMenu
      triggers={[{ char: "@", items: people }]}
      autoHighlight={false}
      loop={false}
    >
      <Field className="w-full max-w-sm">
        <FieldLabel htmlFor="task-title">Task</FieldLabel>
        <TriggerMenuInput
          id="task-title"
          render={<input />}
          placeholder="Call Northwind @Ava"
          aria-describedby="task-title-hint"
        />
        <FieldDescription id="task-title-hint">
          Type @ to assign someone.
        </FieldDescription>
      </Field>
      <TriggerMenuContent />
      <TriggerMenuStatus />
    </TriggerMenu>
  )
}
