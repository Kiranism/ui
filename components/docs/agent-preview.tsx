"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import {
  createAgent,
  type AgentComponent,
  type AgentStep,
} from "@ui-sdk/react/agent"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CodeBlockCopyButton } from "@/components/ui/code-block"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Switch } from "@/components/ui/switch"

import { usage } from "@/lib/usage"

const channel = "kiranism-agent-preview"
type Request =
  | { channel: typeof channel; type: "snapshot" }
  | {
      channel: typeof channel
      type: "action"
      id: number
      step: AgentStep
      confirmed: boolean
    }
type Update =
  | { channel: typeof channel; type: "snapshot"; components: AgentComponent[] }
  | {
      channel: typeof channel
      type: "result"
      id: number
      trace: ActionTrace
      error?: string
    }

type ActionTrace = { call: string; response: string }
const privateControls = [
  "[data-agent-secret]",
  'input[type="password"]',
  'input[type="file"]',
  '[autocomplete~="one-time-code"]',
  '[autocomplete~="current-password"]',
  '[autocomplete~="new-password"]',
  '[autocomplete*="cc-"]',
  '[data-slot="input-otp"]',
  '[data-slot="otp-field"]',
].join(",")

function isLiveControl(component: AgentComponent) {
  return !component.offPage && !["closed", "more"].includes(component.component)
}

/** Run the bridge in the demo document, away from the parent page's controls. */
export function AgentPreviewBridge() {
  useEffect(() => {
    const origin = window.location.origin
    let active: Extract<Request, { type: "action" }> | null = null
    const agent = createAgent({
      allow: (step) =>
        step.ref === active?.step.ref &&
        step.action === active.step.action &&
        (!step.confirm || active.confirmed === true),
    })
    const send = (update: Update) => window.parent.postMessage(update, origin)
    const publish = () =>
      send({ channel, type: "snapshot", components: agent.snapshot() })

    let snapshotTimer: number | undefined
    function scheduleSnapshot() {
      if (snapshotTimer !== undefined) return
      snapshotTimer = window.setTimeout(() => {
        snapshotTimer = undefined
        publish()
      }, 0)
    }

    async function onMessage(event: MessageEvent<Request>) {
      if (event.origin !== origin || event.source !== window.parent) return
      const request = event.data
      if (request?.channel !== channel) return
      if (request.type === "snapshot") {
        publish()
        return
      }
      if (request.type !== "action" || active) return

      const { id, step } = request
      const control = agent
        .snapshot()
        .find((item) => item.ref === step?.ref && isLiveControl(item))
      const privatePreview = Boolean(document.querySelector(privateControls))
      function report(response: unknown, error?: string) {
        // Preserve the SDK's disclosure boundary in the copyable action log.
        const redact =
          privatePreview || Boolean(document.querySelector(privateControls))
        send({
          channel,
          type: "result",
          id,
          error: redact && error ? "The action failed." : error,
          trace: {
            call: JSON.stringify(
              {
                steps: [
                  redact
                    ? { ...step, args: step?.args?.map(() => "[redacted]") }
                    : step,
                ],
              },
              null,
              2
            ),
            response: JSON.stringify(
              redact ? { ok: !error, details: "[redacted]" } : response,
              null,
              2
            ),
          },
        })
      }
      if (
        !control?.actions.includes(step?.action) ||
        !Array.isArray(step.args)
      ) {
        report(
          { ok: false, error: "This action is unavailable." },
          "This action is unavailable."
        )
        publish()
        return
      }

      active = request
      try {
        const result = await agent.act({ steps: [step] })
        report(
          result,
          result.ok
            ? undefined
            : (result.error?.message ?? "The action failed.")
        )
      } catch {
        report({ ok: false, error: "The action failed." }, "The action failed.")
      } finally {
        active = null
        scheduleSnapshot()
      }
    }

    window.addEventListener("message", onMessage)
    const unsubscribe = agent.subscribe(scheduleSnapshot)
    const observer = new MutationObserver(scheduleSnapshot)
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: [
        "aria-label",
        "aria-disabled",
        "aria-hidden",
        "hidden",
        "data-state",
      ],
    })
    publish()
    return () => {
      window.removeEventListener("message", onMessage)
      window.clearTimeout(snapshotTimer)
      unsubscribe()
      observer.disconnect()
    }
  }, [])

  return null
}

export function AgentPreview({
  name,
  children,
}: {
  name: string
  children: ReactNode
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const requestedAction = useRef<string | undefined>(undefined)
  const requestId = useRef(0)
  const switchId = useId()
  const panelId = useId()
  const controlId = useId()
  const [open, setOpen] = useState(false)
  const [snapshot, setSnapshot] = useState<AgentComponent[] | null>(null)
  const [selected, setSelected] = useState("")
  const [pending, setPending] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [trace, setTrace] = useState<ActionTrace | null>(null)
  const [previewVersion, setPreviewVersion] = useState(0)
  const [timedOut, setTimedOut] = useState(false)
  const waiting = open && snapshot === null

  useEffect(() => {
    function onMessage(event: MessageEvent<Update>) {
      if (
        event.origin !== window.location.origin ||
        event.source !== frame.current?.contentWindow
      )
        return
      const update = event.data
      if (update?.channel !== channel) return
      if (update.type === "snapshot") setSnapshot(update.components)
      if (update.type === "result" && update.id === requestId.current) {
        usage(update.error ? "agent_failure" : "agent_success", {
          action: requestedAction.current,
        })
        setPending(false)
        setFeedback(update.error ?? "Action completed.")
        setTrace(update.trace)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    if (!waiting) return

    // An iframe can finish loading before its client effect is listening.
    const requestSnapshot = () =>
      frame.current?.contentWindow?.postMessage(
        { channel, type: "snapshot" } satisfies Request,
        window.location.origin
      )
    requestSnapshot()
    const retry = window.setInterval(requestSnapshot, 500)
    const deadline = window.setTimeout(() => {
      window.clearInterval(retry)
      usage("agent_timeout")
      setTimedOut(true)
    }, 20_000)
    return () => {
      window.clearInterval(retry)
      window.clearTimeout(deadline)
    }
  }, [waiting, previewVersion])

  function send(request: Request) {
    frame.current?.contentWindow?.postMessage(request, window.location.origin)
  }

  const live = snapshot?.filter(isLiveControl) ?? []
  const control =
    live.find((item) => item.ref === selected) ??
    live.find((item) => item.component === "data-table") ??
    live.find((item) => item.actions.length > 0) ??
    live[0]

  function run(action: string, args: unknown[]) {
    if (pending || !control) return
    const confirmed = Boolean(
      control.confirm && window.confirm(control.confirm)
    )
    if (control.confirm && !confirmed) return
    setFeedback("")
    setTrace(null)
    requestedAction.current = action
    usage("agent_run", { action })
    setPending(true)
    send({
      channel,
      type: "action",
      id: ++requestId.current,
      step: { ref: control.ref, action, args },
      confirmed,
    })
  }

  return (
    <div className="not-prose bg-background">
      <div className="flex items-center justify-end gap-2 border-b px-4 py-2.5">
        <label
          htmlFor={switchId}
          className="cursor-pointer text-sm font-medium"
        >
          Agent View
        </label>
        <Switch
          id={switchId}
          size="sm"
          checked={open}
          aria-controls={open ? panelId : undefined}
          onCheckedChange={(checked) => {
            if (checked) usage("agent_open")
            setOpen(checked)
            setSnapshot(null)
            setTimedOut(false)
            setSelected("")
            setPending(false)
            setFeedback("")
            setTrace(null)
            requestId.current++
          }}
        />
      </div>
      {open ? (
        <div className="grid lg:grid-cols-2">
          <iframe
            key={previewVersion}
            ref={frame}
            src={`/variation-preview/${encodeURIComponent(name)}?inline=1&agent=1`}
            title="Interactive demo for Agent View"
            onLoad={() => {
              setPending(false)
              send({ channel, type: "snapshot" })
            }}
            className="block h-88 w-full bg-background"
          />
          <section
            id={panelId}
            aria-labelledby={`${panelId}-heading`}
            className="min-w-0 space-y-3 border-t bg-muted/30 p-4 lg:border-t-0 lg:border-l"
          >
            <h3 id={`${panelId}-heading`} className="text-sm font-semibold">
              What the agent sees
            </h3>
            {control ? (
              <>
                {live.length > 1 && (
                  <div className="space-y-1">
                    <label
                      htmlFor={controlId}
                      className="block text-xs font-medium"
                    >
                      Control
                    </label>
                    <NativeSelect
                      id={controlId}
                      value={control.ref}
                      disabled={pending}
                      onChange={(event) => {
                        setSelected(event.target.value)
                        setFeedback("")
                      }}
                      className="w-full"
                    >
                      {live.map((item) => (
                        <NativeSelectOption key={item.ref} value={item.ref}>
                          {item.label || item.component}
                          {item.section && ` · ${item.section}`}
                        </NativeSelectOption>
                      ))}
                    </NativeSelect>
                  </div>
                )}
                <div className="space-y-1 rounded-lg border bg-background px-3 py-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium">
                      {control.label ?? "Unnamed control"}
                    </span>
                    <code className="text-xs text-muted-foreground">
                      {control.component}
                    </code>
                  </div>
                  <code className="block text-xs break-all text-muted-foreground">
                    {JSON.stringify(
                      control.component === "data-table"
                        ? {
                            page: control.page,
                            sort: control.sort,
                            selected: control.selected,
                            hidden: control.hidden,
                          }
                        : (control.value ?? control.checked ?? control.open)
                    )}
                  </code>
                </div>
                <AgentActions
                  key={control.ref}
                  control={control}
                  pending={pending}
                  run={run}
                />
              </>
            ) : snapshot === null && timedOut ? (
              <div className="space-y-2">
                <p role="status" className="text-sm text-muted-foreground">
                  The preview hasn’t responded.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setTimedOut(false)
                    usage("agent_retry")
                    setPreviewVersion((version) => version + 1)
                  }}
                >
                  Retry preview
                </Button>
              </div>
            ) : (
              <p role="status" className="text-sm text-muted-foreground">
                {snapshot === null
                  ? "Reading the preview…"
                  : "This demo currently exposes no UI SDK controls."}
              </p>
            )}
            {(pending || feedback) && (
              <p role="status" className="text-xs text-muted-foreground">
                {pending ? "Running action…" : feedback}
              </p>
            )}
            {trace && (
              <details className="group rounded-lg border bg-background">
                <TraceSummary>Last action</TraceSummary>
                <TraceCode label="Call" json={trace.call} />
                <TraceCode label="Response" json={trace.response} />
              </details>
            )}
            {snapshot !== null && <SnapshotCode snapshot={snapshot} />}
          </section>
        </div>
      ) : (
        children
      )}
    </div>
  )
}

// Seed editable arguments from the current page, including after navigation.
function tableArguments(control: AgentComponent, action: string) {
  if (control.component !== "data-table") return ""
  const columns = Array.isArray(control.columns) ? control.columns : []
  const selected = Array.isArray(control.selected) ? control.selected : []
  const row = control.items?.[0]?.value
  switch (action) {
    case "sortBy":
      return JSON.stringify([columns[0]])
    case "selectRow":
      return row ? JSON.stringify([row, !selected.includes(row)]) : ""
    case "selectAll":
      return JSON.stringify([
        !control.items?.every((item) => selected.includes(item.value)),
      ])
    case "goToPage":
      return JSON.stringify([
        Number(control.page) < Number(control.pageCount)
          ? Number(control.page) + 1
          : 1,
      ])
    case "toggleColumn":
      return JSON.stringify([columns.at(-1)])
    default:
      return ""
  }
}

function AgentActions({
  control,
  pending,
  run,
}: {
  control: AgentComponent
  pending: boolean
  run: (action: string, args: unknown[]) => void
}) {
  const id = useId()
  const [actionName, setActionName] = useState("")
  const [draft, setDraft] = useState<string>()
  const [error, setError] = useState("")
  const action = control.actions.includes(actionName)
    ? actionName
    : control.actions[0]
  const argsText = draft ?? tableArguments(control, action)
  const textInput =
    ["input", "textarea"].includes(control.component) && action === "setValue"

  if (!action)
    return (
      <p className="text-xs text-muted-foreground">No available actions.</p>
    )

  return (
    <form
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (textInput) {
          run(action, [argsText])
          return
        }
        let args: unknown
        try {
          args = JSON.parse(argsText || "[]")
        } catch {
          setError('Enter a JSON array, such as ["example"].')
          return
        }
        if (!Array.isArray(args)) {
          setError("Enter arguments as a JSON array.")
          return
        }
        run(action, args)
      }}
    >
      <label htmlFor={`${id}-action`} className="block text-xs font-medium">
        Action
      </label>
      <NativeSelect
        id={`${id}-action`}
        value={action}
        disabled={pending}
        onChange={(event) => {
          setActionName(event.target.value)
          setDraft(undefined)
          setError("")
        }}
        className="w-full"
      >
        {control.actions.map((name) => (
          <NativeSelectOption key={name} value={name}>
            {name}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <label htmlFor={`${id}-value`} className="block text-xs font-medium">
        {textInput ? "Value to set" : "Arguments (JSON array)"}
      </label>
      <Input
        id={`${id}-value`}
        value={argsText}
        onValueChange={(value) => {
          setDraft(value)
          setError("")
        }}
        placeholder={textInput ? "Enter a value" : "[]"}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        disabled={pending}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={pending}>
          {textInput ? "Set value" : "Run action"}
        </Button>
        {textInput && control.actions.includes("clear") && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={pending || !control.value}
            onClick={() => run("clear", [])}
          >
            Clear
          </Button>
        )}
      </div>
    </form>
  )
}

function SnapshotCode({ snapshot }: { snapshot: AgentComponent[] }) {
  return (
    <details className="group rounded-lg border bg-background">
      <TraceSummary>Snapshot JSON</TraceSummary>
      <TraceCode
        label="agent snapshot"
        json={JSON.stringify(snapshot, null, 2)}
      />
    </details>
  )
}

function TraceSummary({ children }: { children: ReactNode }) {
  return (
    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 text-xs font-medium [&::-webkit-details-marker]:hidden">
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="size-3.5 text-muted-foreground group-open:rotate-180"
      />
    </summary>
  )
}

function TraceCode({ label, json }: { label: string; json: string }) {
  return (
    <div className="relative border-t">
      {label !== "agent snapshot" && (
        <p className="px-3 pt-2 text-xs font-medium">{label}</p>
      )}
      <CodeBlockCopyButton
        className="absolute end-1.5 top-1.5"
        data-copy-kind={
          label === "Call"
            ? "call"
            : label === "Response"
              ? "response"
              : "snapshot"
        }
        value={json}
        aria-label={`Copy ${label}`}
      />
      <pre className="max-h-48 overflow-auto px-3 py-2 pe-9 text-xs">
        <code>{json}</code>
      </pre>
    </div>
  )
}
