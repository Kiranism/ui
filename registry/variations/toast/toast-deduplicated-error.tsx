/**
 * @title Deduplicated error toast
 * @description Repeat an error without adding a second entry to the stack.
 * @tags toast, feedback, overlays
 */
"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  createToaster,
  Toast,
  ToastContent,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastRegion,
} from "@/components/ui/toast"
import { ShakeOnRepeat } from "@/registry/components/anchored-toaster"

export default function Example() {
  const [toaster] = useState(() => createToaster())
  const revision = useRef(0)
  return (
    <div>
      <Button
        variant="outline"
        onClick={() =>
          toaster.error({
            id: "save-error",
            title: "Could not save draft",
            description: "Trying again updates this notification.",
            data: ++revision.current,
          })
        }
      >
        One error toast
      </Button>
      <ToastRegion toaster={toaster}>
        {(item) => (
          <Toast>
            <ToastContent>
              <div className="min-w-0 flex-1">
                <ShakeOnRepeat
                  revision={
                    typeof item.data === "number" ? item.data : undefined
                  }
                >
                  <ToastTitle className="text-destructive" />
                  <ToastDescription />
                </ShakeOnRepeat>
              </div>
              <ToastClose />
            </ToastContent>
          </Toast>
        )}
      </ToastRegion>
    </div>
  )
}
