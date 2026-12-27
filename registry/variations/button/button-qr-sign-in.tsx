/**
 * @title Sign-in group with a QR action
 * @description Join a QR action and a sign-in button into a single group.
 * @tags controls, authentication
 */
"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"
import { QrCodeIcon } from "lucide-react"

import { ButtonGroup } from "@/components/ui/button-group"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function SignInActions() {
  const [selected, setSelected] = React.useState(false)

  return (
    <div className="space-y-2">
      <ButtonGroup aria-label="Sign-in actions">
        <Popover>
          <PopoverTrigger
            render={
              <Button
                size="icon"
                className="border-e border-primary-foreground/35"
                aria-label="QR sign-in details"
              />
            }
          >
            <QrCodeIcon aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent className="w-56 max-w-(--available-width)">
            <PopoverTitle>QR sign-in</PopoverTitle>
            <p className="text-muted-foreground">
              A connected sign-in provider can display a scannable code here.
            </p>
          </PopoverContent>
        </Popover>
        <Button onClick={() => setSelected(true)}>Sign in</Button>
      </ButtonGroup>
      {selected && (
        <p role="status" className="text-xs text-muted-foreground">
          Sign-in selected in this preview.
        </p>
      )}
    </div>
  )
}
