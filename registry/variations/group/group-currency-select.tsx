/**
 * @title Group with a currency select
 * @description Choose a currency, enter an amount, and submit the pair.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { ArrowRightIcon } from "lucide-react"
import { ButtonGroup } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@/registry/components/number-input"

const currencies = [
  { value: "USD", label: "US dollar" },
  { value: "EUR", label: "Euro" },
  { value: "GBP", label: "Pound sterling" },
]

export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <form
      className="grid gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`${data.get("amount")} ${data.get("currency")}`)
      }}
    >
      <ButtonGroup aria-label="Payment amount">
        <ButtonGroup aria-label="Currency and amount">
          <Select name="currency" defaultValue="USD" items={currencies}>
            <SelectTrigger aria-label="Currency">
              <SelectValue>
                {({ value }) => (typeof value === "string" ? value : "")}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {currencies.map((currency) => (
                <SelectItem key={currency.value} value={currency.value}>
                  {currency.value} {currency.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <NumberInput name="amount" defaultValue={10} min={0} className="w-24">
            <NumberInputGroup className="rounded-s-none border-s-0">
              <NumberInputControl aria-label="Enter the amount" />
            </NumberInputGroup>
          </NumberInput>
        </ButtonGroup>
        <ButtonGroup aria-label="Submit payment">
          <Button
            aria-label="Send amount"
            type="submit"
            size="icon"
            variant="outline"
          >
            <ArrowRightIcon aria-hidden="true" />
          </Button>
        </ButtonGroup>
      </ButtonGroup>
      <output className="text-sm text-muted-foreground">
        {sent && `Amount: ${sent}`}
      </output>
    </form>
  )
}
