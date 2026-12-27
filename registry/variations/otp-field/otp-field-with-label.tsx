/**
 * @title Code with a label and help text
 * @description Associate visible instructions with a four-digit code.
 * @tags otp, form, input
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
      <FieldLabel htmlFor={id}>Verification code</FieldLabel>
      <InputOTP
        className="justify-center"
        id={id}
        aria-describedby={`${id}-description`}
        maxLength={4}
      >
        <InputOTPGroup>
          {Array.from({ length: 4 }, (_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id={`${id}-description`}>
        Enter the four-digit code sent to your email.
      </FieldDescription>
    </Field>
  )
}
