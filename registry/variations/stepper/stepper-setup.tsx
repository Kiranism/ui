/**
 * @title Workspace setup
 * @description Move through three setup stages in order and keep your entries when going back.
 * @tags form, navigation
 */
"use client"

import { useState } from "react"
import {
  Stepper,
  StepperItem,
  StepperIndicator,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperTitle,
  StepperTrigger,
} from "@ui-sdk/react/stepper"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const steps = ["Name", "Team", "Review"]

export default function WorkspaceSetup() {
  const [name, setName] = useState("Atlas")
  const [team, setTeam] = useState("Product")
  return (
    <Stepper
      aria-label="Workspace setup"
      linear
      className="grid w-full max-w-sm gap-4"
    >
      <StepperList className="flex items-center justify-between gap-1">
        {steps.map((step, index) => (
          <StepperItem
            key={step}
            value={step}
            className="flex items-center gap-1.5"
          >
            <StepperTrigger className="rounded-full outline-offset-2 aria-disabled:opacity-50">
              <StepperIndicator className="grid size-6 place-items-center rounded-full bg-muted text-xs data-[current]:bg-primary data-[current]:text-primary-foreground">
                {index + 1}
              </StepperIndicator>
            </StepperTrigger>
            <StepperTitle className="text-xs font-medium text-muted-foreground data-[current]:text-foreground">
              {step}
            </StepperTitle>
          </StepperItem>
        ))}
      </StepperList>
      <StepperPanel value="Name">
        <Input
          aria-label="Workspace name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </StepperPanel>
      <StepperPanel value="Team">
        <Input
          aria-label="Team name"
          value={team}
          onChange={(e) => setTeam(e.target.value)}
        />
      </StepperPanel>
      <StepperPanel
        value="Review"
        className="rounded-lg bg-muted px-3 py-2 text-sm break-words"
      >
        {name || "Untitled"} · {team || "No team"}
      </StepperPanel>
      <div className="flex justify-between">
        <StepperPrevious
          className={buttonVariants({
            size: "sm",
            variant: "outline",
            className: "aria-disabled:opacity-50",
          })}
        >
          Back
        </StepperPrevious>
        <StepperNext
          className={buttonVariants({
            size: "sm",
            className: "aria-disabled:opacity-50",
          })}
        >
          Next
        </StepperNext>
      </div>
    </Stepper>
  )
}
