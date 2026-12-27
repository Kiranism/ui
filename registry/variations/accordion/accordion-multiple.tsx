/**
 * @title Multiple-panel accordion
 * @description Keep several panels open independently while comparing their contents.
 * @tags disclosure, settings
 */
"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function AccordionExample() {
  return (
    <Accordion
      aria-label="Billing settings"
      className="w-full max-w-md"
      multiple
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
  )
}
