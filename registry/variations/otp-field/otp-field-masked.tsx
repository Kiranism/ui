/**
 * @title Masked access code
 * @description Obscure entered characters in the visible code slots.
 * @tags otp, form, input
 */
"use client"

import { useId } from "react"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp"
import { OTPInputSlot } from "@ui-sdk/react/otp-input"

export default function Particle() {
  const id = useId()

  return (
    <Field className="items-center text-center">
      <FieldLabel htmlFor={id}>Access code</FieldLabel>
      <InputOTP
        className="justify-center"
        id={id}
        aria-describedby={`${id}-description`}
        maxLength={6}
      >
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (
            <OTPInputSlot
              key={index}
              index={index}
              className="relative grid size-8 place-items-center border-y border-r border-input text-sm first:rounded-s-lg first:border-s last:rounded-e-lg data-[active]:z-10 data-[active]:border-ring data-[active]:ring-3 data-[active]:ring-ring/50"
            >
              {({ char, hasFakeCaret }) => (
                <>
                  {char && "•"}
                  {hasFakeCaret && (
                    <span className="pointer-events-none absolute h-4 w-px animate-caret-blink bg-foreground" />
                  )}
                </>
              )}
            </OTPInputSlot>
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id={`${id}-description`}>
        Entered digits are obscured on shared screens.
      </FieldDescription>
    </Field>
  )
}
