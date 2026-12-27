/**
 * @title Large four-digit code
 * @description Use larger slots for a compact four-digit code.
 * @tags otp, form, input
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export default function Particle() {
  const id = useId()

  return (
    <Field className="items-center text-center">
      <FieldLabel htmlFor={id} className="sr-only">
        One-time password
      </FieldLabel>
      <InputOTP className="justify-center" id={id} maxLength={4}>
        <InputOTPGroup>
          {Array.from({ length: 4 }, (_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="size-11 text-lg"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </Field>
  )
}
