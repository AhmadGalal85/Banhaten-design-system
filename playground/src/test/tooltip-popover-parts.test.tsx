import { render } from "@testing-library/react"
import { expect, test } from "vitest"

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverHeading,
  PopoverIcon,
  PopoverTitle,
} from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"

function renderTooltip(content: React.ReactElement) {
  return render(
    <TooltipProvider delayDuration={0}>
      <Tooltip open>{content}</Tooltip>
    </TooltipProvider>
  )
}

test("small tooltip text wraps at the small max width", () => {
  renderTooltip(
    <TooltipContent forceMount showShortcut={false}>
      Texts go out from your business number, so every reply lands in the shared inbox.
    </TooltipContent>
  )

  const content = document.querySelector('[data-slot="tooltip-content"]')
  const label = document.querySelector('[data-slot="tooltip-label"]')
  expect(content?.className).toContain("max-w-[var(--bh-tooltip-sm-max-width)]")
  expect(label?.className).toContain("whitespace-normal")
  expect(label?.className).not.toContain("whitespace-nowrap")
})

test("large tooltip renders a decorative icon before the text", () => {
  renderTooltip(
    <TooltipContent
      forceMount
      icon={<svg data-testid="lock" />}
      showCloseButton={false}
      size="lg"
      supportText="Ask Laila for access to download this report."
    >
      Only admins can export
    </TooltipContent>
  )

  const icon = document.querySelector('[data-slot="tooltip-icon"]')
  expect(icon).toHaveAttribute("aria-hidden", "true")
  expect(icon?.nextElementSibling).toHaveAttribute("data-slot", "tooltip-text")
  expect(icon?.querySelector('[data-testid="lock"]')).not.toBeNull()
})

test("large tooltip without an icon renders no icon slot", () => {
  renderTooltip(
    <TooltipContent forceMount size="lg">
      Only admins can export
    </TooltipContent>
  )

  expect(document.querySelector('[data-slot="tooltip-icon"]')).toBeNull()
})

test("popover arrow is a decorative shape with no stroked svg", () => {
  render(
    <Popover open>
      <PopoverContent forceMount>
        <PopoverTitle>Pickup point</PopoverTitle>
      </PopoverContent>
    </Popover>
  )

  const arrow = document.querySelector('[data-slot="popover-arrow"]')
  expect(arrow?.tagName).toBe("SPAN")
  expect(arrow).toHaveAttribute("aria-hidden", "true")
  expect(arrow).not.toHaveAttribute("viewBox")
  expect(arrow?.querySelector("svg, polygon")).toBeNull()
})

test("popover content portals into a given container", () => {
  const container = document.createElement("div")
  document.body.append(container)
  render(
    <Popover open>
      <PopoverContent container={container} forceMount>
        <PopoverTitle>Pickup point</PopoverTitle>
      </PopoverContent>
    </Popover>
  )

  expect(container.querySelector('[data-slot="popover-content"]')).not.toBeNull()
  container.remove()
})

test("popover icon sits beside a heading that holds title and description", () => {
  render(
    <Popover open>
      <PopoverContent forceMount>
        <PopoverHeader>
          <PopoverIcon>
            <svg data-testid="warning" />
          </PopoverIcon>
          <PopoverHeading>
            <PopoverTitle>Calls are recorded</PopoverTitle>
            <PopoverDescription>The transcript is saved to the job.</PopoverDescription>
          </PopoverHeading>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )

  const icon = document.querySelector('[data-slot="popover-icon"]')
  const heading = document.querySelector('[data-slot="popover-heading"]')
  expect(icon).toHaveAttribute("aria-hidden", "true")
  expect(icon?.nextElementSibling).toBe(heading)
  expect(heading?.querySelector('[data-slot="popover-title"]')).toHaveTextContent(
    "Calls are recorded"
  )
})
