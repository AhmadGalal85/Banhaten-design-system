import { describe, expect, it } from "vitest"

import {
  getTemplateCountByCategory,
  templateCategories,
  templates,
} from "../app/templates/catalog"
import {
  getTemplateHref,
  getTemplateIdFromHash,
} from "../app/templates/template-route"

describe("template catalog", () => {
  it("ships at least fifty distinct compositions", () => {
    expect(templates).toHaveLength(77)
    expect(new Set(templates.map((template) => template.id)).size).toBe(77)
    expect(new Set(templates.map((template) => template.title)).size).toBe(77)
    expect(
      new Set(
        templates.map(
          (template) => `${template.layout}:${template.variant}`
        )
      ).size
    ).toBe(77)
  })

  it("includes every category and an expanded widget collection", () => {
    expect(templateCategories).toHaveLength(10)

    for (const category of templateCategories) {
      expect(getTemplateCountByCategory(category)).toBe(category === "Widgets" ? 23 : 6)
    }
  })

  it("covers pages, flows, and widgets", () => {
    expect(new Set(templates.map((template) => template.kind))).toEqual(
      new Set(["flow", "page", "widget"])
    )
  })

  it("documents the Banhaten parts used by every template", () => {
    for (const template of templates) {
      expect(template.components.length).toBeGreaterThan(0)
      expect(template.references.length).toBeGreaterThan(0)
      expect(template.items.length).toBeGreaterThanOrEqual(3)
    }
  })

  it("keeps catalog IDs URL- and code-safe", () => {
    for (const template of templates) {
      expect(template.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
  })

  it("gives every template a dedicated hash route", () => {
    for (const template of templates) {
      const href = getTemplateHref(template.id)

      expect(href).toBe(`#templates-${template.id}`)
      expect(getTemplateIdFromHash(href)).toBe(template.id)
    }

    expect(getTemplateIdFromHash("#templates")).toBeNull()
    expect(getTemplateIdFromHash("#overview")).toBeNull()
  })
})
