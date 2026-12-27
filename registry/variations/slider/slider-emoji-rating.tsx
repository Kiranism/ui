/**
 * @title Emoji rating slider
 * @description Use a five-point slider with readable rating labels.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

const moods = [
  "😣 Frustrating",
  "🙁 Difficult",
  "😐 Fair",
  "🙂 Easy",
  "🤩 Effortless",
]
export default function CheckoutSurvey() {
  const [rating, setRating] = useState(3)
  return (
    <div className="grid gap-2">
      <span className="text-sm font-medium">How was checkout?</span>
      <Slider
        value={rating}
        onValueChange={setRating}
        thumbLabels={["Checkout rating"]}
        min={1}
        max={moods.length}
        format={(score) => moods[score - 1]}
      />
      <output className="text-center text-sm">{moods[rating - 1]}</output>
    </div>
  )
}
