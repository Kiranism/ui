/**
 * @title Chat connection states
 * @description Switch among loading, empty, reconnecting, error, and restricted states while keeping the message draft.
 * @tags support, status
 */
"use client"

import * as React from "react"

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Chat,
  ChatComposer,
  ChatLog,
  ChatMessage,
} from "@/registry/components/chat"

const states = [
  { id: "loading", label: "Loading", message: "Loading the conversation…" },
  {
    id: "empty",
    label: "Empty",
    message: "Start the conversation with a message.",
  },
  {
    id: "reconnecting",
    label: "Reconnecting",
    message: "Reconnecting. Your draft is saved here.",
  },
  {
    id: "error",
    label: "Error",
    message: "The conversation could not be loaded.",
  },
  {
    id: "restricted",
    label: "Restricted",
    message: "You need access to view this conversation.",
  },
] as const

export default function ChatConnectionStates() {
  const [state, setState] = React.useState<(typeof states)[number]>(states[1])
  const [messages, setMessages] = React.useState<
    { id: number; text: string }[]
  >([])

  return (
    <div className="w-full max-w-md space-y-3">
      <ToggleGroup
        className="flex flex-wrap gap-1.5"
        deselectable={false}
        value={[state.id]}
        onValueChange={([id]) =>
          setState(states.find((option) => option.id === id) ?? state)
        }
        aria-label="Simulate a conversation state"
      >
        {states.map((option) => (
          <Toggle
            className={buttonVariants({
              size: "xs",
              variant: state.id === option.id ? "default" : "outline",
            })}
            key={option.id}
            value={option.id}
          >
            {option.label}
          </Toggle>
        ))}
      </ToggleGroup>
      <Chat className="h-64 rounded-xl border">
        <ChatLog aria-label="Conversation" busy={state.id === "loading"}>
          {state.id === "empty" && messages.length > 0 ? (
            messages.map(({ id, text }) => (
              <ChatMessage key={id} from="me">
                {text}
              </ChatMessage>
            ))
          ) : (
            <div className="m-auto flex flex-col items-center gap-2 text-center">
              <p role="status" className="text-sm text-muted-foreground">
                {state.message}
              </p>
              {state.id === "error" && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setState(states[1])}
                >
                  Retry connection
                </Button>
              )}
            </div>
          )}
        </ChatLog>
        <ChatComposer
          disabled={state.id !== "empty"}
          onSend={(text) => {
            setMessages((current) => [...current, { id: current.length, text }])
          }}
        />
      </Chat>
    </div>
  )
}
