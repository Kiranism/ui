/**
 * @title Authentication card with header actions
 * @description Switch between sign-in and sign-up using the action in the card header.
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
  CardAction,
} from "@/components/ui/card"

export default function Example() {
  const id = useId()
  const [submitted, setSubmitted] = useState(false)
  const [signUp, setSignUp] = useState(false)
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>
          {signUp ? "Create an account" : "Log in to your account"}
        </CardTitle>
        <CardAction>
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={() => {
              setSignUp(!signUp)
              setSubmitted(false)
            }}
          >
            {signUp ? "Log in" : "Sign up"}
          </Button>
        </CardAction>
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
              autoComplete={signUp ? "new-password" : "current-password"}
              placeholder="Enter your password"
            />
          </Field>
          <Button type="submit">{signUp ? "Create account" : "Log in"}</Button>
          {submitted && (
            <output className="text-xs text-muted-foreground">
              Demo form submitted.
            </output>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
