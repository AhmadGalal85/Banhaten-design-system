import type * as React from "react"

import { exampleSeeds } from "./categories"
import type { ExampleCategoryId, ExampleMeta } from "./types"

/** What a screen file exports: the screen and its own notes. */
export type ExampleModule = {
  Screen: React.ComponentType<{ language?: "en" | "ar" }>
  meta?: Pick<Partial<ExampleMeta>, "components" | "summary">
}

const screenModules = import.meta.glob<ExampleModule>("./screens/*/*.tsx")
export const starterIds = ["sign-up", "ticket-results"]

export type ExampleSource = {
  source: string
  components: string[]
  packages: string[]
  unreleased: string[]
  assetCount: number
}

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

export async function loadExampleSource(meta: ExampleMeta): Promise<ExampleSource> {
  const url = `${import.meta.env.BASE_URL}examples-source/${meta.category}/${meta.id}.json`
  const response = await fetch(url)
  if (!response.ok) throw new Error("Screen source unavailable")
  return response.json()
}

/** Examples whose screen file exists, in catalog order. */
export const examples: ExampleMeta[] = exampleSeeds.filter(hasExampleScreen)

export function getExamples(category: ExampleCategoryId) {
  return examples.filter((example) => example.category === category)
}

export function getExample(category: ExampleCategoryId, id: string) {
  // Keep both former starter links working in the gallery and standalone view.
  const screenId = id === "clinic-patient-sign-in" || id === "sign-in" ? "sign-up" : id
  return examples.find((example) => example.category === category && example.id === screenId)
}

/** The kept original's newer variation sits right before it in the catalog. */
export function getPair(meta: ExampleMeta) {
  const list = exampleSeeds.filter((example) => example.category === meta.category)
  const index = list.findIndex((example) => example.id === meta.id)
  if (meta.kind === "original") return list[index - 1]
  const next = list[index + 1]
  return next?.kind === "original" ? next : undefined
}
