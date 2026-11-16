import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  ApprovalCommand,
  ApprovalFrame,
  ApprovalPlan,
  ApprovalQuestions,
} from "@/components/ui/approval-card"

import { simulateMotion } from "./helpers"

afterEach(() => {
  vi.useRealTimers()
})

const questions = [
  { id: "auth", options: ["Cookies", "JWT"], prompt: "Which auth?" },
  { id: "flag", options: ["Yes", "No"], prompt: "Feature flag?" },
]

const stepLabel = (label: string) => screen.getByText(label, { selector: ".sr-only" })

describe("ApprovalQuestions", () => {
  it("collects answers across questions before enabling approval", () => {
    vi.useFakeTimers()
    const onApprove = vi.fn()
    render(<ApprovalQuestions onApprove={onApprove} questions={questions} />)

    const approve = screen.getByRole("button", { name: /Continue/ })
    expect(approve).toBeDisabled()

    const cookies = screen.getByRole("radio", { name: "Cookies" })
    fireEvent.click(cookies)
    expect(cookies).toBeChecked()
    act(() => {
      vi.advanceTimersByTime(400)
    })

    fireEvent.click(screen.getByRole("radio", { name: "Yes" }))
    expect(approve).toBeEnabled()
    fireEvent.click(approve)
    expect(onApprove).toHaveBeenCalledWith({
      answers: { auth: "Cookies", flag: "Yes" },
    })
  })

  it("enables Continue once the only question is answered, without sliding", () => {
    vi.useFakeTimers()
    const onApprove = vi.fn()
    render(<ApprovalQuestions onApprove={onApprove} questions={[questions[0]]} />)

    fireEvent.click(screen.getByRole("radio", { name: "JWT" }))
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(stepLabel("1 / 1")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: /Continue/ }))
    expect(onApprove).toHaveBeenCalledWith({ answers: { auth: "JWT" } })
  })

  it("keeps the free-text draft while switching to an option and back", () => {
    const onApprove = vi.fn()
    render(<ApprovalQuestions onApprove={onApprove} questions={[questions[0]]} />)

    const custom = screen.getByRole("textbox", { name: "Custom answer for: Which auth?" })
    fireEvent.focusIn(custom)
    fireEvent.change(custom, { target: { value: "Passkeys" } })
    fireEvent.click(screen.getByRole("radio", { name: "JWT" }))
    expect(screen.getByRole("radio", { name: "JWT" })).toBeChecked()
    expect(custom).toHaveValue("Passkeys")

    fireEvent.focusIn(custom)
    expect(screen.getByRole("radio", { name: "JWT" })).not.toBeChecked()
    fireEvent.keyDown(custom, { key: "Enter" })
    expect(onApprove).toHaveBeenCalledWith({ answers: { auth: "Passkeys" } })
  })

  it("commits a typed answer with Enter, but not an IME confirmation", () => {
    render(<ApprovalQuestions questions={questions} />)
    const custom = screen.getByRole("textbox", { name: "Custom answer for: Which auth?" })
    fireEvent.focusIn(custom)
    fireEvent.change(custom, { target: { value: "パスキー" } })

    fireEvent.keyDown(custom, { isComposing: true, key: "Enter" })
    fireEvent.keyDown(custom, { key: "Enter", keyCode: 229 })
    expect(stepLabel("1 / 2")).toBeInTheDocument()

    fireEvent.keyDown(custom, { key: "Enter" })
    expect(stepLabel("2 / 2")).toBeInTheDocument()
  })

  it("picks options by their letter and approves with Enter", () => {
    vi.useFakeTimers()
    const onApprove = vi.fn()
    render(<ApprovalQuestions onApprove={onApprove} questions={questions} />)
    // The second question stays hidden from assistive technology until it slides in.
    const [first, second] = screen.getAllByRole("radiogroup", { hidden: true })

    fireEvent.keyDown(first, { key: "b" })
    expect(screen.getByRole("radio", { name: "JWT" })).toBeChecked()
    act(() => {
      vi.advanceTimersByTime(400)
    })

    fireEvent.keyDown(second, { key: "A" })
    expect(screen.getByRole("radio", { name: "Yes" })).toBeChecked()
    fireEvent.keyDown(second, { key: "Enter" })
    expect(onApprove).toHaveBeenCalledWith({ answers: { auth: "JWT", flag: "Yes" } })
  })

  it("moves the choice with arrow keys without skipping ahead", () => {
    vi.useFakeTimers()
    render(<ApprovalQuestions questions={questions} />)
    const cookies = screen.getByRole("radio", { name: "Cookies" })

    // The browser checks the next radio after the keydown; jsdom does not.
    fireEvent.keyDown(cookies, { key: "ArrowDown" })
    fireEvent.click(screen.getByRole("radio", { name: "JWT" }))
    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(screen.getByRole("radio", { name: "JWT" })).toBeChecked()
    expect(stepLabel("1 / 2")).toBeInTheDocument()
  })

  it("moves focus to the visible question when the track slides", () => {
    vi.useFakeTimers()
    render(<ApprovalQuestions questions={questions} />)
    const cookies = screen.getByRole("radio", { name: "Cookies" })

    cookies.focus()
    fireEvent.click(cookies)
    act(() => {
      vi.advanceTimersByTime(400)
    })

    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Yes" }))
  })

  it("accepts localized labels", () => {
    render(
      <ApprovalQuestions
        labels={{
          customAnswer: "شيء آخر…",
          customAnswerFor: (prompt) => `إجابة مخصصة لـ: ${prompt}`,
          nextQuestion: "السؤال التالي",
          previousQuestion: "السؤال السابق",
          questionOf: (current, total) => `السؤال ${current} من ${total}`,
        }}
        questions={questions}
      />
    )

    expect(screen.getByRole("group", { name: "السؤال 1 من 2" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "السؤال التالي" })).toBeInTheDocument()
    expect(screen.getByRole("radio", { name: "شيء آخر…" })).toBeInTheDocument()
    expect(screen.getByRole("textbox", { name: "إجابة مخصصة لـ: Which auth?" })).toBeInTheDocument()
  })
})

describe("ApprovalFrame", () => {
  it("frames a custom decision with a tinted icon, a body, and both actions", () => {
    const onApprove = vi.fn()
    const onSecondary = vi.fn()
    const { container } = render(
      <ApprovalFrame
        approveLabel="Apply"
        footerStart={<span>3 files</span>}
        icon={<svg data-testid="diff-icon" />}
        onApprove={onApprove}
        onSecondary={onSecondary}
        secondaryLabel="Review"
        title="Apply this change?"
        tone="warning"
      >
        <p>+12 −4 in auth/session.ts</p>
      </ApprovalFrame>
    )

    expect(screen.getByText("Apply this change?")).toBeInTheDocument()
    expect(screen.getByText("+12 −4 in auth/session.ts")).toBeInTheDocument()
    expect(screen.getByText("3 files")).toBeInTheDocument()
    const tile = container.querySelector<HTMLElement>('[data-slot="approval-card-icon"]')!
    expect(tile).toHaveAttribute("data-tone", "warning")
    expect(tile).toHaveAttribute("aria-hidden", "true")
    expect(within(tile).getByTestId("diff-icon")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Review" }))
    fireEvent.click(screen.getByRole("button", { name: "Apply" }))
    expect(onSecondary).toHaveBeenCalledTimes(1)
    expect(onApprove).toHaveBeenCalledTimes(1)
  })

  it("keeps the primary action disabled until the decision is complete", () => {
    render(
      <ApprovalFrame
        approveDisabled
        approveLabel="Apply"
        icon={null}
        onApprove={vi.fn()}
        onSecondary={vi.fn()}
        secondaryLabel="Review"
        title="Apply this change?"
        tone="info"
      />
    )
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled()
  })

  it("tints each ready-made card by the kind of decision", () => {
    const { container } = render(
      <>
        <ApprovalQuestions questions={questions} />
        <ApprovalCommand command="ls" />
        <ApprovalPlan plan={[]} />
      </>
    )
    const tones = Array.from(
      container.querySelectorAll('[data-slot="approval-card-icon"]'),
      (tile) => tile.getAttribute("data-tone")
    )
    expect(tones).toEqual(["info", "warning", "success"])
  })
})

describe("ApprovalCommand", () => {
  it("renders a command with its actions", () => {
    const onApprove = vi.fn()
    const onReject = vi.fn()
    render(
      <ApprovalCommand
        command="pnpm build"
        cwd="~/atrib-labs"
        onApprove={onApprove}
        onReject={onReject}
      />
    )

    expect(screen.getByText("Run this command?")).toBeInTheDocument()
    expect(screen.getByText("pnpm build")).toBeInTheDocument()
    expect(screen.getByText("~/atrib-labs")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /Run/ }))
    fireEvent.click(screen.getByRole("button", { name: "Skip" }))
    expect(onApprove).toHaveBeenCalledWith()
    expect(onReject).toHaveBeenCalled()
  })

  it("only accepts the props of its own card", () => {
    // Enforced by the type check: props from another card do not compile.
    const misuse = [
      // @ts-expect-error a command card takes no questions
      <ApprovalCommand command="ls" key="command" questions={questions} />,
      // @ts-expect-error the plan secondary action is onViewPlan, not onReject
      <ApprovalPlan key="plan" onReject={() => undefined} plan={[]} />,
    ]
    expect(misuse).toHaveLength(2)
  })
})

describe("ApprovalPlan", () => {
  const plan = Array.from({ length: 5 }, (_, index) => ({
    id: String(index),
    title: `Step ${index + 1}`,
  }))

  it("waits for a person unless a countdown is requested", () => {
    vi.useFakeTimers()
    const onApprove = vi.fn()
    render(<ApprovalPlan onApprove={onApprove} plan={[{ id: "1", title: "Drop table" }]} />)

    expect(screen.queryByText(/Auto approve in/)).toBeNull()
    act(() => {
      vi.advanceTimersByTime(60_000)
    })
    expect(onApprove).not.toHaveBeenCalled()
  })

  it("renders the plan as a folded to-do list with a cancellable countdown", () => {
    const { rerender } = render(
      <ApprovalPlan autoApproveSeconds={30} plan={plan} planTitle="Migration" />
    )

    expect(screen.getByText("Migration")).toBeInTheDocument()
    // One fold after the first three steps, under a static header.
    expect(screen.queryByRole("button", { name: /To-dos/ })).toBeNull()
    expect(within(screen.getByRole("list", { name: "To-dos" })).getAllByRole("listitem")).toHaveLength(3)
    expect(screen.getByRole("button", { name: "2 more" })).toBeInTheDocument()
    expect(screen.getByLabelText("Cancel auto approve")).toBeInTheDocument()
    expect(screen.getByText(/Auto approve in/)).toBeInTheDocument()

    rerender(<ApprovalPlan autoApproveSeconds={0} plan={plan} planTitle="Migration" />)
    expect(screen.queryByText(/Auto approve in/)).toBeNull()
  })

  it("drains the countdown ring once per second", () => {
    vi.useFakeTimers()
    const { container } = render(<ApprovalPlan autoApproveSeconds={4} plan={plan} />)
    const countdown = () => container.querySelector('[data-slot="approval-card-auto-approve"]')!
    const ring = () =>
      container.querySelector<SVGElement>('[data-slot="approval-card-countdown-fill"]')!.style
        .strokeDashoffset

    expect(ring()).toBe("1")
    expect(within(countdown() as HTMLElement).getByText("4", { selector: ".sr-only" })).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(ring()).toBe("0.75")
    expect(within(countdown() as HTMLElement).getByText("3", { selector: ".sr-only" })).toBeInTheDocument()
  })

  it("approves once at zero and unmounts the countdown when its fade ends", async () => {
    vi.useFakeTimers()
    const motion = simulateMotion('[data-slot="approval-card-auto-approve"][data-state="leaving"]')
    try {
      const onApprove = vi.fn()
      const { container } = render(
        <ApprovalPlan autoApproveSeconds={2} onApprove={onApprove} plan={[]} />
      )

      act(() => {
        vi.advanceTimersByTime(2000)
      })
      expect(onApprove).toHaveBeenCalledTimes(1)
      expect(onApprove).toHaveBeenCalledWith({ source: "timeout" })
      const countdown = container.querySelector('[data-slot="approval-card-auto-approve"]')!
      expect(countdown).toHaveAttribute("data-state", "leaving")

      // Nothing unmounts on a timer: the countdown waits for its own fade.
      act(() => {
        vi.advanceTimersByTime(5000)
      })
      expect(onApprove).toHaveBeenCalledTimes(1)
      expect(countdown).toBeInTheDocument()

      await motion.finish(countdown)
      expect(container.querySelector('[data-slot="approval-card-auto-approve"]')).toBeNull()
    } finally {
      motion.restore()
    }
  })

  it("restarts the countdown, tick included, when its duration changes", () => {
    vi.useFakeTimers()
    const onApprove = vi.fn()
    const { rerender } = render(
      <ApprovalPlan autoApproveSeconds={3} onApprove={onApprove} plan={[]} />
    )

    // Halfway through a second: the new countdown still gets whole seconds.
    act(() => {
      vi.advanceTimersByTime(1500)
    })
    rerender(<ApprovalPlan autoApproveSeconds={5} onApprove={onApprove} plan={[]} />)
    act(() => {
      vi.advanceTimersByTime(4900)
    })
    expect(onApprove).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(100)
    })
    expect(onApprove).toHaveBeenCalledTimes(1)
    expect(onApprove).toHaveBeenCalledWith({ source: "timeout" })
  })

  it("stops the countdown once someone approves", () => {
    vi.useFakeTimers()
    const onApprove = vi.fn()
    render(<ApprovalPlan autoApproveSeconds={5} onApprove={onApprove} plan={[]} />)

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    fireEvent.click(screen.getByRole("button", { name: /^Approve/ }))
    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(onApprove).toHaveBeenCalledTimes(1)
    expect(onApprove).toHaveBeenCalledWith({ source: "user" })
  })

  it("stops the countdown once someone opens the plan instead", () => {
    vi.useFakeTimers()
    const onApprove = vi.fn()
    const onViewPlan = vi.fn()
    render(
      <ApprovalPlan
        autoApproveSeconds={5}
        onApprove={onApprove}
        onViewPlan={onViewPlan}
        plan={[]}
      />
    )

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    fireEvent.click(screen.getByRole("button", { name: "View plan" }))
    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(onViewPlan).toHaveBeenCalledTimes(1)
    expect(onApprove).not.toHaveBeenCalled()
  })

  it("labels the to-dos and the fold in the host's language", () => {
    render(
      <ApprovalPlan
        labels={{ less: "عرض أقل", more: (count) => `${count} أخرى`, todos: "المهام" }}
        plan={plan}
      />
    )

    expect(screen.getByRole("list", { name: "المهام" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "2 أخرى" }))
    expect(screen.getByRole("button", { name: "عرض أقل" })).toBeInTheDocument()
  })
})
