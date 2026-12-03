import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"

// The optional label icon (Figma Attributes Item base 1.2 "Leading icon?"): 16px, content/muted, 6px before the text.
describe("Attribute label icon", () => {
  it("renders a decorative 16px muted icon before the label text", () => {
    const { container } = render(
      <AttributeList>
        <AttributeItem icon={<svg data-testid="icon" />} label="Created">
          2mo ago
        </AttributeItem>
      </AttributeList>
    )

    const label = container.querySelector('[data-slot="attribute-label"]') as HTMLElement
    expect(label.className).toContain("gap-[var(--bh-space-sm-6)]")

    const icon = label.querySelector('[data-slot="attribute-label-icon"]') as HTMLElement
    expect(icon).not.toBeNull()
    expect(icon.getAttribute("aria-hidden")).toBe("true")
    expect(icon.className).toContain("text-[var(--bh-content-muted)]")
    expect(icon.className).toContain("[&_svg]:size-[var(--bh-space-3xl-16)]")
    expect(icon.nextElementSibling?.getAttribute("data-slot")).toBe("attribute-label-text")
    expect(screen.getByTestId("icon")).toBeTruthy()
  })

  it("leaves the label alone without an icon", () => {
    const { container } = render(
      <AttributeList>
        <AttributeItem label="Plan">Enterprise</AttributeItem>
      </AttributeList>
    )
    expect(container.querySelector('[data-slot="attribute-label-icon"]')).toBeNull()
  })
})
