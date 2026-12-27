"use client"

import * as React from "react"
import { bindScrollPicker } from "@ui-sdk/core"
import * as ListboxPrimitive from "@ui-sdk/react/listbox"

import { cn } from "@/lib/utils"

/**
 * A wheel you spin to pick a value, like the drums of a phone's time picker,
 * built on UI SDK: the list is a single-select Listbox (click, arrows, Home /
 * End, typing) and `bindScrollPicker` ties its value to scrolling, so a
 * wheel, flick or mouse drag selects whatever stops in the middle. Each
 * option gets `--picker-offset`, its distance from the center, which the CSS
 * turns into the wheel. Reduced motion jumps instead of gliding.
 */

type WheelOption = {
  value: string
  label?: React.ReactNode
  disabled?: boolean
}

type WheelPickerProps = Omit<
  React.ComponentProps<typeof ListboxPrimitive.Listbox<string>>,
  "value" | "defaultValue" | "onValueChange" | "children" | "multiple"
> & {
  /** The options, or plain strings. */
  options: readonly (string | WheelOption)[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}

const toOption = (option: string | WheelOption): WheelOption =>
  typeof option === "string" ? { value: option } : option

function WheelPicker({
  options: optionsProp,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: WheelPickerProps) {
  const options = React.useMemo(() => optionsProp.map(toOption), [optionsProp])
  const [valueState, setValueState] = React.useState(
    defaultValue ?? options[0]?.value
  )
  const value = valueProp ?? valueState
  const setValue = (next: string) => {
    if (next === value) return
    setValueState(next)
    onValueChange?.(next)
  }

  const [element, target] = React.useState<HTMLDivElement | null>(null)
  const select = React.useEffectEvent((index: number) => {
    const option = options[index]
    if (option && !option.disabled) setValue(option.value)
  })
  React.useLayoutEffect(
    () =>
      element
        ? bindScrollPicker(element, { onSelect: (index) => select(index) })
        : undefined,
    [element]
  )

  return (
    <ListboxPrimitive.Listbox<string>
      ref={target}
      keepInView={false}
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") setValue(next)
      }}
      data-slot="wheel-picker"
      className={cn(
        // Room at both ends so the first and last options reach the middle:
        // half the height minus half an option.
        "relative h-45 min-w-16 snap-y snap-mandatory [scrollbar-width:none] overflow-y-auto overscroll-contain py-18 outline-none [&::-webkit-scrollbar]:hidden",
        "mask-[linear-gradient(to_bottom,transparent,black_35%,black_65%,transparent)]",
        "rounded-lg focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    >
      {options.map((option) => (
        <ListboxPrimitive.ListboxItem<string>
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className={cn(
            "flex h-9 cursor-pointer snap-center items-center justify-center rounded-md px-3 text-base tabular-nums outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/50",
            "text-muted-foreground data-[selected]:font-medium data-[selected]:text-foreground data-disabled:cursor-default data-disabled:opacity-30",
            // The wheel: options turn away and fade with their distance.
            "[transform:perspective(400px)_rotateX(calc(var(--picker-offset,0)*-24deg))] opacity-[calc(1-abs(var(--picker-offset,0))*0.28)]"
          )}
        >
          {option.label ?? option.value}
        </ListboxPrimitive.ListboxItem>
      ))}
    </ListboxPrimitive.Listbox>
  )
}

/** Wheels side by side, with a band across the middle that marks the pick. */
function WheelPickerGroup({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="wheel-picker-group"
      className={cn(
        "relative isolate flex items-stretch justify-center gap-1 rounded-xl border bg-card px-2",
        className
      )}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-2 top-1/2 -z-10 h-9 -translate-y-1/2 rounded-lg bg-muted"
      />
      {children}
    </div>
  )
}

export { WheelPicker, WheelPickerGroup, type WheelOption }
