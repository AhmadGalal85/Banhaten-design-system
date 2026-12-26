/// <reference types="vite/client" />

import { describe, expect, it } from "vitest"

import tokensCss from "../../../registry/styles/globals.css?raw"

/** The rules in docs/design-system/motion.md, checked against every component source file. */
const sources = Object.entries(
  import.meta.glob<string>("../../../registry/components/**/*.{ts,tsx,css}", {
    eager: true,
    import: "default",
    query: "?raw",
  })
).map(([path, source]) => ({ file: path.split("/registry/components/")[1], source }))

const movement = /\b(transform|translate|scale|rotate|width|height|top|left|right|bottom|inset|margin|padding|gap|grid-template-rows|clip-path)\b/

/** Every transition list in a file: Tailwind `transition-[…]` with its class string, and CSS `transition` rules. */
function transitions({ file, source }: (typeof sources)[number]) {
  if (!file.endsWith(".css")) {
    return [...source.matchAll(/["'`][^"'`\n]*\btransition-(?:\[([^\]]+)\]|transform\b)[^"'`\n]*["'`]/g)].flatMap(([line]) =>
      [...line.matchAll(/transition-(?:\[([^\]]+)\]|(transform)\b)/g)].map((match) => ({
        file,
        line,
        properties: match[1] ?? match[2],
      }))
    )
  }
  return [...source.matchAll(/(?:^|[\s;{])transition(?:-property)?:\s*([^;]+);/g)].map(([line, value]) => ({
    file,
    line,
    properties: value,
  }))
}

const all = sources.flatMap(transitions)

describe("motion contract", () => {
  it("reads the component sources", () => {
    expect(sources.length).toBeGreaterThan(100)
    expect(all.length).toBeGreaterThan(60)
  })

  it("names what it animates", () => {
    const broad = sources
      .filter(({ source }) => /\btransition-(all|colors|shadow)\b|transition(-property)?:\s*all\b/.test(source))
      .map(({ file }) => file)
    expect(broad).toEqual([])
  })

  it("shows focus rings at once", () => {
    // These draw a state with the same properties a focus ring uses: a selected dot, an outline that turns off when
    // checked, a hover line, a drag-over edge. Their focus halo is on another layer or switches the fade off.
    const drawsState = new Set([
      "checkbox.tsx",
      "expanded/fileUpload.css",
      "radio-card.tsx",
      "radio-group.tsx",
      "select.tsx",
      "slider.tsx",
      "tabs.css",
    ])
    const fades = all
      .filter(({ properties }) => /box-shadow|outline|border-color|\bborder\b(?!-)/.test(properties))
      .map(({ file }) => file)
      .filter((file) => !drawsState.has(file))
    expect([...new Set(fades)]).toEqual([])
  })

  it("moves on a curve that settles, never on the plain ease", () => {
    const plain = all.flatMap(({ file, line, properties }) => {
      if (file.endsWith(".css")) {
        return properties
          .split(/,(?![^(]*\))/)
          .filter((part) => movement.test(part.trim().split(/\s/)[0]) && /easing-standard|\bease\b/.test(part))
          .map((part) => `${file}: ${part.trim()}`)
      }
      return movement.test(properties) && !/ease-\[var\(/.test(line) ? [`${file}: ${properties}`] : []
    })
    expect(plain).toEqual([])
  })

  it("keeps hover off touch screens", () => {
    // Tailwind's hover: variant is already gated; hand-written rules have to do it themselves.
    const open = sources
      .filter(({ file }) => file.endsWith(".css"))
      .flatMap(({ file, source }) => {
        const css = source.replace(/\/\*[\s\S]*?\*\//g, "")
        const gated: boolean[] = []
        const found: string[] = []
        let start = 0
        for (let index = 0; index < css.length; index++) {
          if (css[index] === "{") {
            const selector = css.slice(start, index).trim()
            const inside = gated.at(-1) || /\(hover:\s*hover\)/.test(selector)
            if (/:hover/.test(selector) && !inside) found.push(`${file}: ${selector.replace(/\s+/g, " ")}`)
            gated.push(Boolean(inside))
            start = index + 1
          } else if (css[index] === "}") {
            gated.pop()
            start = index + 1
          } else if (css[index] === ";") start = index + 1
        }
        return found
      })
    expect(open).toEqual([])
  })

  it("leaves faster than it arrives", () => {
    const token = (name: string): number => {
      const value = tokensCss.match(new RegExp(`--bh-duration-${name}:\\s*([^;]+);`))?.[1] ?? ""
      const alias = value.match(/var\(--bh-duration-([a-z]+)\)/)?.[1]
      return alias ? token(alias) : Number.parseFloat(value)
    }
    expect([token("press"), token("hover"), token("fast"), token("default"), token("moderate"), token("slow")]).toEqual([
      80, 120, 150, 200, 250, 350,
    ])
    for (const surface of ["popup", "dialog", "tooltip", "backdrop", "slideout"]) {
      const timing = (state: string) => {
        const rule = new RegExp(`\\.bh-${surface}-motion[^{}]*\\[data-state="[a-z-]*${state}"\\][^{}]*\\{[^}]*?--bh-duration-([a-z]+)`)
        return token(tokensCss.match(rule)?.[1] ?? "")
      }
      expect(timing("closed"), surface).toBeLessThan(timing("open"))
    }
  })
})
