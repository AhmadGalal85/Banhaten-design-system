import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardDescription,
  HoverCardFooter,
  HoverCardHeader,
  HoverCardHeading,
  HoverCardMeta,
  HoverCardMetaItem,
  HoverCardSubtitle,
  HoverCardTitle,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

function openAfterDelay() {
  act(() => {
    vi.advanceTimersByTime(800)
  })
}

it("puts a plain text trigger in the tab order and keeps link and asChild triggers as they are", () => {
  render(
    <>
      <HoverCard>
        <HoverCardTrigger>Workspace profile</HoverCardTrigger>
        <HoverCardContent>Atrib Labs</HoverCardContent>
      </HoverCard>
      <HoverCard>
        <HoverCardTrigger href="/people/menna">@menna</HoverCardTrigger>
        <HoverCardContent>Menna Hassan</HoverCardContent>
      </HoverCard>
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="secondary">Plan details</Button>
        </HoverCardTrigger>
        <HoverCardContent>Team plan</HoverCardContent>
      </HoverCard>
    </>
  )

  const text = screen.getByText("Workspace profile")
  expect(text).toHaveAttribute("tabindex", "0")
  expect(text).toHaveAttribute("data-slot", "hover-card-trigger")
  text.focus()
  expect(text).toHaveFocus()

  const link = screen.getByRole("link", { name: "@menna" })
  expect(link).not.toHaveAttribute("tabindex")

  const button = screen.getByRole("button", { name: "Plan details" })
  expect(button).not.toHaveAttribute("tabindex")
  expect(button).toHaveAttribute("data-slot", "hover-card-trigger")
})

it("opens on keyboard focus, describes the trigger with the card, and closes on Escape", () => {
  render(
    <HoverCard>
      <HoverCardTrigger aria-describedby="hint">Workspace profile</HoverCardTrigger>
      <HoverCardContent>A small product studio in Banha.</HoverCardContent>
    </HoverCard>
  )

  const trigger = screen.getByText("Workspace profile")
  expect(trigger).toHaveAttribute("aria-describedby", "hint")

  act(() => {
    trigger.focus()
  })
  openAfterDelay()

  const card = screen.getByText("A small product studio in Banha.")
  const content = card.closest('[data-slot="hover-card-content"]')
  expect(content).not.toBeNull()
  expect(content?.id).toBeTruthy()
  expect(trigger.getAttribute("aria-describedby")?.split(" ")).toEqual(["hint", content?.id])

  fireEvent.keyDown(document, { key: "Escape" })
  expect(screen.queryByText("A small product studio in Banha.")).not.toBeInTheDocument()
  expect(trigger).toHaveAttribute("aria-describedby", "hint")
  expect(trigger).toHaveFocus()
})

it("uses Popover's surface and width scale, md by default, with the arrow off unless asked", () => {
  const { rerender } = render(
    <HoverCard defaultOpen>
      <HoverCardTrigger>Atrib Labs</HoverCardTrigger>
      <HoverCardContent>Studio</HoverCardContent>
    </HoverCard>
  )
  let content = document.querySelector('[data-slot="hover-card-content"]')!
  expect(content).toHaveAttribute("data-size", "md")
  expect(content.className).toContain("w-[var(--bh-popover-md-width)]")
  expect(content.className).toContain("p-[var(--bh-popover-padding)]")
  expect(content.className).toContain("rounded-[var(--bh-popover-radius)]")
  expect(content.className).toContain("max-w-[var(--bh-popover-max-width)]")
  expect(document.querySelector('[data-slot="hover-card-arrow"]')).toBeNull()

  rerender(
    <HoverCard defaultOpen>
      <HoverCardTrigger>Atrib Labs</HoverCardTrigger>
      <HoverCardContent showArrow size="lg">Studio</HoverCardContent>
    </HoverCard>
  )
  content = document.querySelector('[data-slot="hover-card-content"]')!
  expect(content).toHaveAttribute("data-size", "lg")
  expect(content.className).toContain("w-[var(--bh-popover-lg-width)]")
  expect(document.querySelector('[data-slot="hover-card-arrow"]')).not.toBeNull()
})

it("renders the parts with their slots and puts meta items in a list", () => {
  render(
    <HoverCard defaultOpen>
      <HoverCardTrigger>@menna</HoverCardTrigger>
      <HoverCardContent>
        <HoverCardHeader>
          <HoverCardHeading>
            <HoverCardTitle>Menna Hassan</HoverCardTitle>
            <HoverCardSubtitle>Engineering manager</HoverCardSubtitle>
          </HoverCardHeading>
        </HoverCardHeader>
        <HoverCardDescription>Leads the web team.</HoverCardDescription>
        <HoverCardMeta>
          <HoverCardMetaItem>Banha, Egypt</HoverCardMetaItem>
          <HoverCardMetaItem>3:42 PM local time</HoverCardMetaItem>
        </HoverCardMeta>
        <HoverCardFooter>
          <a href="/people/menna">View profile</a>
        </HoverCardFooter>
      </HoverCardContent>
    </HoverCard>
  )
  for (const slot of ["header", "heading", "title", "subtitle", "description", "meta", "footer"]) {
    expect(document.querySelector(`[data-slot="hover-card-${slot}"]`)).not.toBeNull()
  }
  expect(screen.getByRole("list")).toHaveAttribute("data-slot", "hover-card-meta")
  expect(screen.getAllByRole("listitem")).toHaveLength(2)
  expect(screen.getByText("Menna Hassan")).toHaveAttribute("dir", "auto")
})

it("keeps controlled open state and onOpenChange working", () => {
  const onOpenChange = vi.fn()
  const { rerender } = render(
    <HoverCard onOpenChange={onOpenChange} open={false}>
      <HoverCardTrigger>Delivery window</HoverCardTrigger>
      <HoverCardContent>Between 2:00 and 4:00 PM today.</HoverCardContent>
    </HoverCard>
  )

  const trigger = screen.getByText("Delivery window")
  act(() => {
    trigger.focus()
  })
  openAfterDelay()
  expect(onOpenChange).toHaveBeenLastCalledWith(true)
  expect(screen.queryByText("Between 2:00 and 4:00 PM today.")).not.toBeInTheDocument()
  expect(trigger).not.toHaveAttribute("aria-describedby")

  rerender(
    <HoverCard onOpenChange={onOpenChange} open>
      <HoverCardTrigger>Delivery window</HoverCardTrigger>
      <HoverCardContent>Between 2:00 and 4:00 PM today.</HoverCardContent>
    </HoverCard>
  )
  expect(screen.getByText("Between 2:00 and 4:00 PM today.")).toBeInTheDocument()
  expect(trigger).toHaveAttribute("aria-describedby")
})

// The card is placed against its trigger. A button that shrinks while it is pressed drags the card along.
it("keeps a button trigger at its size while it is pressed", () => {
  render(
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="secondary">Plan details</Button>
      </HoverCardTrigger>
      <HoverCardContent>Team plan</HoverCardContent>
    </HoverCard>
  )

  expect(screen.getByRole("button", { name: "Plan details" })).toHaveAttribute("data-press", "still")
})

it.each([
  { pointerType: "mouse", opens: false },
  { pointerType: "touch", opens: true },
])("focus that comes from a $pointerType press opens the card: $opens", ({ pointerType, opens }) => {
  render(
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="secondary">Plan details</Button>
      </HoverCardTrigger>
      <HoverCardContent>Team plan</HoverCardContent>
    </HoverCard>
  )

  const trigger = screen.getByRole("button", { name: "Plan details" })
  fireEvent.pointerDown(trigger, { pointerType })
  act(() => trigger.focus())
  fireEvent.pointerUp(trigger, { pointerType })
  openAfterDelay()

  expect(trigger).toHaveFocus()
  expect(screen.queryAllByText("Team plan")).toHaveLength(opens ? 1 : 0)
})

it("still opens from the keyboard after a click", () => {
  render(
    <HoverCard>
      <HoverCardTrigger>Plan details</HoverCardTrigger>
      <HoverCardContent>Team plan</HoverCardContent>
    </HoverCard>
  )

  const trigger = screen.getByText("Plan details")
  fireEvent.pointerDown(trigger, { pointerType: "mouse" })
  act(() => trigger.focus())
  fireEvent.pointerUp(document, { pointerType: "mouse" })
  act(() => trigger.blur())
  act(() => trigger.focus())
  openAfterDelay()

  expect(screen.getByText("Team plan")).toBeInTheDocument()
})
