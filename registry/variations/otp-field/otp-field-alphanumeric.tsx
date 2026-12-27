/**
 * @title Alphanumeric recovery code
 * @description Accept both letters and numbers in a recovery code.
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
      <FieldLabel htmlFor={id}>Recovery code</FieldLabel>
      <InputOTP
        className="justify-center"
        id={id}
        aria-describedby={`${id}-description`}
        maxLength={6}
        pattern="alphanumeric"
      >
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id={`${id}-description`}>
        Accepts letters and numbers, such as{" "}
        <code className="font-mono">A7C9XZ</code>.
      </FieldDescription>
    </Field>
  )
}
