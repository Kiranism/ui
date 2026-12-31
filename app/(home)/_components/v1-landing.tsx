import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { ClientPreview } from "@/components/client-preview"
import { VariationBoard } from "@/components/docs/variation-board"
import { buttonVariants } from "@/components/ui/button"
import componentDocs from "@/content/docs/components/meta.json"
import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"
import { variations } from "@/registry/__index__"

import { AgentBridge } from "./agent-bridge"
import bridge from "./agent-bridge.module.css"
import { LandingAgentPreview } from "./landing-agent-preview"

const tools = [
  { name: "Claude", icon: "claude.svg" },
  { name: "Codex", icon: "codex.png" },
  { name: "Antigravity", icon: "antigravity.svg" },
  { name: "Cursor", icon: "cursor.svg", monochrome: true },
  { name: "Gemini", icon: "gemini.svg" },
  { name: "GitHub Copilot", icon: "githubcopilot.svg", monochrome: true },
]

const featuredNames = [
  "input-group-search-icon",
  "select-status-dots",
  "tabs-pill",
]
const featuredVariations = featuredNames.flatMap((name) =>
  variations.filter((item) => item.name === name)
)

export function V1Landing({ description }: { description: string }) {
  return (
    <main className="w-full flex-1">
      <header className="relative isolate overflow-clip text-center">
        <div className="relative mx-auto max-w-3xl px-4 pt-21 pb-12 md:pt-19 lg:pt-23 lg:pb-16">
          <Link
            href="/variations"
            className="landing-rise inline-flex items-center gap-2 rounded-full bg-muted/80 px-3 py-1.5 text-xs font-medium text-foreground/75 outline-offset-4 hover:bg-muted hover:text-foreground sm:text-[13px]"
          >
            {componentDocs.pages.length} components
            <span
              aria-hidden="true"
              className="size-0.5 rounded-full bg-muted-foreground"
            />
            {variations.length} variations
            <ArrowRightIcon aria-hidden="true" className="size-3.5" />
          </Link>
          <h1 className="landing-rise relative mx-auto mt-5 w-[7.08em] max-w-full text-[clamp(2.65rem,10.5vw,4.875rem)] leading-[1.01] font-medium tracking-[-0.065em] [animation-delay:100ms]">
            <AgentBridge />
            An <em className={bridge.word}>agentic</em>{" "}
            <span className="block">React UI library</span>
          </h1>
          <p className="landing-rise mx-auto mt-9 max-w-[34rem] text-base leading-relaxed text-balance text-foreground/65 [animation-delay:200ms] sm:text-lg lg:mt-6">
            {description}
          </p>
          <div className="landing-rise mt-7 flex flex-wrap justify-center gap-2.5 [animation-delay:300ms] sm:mt-8">
            <Link
              href="/docs/components/input"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-full px-4 text-[13px] shadow-sm sm:px-5 sm:text-sm"
              )}
            >
              Explore components <ArrowRightIcon aria-hidden="true" />
            </Link>
            <Link
              href="/variations"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "h-11 rounded-full px-4 text-[13px] sm:px-5 sm:text-sm"
              )}
            >
              Browse variations
            </Link>
          </div>
          <ul
            aria-label="AI coding tools"
            className="landing-rise mt-10 flex items-center justify-center gap-5 text-[13px] font-medium text-foreground/60 [animation-delay:400ms] sm:gap-6"
          >
            {tools.map(({ name, icon, monochrome }) => (
              <li
                key={name}
                title={name}
                className={cn(
                  "flex items-center gap-1.5 whitespace-nowrap",
                  (name === "Claude" || name === "Codex") && "lg:hidden"
                )}
              >
                <Image
                  src={`/agents/${icon}`}
                  width={20}
                  height={20}
                  unoptimized
                  alt=""
                  className={cn(
                    "size-5 opacity-85",
                    monochrome && "dark:invert"
                  )}
                />
                <span className="sr-only sm:not-sr-only">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-20 sm:space-y-22 sm:px-8">
        <section aria-labelledby="showcase" className="scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="showcase"
                className="text-2xl font-medium tracking-[-0.04em] sm:text-3xl"
              >
                Dashboard showcase
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Filter traffic by device and date, or ask the agent to do it.
              </p>
            </div>
            <a
              href={siteConfig.links.dashboard}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 outline-offset-4 hover:underline"
            >
              Open showcase{" "}
              <ArrowUpRightIcon aria-hidden="true" className="size-4" />
            </a>
          </div>
          <ClientPreview
            fallback={
              <div className="h-210 rounded-2xl border bg-card lg:h-140" />
            }
          >
            <LandingAgentPreview />
          </ClientPreview>
        </section>

        <section aria-labelledby="try-variations">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
            <div>
              <h2
                id="try-variations"
                className="text-2xl font-medium tracking-[-0.04em] sm:text-3xl"
              >
                Try a variation
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Open any example for its source and installation guide.
              </p>
            </div>
            <Link
              href="/variations"
              className="inline-flex min-h-9 items-center gap-2 rounded-sm text-sm font-medium underline-offset-4 outline-offset-4 hover:underline"
            >
              All variations{" "}
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <VariationBoard items={featuredVariations} />
        </section>
      </div>
      <footer className="registry-container flex flex-wrap gap-x-5 gap-y-2 pb-6 text-sm text-muted-foreground">
        <Link href="/docs" className="hover:underline">
          Registry guide
        </Link>
        <Link href="/docs/installation" className="hover:underline">
          Installation
        </Link>
        <Link href="/docs/agents" className="hover:underline">
          AI tools
        </Link>
        <a href="/r/registry.json" className="hover:underline">
          Registry JSON
        </a>
        <Link href="/legal/privacy" className="hover:underline">
          Privacy
        </Link>
      </footer>
    </main>
  )
}
