/**
 * @title Sizes
 * @description Small for tables, default for forms, large for a feedback screen.
 * @tags form
 */
"use client"

import { Rating } from "@/registry/components/rating"

const sizes = ["sm", "default", "lg"] as const

export default function RatingSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {sizes.map((size) => (
        <Rating
          key={size}
          size={size}
          aria-label={`Rating, ${size}`}
          defaultValue={4}
          className="text-amber-500"
        />
      ))}
    </div>
  )
}
