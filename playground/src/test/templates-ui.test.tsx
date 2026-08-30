import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { templates } from "../app/templates/catalog"
import { TemplateDetailPage } from "../app/templates/template-detail"
import { TemplateDirectory } from "../app/templates/template-directory"

describe("template browsing experience", () => {
  it("keeps the catalog text-first instead of mounting sixty compressed previews", () => {
    const { container } = render(<TemplateDirectory />)
    const links = screen.getAllByRole("link", { name: /View template/i })

    expect(links).toHaveLength(60)
    expect(links[0]).toHaveAttribute("href", "#templates-sign-in-centered")
    expect(container.querySelectorAll(".bh-template-canvas")).toHaveLength(0)
    expect(screen.getByRole("heading", { name: "Authentication" })).toBeVisible()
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

  it("uses the large design-system default for template fields", () => {
    const directory = render(<TemplateDirectory />)
    const directoryControls = directory.container.querySelectorAll(
      '[data-slot="input-root"], [data-slot="select-root"]'
    )

    expect(directoryControls.length).toBeGreaterThan(0)
    for (const control of directoryControls) {
      expect(control).toHaveAttribute("data-size", "lg")
    }
    directory.unmount()

    for (const template of templates) {
      const { container, unmount } = render(
        <TemplateDetailPage template={template} />
      )
      const fields = container.querySelectorAll(
        '[data-slot="input-root"], [data-slot="input-otp-root"]'
      )

      for (const field of fields) {
        expect(field).toHaveAttribute("data-size", "lg")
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
