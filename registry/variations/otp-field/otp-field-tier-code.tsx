/**
 * @title Code with custom characters
 * @description Use the OTP input's custom pattern to accept digits 0 through 3.
 * @tags otp, validation, input
 */
"use client"

import { useId } from "react"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export default function Particle() {
  const id = useId()

  return (
    <Field className="items-center text-center">
      <FieldLabel htmlFor={id}>Tier code</FieldLabel>
      <InputOTP
        className="justify-center"
        id={id}
        inputMode="numeric"
        maxLength={6}
        pattern={/[0-3]/}
        aria-describedby={`${id}-description`}
      >
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id={`${id}-description`}>
        Digits 0–3 only.
      </FieldDescription>
    </Field>
  )
}
