/**
 * @title Code with a separator
 * @description Present a six-digit code in two groups of three.
 * @tags otp, form, input
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export default function Particle() {
  const id = useId()

  return (
    <Field className="items-center text-center">
      <FieldLabel htmlFor={id} className="sr-only">
        Verification code
      </FieldLabel>
      <InputOTP className="justify-center" id={id} maxLength={6}>
        <InputOTPGroup>
          {[0, 1, 2].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {[3, 4, 5].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </Field>
  )
}
