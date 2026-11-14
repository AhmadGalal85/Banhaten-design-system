import { describe, expect, it } from "vitest"

import registry from "../../../registry/index.json"
import { collectAgentDocs, componentDocPath } from "../../scripts/agent-docs.mjs"

describe("agent docs", () => {
  const files = collectAgentDocs()
  const llms = files.get("/llms.txt") ?? ""

  it("lists every registry component in llms.txt, linked to its markdown page", () => {
    for (const componentId of Object.keys(registry.components)) {
      const url = componentDocPath(componentId)
      expect(llms, `${componentId} is missing from llms.txt`).toContain(`](${url})`)
      expect(files.get(url), `${url} is not served`).toMatch(/^# /)
    }
  })

  it("only links to pages it serves", () => {
    const links = [...llms.matchAll(/\]\((\/[^)]+)\)/g)].map((match) => match[1])
    expect(links.length).toBeGreaterThan(80)
    for (const link of links) {
      expect(files.has(link), `llms.txt links to ${link}, which is not served`).toBe(true)
    }
  })

  it("follows the llms.txt shape: a title, a summary, then sections", () => {
    expect(llms).toMatch(/^# Banhaten design system\n\n> .+\n/)
    expect(llms).toContain("\n## Guides\n")
    expect(llms).toContain("\n## Components\n")
    expect(llms).toContain("\n## Optional\n")
    expect(llms).toContain("npx banhaten mcp")
  })

  it("puts every component page in llms-full.txt", () => {
    const full = files.get("/llms-full.txt") ?? ""
    for (const componentId of Object.keys(registry.components)) {
      expect(full).toContain(`<!-- source: ${componentDocPath(componentId)} -->`)
    }
  })

  it("keeps the changelog link from component pages working", () => {
    expect(files.get("/CHANGELOG.md")).toMatch(/^# Changelog/)
    expect(files.get(componentDocPath("button"))).toContain("](../../../CHANGELOG.md)")
  })
})
