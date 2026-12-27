"use client"

import * as React from "react"
import {
  createLocalStorage,
  createPreference,
  type Preference,
} from "@ui-sdk/core"
import {
  Preferences as PreferencesPrimitive,
  usePreference,
} from "@ui-sdk/react/preferences"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

/**
 * Puts saved user choices, like a view or a density, on `data-*` attributes
 * so styles follow them from the first paint. Define each with
 * `createPreference` (add `storage: createLocalStorage(key)` to keep it),
 * wrap the part of the page it applies to, and style with
 * `in-data-[density=compact]:py-1`. Adds no box of its own.
 */
function Preferences(props: React.ComponentProps<typeof PreferencesPrimitive>) {
  return <PreferencesPrimitive {...props} />
}

type Option<Value extends string> = {
  value: Value
  label: React.ReactNode
  /** Names icon-only options. */
  "aria-label"?: string
}

/**
 * A segmented control bound to a preference: it shows the saved value and
 * saves the one people pick.
 */
function PreferenceSegmentedControl<Value extends string>({
  preference,
  options,
  ...props
}: Omit<
  React.ComponentProps<typeof SegmentedControl<Value>>,
  "value" | "defaultValue" | "onValueChange" | "children"
> & {
  preference: Preference<Value>
  options: readonly Option<Value>[]
}) {
  const { value } = usePreference(preference)
  return (
    <SegmentedControl<Value>
      value={value}
      onValueChange={(next, details) => {
        if (next) preference.set(next, { event: details?.event })
      }}
      {...props}
    >
      {options.map((option) => (
        <SegmentedControlItem
          key={option.value}
          value={option.value}
          aria-label={option["aria-label"]}
        >
          {option.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

export {
  createLocalStorage,
  createPreference,
  PreferenceSegmentedControl,
  Preferences,
  usePreference,
  type Preference,
}
