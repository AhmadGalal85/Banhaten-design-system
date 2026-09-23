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
  it("renders statuses, a rolling counter, and a collapsible header", () => {
    const onOpenChange = vi.fn()
    const { container } = render(<TaskList items={items} onOpenChange={onOpenChange} />)

    // Named by what it shows: the title, then the progress it summarizes.
    const header = screen.getByRole("button", { name: "To-dos 2 of 5 done" })
    expect(header).toHaveAttribute("aria-expanded", "true")
    expect(container.querySelector('[data-slot="task-list-count"]')).toHaveTextContent("2/5")
    expect(container.querySelector('[data-slot="task-list"]')).toHaveAttribute("data-state", "running")
    expect(container.querySelectorAll('[data-status="done"]')).toHaveLength(2)
    expect(container.querySelectorAll('[data-status="active"]')).toHaveLength(1)
    expect(screen.getByRole("list", { name: "To-dos" })).toBeInTheDocument()

    fireEvent.click(header)
    expect(header).toHaveAttribute("aria-expanded", "false")
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("moves the header icon from list to progress pie to check as work completes", () => {
    const { container, rerender } = render(
      <TaskList items={progressAt(0).map(({ id, label }) => ({ id, label }))} />
    )
    const icon = () => container.querySelector('[data-slot="task-list-header-icon"]')
    const progress = () =>
      container
        .querySelector<HTMLElement>('[data-slot="task-list-progress"]')!
        .style.getPropertyValue("--task-list-progress")
    expect(icon()).toHaveAttribute("data-state", "idle")
    expect(screen.getByRole("button", { name: "To-dos 0 of 3 done" })).toBeInTheDocument()

    rerender(<TaskList items={progressAt(1)} />)
    expect(icon()).toHaveAttribute("data-state", "running")
    expect(progress()).toBe("33%")
    expect(screen.getByRole("button", { name: "To-dos 1 of 3 done" })).toBeInTheDocument()

    rerender(<TaskList items={progressAt(3)} />)
    expect(icon()).toHaveAttribute("data-state", "done")
    expect(progress()).toBe("100%")
    expect(screen.getByRole("button", { name: "To-dos 3 of 3 done" })).toBeInTheDocument()
  })

  it("shimmers only the active row", () => {
    const { container } = render(<TaskList items={items} />)
    const shimmering = container.querySelectorAll(
      '[data-slot="task-list-label-shine"] [data-slot="shimmer-text"][data-animated="true"]'
    )
    expect(shimmering).toHaveLength(1)
    expect(shimmering[0].closest('[data-slot="task-list-item"]')).toHaveAttribute(
      "data-status",
      "active"
    )
  })

  it("reads 0 of 0 and stays idle without items", () => {
    const { container } = render(<TaskList items={[]} />)

    expect(screen.getByRole("button", { name: "To-dos 0 of 0 done" })).toBeInTheDocument()
    expect(container.querySelector('[data-slot="task-list-header-icon"]')).toHaveAttribute(
      "data-state",
      "idle"
    )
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
    render(
      <TaskList
        items={items}
        labels={{ count: (done, total) => `${done} من ${total} مكتملة` }}
        title="المهام"
      />
    )

    expect(screen.getByRole("button", { name: "المهام 2 من 5 مكتملة" })).toBeInTheDocument()
    expect(screen.getByRole("list", { name: "المهام" })).toBeInTheDocument()
  })

  it("composes a static header and a preview fold from its parts", () => {
    const { container } = render(
      <TaskListRoot surface="well">
        <TaskListHeader count={items.length} items={items}>
          To-dos
        </TaskListHeader>
        <TaskListPreview items={items} visibleCount={3} />
      </TaskListRoot>
    )

    expect(screen.queryByRole("button", { name: /To-dos/ })).toBeNull()
    expect(container.querySelector('[data-slot="task-list-count"]')).toHaveTextContent("5")
    expect(container.querySelector('[data-slot="task-list-header-icon"]')).toHaveAttribute(
      "data-state",
      "running"
    )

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
