/**
 * @title Workspace invitation
 * @description Resolve an invitation inline and replace both choices with the decision and an undo action.
 * @tags notification, actions, team
 */
"use client"
import * as React from "react"
import { NotificationCard } from "@/registry/components/notification-card"

export default function NotificationCardInvitation() {
  const [decision, setDecision] = React.useState<string>()
  return (
    <NotificationCard
      className="max-w-sm"
      id="studio"
      title="Studio workspace"
      status={decision ? "read" : "unread"}
      body={
        decision
          ? decision === "accept"
            ? "You joined Studio as an editor."
            : "You declined the invitation."
          : "Jules invited you to join Studio as an editor."
      }
      actions={
        decision
          ? [{ id: "undo", label: "Undo", type: "api_call" }]
          : [
              {
                id: "accept",
                label: "Accept",
                type: "api_call",
                style: "primary",
              },
              { id: "decline", label: "Decline", type: "api_call" },
            ]
      }
      onAction={(_, action) =>
        setDecision(action.id === "undo" ? undefined : action.id)
      }
    />
  )
}
