"use client"

import { useEffect, useRef, useState } from "react"
import { MicIcon, SquareIcon } from "lucide-react"

import { Toggle } from "@ui-sdk/react/toggle"
import { buttonVariants } from "@/components/ui/button"

type SpeechRecognizer = {
  start(): void
  stop(): void
  abort(): void
  onresult:
    | ((event: {
        results: ArrayLike<ArrayLike<{ transcript: string }>>
      }) => void)
    | null
  onend: (() => void) | null
  onerror: (() => void) | null
}

type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognizer
  webkitSpeechRecognition?: new () => SpeechRecognizer
}

function VoiceInputButton({
  label = "Voice input",
  onText,
  className,
}: {
  label?: string
  onText: (text: string) => void
  className?: string
}) {
  const recognition = useRef<SpeechRecognizer | null>(null)
  const [listening, setListening] = useState(false)
  const [status, setStatus] = useState("")

  useEffect(
    () => () => {
      const active = recognition.current
      if (!active) return
      active.onresult = active.onend = active.onerror = null
      active.abort()
    },
    []
  )

  function listen() {
    if (recognition.current) {
      recognition.current.stop()
      return
    }

    const browser = window as SpeechWindow
    const Recognition =
      browser.SpeechRecognition ?? browser.webkitSpeechRecognition
    if (!Recognition) {
      setStatus("Voice input is unavailable in this browser.")
      return
    }

    const next = new Recognition()
    recognition.current = next
    next.onresult = ({ results }) => {
      const text = results[0]?.[0]?.transcript.trim()
      if (text) onText(text)
    }
    next.onerror = () =>
      setStatus("Voice input could not start or was interrupted.")
    next.onend = () => {
      recognition.current = null
      setListening(false)
    }
    try {
      next.start()
      setStatus("")
      setListening(true)
    } catch {
      recognition.current = null
      setStatus("Voice input could not start.")
    }
  }

  return (
    <>
      <Toggle
        className={buttonVariants({
          size: "icon-xs",
          variant: "ghost",
          className,
        })}
        aria-label={listening ? "Stop voice input" : label}
        pressed={listening}
        onPressedChange={listen}
      >
        {listening ? (
          <SquareIcon aria-hidden="true" />
        ) : (
          <MicIcon aria-hidden="true" />
        )}
      </Toggle>
      <span
        role="status"
        className={
          status
            ? "absolute inset-s-0 top-full z-10 mt-1 rounded-md border bg-popover p-2 text-xs whitespace-nowrap shadow-sm"
            : "sr-only"
        }
      >
        {status || (listening ? "Listening…" : "")}
      </span>
    </>
  )
}

export { VoiceInputButton }
