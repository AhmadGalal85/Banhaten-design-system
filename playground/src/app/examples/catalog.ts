import type * as React from "react"

import { exampleSeeds } from "./categories"
import type { ExampleCategoryId, ExampleMeta } from "./types"

/** What a screen file exports: the screen and its own notes. */
export type ExampleModule = {
  Screen: React.ComponentType
  meta?: Pick<Partial<ExampleMeta>, "components" | "summary">
}

const screenModules = import.meta.glob<ExampleModule>("./screens/*/*.tsx")
const sourceModules = import.meta.glob<string>("./screens/*/*.tsx", {
  import: "default",
  query: "?raw",
})

function screenPath(meta: ExampleMeta) {
  return `./screens/${meta.category}/${meta.id}.tsx`
}

export function hasExampleScreen(meta: ExampleMeta) {
  return screenPath(meta) in screenModules
}

const moduleCache = new Map<string, Promise<ExampleModule>>()

export function loadExampleScreen(meta: ExampleMeta) {
  const path = screenPath(meta)
  const load = screenModules[path]
  if (!load) return undefined

  let pending = moduleCache.get(path)
  if (!pending) {
    pending = load()
    moduleCache.set(path, pending)
  }
  return pending
}

export function loadExampleSource(meta: ExampleMeta) {
  return sourceModules[screenPath(meta)]?.()
}

/** Examples whose screen file exists, in catalog order. */
export const examples: ExampleMeta[] = exampleSeeds.filter(hasExampleScreen)

export function getExamples(category: ExampleCategoryId) {
  return examples.filter((example) => example.category === category)
}

export function getExample(category: ExampleCategoryId, id: string) {
  return examples.find((example) => example.category === category && example.id === id)
}

/** The kept original's newer variation sits right before it in the catalog. */
export function getPair(meta: ExampleMeta) {
  const list = exampleSeeds.filter((example) => example.category === meta.category)
  const index = list.findIndex((example) => example.id === meta.id)
  if (meta.kind === "original") return list[index - 1]
  const next = list[index + 1]
  return next?.kind === "original" ? next : undefined
}
