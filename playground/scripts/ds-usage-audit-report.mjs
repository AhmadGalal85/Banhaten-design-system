#!/usr/bin/env node
// Summarize output/ds-audit/runtime.json (from ds-usage-audit-runtime.mjs).
//   node scripts/ds-usage-audit-report.mjs [--scope demo|chrome] [--kind raw-control] [--limit 40]

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playgroundRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const file = path.join(playgroundRoot, argValue("--in") ?? "output/ds-audit/runtime.json")
const scope = argValue("--scope")
const kind = argValue("--kind")
const limit = Number(argValue("--limit") ?? 40)
const results = JSON.parse(fs.readFileSync(file, "utf8"))

const pages = new Set(results.map((r) => r.id))
const tabs = results.reduce((n, r) => n + r.tabsClicked, 0)
console.log(`${pages.size} pages × ${new Set(results.map((r) => r.pass)).size} passes, ${tabs} tab clicks`)
const errors = results.filter((r) => r.error)
if (errors.length) console.log(`errors: ${errors.map((r) => `${r.id}[${r.pass}]`).join(", ")}`)

// Merge the same finding across passes.
const merged = new Map()
for (const r of results) {
  for (const f of r.findings) {
    if (scope && f.scope !== scope) continue
    if (kind && f.kind !== kind) continue
    const key = `${r.id}|${f.scope}|${f.kind}|${f.owner}|${f.tag}|${f.prop ?? ""}|${f.value ?? ""}|${f.cls ?? ""}`
    const entry = merged.get(key) ?? { page: r.id, passes: [], ...f }
    if (!entry.passes.includes(r.pass)) entry.passes.push(r.pass)
    merged.set(key, entry)
  }
}
const list = [...merged.values()]

const table = {}
for (const f of list) {
  const k = `${f.scope.padEnd(6)} ${f.kind}`
  table[k] ??= { findings: 0, pages: new Set() }
  table[k].findings++
  table[k].pages.add(f.page)
}
console.log("\nscope  kind                     findings  pages")
for (const [k, v] of Object.entries(table).sort()) {
  console.log(`${k.padEnd(32)} ${String(v.findings).padStart(6)} ${String(v.pages.size).padStart(6)}`)
}

if (scope || kind) {
  const byOwner = {}
  for (const f of list) {
    const k = `${f.owner} <${f.tag}> ${f.prop ?? ""} ${f.value ?? ""} ${f.detail ?? ""}`.trim()
    byOwner[k] ??= { n: 0, pages: new Set(), sample: f.sample, cls: f.cls }
    byOwner[k].n++
    byOwner[k].pages.add(f.page)
  }
  console.log("")
  for (const [k, v] of Object.entries(byOwner).sort((a, b) => b[1].pages.size - a[1].pages.size || b[1].n - a[1].n).slice(0, limit)) {
    console.log(`${String(v.pages.size).padStart(3)}p ${k}  | ${[...v.pages].slice(0, 4).join(",")} | "${(v.sample ?? "").slice(0, 30)}" | ${(v.cls ?? "").slice(0, 70)}`)
  }
}

function argValue(flag) {
  const i = process.argv.indexOf(flag)
  return i >= 0 ? process.argv[i + 1] : undefined
}
