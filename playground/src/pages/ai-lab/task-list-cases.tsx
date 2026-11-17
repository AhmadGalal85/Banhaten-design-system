import * as React from "react"

import { Button } from "@/components/ui/button"
import { RollingCount } from "@/components/ui/rolling-count"
import {
  TaskList,
  TaskListHeader,
  TaskListPreview,
  TaskListRoot,
  type TaskListItem,
} from "@/components/ui/task-list"

import { Case, Log, useLog } from "./lab-kit"

const taskLabels = [
  "Book the bus to Al-Qanater",
  "Confirm the team headcount",
  "Order fesikh and colored eggs",
  "Collect EGP 350 per person",
  "Share the pickup point",
  "Pack mats and umbrellas",
  "Leave Banha at 8:00",
  "Lunch by the Nile",
  "Share the group photo",
  "Head home",
  "Rest",
]

export function TaskListCases() {
  const { entries, log } = useLog()
  const [current, setCurrent] = React.useState(-1)
  const [total, setTotal] = React.useState(5)
  const [open, setOpen] = React.useState(true)
  const [rollValue, setRollValue] = React.useState(8)

  const items: TaskListItem[] = taskLabels.slice(0, total).map((label, index) => ({
    id: String(index),
    label,
    status:
      current >= 0 && index < current
        ? "done"
        : index === current && current < total
          ? "active"
          : "pending",
  }))

  return (
    <>
      <Case
        id="tasklist-manual"
        note="Watch the header icon crossfade list → pie → check and the counter roll. With 11 items, 9/11 → 10/11 grows the counter without jolting the title."
        title="Manually driven progress"
      >
        <div className="max-w-[320px]">
          <TaskList
            items={items}
            onOpenChange={(next) => {
              setOpen(next)
              log(`onOpenChange ${next}`)
            }}
            open={open}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            disabled={current >= total}
            onClick={() => setCurrent((value) => value + 1)}
            size="md"
            variant="soft"
          >
            Advance
          </Button>
          <Button
            disabled={current < 0}
            onClick={() => setCurrent((value) => value - 1)}
            size="md"
            variant="soft"
          >
            Back
          </Button>
          <Button onClick={() => setCurrent(-1)} size="md" variant="soft">
            Reset
          </Button>
          <Button
            onClick={() => setTotal((value) => (value === 5 ? 11 : 5))}
            size="md"
            variant="soft"
          >
            Items: {total}
          </Button>
          <Button onClick={() => setOpen((value) => !value)} size="md" variant="soft">
            {open ? "Collapse" : "Expand"} externally
          </Button>
        </div>
        <Log entries={entries} />
      </Case>

      <Case
        id="tasklist-rolling"
        note="8 → 9 → 10 → 9: digits roll up, then down, and the width grows smoothly."
        title="Rolling count"
      >
        <p className="m-0 text-2xl">
          <RollingCount value={String(rollValue)} />
        </p>
        <div className="mt-4 flex gap-2">
          <Button onClick={() => setRollValue((value) => value - 1)} size="md" variant="soft">
            −1
          </Button>
          <Button onClick={() => setRollValue((value) => value + 1)} size="md" variant="soft">
            +1
          </Button>
        </div>
      </Case>

      <Case
        id="tasklist-preview"
        note="Composed from parts: a well root, a static header that follows progress, and a preview fold."
        title="Preview fold, well surface, total count"
      >
        <div className="max-w-[320px]">
          <TaskListRoot surface="well">
            <TaskListHeader count={items.length} items={items}>
              To-dos
            </TaskListHeader>
            <TaskListPreview items={items} visibleCount={3} />
          </TaskListRoot>
        </div>
      </Case>

      <Case id="tasklist-empty" title="Empty list">
        <div className="max-w-[320px]">
          <TaskList items={[]} />
        </div>
      </Case>

      <Case
        dir="rtl"
        id="tasklist-rtl"
        note="The counter keeps reading order, the chevron points toward the start when folded, and the active arrow mirrors."
        title="RTL"
      >
        <div className="max-w-[320px]">
          <TaskList
            items={items}
            labels={{
              count: (done, doneTotal) => `${done} من ${doneTotal} مكتملة`,
            }}
            title="المهام"
          />
        </div>
      </Case>
    </>
  )
}
