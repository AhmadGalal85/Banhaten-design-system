import { renderHook } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import { contrast, defaultTune, onColor, readTune, themeTokens, useBoardTheme, writeTune } from "../../showcase/board-theme"
import type { Appearance } from "../app/appearance"

const settings = { theme: "light" } as Appearance
const shadow = () => document.documentElement.style.getPropertyValue("--elevation-03-shadow")

afterEach(() => {
  document.head.querySelector("[data-test-tokens]")?.remove()
  window.history.replaceState(null, "", "/")
})

it("changes no token until something is tuned", () => {
  expect(themeTokens(defaultTune)).toEqual({})
})

it("keeps the look in the address", () => {
  const tune = { ...defaultTune, primary: "#0F766E", corner: 12, shadow: 140 }
  writeTune(tune)
  expect(readTune(window.location.search)).toEqual(tune)
  expect(readTune("?primary=nope&corner=lots&shadow=99999").primary).toBe("")
})

it.each(["#FACC15", "#000000", "#0F766E", "#FFFFFF"])("keeps text readable on %s", (color) => {
  expect(contrast(onColor(color), color)).toBeGreaterThanOrEqual(4.5)
})

it("scales the theme's own shadows each time, and cleans up after itself", () => {
  const style = document.createElement("style")
  style.dataset.testTokens = ""
  style.textContent = ":root { --elevation-03-shadow: 0px 2px 2px 0px rgb(0 0 0 / 0.1); }"
  document.head.append(style)

  const [strong, medium] = [200, 150].map((amount) => ({ ...defaultTune, shadow: amount }))
  const { rerender, unmount } = renderHook((tune) => useBoardTheme(settings, tune), { initialProps: strong })
  const first = shadow()
  expect(first).toContain("0.2")
  rerender(medium)
  rerender(strong)
  expect(shadow()).toBe(first)
  unmount()
  expect(shadow()).toBe("")
})
