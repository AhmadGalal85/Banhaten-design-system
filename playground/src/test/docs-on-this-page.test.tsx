import { act, render, screen, waitFor } from "@testing-library/react"
import { expect, test } from "vitest"

import { DocsOnThisPage } from "../app/docs-on-this-page"
import type { PlaygroundPage } from "../app/navigation"

test("refreshes the table of contents when lazy page sections arrive or change", async () => {
  const shell = (page: PlaygroundPage) => <>
    <main data-docs-content="true" data-testid="content" />
    <DocsOnThisPage page={page} />
  </>
  const { rerender } = render(shell("chart-components"))
  const content = screen.getByTestId("content")

  // The lazy route is still loading when the initial scheduled read runs.
  await act(async () => {
    await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()))
  })
  expect(screen.queryByRole("navigation")).not.toBeInTheDocument()

  act(() => {
    content.innerHTML = '<section id="chart-components"><section id="chart-components-styles"><h2>Interactive styles and states</h2></section></section>'
  })
  expect(await screen.findByRole("link", { name: "Interactive styles and states" }))
    .toHaveAttribute("href", "#chart-components-styles")

  // A route change can precede the new page's DOM commit.
  rerender(shell("chart"))
  await act(async () => {
    await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()))
  })
  act(() => {
    content.innerHTML = '<section id="chart"><section id="chart-directory"><h2>Browse charts</h2></section></section>'
  })
  await waitFor(() => {
    expect(screen.getAllByRole("link")).toHaveLength(1)
    expect(screen.getByRole("link", { name: "Browse charts" })).toHaveAttribute("href", "#chart-directory")
    expect(screen.queryByRole("link", { name: "Interactive styles and states" })).not.toBeInTheDocument()
  })

  act(() => {
    content.querySelector("h2")!.firstChild!.nodeValue = "Chart directory"
    content.querySelector("#chart-directory")!.id = "chart-directory-updated"
  })
  expect(await screen.findByRole("link", { name: "Chart directory" }))
    .toHaveAttribute("href", "#chart-directory-updated")

  // Foundation pages can expose sections without a canonical page wrapper.
  rerender(shell("color-contrast"))
  act(() => {
    content.innerHTML = '<div><section id="contrast-summary"><h2>Contrast summary</h2></section></div>'
  })
  expect(await screen.findByRole("link", { name: "Contrast summary" }))
    .toHaveAttribute("href", "#contrast-summary")
})
