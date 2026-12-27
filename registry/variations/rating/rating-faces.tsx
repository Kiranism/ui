/**
 * @title Faces
 * @description Five faces for a quick feeling check, with the chosen one named.
 * @tags feedback, survey
 */
"use client"

import * as React from "react"
import {
  AngryIcon,
  FrownIcon,
  LaughIcon,
  MehIcon,
  SmileIcon,
} from "lucide-react"

import { Rating, RatingItem } from "@/registry/components/rating"

const faces = [
  { icon: AngryIcon, label: "Very unhappy" },
  { icon: FrownIcon, label: "Unhappy" },
  { icon: MehIcon, label: "Neutral" },
  { icon: SmileIcon, label: "Happy" },
  { icon: LaughIcon, label: "Very happy" },
]

export default function RatingFaces() {
  const [value, setValue] = React.useState<number | null>(4)

  return (
    <div className="flex flex-col items-center gap-2">
      <span id="faces-label" className="text-sm font-medium">
        How was your support experience?
      </span>
      <Rating
        aria-labelledby="faces-label"
        size="lg"
        value={value}
        onValueChange={setValue}
        getValueLabel={(score) => faces[score - 1].label}
        className="gap-2"
      >
        <RatingItem className="rounded-full p-1">
          {({ index, checked, highlighted }) => {
            const Face = faces[index - 1].icon
            return (
              <Face
                aria-hidden="true"
                className={
                  checked
                    ? "text-foreground"
                    : highlighted
                      ? "text-foreground/60"
                      : "text-muted-foreground/50"
                }
              />
            )
          }}
        </RatingItem>
      </Rating>
      <span aria-hidden="true" className="h-5 text-sm text-muted-foreground">
        {value ? faces[value - 1].label : ""}
      </span>
    </div>
  )
}
