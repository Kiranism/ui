/**
 * @title Authentication card with separators
 * @description Divide the sign-in card into header, form, and footer sections.
 * @tags layout, content
 */
"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"
import { ShieldAlertIcon } from "lucide-react"

export default function Example() {
  const id = useId()
  const [submitted, setSubmitted] = useState(false)
  return (
    <Card className="w-full max-w-xs">
      <CardHeader className="border-b">
        <CardTitle>Log in to your account</CardTitle>
        <CardDescription>Enter your email and password.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault()
            event.currentTarget.reset()
            setSubmitted(true)
          }}
        >
          <Field>
            <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
            <Input
              id={`${id}-email`}
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
            <Input
              id={`${id}-password`}
              type="password"
              required
              data-agent-secret
              autoComplete="current-password"
              placeholder="Enter your password"
            />
          </Field>
          <Button type="submit">Log in</Button>
          {submitted && (
            <output className="text-xs text-muted-foreground">
              Demo form submitted.
            </output>
          )}
        </form>
      </CardContent>
      <CardFooter className="gap-2 text-xs text-muted-foreground">
        <ShieldAlertIcon aria-hidden="true" className="size-4 shrink-0" />
        <p>Use sample credentials in this demo.</p>
      </CardFooter>
    </Card>
  )
}
