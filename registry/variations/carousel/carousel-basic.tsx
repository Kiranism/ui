/**
 * @title Project carousel
 * @description Browse project milestones one slide at a time.
 * @tags navigation, slides
 */
"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

const milestones = ["Research", "Prototype", "Review", "Launch"]

export default function ProjectCarousel() {
  return (
    <Carousel
      aria-label="Project milestones"
      className="mx-auto w-[calc(100%-6rem)] max-w-xs"
    >
      <CarouselContent>
        {milestones.map((title, index) => (
          <CarouselItem key={title}>
            <div className="grid min-h-28 place-content-center gap-1 rounded-xl border bg-card text-center">
              <span className="text-xs text-muted-foreground">
                Phase {index + 1} of {milestones.length}
              </span>
              <strong className="text-base font-medium">{title}</strong>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
