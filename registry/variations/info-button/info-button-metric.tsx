/**
 * @title Metric definition
 * @description Explain how a dashboard metric is calculated without leaving the page.
 * @tags help, dashboard, metrics
 */
"use client"
import { InfoButton } from "@/registry/components/info-button"
import {
  Infobar,
  InfobarProvider,
  InfobarHeader,
  InfobarContent,
  InfobarTrigger,
  useInfobar,
} from "@/registry/components/infobar"

const help = {
  title: "Conversion rate",
  sections: [
    {
      title: "How it works",
      description:
        "Divide completed orders by unique visitors over the same period. This week, 42 of 1,000 visitors placed an order.",
    },
  ],
}
function Definition() {
  const { data, open } = useInfobar()
  return (
    <Infobar className="static h-52 motion-reduce:transition-none">
      <InfobarHeader className="flex-row items-center justify-between text-sm font-medium">
        {data?.title}
        {open && <InfobarTrigger />}
      </InfobarHeader>
      <InfobarContent className="px-2 text-sm">
        {data?.sections.map((section) => (
          <div key={section.title} className="grid gap-1">
            <h3 className="font-medium">{section.title}</h3>
            <p className="text-muted-foreground">{section.description}</p>
          </div>
        ))}
      </InfobarContent>
    </Infobar>
  )
}
export default function InfoButtonMetric() {
  return (
    <InfobarProvider
      shortcut={null}
      className="@container min-w-0 overflow-hidden rounded-xl border"
      style={{ "--infobar-width": "min(15rem, 55cqw)" } as React.CSSProperties}
    >
      <div className="min-w-0 flex-1 p-3">
        <div className="flex flex-wrap items-center text-sm text-muted-foreground">
          Conversion rate{" "}
          <InfoButton
            size="icon-sm"
            aria-label="Explain conversion rate"
            content={help}
          />
        </div>
        <p className="text-2xl font-semibold tabular-nums">4.2%</p>
      </div>
      <Definition />
    </InfobarProvider>
  )
}
