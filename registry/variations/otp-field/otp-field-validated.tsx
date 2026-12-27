/**
 * @title Verification with inline feedback
 * @description Show immediate feedback when all six digits have been entered.
 * @tags otp, input, validation
 */
"use client"

import { useId, useState } from "react"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export default function Particle() {
  const id = useId()
  const [value, setValue] = useState("")
  const verified = value === "123456"
  const invalid = value.length === 6 && !verified

  return (
    <Field
      className="items-center text-center"
      data-invalid={invalid || undefined}
    >
      <FieldLabel htmlFor={id}>Verification code</FieldLabel>
      <InputOTP
        className="justify-center"
        id={id}
        value={value}
        onValueChange={setValue}
        aria-describedby={`${id}-feedback`}
        aria-invalid={invalid || undefined}
      >
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              aria-invalid={invalid || undefined}
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <div id={`${id}-feedback`} aria-live="polite">
        {invalid ? (
          <FieldError errors={[{ message: "Code must be 123456." }]} />
        ) : (
          <FieldDescription>
            {verified ? "Code verified." : "Enter 123456 to verify."}
          </FieldDescription>
        )}
      </div>
    </Field>
  )
}
