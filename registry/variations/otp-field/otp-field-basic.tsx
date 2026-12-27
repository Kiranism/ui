/**
 * @title Basic one-time code
 * @description Enter a six-digit code using one accessible input.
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
      <InputOTP className="justify-center" id={id} maxLength={6}>
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </Field>
  )
}
