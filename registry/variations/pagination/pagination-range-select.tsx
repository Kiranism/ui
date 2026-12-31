/**
 * @title Pagination with a range selector
 * @description Jump to a range of records or move through ranges with previous and next buttons.
 * @tags table, navigation
 */
"use client"

import { useState } from "react"
import { buttonVariants } from "@/components/ui/button"
import {
  Pagination,
  PaginationNext,
  PaginationPrevious,
} from "@ui-sdk/react/pagination"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ranges = [
  { value: "1", label: "1–20" },
  { value: "2", label: "21–40" },
  { value: "3", label: "41–60" },
  { value: "4", label: "61–75" },
]

const step = buttonVariants({
  variant: "outline",
  size: "sm",
  className: "aria-disabled:opacity-50",
})
export default function SelectPagination() {
  const [page, setPage] = useState(1)
  return (
    <Pagination
      aria-label="Activity pages"
      className="flex flex-wrap items-center justify-center gap-2"
      page={page}
      onPageChange={setPage}
      pageCount={ranges.length}
    >
      <PaginationPrevious className={step}>Previous range</PaginationPrevious>
      <Select
        value={String(page)}
        items={ranges}
        onValueChange={(value) => {
          if (value) setPage(Number(value))
        }}
      >
        <SelectTrigger aria-label="Record range">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ranges.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <PaginationNext className={step}>Next range</PaginationNext>
    </Pagination>
  )
}
