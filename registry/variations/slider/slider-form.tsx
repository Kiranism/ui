/**
 * @title Slider in form
 * @description Submit a named slider range and display the submitted values.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Slider, SliderValue } from "@/registry/components/slider-control"

export default function Example() {
  const [submitted, setSubmitted] = useState<string | null>(null)

  return (
    <form
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const volume = new FormData(event.currentTarget).get("volume")
        if (typeof volume === "string")
          setSubmitted(volume.split("/").join("–"))
      }}
    >
      <fieldset>
        <legend className="text-sm font-medium">Volume</legend>
        <Slider
          aria-label="Volume range"
          name="volume"
          defaultValue={[25, 75]}
          thumbLabels={["Minimum volume", "Maximum volume"]}
          aria-description="Choose values between 0 and 100"
        >
          <SliderValue className="text-sm tabular-nums" />
        </Slider>
      </fieldset>
      <Button type="submit">Submit</Button>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {submitted === null ? "" : `Submitted volume: ${submitted}`}
      </output>
    </form>
  )
}
