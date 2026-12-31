/**
 * @title Vertical launch checklist
 * @description Jump to any release stage to read its checklist.
 * @tags navigation, workflow
 */
"use client"

import {
  Stepper,
  StepperItem,
  StepperList,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
} from "@ui-sdk/react/stepper"

const stages = [
  ["Plan", "Assign a release owner and agree on a date."],
  ["Test", "Verify sign-in and billing on staging."],
  ["Ship", "Publish the release and check the error rate."],
]

export default function ReleaseStages() {
  return (
    <Stepper
      aria-label="Launch checklist"
      orientation="vertical"
      linear={false}
      className="flex w-full max-w-sm items-center gap-4"
    >
      <StepperList className="grid shrink-0 gap-1">
        {stages.map(([title]) => (
          <StepperItem key={title} value={title}>
            <StepperTrigger className="w-full rounded-lg px-3 py-1.5 text-left text-sm data-[current]:bg-muted data-[current]:font-medium">
              <StepperTitle>{title}</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        ))}
      </StepperList>
      {stages.map(([title, task]) => (
        <StepperPanel
          key={title}
          value={title}
          className="border-l pl-4 text-sm text-muted-foreground"
        >
          {task}
        </StepperPanel>
      ))}
    </Stepper>
  )
}
