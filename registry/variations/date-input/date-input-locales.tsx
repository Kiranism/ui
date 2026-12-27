/**
 * @title Locales
 * @description The same date in four languages, each in its own order.
 * @tags form, i18n
 */
"use client"

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { DateInput } from "@/registry/components/date-input"

const locales = [
  { locale: "en-US", label: "English (US)" },
  { locale: "en-GB", label: "English (UK)" },
  { locale: "de-DE", label: "German" },
  { locale: "ja-JP", label: "Japanese" },
]

export default function DateInputLocales() {
  return (
    <FieldGroup className="grid w-full max-w-sm grid-cols-2 gap-3">
      {locales.map((item) => (
        <Field key={item.locale}>
          <FieldLabel id={`date-${item.locale}-label`}>{item.label}</FieldLabel>
          <DateInput
            aria-labelledby={`date-${item.locale}-label`}
            locale={item.locale}
            defaultValue="2026-11-02"
          />
        </Field>
      ))}
    </FieldGroup>
  )
}
