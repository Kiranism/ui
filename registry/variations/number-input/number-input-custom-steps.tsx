/**
 * @title Number inputs with custom steps
 * @description Step through whole tens or tenths in two independent number fields.
 * @tags form, settings
 */
"use client"

import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/registry/components/number-input"

const examples = [
  { label: "Batch size", step: 10, id: "batch" },
  { label: "Measurement", step: 0.1, id: "measurement" },
]

export default function NumberInputSteps() {
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-3">
      {examples.map(({ label, step, id }) => (
        <NumberInput key={id} defaultValue={0} step={step} locale="en-US">
          <div className="text-sm font-medium" aria-hidden="true">
            {label}
          </div>
          <NumberInputGroup>
            <NumberInputDecrement
              aria-label={`Decrease ${label.toLowerCase()}`}
            />
            <NumberInputControl aria-label={label} />
            <NumberInputIncrement
              aria-label={`Increase ${label.toLowerCase()}`}
            />
          </NumberInputGroup>
        </NumberInput>
      ))}
    </div>
  )
}
