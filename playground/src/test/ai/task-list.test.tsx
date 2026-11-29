import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RollingCount } from "@/components/ui/rolling-count"
import {
  TaskList,
  TaskListHeader,
  TaskListPreview,
  TaskListRoot,
  type TaskListItem,
  type TaskStatus,
} from "@/components/ui/task-list"

import { simulateMotion } from "./helpers"

afterEach(() => {
  vi.useRealTimers()
})

const items = [
  { id: "1", label: "Scaffold", status: "done" as const },
  { id: "2", label: "Registry", status: "done" as const },
  { id: "3", label: "Gating", status: "active" as const },
  { id: "4", label: "Checkout", status: "pending" as const },
  { id: "5", label: "Polish", status: "pending" as const },
]

/** Three tasks with the first `done` finished and the next one running. */
function progressAt(done: number): TaskListItem[] {
  return ["Scaffold", "Registry", "Gating"].map((label, index) => {
    const status: TaskStatus = index < done ? "done" : index === done ? "active" : "pending"
    return { id: String(index), label, status }
  })
}

describe("TaskList", () => {
  const bar = (container: HTMLElement) =>
    container.querySelector('[data-slot="task-list-progress"] [role="progressbar"]')

  it("renders statuses, a counter badge, a progress bar, and a collapsible header", () => {
    const onOpenChange = vi.fn()
    const { container } = render(<TaskList items={items} onOpenChange={onOpenChange} />)

    // Named by what it shows: the title, then the progress it summarizes.
    const header = screen.getByRole("button", { name: "To-dos 2 of 5 done" })
    expect(header).toHaveAttribute("aria-expanded", "true")
    expect(container.querySelector('[data-slot="task-list-count"]')).toHaveTextContent("2 of 5")
    expect(container.querySelector('[data-slot="task-list"]')).toHaveAttribute("data-state", "running")
    expect(bar(container)).toHaveAttribute("aria-valuenow", "40")
    expect(container.querySelectorAll('[data-status="done"]')).toHaveLength(2)
    expect(container.querySelectorAll('[data-status="active"]')).toHaveLength(1)
    expect(screen.getByRole("list", { name: "To-dos" })).toBeInTheDocument()

    fireEvent.click(header)
    expect(header).toHaveAttribute("aria-expanded", "false")
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("moves the badge and the bar from idle to running to done as work completes", () => {
    const { container, rerender } = render(
      <TaskList items={progressAt(0).map(({ id, label }) => ({ id, label }))} />
    )
    const state = () => container.querySelector('[data-slot="task-list"]')
    const count = () => container.querySelector('[data-slot="task-list-count"]')
    expect(state()).toHaveAttribute("data-state", "idle")
    expect(bar(container)).toHaveAttribute("aria-valuenow", "0")
    expect(screen.getByRole("button", { name: "To-dos 0 of 3 done" })).toBeInTheDocument()

    rerender(<TaskList items={progressAt(1)} />)
    expect(state()).toHaveAttribute("data-state", "running")
    expect(bar(container)).toHaveAttribute("aria-valuenow", "33")
    expect(count()).toHaveTextContent("1 of 3")
    expect(screen.getByRole("button", { name: "To-dos 1 of 3 done" })).toBeInTheDocument()

    rerender(<TaskList items={progressAt(3)} />)
    expect(state()).toHaveAttribute("data-state", "done")
    expect(bar(container)).toHaveAttribute("aria-valuenow", "100")
    expect(count()).toHaveAttribute("data-state", "done")
    expect(screen.getByRole("button", { name: "To-dos 3 of 3 done" })).toBeInTheDocument()
  })

  it("hides the bar from assistive technology, since the header reads the count", () => {
    const { container } = render(<TaskList items={items} />)
    expect(container.querySelector('[data-slot="task-list-progress"]')).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("shows one icon per status and never changes the weight of a row", () => {
    const { container } = render(
      <TaskList
        items={[
          { id: "1", label: "Scaffold", status: "done" },
          { id: "2", label: "Registry", status: "active" },
          { id: "3", label: "Gating", status: "failed" },
          { id: "4", label: "Checkout", status: "skipped" },
          { id: "5", label: "Polish" },
        ]}
      />
    )
    const rows = [...container.querySelectorAll('[data-slot="task-list-item"]')]
    expect(rows.map((row) => row.getAttribute("data-status"))).toEqual([
      "done",
      "active",
      "failed",
      "skipped",
      "pending",
    ])
    // The running row spins the shared Spinner; no label shimmers any more.
    expect(rows[1].querySelector('[data-icon="active"]')).toHaveAttribute("data-slot", "spinner")
    expect(container.querySelector('[data-slot="shimmer-text"]')).toBeNull()
    // A failed or skipped row means work started, even with one task done.
    expect(container.querySelector('[data-slot="task-list"]')).toHaveAttribute("data-state", "running")
  })

  it("shows a row's meta at its end and a retry button only on failed rows", () => {
    const onRetry = vi.fn()
    const failed = { id: "2", label: "Registry", status: "failed" as const }
    render(
      <TaskList
        items={[{ id: "1", label: "Scaffold", meta: "12s", status: "done" }, failed]}
        onRetry={onRetry}
      />
    )

    const [done, broken] = screen.getAllByRole("listitem")
    expect(within(done).getByText("12s")).toHaveAttribute("data-slot", "task-list-item-meta")
    expect(within(done).queryByRole("button")).toBeNull()

    // Named "Retry" and described by the task it belongs to.
    const retry = within(broken).getByRole("button", { name: "Retry" })
    expect(retry).toHaveAccessibleDescription("Registry")
    fireEvent.click(retry)
    expect(onRetry).toHaveBeenCalledWith(failed)
  })

  it("offers no retry without a handler", () => {
    render(<TaskList items={[{ id: "1", label: "Registry", status: "failed" }]} />)
    expect(screen.queryByRole("button", { name: "Retry" })).toBeNull()
  })

  it("reads 0 of 0 and stays idle without items", () => {
    const { container } = render(<TaskList items={[]} />)

    expect(screen.getByRole("button", { name: "To-dos 0 of 0 done" })).toBeInTheDocument()
    expect(container.querySelector('[data-slot="task-list"]')).toHaveAttribute("data-state", "idle")
    expect(bar(container)).toHaveAttribute("aria-valuenow", "0")
    expect(screen.getByRole("list", { name: "To-dos" })).toBeEmptyDOMElement()
  })

  it("leaves a controlled fold to its parent", () => {
    const onOpenChange = vi.fn()
    render(<TaskList items={items} onOpenChange={onOpenChange} open={false} />)

    const header = screen.getByRole("button", { name: "To-dos 2 of 5 done" })
    fireEvent.click(header)
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(header).toHaveAttribute("aria-expanded", "false")
  })

  it("accepts localized labels and names the toggle with its title and progress", () => {
    const { container } = render(
      <TaskList
        items={items}
        labels={{
          count: (done, total) => `${done} من ${total} مكتملة`,
          progress: (done, total) => `${done} من ${total}`,
        }}
        title="المهام"
      />
    )

    expect(screen.getByRole("button", { name: "المهام 2 من 5 مكتملة" })).toBeInTheDocument()
    expect(container.querySelector('[data-slot="task-list-count"]')).toHaveTextContent("2 من 5")
    expect(screen.getByRole("list", { name: "المهام" })).toBeInTheDocument()
  })

  it("composes a static header and a preview fold from its parts", () => {
    const { container } = render(
      <TaskListRoot surface="well">
        <TaskListHeader items={items}>To-dos</TaskListHeader>
        <TaskListPreview items={items} visibleCount={3} />
      </TaskListRoot>
    )

    // With items the static header summarizes them, in the badge and the bar.
    expect(screen.queryByRole("button", { name: /To-dos/ })).toBeNull()
    expect(container.querySelector('[data-slot="task-list-count"]')).toHaveTextContent("2 of 5")
    expect(bar(container)).toHaveAttribute("aria-valuenow", "40")

    // The header names the rows; folded rows stay unmounted until revealed.
    const shown = screen.getByRole("list", { name: "To-dos" })
    expect(within(shown).getAllByRole("listitem")).toHaveLength(3)
    const more = screen.getByRole("button", { name: "2 more" })
    expect(more).toHaveAttribute("aria-expanded", "false")

    fireEvent.click(more)
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true")
    expect(screen.getAllByRole("list", { name: "To-dos" })).toHaveLength(2)
    expect(screen.getAllByRole("listitem")).toHaveLength(5)
  })

  it("shows a plain count and no bar when a static header gets no items", () => {
    const { container } = render(
      <TaskListRoot>
        <TaskListHeader count={5}>To-dos</TaskListHeader>
        <TaskListPreview items={items} visibleCount={5} />
      </TaskListRoot>
    )

    expect(container.querySelector('[data-slot="task-list-count"]')).toHaveTextContent("5")
    expect(container.querySelector('[data-slot="task-list-progress"]')).toBeNull()
  })

  it("starts rows flush and unnamed when a composition has no header", () => {
    render(
      <TaskListRoot surface="plain">
        <TaskListPreview items={items} visibleCount={5} />
      </TaskListRoot>
    )

    expect(screen.getByRole("list")).not.toHaveAttribute("aria-labelledby")
    expect(screen.queryByRole("button")).toBeNull()
    expect(screen.getAllByRole("listitem")).toHaveLength(5)
  })
})

describe("RollingCount", () => {
  it("rolls only the changed glyph when the value grows a digit", () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<RollingCount value="9" />)
    rerender(<RollingCount value="10" />)

    const digits = container.querySelectorAll('[data-slot="rolling-digit"]')
    expect(digits).toHaveLength(2)
    expect(digits[0]).toHaveTextContent("1")
    expect(digits[0].querySelector('[data-slot="rolling-digit-track"]')).toBeNull()
    expect(digits[1].querySelector('[data-slot="rolling-digit-track"]')).toHaveAttribute(
      "data-direction",
      "up"
    )
    expect(screen.getByText("10", { selector: ".sr-only" })).toBeInTheDocument()
  })

  it("rolls down when the value loses a digit", () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<RollingCount value="10" />)
    rerender(<RollingCount value="9" />)

    const digits = container.querySelectorAll('[data-slot="rolling-digit"]')
    expect(digits).toHaveLength(1)
    expect(digits[0].querySelector('[data-slot="rolling-digit-track"]')).toHaveAttribute(
      "data-direction",
      "down"
    )
    expect(screen.getByText("9", { selector: ".sr-only" })).toBeInTheDocument()
  })

  it("keeps the rest of a progress count still while one digit rolls", () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<RollingCount value="9/11" />)
    rerender(<RollingCount value="10/11" />)

    const tracks = container.querySelectorAll('[data-slot="rolling-digit-track"]')
    expect(tracks).toHaveLength(1)
    expect(tracks[0]).toHaveAttribute("data-direction", "up")
    expect(tracks[0]).toHaveTextContent("90")
    expect(screen.getByText("10/11", { selector: ".sr-only" })).toBeInTheDocument()
  })

  it("settles a rolled digit when its transition ends, not on a timer", async () => {
    const motion = simulateMotion('[data-slot="rolling-digit-track"][data-shifted="true"]')
    const wait = (ms: number) =>
      act(async () => {
        await new Promise((resolve) => setTimeout(resolve, ms))
      })
    try {
      const { container, rerender } = render(<RollingCount value="1" />)
      rerender(<RollingCount value="2" />)
      await wait(100)
      const track = container.querySelector('[data-slot="rolling-digit-track"]')!
      expect(track).toHaveAttribute("data-shifted", "true")

      await wait(500)
      expect(container.querySelector('[data-slot="rolling-digit-track"]')).toBe(track)

      await motion.finish(track)
      expect(container.querySelector('[data-slot="rolling-digit-track"]')).toBeNull()
      expect(container.querySelector('[data-slot="rolling-digit"]')).toHaveTextContent("2")
    } finally {
      motion.restore()
    }
  })
})
