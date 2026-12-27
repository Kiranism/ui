/**
 * @title Billing fieldset
 * @description Group company and tax details under one accessible legend with per-field descriptions.
 * @tags form, billing
 */
"use client"

import { useId } from "react"

import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function BillingFieldset() {
  const company = useId()
  const taxId = useId()

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Billing details</FieldLegend>
      <Field>
        <FieldLabel htmlFor={company}>Company</FieldLabel>
        <Input
          id={company}
          name="company"
          autoComplete="organization"
          aria-describedby={`${company}-description`}
        />
        <FieldDescription id={`${company}-description`}>
          Use the name that should appear on invoices.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor={taxId}>Tax identifier</FieldLabel>
        <Input
          id={taxId}
          name="taxId"
          aria-describedby={`${taxId}-description`}
        />
        <FieldDescription id={`${taxId}-description`}>
          Enter your business tax identification number.
        </FieldDescription>
      </Field>
    </FieldSet>
  )
}
