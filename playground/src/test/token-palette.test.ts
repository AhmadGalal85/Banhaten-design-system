import { expect, it } from "vitest"

import globals from "../../../registry/styles/globals.css?raw"

const firstRule = globals.slice(globals.indexOf(":root"), globals.indexOf("}"))
const paletteStep = /--bh-(?:red|rose|violet|purple|fuchsia|blue|sky|aqua|green|amber|orange|golden|lime|cyan)-(?:\d+|alpha\d+):/g

it("declares every palette step for every theme and color mode", () => {
  // The first rule applies to :root, every [data-theme] and .dark, so a step
  // declared there exists everywhere. Before, --bh-violet-400 was set only in
  // the themes that aliased it and was empty in the default gray theme.
  const everywhere = new Set(firstRule.match(paletteStep))
  const anywhere = new Set(globals.match(paletteStep))
  expect([...anywhere].filter((step) => !everywhere.has(step))).toEqual([])
  for (const step of ["--bh-violet-400:", "--bh-rose-300:", "--bh-sky-400:"]) expect(everywhere).toContain(step)
  expect(firstRule).toContain('.dark [data-theme="blue"]')
})

it("names the sky accent like the other accents", () => {
  expect(globals).toContain("--bh-bg-accent-sky-default: var(--bh-sky-500);")
  // Deprecated alias, kept for at least one minor release.
  expect(globals).toContain("--bh-bg-accent-sky-base: var(--bh-sky-500);")
})
