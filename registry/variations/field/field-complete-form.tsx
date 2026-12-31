/**
 * @title Complete form with fields
 * @description Validate name and email, choose a role, and submit newsletter preferences.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

const fields = [
  {
    name: "fullName",
    label: "Full name",
    type: "text",
    placeholder: "John Doe",
    message: "Enter your full name.",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "maya@studio.test",
    message: "Enter a valid email address.",
  },
]
export default function Example() {
  const [saved, setSaved] = useState("")
  return (
    <form
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSaved(
          `${data.get("fullName")} · ${data.get("email")} · ${data.get("role") || "No role"} · Newsletter ${data.has("newsletter") ? "on" : "off"}`
        )
      }}
    >
      {fields.map(({ name, label, type, placeholder, message }) => (
        <Field className="grid gap-2" key={name}>
          <FieldLabel className="text-sm font-medium">
            {label}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </FieldLabel>
          <Input name={name} type={type} required placeholder={placeholder} />
          <FieldError role="alert" className="text-sm text-destructive">
            {message}
          </FieldError>
        </Field>
      ))}
      <Field className="grid gap-2">
        <FieldLabel className="text-sm font-medium">Role</FieldLabel>
        <Select name="role">
          <SelectTrigger>
            <SelectValue placeholder="Select your role" />
          </SelectTrigger>
          <SelectContent>
            {["Developer", "Designer", "Product Manager", "Other"].map(
              (role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              )
            )}
          </SelectContent>
        </Select>
        <FieldDescription className="text-sm text-muted-foreground">
          This field is optional.
        </FieldDescription>
      </Field>
      <Field className="flex items-center gap-2">
        <Checkbox name="newsletter" />
        <FieldLabel className="text-sm font-medium">
          Subscribe to newsletter
        </FieldLabel>
      </Field>
      <Button type="submit">Submit</Button>
      <output className="text-sm text-muted-foreground">{saved}</output>
    </form>
  )
}
