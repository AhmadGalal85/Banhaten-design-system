import { fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import OneMoreTestPage, { accounts, fitMeter, navItems, threads } from "../one-more-test/OneMoreTestPage"
import { resetAccountsState } from "../one-more-test/accounts/store"
import { parseRoute, routeHash } from "../one-more-test/route"

// Every stylesheet of the page, whatever folder it sits in.
const stylesheets = import.meta.glob("../one-more-test/**/*.css", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>

afterEach(() => {
  resetAccountsState()
  localStorage.removeItem("omt-theme")
  document.documentElement.classList.remove("dark")
  window.location.hash = ""
})

it("lays out the Accounts screen: sidebar, header, filters and the accounts table", () => {
  window.location.hash = "#one-more-test"
  render(<OneMoreTestPage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Accounts")
  const sidebar = screen.getByRole("complementary", { name: "Workspace" })
  for (const item of navItems) expect(within(sidebar).getByText(item.label)).toBeInTheDocument()
  for (const thread of threads) expect(within(sidebar).getByText(thread.title)).toBeInTheDocument()
  expect(within(sidebar).getByRole("link", { current: "page" })).toHaveTextContent("Accounts")
  expect(within(screen.getByRole("toolbar", { name: "Filters" })).getAllByRole("button").length).toBeGreaterThanOrEqual(6)

  const table = screen.getByRole("table", { name: "Accounts" })
  expect(within(table).getAllByRole("rowheader").map((cell) => cell.textContent)).toEqual(
    accounts.map((account) => account.name),
  )
})

it("keeps every screen and panel in the hash", () => {
  expect(parseRoute("#one-more-test")).toMatchObject({ view: "accounts", nav: "accounts", copilot: null, account: null })
  expect(parseRoute("#one-more-test/tables")).toMatchObject({ view: "accounts", nav: "tables" })
  expect(parseRoute("#one-more-test/insights?copilot=arc-score")).toMatchObject({ view: "insights", copilot: "arc-score" })
  expect(parseRoute("#one-more-test/settings/members")).toMatchObject({ view: "settings", settingsTab: "members" })
  expect(parseRoute("#one-more-test/settings/nope")).toMatchObject({ settingsTab: "general" })
  for (const hash of ["#one-more-test", "#one-more-test/apps?account=figma", "#one-more-test/settings/billing"])
    expect(routeHash(parseRoute(hash))).toBe(hash)
})

it("fills eleven fit segments by score and colours them by band", () => {
  expect(fitMeter(99)).toEqual({ filled: 11, band: "high" })
  expect(fitMeter(92)).toEqual({ filled: 10, band: "high" })
  expect(fitMeter(86)).toEqual({ filled: 9, band: "mid" })
  expect(fitMeter(70)).toEqual({ filled: 8, band: "mid" })
  expect(fitMeter(47)).toEqual({ filled: 5, band: "low" })
})

it("switches to dark mode from the sidebar and remembers it", () => {
  render(<OneMoreTestPage />)
  fireEvent.click(screen.getByRole("button", { name: "Use dark mode" }))
  expect(document.documentElement).toHaveClass("dark")
  expect(localStorage.getItem("omt-theme")).toBe("dark")
  fireEvent.click(screen.getByRole("button", { name: "Use light mode" }))
  expect(document.documentElement).not.toHaveClass("dark")
})

const rowNames = () =>
  within(screen.getByRole("table", { name: "Accounts" }))
    .getAllByRole("rowheader")
    .map((cell) => cell.textContent)

it("filters, sorts and resets the accounts like the reference", () => {
  window.location.hash = "#one-more-test"
  render(<OneMoreTestPage />)
  const filters = screen.getByRole("toolbar", { name: "Filters" })

  fireEvent.click(within(filters).getByRole("button", { name: /Owner/ }))
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: /Maja Ostrowska/ }))
  expect(rowNames()).toEqual(["Cursor", "Framer", "Raycast"])
  expect(screen.getByText("3 of 12 accounts · sorted by fit score")).toBeInTheDocument()

  fireEvent.click(within(filters).getByRole("button", { name: /Reset/ }))
  expect(rowNames()).toHaveLength(12)

  fireEvent.click(within(filters).getByRole("button", { name: /Sort by/ }))
  fireEvent.click(screen.getByRole("menuitemradio", { name: "ARR" }))
  expect(rowNames().slice(0, 3)).toEqual(["Perplexity", "Figma", "Cursor"])

  fireEvent.click(within(filters).getByRole("button", { name: /^Fit/ }))
  fireEvent.click(screen.getByRole("menuitemradio", { name: /Low/ }))
  fireEvent.click(within(filters).getByRole("button", { name: /^ARR/ }))
  fireEvent.click(screen.getByRole("menuitemradio", { name: /Over \$100k/ }))
  expect(screen.getByText("No accounts match these filters")).toBeInTheDocument()
})

it("switches to the board, adds an account and undoes it", () => {
  window.location.hash = "#one-more-test"
  render(<OneMoreTestPage />)
  fireEvent.click(screen.getByRole("button", { name: "Board" }))
  expect(within(screen.getByRole("list", { name: "Accounts by stage" })).getAllByRole("listitem")).toHaveLength(5)
  fireEvent.click(screen.getByRole("button", { name: "Table" }))

  fireEvent.click(screen.getByRole("button", { name: "New account" }))
  const input = screen.getByRole("textbox", { name: "Company name or domain" })
  fireEvent.change(input, { target: { value: "stripe.com" } })
  fireEvent.keyDown(input, { key: "Enter" })
  expect(rowNames()[0]).toBe("Stripe")
  expect(screen.getByText("7 new")).toBeInTheDocument()
  fireEvent.click(within(screen.getByRole("status")).getByRole("button", { name: "Undo" }))
  expect(rowNames()).not.toContain("Stripe")
})

it("filters with AI from the command palette", () => {
  window.location.hash = "#one-more-test"
  render(<OneMoreTestPage />)
  fireEvent.keyDown(document, { key: "k", ctrlKey: true })
  const palette = screen.getByRole("dialog", { name: "Search" })
  const input = within(palette).getByRole("combobox")
  fireEvent.keyDown(input, { key: "Enter" })
  expect(within(palette).getByText("3 of 12 accounts")).toBeInTheDocument()
  fireEvent.keyDown(input, { key: "Enter" })
  expect(screen.queryByRole("dialog", { name: "Search" })).not.toBeInTheDocument()
  expect(rowNames()).toEqual(["Cursor", "Linear", "Supabase"])
})

it("passes a question to Copilot through the hash", () => {
  expect(parseRoute("#one-more-test?copilot=new&ask=Hi")).toMatchObject({ copilot: "new", ask: "Hi" })
  expect(routeHash(parseRoute("#one-more-test?copilot=new&ask=Hi"))).toBe("#one-more-test?copilot=new&ask=Hi")
  // The open app survives other navigation on the Apps screen, and only there.
  expect(routeHash({ ...parseRoute("#one-more-test/apps?app=slack"), copilot: "new" })).toBe(
    "#one-more-test/apps?copilot=new&app=slack",
  )
  expect(routeHash({ ...parseRoute("#one-more-test/apps?app=slack"), view: "accounts", nav: "accounts" })).toBe(
    "#one-more-test",
  )
})

it("styles only with Banhaten tokens", () => {
  const files = Object.entries(stylesheets)
  expect(files.length).toBeGreaterThan(1)
  for (const [file, css] of files) {
    // No raw colours: every colour comes from a token.
    expect(css, file).not.toMatch(/#[0-9a-f]{3,8}\b/i)
    expect(css, file).not.toMatch(/\brgba?\(/)
    // Every length is a token. The one exception is a breakpoint, because
    // media queries cannot read custom properties (1023 is --bh-breakpoint-lg-1024 − 1).
    const outsideMedia = css.replace(/@media[^{]*/g, "")
    const lengths = [...outsideMedia.matchAll(/(?<![\w-])(\d+(?:\.\d+)?)px\b/g)].map((match) => match[0])
    expect(lengths, file).toEqual([])
    expect(css, file).not.toContain("!important")
  }
})
