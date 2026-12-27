/**
 * @title Input with an action button
 * @description Group an email field and submit button to collect a subscription address.
 * @tags form, layout
 */
"use client"

import { Input } from "@/components/ui/input"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function EmailSubscriptionInput() {
  const [subscribed, setSubscribed] = React.useState(false)

  return (
    <form
      className="w-full max-w-sm space-y-2"
      onSubmit={(event) => {
        event.preventDefault()
        setSubscribed(true)
      }}
    >
      <ButtonGroup
        aria-label="Email subscription"
        className="w-full gap-2 *:rounded-lg!"
      >
        <Input
          type="email"
          name="email"
          aria-label="Subscription email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          onChange={() => setSubscribed(false)}
        />
        <Button type="submit" variant="outline">
          Subscribe
        </Button>
      </ButtonGroup>
      {subscribed && (
        <p role="status" className="text-sm text-muted-foreground">
          Email subscription recorded.
        </p>
      )}
    </form>
  )
}
