/**
 * @title Two cards per view
 * @description Show a pair of weekly metrics on each slide and loop back to the first pair.
 * @tags dashboard, slides
 */
"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

const metrics = [
  ["Visitors", "12,480"],
  ["Signups", "843"],
  ["Trials", "216"],
  ["Upgrades", "38"],
]

export default function MetricsCarousel() {
  return (
    <Carousel
      aria-label="Weekly metrics"
      loop
      className="mx-auto w-[calc(100%-6rem)] max-w-sm"
    >
      <CarouselContent>
        {metrics.map(([name, value]) => (
          <CarouselItem key={name} className="basis-1/2">
            <div className="grid min-h-24 content-center gap-1 rounded-xl bg-muted p-2 text-center">
              <span className="text-xs text-muted-foreground">{name}</span>
              <strong className="text-base font-semibold tabular-nums">
                {value}
              </strong>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
