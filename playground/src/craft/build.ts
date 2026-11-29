/** Pure helpers for the build stories: typed code, code tinting and the facts read off the live parts. */

export type Verdict = { ok: boolean; label: string }

/** One line of a step's CSS. A fresh line is new at this step and gets typed in. */
export type CodeLine = { text: string; fresh?: boolean }

/** How many characters a step has to type before its change applies. */
export function freshLength(code: CodeLine[]) {
  return code.reduce((sum, line) => sum + (line.fresh ? line.text.length : 0), 0)
}

/** A step's code with its fresh lines filled in order, up to the characters typed so far. */
export function typedLines(code: CodeLine[], typed: number) {
  let left = typed
  return code.map((line) => {
    if (!line.fresh) return { text: line.text, fresh: false, typing: false }
    const typing = left >= 0 && left < line.text.length
    const text = line.text.slice(0, Math.max(0, left))
    left -= line.text.length
    return { text, fresh: true, typing }
  })
}

export type Tinted = { text: string; kind: "plain" | "comment" | "variable" | "number" | "property" }

const tintPattern = /(\/\*.*?(?:\*\/|$))|(--[\w-]+)|((?<![\w-])-?\d*\.?\d+(?:px|%|deg)?)|([a-z-]+(?=\s*:))/g
const tintKinds = ["comment", "variable", "number", "property"] as const

/** Splits a line of CSS into tinted runs. Enough for short declarations, not a parser. */
export function tint(line: string): Tinted[] {
  const runs: Tinted[] = []
  let last = 0
  for (const match of line.matchAll(tintPattern)) {
    const start = match.index ?? 0
    if (start > last) runs.push({ text: line.slice(last, start), kind: "plain" })
    const kind = tintKinds[match.slice(1).findIndex((group) => group !== undefined)] ?? "plain"
    runs.push({ text: match[0], kind })
    last = start + match[0].length
  }
  if (last < line.length) runs.push({ text: line.slice(last), kind: "plain" })
  return runs
}

type Box = { left: number; top: number; width: number; height: number }

/** Where a status dot's centre sits against its avatar's circle: distance off the edge, and the angle below the side. */
export function statusGeometry(avatar: Box, dot: Box) {
  const radius = avatar.width / 2
  const dx = dot.left + dot.width / 2 - (avatar.left + radius)
  const dy = dot.top + dot.height / 2 - (avatar.top + avatar.height / 2)
  return { off: Math.abs(Math.hypot(dx, dy) - radius), angle: (Math.atan2(dy, dx) * 180) / Math.PI }
}

/** The alpha of an rgb() or rgba() color, in either the comma or the slash form. */
export function alphaOf(color: string) {
  const parts = color.match(/[\d.]+%?/g)
  if (!color.startsWith("rgb") || !parts) return color === "" || color === "transparent" ? 0 : 1
  if (parts.length < 4) return 1
  return parseFloat(parts[3]) / (parts[3].endsWith("%") ? 100 : 1)
}

/** Top-level comma split, so the commas inside rgb() don't count as layers. */
export function splitLayers(value: string) {
  return value.split(/,(?![^(]*\))/).map((layer) => layer.trim()).filter(Boolean)
}

/** What a resolved box-shadow really draws: visible outer layers, visible inset layers, and the deepest offset. */
export function shadowFacts(value: string) {
  const facts = { outer: 0, lit: 0, reach: 0 }
  for (const layer of value === "none" ? [] : splitLayers(value)) {
    const color = layer.match(/rgba?\([^)]*\)/)?.[0] ?? ""
    if (alphaOf(color) === 0) continue
    const lengths = layer.replace(color, "").match(/-?\d*\.?\d+px/g)?.map(parseFloat) ?? []
    if (/\binset\b/.test(layer)) facts.lit += 1
    else {
      facts.outer += 1
      facts.reach = Math.max(facts.reach, lengths[1] ?? 0)
    }
  }
  return facts
}
