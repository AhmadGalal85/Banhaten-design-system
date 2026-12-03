import { expect, it } from "vitest"

import { examples, getExample, getPair } from "@/app/examples/catalog"
import { exampleCategories, exampleSeeds } from "@/app/examples/categories"
import { getPageFromHash } from "@/app/navigation"

type ScreenModule = {
  Screen?: unknown
  meta?: { summary?: string; components?: string[] }
}

const screenModules = import.meta.glob<ScreenModule>("../app/examples/screens/*/*.tsx", {
  eager: true,
})

it("has a screen file for every Figma example", () => {
  const missing = exampleSeeds.filter((seed) => !examples.includes(seed)).map((seed) => seed.id)

  expect(missing).toEqual([])
  expect(examples).toHaveLength(exampleSeeds.length)
})

it("keeps example ids unique and every category and section in use", () => {
  const ids = exampleSeeds.map((seed) => seed.id)
  expect(new Set(ids).size).toBe(ids.length)

  for (const category of exampleCategories) {
    for (const section of category.sections) {
      expect(
        exampleSeeds.some((seed) => seed.category === category.id && seed.section === section),
        `${category.id} › ${section}`
      ).toBe(true)
    }
  }
})

it("exports a Screen with a summary and its components from every screen file", () => {
  for (const [path, module] of Object.entries(screenModules)) {
    const id = path.split("/").pop()!.replace(/\.tsx$/, "")
    expect(exampleSeeds.some((seed) => seed.id === id), `${path} is not in the catalog`).toBe(true)
    expect(typeof module.Screen, path).toBe("function")
    expect(module.meta?.summary?.length ?? 0, `${path} summary`).toBeGreaterThan(10)
    expect(module.meta?.components?.length ?? 0, `${path} components`).toBeGreaterThan(0)
  }
})

it("pairs each kept original with the variation listed before it", () => {
  for (const seed of exampleSeeds.filter((example) => example.kind === "original")) {
    const pair = getPair(seed)
    expect(pair?.kind, seed.id).not.toBe("original")
    expect(pair && getPair(pair)?.id).toBe(seed.id)
  }
})

it("routes every examples link to the one Examples page", () => {
  expect(getPageFromHash("#examples")).toBe("examples")
  expect(getPageFromHash("#examples-dashboards")).toBe("examples")
  expect(getPageFromHash("#examples-mobile")).toBe("examples")
  expect(getPageFromHash("#examples-dashboards-clinic-dashboard")).toBe("examples")
  expect(getPageFromHash("#examples-elements-team-goals")).toBe("examples")
  expect(getPageFromHash("#examples-cards")).toBe("examples")
  expect(getExample("dashboards", "clinic-dashboard")?.figma.node).toBe("7836:46624")
})
