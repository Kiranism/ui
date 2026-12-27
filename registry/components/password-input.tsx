"use client"

import * as React from "react"
import * as PasswordInputPrimitive from "@ui-sdk/react/password-input"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * A password field with a show and hide button, styled like shadcn/ui's
 * Input. Put `name`, `required`, `disabled` and `autoComplete` here, and
 * `placeholder` or `id` on the control.
 */
function PasswordInput({
  className,
  ...props
}: React.ComponentProps<typeof PasswordInputPrimitive.PasswordInput>) {
  return (
    <PasswordInputPrimitive.PasswordInput
      className={cx(
        "flex h-8 w-full min-w-0 items-center rounded-lg border border-input bg-transparent transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-3 has-[[aria-invalid=true]]:ring-destructive/20 dark:bg-input/30 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function PasswordInputControl({
  className,
  ...props
}: React.ComponentProps<typeof PasswordInputPrimitive.PasswordInputControl>) {
  return (
    <PasswordInputPrimitive.PasswordInputControl
      className={cx(
        "h-full min-w-0 flex-1 bg-transparent px-2.5 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm",
        className
      )}
      {...props}
    />
  )
}

/** Shows and hides the password. Eye icons by default; pass children to change them. */
function PasswordInputToggle({
  className,
  children,
  "aria-label": ariaLabel = "Show password",
  ...props
}: React.ComponentProps<typeof PasswordInputPrimitive.PasswordInputToggle>) {
  return (
    <PasswordInputPrimitive.PasswordInputToggle
      aria-label={ariaLabel}
      className={cx(
        "me-1 flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children ??
        ((state) =>
          state.visible ? (
            <EyeOffIcon aria-hidden="true" />
          ) : (
            <EyeIcon aria-hidden="true" />
          ))}
    </PasswordInputPrimitive.PasswordInputToggle>
  )
}

export { PasswordInput, PasswordInputControl, PasswordInputToggle }
