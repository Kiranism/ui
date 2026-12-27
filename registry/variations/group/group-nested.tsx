/**
 * @title Nested groups
 * @description Keep page numbers together and place previous and next beside them.
 * @tags form, controls
 */
"use client"

import { Fragment } from "react"
import {
  Pagination,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@ui-sdk/react/pagination"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { buttonVariants } from "@/components/ui/button"

const stepStyle = buttonVariants({
  size: "icon",
  variant: "outline",
  className: "aria-disabled:opacity-50",
})

export default function Example() {
  return (
    <Pagination aria-label="Pagination" pageCount={5} className="flex">
      <ButtonGroup aria-label="Page numbers">
        {[1, 2, 3, 4, 5].map((number) => (
          <Fragment key={number}>
            {number > 1 && <ButtonGroupSeparator />}
            <PaginationLink
              page={number}
              className={buttonVariants({
                variant: "outline",
                className: "min-w-8 aria-[current=page]:bg-secondary",
              })}
            >
              {number}
            </PaginationLink>
          </Fragment>
        ))}
      </ButtonGroup>
      <ButtonGroup aria-label="Navigation">
        <PaginationPrevious aria-label="Previous page" className={stepStyle}>
          <ArrowLeftIcon aria-hidden="true" />
        </PaginationPrevious>
        <ButtonGroupSeparator />
        <PaginationNext aria-label="Next page" className={stepStyle}>
          <ArrowRightIcon aria-hidden="true" />
        </PaginationNext>
      </ButtonGroup>
    </Pagination>
  )
}
