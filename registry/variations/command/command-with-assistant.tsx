/**
 * @title Command palette with an assistant
 * @description Search commands or switch to a simulated question-and-answer flow.
 * @tags command, search, dialog
 */
"use client"

import { useEffect, useId, useRef, useState } from "react"
import { keepFocus } from "@ui-sdk/core"
import { useShortcut } from "@ui-sdk/react/shortcuts"
import { ArrowLeftIcon, SearchIcon, SparklesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Skeleton } from "@/components/ui/skeleton"

const groups = [
  {
    label: "Workspace",
    items: [
      ["Release board", "b", "projects"],
      ["Inbox", "i", "messages"],
      ["Milestones", "m", "dates"],
    ],
  },
  {
    label: "Collaboration",
    items: [
      ["Invite people", "g i", "members"],
      ["Share project", "g s", "access"],
      ["Pending reviews", "g r", "feedback"],
    ],
  },
  {
    label: "Resources",
    items: [
      ["Quick start", "g q", "docs"],
      ["Keyboard reference", "g k", "shortcuts"],
    ],
  },
] as const

const guide = [
  {
    title: "Team collaboration",
    detail:
      "Choose Invite people in the release board. Enter a guest email, select Viewer and send the invitation.",
  },
  {
    title: "Guest permissions",
    detail:
      "Viewers can read the board. Choose Reviewer if a guest should be able to comment.",
  },
  {
    title: "Revoking access",
    detail:
      "Open Share project, find the guest in the members list and choose Remove access.",
  },
]

export default function ReleaseAssistant() {
  const id = useId()
  const dialog = useRef<HTMLDivElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const question = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [asking, setAsking] = useState(false)
  const [query, setQuery] = useState("")
  const [draft, setDraft] = useState("")
  const [request, setRequest] = useState<{ question: string } | null>(null)
  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState("")
  const pending = !!request && !answered
  const queryKey = query.trim().toLowerCase()
  const visibleGroups = groups.map(({ label, items }) => ({
    label,
    items: items.filter(
      ([name, , keyword]) =>
        name.toLowerCase().includes(queryKey) || keyword.includes(queryKey)
    ),
  }))
  const noResults = !visibleGroups.some((group) => group.items.length)

  useEffect(() => {
    if (!open || !asking || !request) return
    const timer = setTimeout(() => setAnswered(true), 900)
    return () => clearTimeout(timer)
  }, [open, asking, request])

  function submit(text: string) {
    const value = text.trim()
    if (!value) return
    setRequest({ question: value })
    setAnswered(false)
    setDraft("")
  }

  function showAssistant() {
    setAsking(true)
    if (query.trim()) submit(query)
    keepFocus(() => question.current ?? undefined)
  }

  function resetAssistant() {
    setAsking(false)
    setQuery("")
    setDraft("")
    setRequest(null)
    setAnswered(false)
  }

  function backToSearch() {
    resetAssistant()
    keepFocus(() => search.current ?? undefined)
  }

  useShortcut(open && !asking ? "tab" : null, showAssistant, {
    description: "Ask the assistant",
    allowInInput: true,
    layer: dialog,
    when: () => document.activeElement === search.current,
  })

  return (
    <Dialog
      open={open}
      onOpenChange={(next, details) => {
        if (!next && asking && details.reason === "escape-key") {
          details.cancel()
          backToSearch()
          return
        }
        setOpen(next)
        if (!next) resetAssistant()
      }}
    >
      <div className="flex flex-col items-center gap-2">
        <DialogTrigger render={<Button variant="outline" />}>
          Command palette with AI
        </DialogTrigger>
        <output
          aria-label="Selected command"
          className="text-sm text-muted-foreground"
        >
          {selected && `Selected ${selected}`}
        </output>
      </div>
      <DialogContent
        ref={dialog}
        showCloseButton={false}
        className="overflow-hidden p-0 sm:max-w-lg"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Command palette with AI</DialogTitle>
          <DialogDescription>
            Search commands or try an example assistant answer.
          </DialogDescription>
        </DialogHeader>
        {asking ? (
          <div>
            <div className="flex items-center gap-2 border-b p-2">
              <form
                className="flex min-w-0 flex-1 items-center gap-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  submit(draft)
                }}
              >
                <Input
                  ref={question}
                  aria-label="Ask a question"
                  placeholder="Ask a question…"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  readOnly={pending}
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={!draft.trim() || pending}
                >
                  Ask
                </Button>
              </form>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={backToSearch}
              >
                <ArrowLeftIcon aria-hidden="true" /> Back to search
              </Button>
            </div>
            <div
              className="max-h-64 overflow-y-auto p-4 text-sm"
              aria-busy={pending}
            >
              {pending ? (
                <div aria-hidden="true" className="grid gap-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              ) : answered ? (
                <div className="space-y-3">
                  <p className="text-muted-foreground">Example answer</p>
                  <nav
                    aria-label="Answer references"
                    className="flex flex-wrap gap-2"
                  >
                    {guide.map(({ title }, index) => (
                      <Button
                        key={title}
                        variant="secondary"
                        size="sm"
                        render={<a href={`#${id}-${index}`} />}
                      >
                        {title}
                      </Button>
                    ))}
                  </nav>
                  {guide.map(({ title, detail }, index) => (
                    <section key={title} id={`${id}-${index}`}>
                      <h3 className="font-medium">{title}</h3>
                      <p className="text-muted-foreground">{detail}</p>
                    </section>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  Ask a question about this sample project.
                </p>
              )}
            </div>
            <div
              role="status"
              className="border-t px-3 py-2 text-xs text-muted-foreground"
            >
              {pending
                ? "Generating example response…"
                : answered
                  ? `You asked: ${request?.question}`
                  : "Press Enter to ask"}
            </div>
          </div>
        ) : (
          <Command
            autoHighlight
            filter={false}
            query={query}
            onQueryChange={setQuery}
            onAction={(value) => {
              if (value === "ask-ai") {
                showAssistant()
                return
              }
              setSelected(value)
              setOpen(false)
              resetAssistant()
            }}
          >
            <div className="flex items-center gap-2 p-1 [&>div]:min-w-0 [&>div]:flex-1">
              <CommandInput
                ref={search}
                placeholder="Type a command or search…"
              />
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={showAssistant}
                aria-keyshortcuts="Tab"
              >
                <SparklesIcon aria-hidden="true" />
                Ask AI <Kbd aria-hidden="true">Tab</Kbd>
              </Button>
            </div>
            <CommandList>
              {noResults ? (
                <div className="p-2">
                  <p className="p-2 text-sm text-muted-foreground">
                    No results found.
                  </p>
                  <CommandItem value="ask-ai">
                    <SearchIcon aria-hidden="true" /> Ask AI about{" "}
                    {query.trim()}
                  </CommandItem>
                </div>
              ) : (
                visibleGroups.map(
                  ({ label, items }) =>
                    items.length > 0 && (
                      <CommandGroup key={label} heading={label}>
                        {items.map(([name, shortcut]) => (
                          <CommandItem key={name} value={name} label={name}>
                            <span>{name}</span>
                            <CommandShortcut>{shortcut}</CommandShortcut>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )
                )
              )}
            </CommandList>
            <div className="flex flex-wrap gap-3 border-t px-3 py-2 text-xs text-muted-foreground">
              <span>
                <Kbd>↑</Kbd> <Kbd>↓</Kbd> Navigate
              </span>
              <span>
                <Kbd>Enter</Kbd> {noResults ? "Ask AI" : "Open"}
              </span>
              <span className="ms-auto">
                <Kbd>Esc</Kbd> Close
              </span>
            </div>
          </Command>
        )}
      </DialogContent>
    </Dialog>
  )
}
