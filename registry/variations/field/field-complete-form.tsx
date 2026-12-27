/**
 * @title Complete form with fields
 * @description Validate name and email, choose a role, and submit newsletter preferences.
 * @tags form, controls
 */
"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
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
  const id = useId()
  const [errors, setErrors] = useState<Record<string, boolean>>({})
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
        <Field key={name} data-invalid={errors[name]}>
          <FieldLabel htmlFor={`${id}-${name}`}>
            {label}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </FieldLabel>
          <Input
            id={`${id}-${name}`}
            name={name}
            type={type}
            required
            placeholder={placeholder}
            aria-invalid={errors[name] || undefined}
            aria-describedby={errors[name] ? `${id}-${name}-error` : undefined}
            onInvalid={() =>
              setErrors((current) => ({ ...current, [name]: true }))
            }
            onChange={(event) => {
              if (event.currentTarget.validity.valid)
                setErrors((current) => ({ ...current, [name]: false }))
            }}
          />
          <FieldError
            id={`${id}-${name}-error`}
            errors={errors[name] ? [{ message }] : []}
          />
        </Field>
      ))}
      <Field>
        <FieldLabel id={`${id}-role-label`} htmlFor={`${id}-role`}>
          Role
        </FieldLabel>
        <Select name="role">
          <SelectTrigger
            id={`${id}-role`}
            aria-labelledby={`${id}-role-label`}
            aria-describedby={`${id}-role-hint`}
          >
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
        <FieldDescription id={`${id}-role-hint`}>
          This field is optional.
        </FieldDescription>
      </Field>
      <Field orientation="horizontal">
        <Checkbox name="newsletter" id={`${id}-newsletter`} />
        <FieldLabel htmlFor={`${id}-newsletter`}>
          Subscribe to newsletter
        </FieldLabel>
      </Field>
      <Button type="submit">Submit</Button>
      <output className="text-sm text-muted-foreground">{saved}</output>
    </form>
  )
}
