/**
 * @title Nested checkbox groups
 * @description Select all permissions or manage one branch with its own mixed-state checkbox.
 * @tags form, permissions
 */
"use client"

import * as React from "react"
import { CheckboxGroup } from "@ui-sdk/react/checkbox"

import { Checkbox } from "@/components/ui/checkbox"

const permissions = [
  { value: "read", label: "View billing" },
  { value: "download", label: "Download invoices" },
  { value: "update", label: "Update payment method" },
]
const invoiceValues = ["download", "update"]
const allValues = permissions.map(({ value }) => value)
const mixedStyle =
  "data-indeterminate:border-primary [&[data-indeterminate]_svg]:hidden data-indeterminate:before:h-px data-indeterminate:before:w-2 data-indeterminate:before:bg-primary"

export default function NestedCheckboxGroups() {
  const [selected, setSelected] = React.useState(["read", "download"])
  const selectedInvoiceValues = selected.filter((value) =>
    invoiceValues.includes(value)
  )

  return (
    <CheckboxGroup
      aria-label="Billing permissions"
      value={selected}
      onValueChange={setSelected}
      allValues={allValues}
      className="space-y-3 text-sm"
    >
      <label className="flex items-center gap-2 font-medium">
        <Checkbox
          aria-label="All billing permissions"
          parent
          className={mixedStyle}
        />
        All billing permissions
      </label>
      <label className="flex items-center gap-2 ps-4">
        <Checkbox
          aria-label={permissions[0].label}
          value={permissions[0].value}
        />
        {permissions[0].label}
      </label>
      <CheckboxGroup
        aria-label="Invoice permissions"
        value={selectedInvoiceValues}
        allValues={invoiceValues}
        onValueChange={(values) =>
          setSelected((current) => [
            ...current.filter((value) => !invoiceValues.includes(value)),
            ...values,
          ])
        }
        className="space-y-2 border-s ps-4"
      >
        <label className="flex items-center gap-2 font-medium">
          <Checkbox
            aria-label="All invoice permissions"
            parent
            className={mixedStyle}
          />
          All invoice permissions
        </label>
        {permissions.slice(1).map(({ value, label }) => (
          <label key={value} className="flex items-center gap-2 ps-4">
            <Checkbox value={value} aria-label={label} />
            {label}
          </label>
        ))}
      </CheckboxGroup>
    </CheckboxGroup>
  )
}
