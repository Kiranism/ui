"use client"

import { useEffect, useRef, useState } from "react"
import {
  createAgent,
  type AgentAction,
  type AgentComponent,
  type AgentStep,
} from "@ui-sdk/react/agent"
import {
  ArrowUpIcon,
  BotIcon,
  CalendarDaysIcon,
  ChevronDownIcon,
  MonitorSmartphoneIcon,
  PlayIcon,
  XIcon,
} from "lucide-react"

import { usage } from "@/lib/usage"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { AgentCursor } from "./agent-cursor"
import { DashboardOverview } from "./dashboard-overview"
import { presentStep } from "./landing-agent"

const deviceLabel = "Traffic device"
const devices = [
  { value: "all", label: "All devices" },
  { value: "mobile", label: "Mobile" },
  { value: "desktop", label: "Desktop" },
]
const periodLabel = "Reporting period"
const periods = [
  { value: "week", label: "Last 7 days", days: 7 },
  { value: "fortnight", label: "Last 14 days", days: 14 },
]

function isDemoControl({
  component,
  label,
}: Pick<AgentComponent, "component" | "label">) {
  return (
    component === "select" && (label === deviceLabel || label === periodLabel)
  )
}

type Trace = {
  steps: AgentStep[]
  response: unknown
  status: "Stopped" | "Succeeded" | "Failed"
}

const suggestions = [
  "Show mobile traffic for 7 days",
  "Show desktop traffic for 14 days",
  "Show all devices for 14 days",
]

function describeStep(step: AgentAction) {
  const options = step.label === deviceLabel ? devices : periods
  return `Select ${options.find((option) => option.value === step.args[0])?.label}`
}

export function LandingAgentPreview() {
  const bridge = useRef<ReturnType<typeof createAgent> | null>(null)
  const run = useRef<AbortController | null>(null)
  const demo = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [asking, setAsking] = useState(false)
  const [question, setQuestion] = useState("")
  const [progress, setProgress] = useState("")
  const [task, setTask] = useState<{ device: string; days: number }>()
  const running = !!task
  const [snapshot, setSnapshot] = useState<AgentComponent[]>([])
  const [trace, setTrace] = useState<Trace>()
  const [showTrace, setShowTrace] = useState(
    () => window.matchMedia("(min-width: 64rem)").matches
  )
  const [period, setPeriod] = useState(periods[1])
  const [device, setDevice] = useState(devices[0])

  useEffect(() => {
    const agent = (bridge.current ??= createAgent({
      allow: async (step, { signal }) => {
        if (
          !isDemoControl(step) ||
          step.confirm ||
          step.action !== "setValue" ||
          signal.aborted
        )
          return false
        setProgress(describeStep(step))
        return presentStep(step, signal)
      },
    }))
    let frame: number
    function scheduleSnapshot() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setSnapshot(
          agent
            .snapshot()
            .filter((item) => !item.offPage && isDemoControl(item))
        )
      })
    }
    scheduleSnapshot()
    const unsubscribe = agent.subscribe(scheduleSnapshot)
    return () => {
      run.current?.abort()
      unsubscribe()
      cancelAnimationFrame(frame)
    }
  }, [])

  const source = snapshot.find((item) => item.label === deviceLabel)
  const range = snapshot.find((item) => item.label === periodLabel)
  const next = devices[(devices.indexOf(device) + 1) % devices.length]
  const nextPeriod = period.value === "week" ? periods[1] : periods[0]

  const ready =
    source?.actions.includes("setValue") && range?.actions.includes("setValue")

  function takeOver() {
    run.current?.abort()
    setProgress("")
  }

  async function runAction(selectedDevice = next, selectedPeriod = nextPeriod) {
    if (!bridge.current || !source || !range || run.current) return
    usage("dashboard_run")
    const controller = new AbortController()
    run.current = controller
    const top = demo.current?.getBoundingClientRect().top
    if (top !== undefined && (top < 80 || top > window.innerHeight - 600)) {
      demo.current?.scrollIntoView({ block: "start", behavior: "instant" })
    }
    demo.current?.querySelector('[role="tabpanel"]')?.scrollTo({ top: 0 })
    setTask({ device: selectedDevice.value, days: selectedPeriod.days })
    setProgress("Reading the dashboard…")
    setTrace(undefined)
    const steps = [
      { ref: source.ref, action: "setValue", args: [selectedDevice.value] },
      { ref: range.ref, action: "setValue", args: [selectedPeriod.value] },
    ]
    try {
      const response = await bridge.current.act(
        { steps },
        { signal: controller.signal }
      )
      usage(
        controller.signal.aborted
          ? "dashboard_stop"
          : response.ok
            ? "dashboard_success"
            : "dashboard_failure"
      )
      setTrace({
        steps,
        response,
        status: controller.signal.aborted
          ? "Stopped"
          : response.ok
            ? "Succeeded"
            : "Failed",
      })
      setProgress(
        response.ok
          ? `${selectedDevice.label} · ${selectedPeriod.label}`
          : "Couldn’t finish the report."
      )
    } catch (error) {
      usage(controller.signal.aborted ? "dashboard_stop" : "dashboard_failure")
      setTrace({
        steps,
        response: { error: String(error) },
        status: controller.signal.aborted ? "Stopped" : "Failed",
      })
      setProgress("Couldn’t finish the report.")
    } finally {
      if (controller.signal.aborted) setProgress("Stopped. You’re in control.")
      run.current = null
      setTask(undefined)
    }
  }

  function ask(text: string) {
    const requestedDevice = /\bmobile\b/i.test(text)
      ? devices[1]
      : /\bdesktop\b/i.test(text)
        ? devices[2]
        : /\b(all devices|traffic|visitors)\b/i.test(text)
          ? devices[0]
          : undefined
    const duration = text.match(/\b(\d+)\s*days?\b/i)
    const requestedPeriod = duration
      ? periods.find(({ days }) => days === Number(duration[1]))
      : /\b(two weeks|fortnight)\b/i.test(text)
        ? periods[1]
        : /\bweek\b/i.test(text)
          ? periods[0]
          : period
    if (!requestedDevice || !requestedPeriod) {
      setProgress("Ask for mobile, desktop or all devices over 7 or 14 days.")
      return
    }
    setQuestion("")
    return runAction(requestedDevice, requestedPeriod)
  }

  const suggestedDevice = task?.device ?? next.value
  return (
    <section
      ref={demo}
      aria-label="Interactive dashboard preview"
      data-running={running}
      className="relative grid min-w-0 scroll-mt-24 overflow-hidden rounded-2xl border bg-background shadow-[0_2px_5px_rgb(0_0_0_/_0.035),0_20px_40px_-28px_rgb(0_0_0_/_0.16)] lg:grid-cols-[minmax(0,1fr)_19rem]"
    >
      <DashboardOverview device={device.value} days={period.days}>
        <Select
          items={devices}
          value={device.value}
          onValueChange={(value, details) => {
            if (details.source !== "agent") takeOver()
            const selected = devices.find((option) => option.value === value)
            if (selected) setDevice(selected)
          }}
        >
          <SelectTrigger aria-label={deviceLabel} className="text-xs shadow-xs">
            <MonitorSmartphoneIcon
              aria-hidden
              className="hidden size-3.5 text-muted-foreground sm:block"
            />
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" alignItemWithTrigger={false}>
            {devices.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          items={periods}
          value={period.value}
          onValueChange={(value, details) => {
            if (details.source !== "agent") takeOver()
            const selected = periods.find((option) => option.value === value)
            if (selected) setPeriod(selected)
          }}
        >
          <SelectTrigger aria-label={periodLabel} className="text-xs shadow-xs">
            <CalendarDaysIcon
              aria-hidden="true"
              className="hidden size-3.5 text-muted-foreground sm:block"
            />
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" alignItemWithTrigger={false}>
            {periods.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </DashboardOverview>
      <div
        ref={panel}
        className="flex min-w-0 flex-col border-t bg-muted/35 lg:border-s lg:border-t-0"
      >
        <div className="flex h-14 items-center gap-2.5 border-b px-5 text-sm font-semibold">
          <BotIcon aria-hidden="true" className="size-5" />
          Agent View
          {running ? (
            <Button
              variant="outline"
              size="sm"
              className="ms-auto max-lg:absolute max-lg:end-3 max-lg:top-3 max-lg:z-10"
              onClick={takeOver}
            >
              Take over
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="ms-auto bg-background"
              aria-expanded={asking}
              aria-controls="dashboard-ask"
              onClick={() => {
                setAsking(!asking)
                setProgress("")
              }}
            >
              {asking && <XIcon aria-hidden="true" />}
              {asking ? "Close" : "Ask"}
            </Button>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-5 p-5">
          <div>
            <h3 className="text-xs font-medium text-muted-foreground">
              What the agent sees
            </h3>
            <dl className="mt-3 grid gap-2 text-[13px]">
              {[
                { control: source, label: "Device", value: device.label },
                { control: range, label: "Period", value: period.label },
              ].map(({ control, label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-2"
                >
                  <dt className="flex items-center gap-2">
                    <code className="rounded border bg-background px-1 font-mono text-[11px] text-muted-foreground">
                      {control?.ref ?? "…"}
                    </code>
                    {label}
                  </dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div
            id="dashboard-ask"
            hidden={!asking}
            className="space-y-2"
            data-agent-hidden=""
          >
            {suggestions.map((text) => (
              <Button
                key={text}
                variant="outline"
                disabled={!ready || running}
                onClick={() => ask(text)}
                className="min-h-9 w-full justify-start bg-background text-xs whitespace-normal"
              >
                {text}
              </Button>
            ))}
            <form
              className="relative"
              onSubmit={(event) => {
                event.preventDefault()
                void ask(question)
              }}
            >
              <Input
                aria-label="Ask about dashboard traffic"
                placeholder="Ask about traffic…"
                value={question}
                onValueChange={setQuestion}
                className="h-10 bg-background pe-10"
              />
              <Button
                type="submit"
                size="icon-sm"
                aria-label="Send request"
                className="absolute end-1.5 top-1.5"
                disabled={!ready || running || !question.trim()}
              >
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            </form>
          </div>
          {!asking && (
            <div className="rounded-xl border bg-background p-3.5 shadow-xs">
              <p className="text-sm leading-relaxed text-pretty">
                Show me{" "}
                {suggestedDevice === "all"
                  ? "traffic on all devices"
                  : `${suggestedDevice} traffic`}{" "}
                for the last {task?.days ?? nextPeriod.days} days.
              </p>
              <Button
                onClick={() => runAction()}
                disabled={!ready || running}
                className="mt-3 h-9 w-full gap-2 text-[13px]"
                data-agent-hidden=""
              >
                <PlayIcon aria-hidden="true" className="size-3.5" />
                Run agent action
              </Button>
            </div>
          )}
          <div className="text-xs empty:hidden" role="status">
            {progress}
          </div>
          <details
            className="group border-t pt-3"
            open={showTrace}
            onToggle={(event) => setShowTrace(event.currentTarget.open)}
          >
            <summary className="flex min-h-8 cursor-pointer list-none items-center gap-1.5 rounded-sm text-xs outline-offset-2 [&::-webkit-details-marker]:hidden">
              SDK snapshot and trace
              <span
                role="status"
                className="ms-auto text-xs text-muted-foreground"
              >
                {running
                  ? "Running"
                  : (trace?.status ?? (ready ? "Ready" : "Loading"))}
              </span>
              <ChevronDownIcon
                aria-hidden="true"
                className="size-3.5 group-open:rotate-180"
              />
            </summary>
            <pre
              className="mt-2 max-h-52 overflow-auto overscroll-contain rounded-lg border bg-background p-3 text-[11px] text-muted-foreground"
              tabIndex={0}
              aria-label="Agent snapshot, call, and response"
            >
              {JSON.stringify(
                {
                  call: trace && { steps: trace.steps },
                  response: trace?.response,
                  snapshot,
                },
                null,
                2
              )}
            </pre>
          </details>
        </div>
      </div>
      <AgentCursor
        describe={describeStep}
        from={() => {
          const rect = panel.current!.getBoundingClientRect()
          return { x: rect.left + rect.width / 2, y: rect.top + 32 }
        }}
      />
    </section>
  )
}
