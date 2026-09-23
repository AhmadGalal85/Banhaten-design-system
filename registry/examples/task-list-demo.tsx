import * as React from "react"

import { Button } from "@/components/ui/button"
import { TaskList, type TaskListItem } from "@/components/ui/task-list"

const labels = [
  "Scaffold the project structure",
  "Build the component registry",
  "Implement entitlement gating",
  "Wire up Stripe checkout",
  "Polish the landing page",
]

const startDelay = 700
// How long each task stays active before completing.
const stepDuration = 2250

/**
 * Walks the scripted tasks from pending to active to done. A real agent
 * updates each item status as its work progresses.
 */
function useScriptedTasks(run: number): TaskListItem[] {
  // -1 = not started, 0..n-1 = index of the active task, n = all done.
  const [current, setCurrent] = React.useState(-1)

  React.useEffect(() => {
    setCurrent(-1)

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(labels.length)
      return
    }

    const timers = [window.setTimeout(() => setCurrent(0), startDelay)]
    labels.forEach((_, index) => {
      timers.push(
        window.setTimeout(
          () => setCurrent(index + 1),
          startDelay + (index + 1) * stepDuration
        )
      )
    })

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [run])

  return labels.map((label, index) => ({
    id: String(index),
    label,
    status:
      current >= 0 && index < current
        ? "done"
        : index === current && current < labels.length
          ? "active"
          : "pending",
  }))
}

export function TaskListDemo() {
  const [run, setRun] = React.useState(0)
  const items = useScriptedTasks(run)

  return (
    <div className="grid max-w-[var(--bh-space-18xl-320)] gap-[var(--bh-space-3xl-16)]">
      <TaskList items={items} />

      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}
