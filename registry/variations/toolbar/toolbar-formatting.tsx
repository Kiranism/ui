/**
 * @title Toolbar with formatting controls
 * @description Use alignment toggles, number-format buttons, and a font select in one toolbar.
 * @tags toolbar, formatting, toggle, select
 */
"use client"

import { useState } from "react"
import { ToggleGroup } from "@ui-sdk/react/toggle"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  DollarSignIcon,
  PercentIcon,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Toggle } from "@/components/ui/toggle"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/registry/components/toolbar"

const alignments = [
  { value: "left", label: "Align left", Icon: AlignLeftIcon },
  { value: "center", label: "Align center", Icon: AlignCenterIcon },
  { value: "right", label: "Align right", Icon: AlignRightIcon },
] as const

const formats = [
  { label: "Format as currency", value: "$42.00", Icon: DollarSignIcon },
  { label: "Format as percent", value: "42%", Icon: PercentIcon },
]

const fonts = ["Helvetica", "Arial", "Times New Roman"]

export default function Particle() {
  const [alignment, setAlignment] = useState<"left" | "center" | "right">(
    "left"
  )
  const [amount, setAmount] = useState("42")
  const [font, setFont] = useState(fonts[0])
  const [saved, setSaved] = useState(false)

  return (
    <div className="flex max-w-full flex-col gap-2">
      <Toolbar
        aria-label="Cell formatting"
        className="overflow-x-auto rounded-lg border p-1"
      >
        <ToggleGroup
          aria-label="Alignment"
          value={[alignment]}
          deselectable={false}
          className="flex"
          onValueChange={([next]) => {
            if (next !== "left" && next !== "center" && next !== "right") return
            setAlignment(next)
            setSaved(false)
          }}
        >
          {alignments.map(({ value, label, Icon }) => (
            <Tooltip key={value}>
              <TooltipTrigger
                render={<Toggle size="sm" value={value} aria-label={label} />}
              >
                <Icon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          ))}
        </ToggleGroup>
        <ToolbarSeparator />
        <ToolbarGroup aria-label="Number format">
          {formats.map(({ value, label, Icon }) => (
            <Tooltip key={value}>
              <TooltipTrigger
                render={<ToolbarButton size="icon-sm" aria-label={label} />}
                onClick={() => {
                  setAmount(value)
                  setSaved(false)
                }}
              >
                <Icon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          ))}
        </ToolbarGroup>
        <ToolbarSeparator />
        <Select
          value={font}
          onValueChange={(value) => {
            if (!value) return
            setFont(value)
            setSaved(false)
          }}
        >
          <ToolbarButton
            render={<SelectTrigger aria-label="Font" size="sm" />}
            variant="outline"
          >
            <SelectValue />
          </ToolbarButton>
          <SelectContent>
            {fonts.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <ToolbarSeparator />
        <ToolbarButton variant="default" onClick={() => setSaved(true)}>
          Save
        </ToolbarButton>
      </Toolbar>
      <output
        aria-label="Formatted cell"
        className="rounded-lg border px-3 py-2 text-base"
        style={{ fontFamily: font, textAlign: alignment }}
      >
        {amount}
      </output>
      {saved && (
        <p role="status" className="text-xs text-muted-foreground">
          Formatting saved.
        </p>
      )}
    </div>
  )
}
