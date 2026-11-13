import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { getPageFromHash } from "../app/navigation"
import { staticPageDefinitions } from "../app/page-definitions"
import { TestLabV2Page } from "../app/test-lab-v2"

describe("Test Lab V2", () => {
  it("registers the lab and sends old Test Lab Old links to it", () => {
    expect(
      staticPageDefinitions.find((page) => page.id === "test-lab-v2")
    ).toMatchObject({
      href: "#test-lab-v2",
      label: "Test Lab",
      layout: { fullCanvas: true, mainPadding: "none" },
    })
    expect(
      staticPageDefinitions.find((page) => (page.id as string) === "theme-test")
    ).toBeUndefined()
    for (const hash of ["#theme-test", "#themetest", "#test-lab-old"]) {
      expect(getPageFromHash(hash)).toBe("test-lab-v2")
    }
  })

  it("moves through navigator, inspector, comparison, and old views", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {})

    render(<TestLabV2Page />)

    expect(
      screen.getByRole("heading", { name: "Scenario navigator" })
    ).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Run visual sweep" })).toBeEnabled()

    fireEvent.click(
      screen.getByRole("button", { name: /Inspect Payout threshold/i })
    )
    expect(screen.getByText("Inspector")).toBeInTheDocument()
    expect(
      screen.getByRole("button", {
        name: "Inspect Payout threshold in Error state",
      })
    ).toBeInTheDocument()
    const appearanceSection = screen
      .getByRole("heading", { name: "Appearance" })
      .closest("section")
    if (!appearanceSection) {
      throw new Error("Inspector appearance section is missing")
    }

    const appearance = within(appearanceSection)
    expect(appearance.getAllByRole("combobox")).toHaveLength(5)
    for (const name of [
      "Inspector theme",
      "Inspector density",
      "Inspector radius",
      "Inspector visual state",
      "Inspector locale",
    ]) {
      expect(appearance.getByRole("combobox", { name })).toBeInTheDocument()
    }

    fireEvent.click(screen.getByRole("button", { name: /3 · Compare/i }))
    expect(
      screen.getByRole("heading", { name: "State comparison board" })
    ).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Run suite" })).toBeEnabled()

    fireEvent.click(screen.getByRole("button", { name: /Old:/i }))
    expect(
      screen.getByRole("heading", { name: "Theme Test" })
    ).toBeInTheDocument()

    expect(errorSpy).not.toHaveBeenCalled()
    errorSpy.mockRestore()
  })
})
