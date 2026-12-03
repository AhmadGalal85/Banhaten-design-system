import { render, screen } from "@testing-library/react"
import { Info as InfoIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { describe, expect, it } from "vitest"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ContentDivider } from "@/components/ui/divider"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { EmptyState } from "@/components/ui/expanded/EmptyState"
import { Tabs } from "@/components/ui/tabs"

describe("overlays and navigation parts", () => {
  it("renders pill tabs", () => {
    render(<Tabs ariaLabel="Pills" items={["One", "Two"]} variant="pill" />)

    const list = screen.getByRole("tablist", { name: "Pills" })
    expect(list).toHaveAttribute("data-variant", "pill")
    expect(list.className).toContain("ds-tabs--pill")
  })

  it("renders the breadcrumb overflow as a dots chip with a hidden label", () => {
    render(
      <Breadcrumbs
        aria-label="Trail"
        items={[
          { label: "Home", href: "#" },
          { label: "A", href: "#" },
          { label: "B", href: "#" },
          { label: "C", href: "#" },
          { label: "Here" },
        ]}
        maxItems={3}
        overflowLabel="More pages"
      />
    )

    const overflow = document.querySelector('[data-slot="breadcrumbs-overflow"]')
    expect(overflow).toHaveTextContent("...")
    expect(overflow?.querySelector(".ds-breadcrumbs__label--hidden")).toHaveTextContent(
      "More pages"
    )
    expect(overflow?.querySelector("svg")).toBeNull()
  })

  it("renders a breadcrumb avatar in the leading slot", () => {
    render(
      <Breadcrumbs
        aria-label="Trail"
        items={[
          { label: "Sara", href: "#", avatar: <img alt="" src="data:," /> },
          { label: "Profile" },
        ]}
      />
    )

    const slot = document.querySelector(".ds-breadcrumbs__icon--avatar")
    expect(slot?.querySelector("img")).not.toBeNull()
    expect(screen.getByRole("link", { name: "Sara" })).toBeInTheDocument()
  })

  it("renders an accordion leading icon and badge", () => {
    render(
      <Accordion defaultValue="a" type="single" variant="boxed">
        <AccordionItem value="a">
          <AccordionTrigger badge={<span>New</span>} icon={<InfoIcon />}>
            Question
          </AccordionTrigger>
          <AccordionContent>Answer</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    const trigger = screen.getByRole("button", { name: /Question/ })
    expect(trigger.querySelector('[data-slot="accordion-trigger-icon"]')).toHaveAttribute(
      "aria-hidden",
      "true"
    )
    expect(trigger.querySelector('[data-slot="accordion-badge"]')).toHaveTextContent("New")
    expect(document.querySelector('[data-slot="accordion"]')).toHaveAttribute(
      "data-variant",
      "boxed"
    )
  })

  it("renders the empty-state illustration type", () => {
    render(
      <EmptyState
        illustration={<img alt="" src="data:," />}
        size="compact"
        title="No results found"
      />
    )

    expect(document.querySelector(".ds-empty-state--illustration")).not.toBeNull()
    expect(document.querySelector(".ds-empty-state__illustration img")).not.toBeNull()
    expect(document.querySelector(".ds-empty-state__icon-wrap")).toBeNull()
  })

  it("renders ContentDivider with decorative rules around its content", () => {
    render(<ContentDivider type="dotted">Or continue with</ContentDivider>)

    const root = document.querySelector('[data-slot="content-divider"]')
    expect(root).toHaveAttribute("data-type", "dotted")
    const rules = root?.querySelectorAll('[data-slot="content-divider-rule"]')
    expect(rules).toHaveLength(2)
    expect(rules?.[0]).toHaveAttribute("role", "presentation")
    expect(rules?.[0]).toHaveAttribute("data-type", "dotted")
    expect(screen.getByText("Or continue with")).toBeInTheDocument()
  })
})
