#!/usr/bin/env node
// Source scan of the playground: finds markup and values that bypass Banhaten
// components or tokens. Pair with ds-usage-audit-runtime.mjs, which checks the
// rendered pages.
//
//   node scripts/ds-usage-audit-static.mjs [--json out.json]
//
// Rules (each finding names file:line):
//   raw-control     <button>, <input>, <select>, <textarea>, <table>, <a href>,
//                   <img>, <hr>, <label>, <dialog>, <progress> written by hand
//   palette-color   Tailwind default palette (bg-blue-500, text-zinc-400, white/black)
//   literal-color   #hex, rgb(), hsl(), oklch() literals
//   arbitrary-value Tailwind [..] values that do not go through var(--…)
//   default-scale   Tailwind font sizes / radii that are not mapped to tokens
//   inline-style    style={{ … }} carrying raw numbers or colors

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playgroundRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const srcRoot = path.join(playgroundRoot, "src")
const jsonOut = argValue("--json")

const palette =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose"
const colorUtility =
  "bg|text|border|border-[trblxyse]|ring|ring-offset|fill|stroke|from|via|to|outline|divide|shadow|decoration|accent|caret|placeholder"

const rules = [
  {
    id: "raw-control",
    re: /<(button|input|select|textarea|table|img|hr|label|dialog|progress|a\s[^>]*href)\b/g,
  },
  {
    id: "palette-color",
    re: new RegExp(
      `(?<![\\w-])(?:[a-z0-9:-]*:)?(?:${colorUtility})-(?:(?:${palette})-\\d{2,3}|white|black)(?:\\/\\d+)?(?![\\w-])`,
      "g"
    ),
  },
  {
    id: "literal-color",
    re: /(?<![\w&-])(?:#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])|(?:rgba?|hsla?|oklch|oklab)\(\s*\d)/g,
  },
  {
    id: "arbitrary-value",
    // Tailwind arbitrary value with no var(--…) inside.
    re: /(?<![\w-])(?:[a-z0-9:-]*:)?!?[a-z][a-z-]*-\[(?![^\]]*var\(--)[^\]\s"'`]+\]/g,
  },
  {
    id: "default-scale",
    re: /(?<![\w-])(?:[a-z0-9:-]*:)?(?:text-(?:xs|sm|base|lg|xl|[2-9]xl)|rounded(?:-[trblse]{1,2})?-(?:2xl|3xl|xs))(?![\w-])/g,
  },
  {
    id: "inline-style",
    re: /style=\{\{([^}]*)\}\}/g,
    test: (match) =>
      /:\s*-?\d+(?:\.\d+)?\s*[,}]|:\s*["'`][^"'`]*\d(?:px|rem|em)\b|#[0-9a-fA-F]{3,8}\b|rgba?\(/.test(match[1]),
  },
]

const files = walk(srcRoot).filter(
  (file) => /\.(tsx|ts)$/.test(file) && !/[\\/]test[\\/]/.test(file) && !file.endsWith(".d.ts")
)

const findings = []
for (const file of files) {
  const source = fs.readFileSync(file, "utf8")
  const lineStarts = [0]
  for (let i = 0; i < source.length; i++) if (source[i] === "\n") lineStarts.push(i + 1)
  const lineOf = (index) => {
    let lo = 0
    let hi = lineStarts.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (lineStarts[mid] <= index) lo = mid
      else hi = mid - 1
    }
    return lo + 1
  }
  for (const rule of rules) {
    rule.re.lastIndex = 0
    for (const match of source.matchAll(rule.re)) {
      if (rule.test && !rule.test(match)) continue
      const line = lineOf(match.index)
      const text = source.slice(lineStarts[line - 1], source.indexOf("\n", match.index)).trim()
      if (/^\s*(\/\/|\*|\/\*)/.test(text)) continue
      findings.push({
        rule: rule.id,
        file: path.relative(playgroundRoot, file).replaceAll("\\", "/"),
        line,
        match: match[0].slice(0, 80),
        area: areaOf(file),
        inCodeString: insideCodeString(source, match.index),
      })
    }
  }
}

const summary = {}
for (const f of findings) {
  summary[f.rule] ??= { total: 0, byArea: {} }
  summary[f.rule].total++
  summary[f.rule].byArea[f.area] = (summary[f.rule].byArea[f.area] ?? 0) + 1
}

console.log(`Scanned ${files.length} files, ${findings.length} findings`)
for (const [rule, value] of Object.entries(summary)) {
  console.log(`  ${rule.padEnd(16)} ${String(value.total).padStart(5)}  ${JSON.stringify(value.byArea)}`)
}
if (jsonOut) {
  fs.mkdirSync(path.dirname(path.resolve(jsonOut)), { recursive: true })
  fs.writeFileSync(jsonOut, JSON.stringify({ files: files.length, summary, findings }, null, 2))
  console.log(`Wrote ${jsonOut}`)
}

function areaOf(file) {
  const rel = path.relative(srcRoot, file).replaceAll("\\", "/")
  if (rel.startsWith("app/demos/")) return "demos"
  if (rel.startsWith("app/templates/")) return "templates"
  if (rel.startsWith("pages/shared/") || rel.startsWith("app/") || rel === "App.tsx") return "docs-chrome"
  if (rel.startsWith("pages/")) return "component-pages"
  if (rel.startsWith("landing/")) return "landing"
  if (/-spec\.ts$/.test(rel)) return "specs"
  return "other"
}

// Rough check: is the match inside a template literal used as copyable code?
function insideCodeString(source, index) {
  let ticks = 0
  for (let i = 0; i < index; i++) {
    if (source[i] === "`" && source[i - 1] !== "\\") ticks++
  }
  return ticks % 2 === 1
}

function walk(root) {
  const out = []
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const abs = path.join(root, entry.name)
    if (entry.isDirectory()) out.push(...walk(abs))
    else out.push(abs)
  }
  return out
}

function argValue(flag) {
  const i = process.argv.indexOf(flag)
  return i >= 0 ? process.argv[i + 1] : undefined
}
