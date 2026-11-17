import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { templates } from "../app/templates/catalog"
import { TemplateDetailPage } from "../app/templates/template-detail"
import { TemplateDirectory } from "../app/templates/template-directory"

describe("template browsing experience", () => {
  it.each(["page", "flow", "widget"] as const)("shows only %s designs without gallery labels or opening links", (kind) => {
    const { container } = render(<TemplateDirectory kind={kind} />)

    expect(container.querySelectorAll(".bh-template-directory__grid")).toHaveLength(1)
    expect(container.querySelectorAll(`.bh-template-thumbnail[data-kind="${kind}"]`)).toHaveLength(
      templates.filter((template) => template.kind === kind).length
    )
    expect(screen.queryByRole("heading")).not.toBeInTheDocument()
    expect(screen.queryByRole("link")).not.toBeInTheDocument()
    expect(screen.queryByLabelText("Search templates")).not.toBeInTheDocument()
    expect(container.querySelector("[inert]")).not.toBeInTheDocument()
  })

  it("shows exactly one full template on a dedicated detail page", () => {
    const { container } = render(<TemplateDetailPage template={templates[0]} />)

    expect(screen.getByRole("heading", { name: "Centered sign in" })).toBeVisible()
    expect(container.querySelectorAll(".bh-template-canvas")).toHaveLength(1)
    expect(screen.getByRole("link", { name: /Split sign in/i })).toHaveAttribute(
      "href",
      "#templates-sign-in-split"
    )
    expect(screen.getByRole("link", { name: /All templates/i })).toHaveAttribute(
      "href",
      "#templates"
    )
  })

  it("uses the md (36px) design-system default for template fields", () => {
    for (const template of templates) {
      const { container, unmount } = render(
        <TemplateDetailPage template={template} />
      )
      const fields = container.querySelectorAll(
        '[data-slot="input-root"], [data-slot="input-otp-root"]'
      )

      for (const field of fields) {
        expect(field).toHaveAttribute("data-size", "md")
      }
      unmount()
    }
  })

  it("renders every dedicated template route without mounting neighboring designs", () => {
    for (const template of templates) {
      const { container, unmount } = render(
        <TemplateDetailPage template={template} />
      )
      const canvases = container.querySelectorAll(".bh-template-canvas")

      expect(canvases).toHaveLength(1)
      expect(canvases[0]).toHaveAttribute("data-layout", template.layout)
      unmount()
    }
  })
})
