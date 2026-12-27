/**
 * @title Tasks with a pinned row
 * @description Swipe right to complete or left to snooze a task; the pinned task stays put, and a long swipe right completes it at once.
 * @tags tasks, mobile
 */
"use client"

import * as React from "react"
import { CheckIcon, ClockIcon, PinIcon } from "lucide-react"

import {
  SwipeAction,
  SwipeActions,
  SwipeContent,
  SwipeList,
  SwipeRow,
} from "@/registry/components/swipe-list"

const initial = [
  { id: "t1", title: "Quarterly board deck", due: "Today", pinned: true },
  { id: "t2", title: "Reply to Cobalt renewal", due: "Today" },
  { id: "t3", title: "Review Q4 hiring plan", due: "Tomorrow" },
  { id: "t4", title: "Approve marketing spend", due: "Fri" },
]

export default function SwipeListTasks() {
  const [tasks, setTasks] = React.useState(initial)
  const [log, setLog] = React.useState("Swipe a task")
  const done = (id: string) => {
    setLog(`Completed ${tasks.find((t) => t.id === id)?.title}`)
    setTasks((all) => all.filter((t) => t.id !== id))
  }
  const snooze = (id: string) => {
    setLog(`Snoozed ${tasks.find((t) => t.id === id)?.title} to tomorrow`)
    setTasks((all) =>
      all.map((t) => (t.id === id ? { ...t, due: "Tomorrow" } : t))
    )
  }
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="overflow-hidden rounded-xl border">
        <SwipeList
          aria-label="Tasks"
          disabled={tasks.filter((t) => t.pinned).map((t) => t.id)}
          onFullSwipe={(id, side) => {
            if (side !== "start") return false
            done(id)
            return true
          }}
        >
          {tasks.map((task) => (
            <SwipeRow
              key={task.id}
              value={task.id}
              aria-label={task.title}
              className="has-[[data-full]]:bg-emerald-600"
            >
              <SwipeActions side="start">
                <SwipeAction
                  className="bg-emerald-600 text-white hover:bg-emerald-600/90"
                  onClick={() => done(task.id)}
                >
                  <CheckIcon />
                  Done
                </SwipeAction>
              </SwipeActions>
              <SwipeActions side="end">
                <SwipeAction
                  variant="secondary"
                  onClick={() => snooze(task.id)}
                >
                  <ClockIcon />
                  Snooze
                </SwipeAction>
              </SwipeActions>
              <SwipeContent className="justify-between data-[full]:data-[swipe=start]:bg-emerald-50 dark:data-[full]:data-[swipe=start]:bg-emerald-950">
                <span className="flex items-center gap-2 text-sm">
                  {task.pinned && (
                    <PinIcon
                      aria-label="Pinned"
                      className="size-3.5 text-muted-foreground"
                    />
                  )}
                  {task.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {task.due}
                </span>
              </SwipeContent>
            </SwipeRow>
          ))}
        </SwipeList>
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {log}
      </p>
    </div>
  )
}
