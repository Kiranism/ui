/**
 * @title Controlled accordion
 * @description Open both panels externally and display how many are expanded.
 * @tags disclosure, settings
 */
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function ControlledAccordion() {
  const [open, setOpen] = React.useState<string[]>([])

  return (
    <div className="w-full max-w-md space-y-3">
      <Accordion
        aria-label="Billing settings"
        multiple
        value={open}
        onValueChange={setOpen}
      >
        <AccordionItem value="summary">
          <AccordionTrigger>Billing summary</AccordionTrigger>
          <AccordionContent>
            Review your next invoice and billing period.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>Payment method</AccordionTrigger>
          <AccordionContent>
            Manage the card used for this workspace.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <div className="flex items-center justify-between gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setOpen(["summary", "payment"])}
        >
          Open both panels
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {open.length} of 2 open
        </p>
      </div>
    </div>
  )
}
