#!/usr/bin/env node
// Live audit of the playground: opens every page, clicks every tab (Preview /
// Code, LTR / RTL, and any tabs inside a demo), and checks what is rendered.
//
//   node scripts/ds-usage-audit-runtime.mjs [--base http://127.0.0.1:5174]
//        [--pages a,b,c] [--out output/ds-audit] [--workers 4]
//
// For each visible element it records:
//   1. Who wrote it. React's dev owner chain says which component created the
//      element. A control (<button>, <input>, <a href>, role=button …) created
//      by playground code without a data-slot is a hand-built control, not a
//      Banhaten component. Styled boxes (background, border, radius) created
//      by playground code are listed as possible look-alikes.
//   2. Whether its values are tokens. Colors (text, background, borders,
//      outline, SVG fill/stroke, shadows), font size, line height and corner
//      radius are compared with every --bh-* / --elevation-* / theme alias
//      value, resolved inside the same light or dark frame.
//
// Needs the dev server (React dev build) so owner chains exist.

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"

const playgroundRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const repoRoot = path.resolve(playgroundRoot, "..")
const base = argValue("--base") ?? "http://127.0.0.1:5174"
const outDir = path.resolve(playgroundRoot, argValue("--out") ?? "output/ds-audit")
const workers = Number(argValue("--workers") ?? 4)
const onlyPages = argValue("--pages")?.split(",")
// Each pass reloads every page with these URL settings.
const passes = (argValue("--passes") ?? "light,dark,rtl").split(",").map((name) => ({
  name,
  query: { light: "", dark: "?theme=dark", rtl: "?dir=rtl" }[name] ?? "",
}))

const dsNames = componentNames(path.join(repoRoot, "registry", "components"))
const exampleNames = componentNames(path.join(repoRoot, "registry", "examples"))
const playgroundNames = componentNames(path.join(playgroundRoot, "src"))
for (const name of dsNames) {
  exampleNames.delete(name)
  playgroundNames.delete(name)
}
for (const name of exampleNames) playgroundNames.delete(name)

const pages = (onlyPages ?? pageIds()).flatMap((id) => passes.map((pass) => ({ id, pass })))
fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch({
  args: ["--disable-features=AutofillAiWalletPrivatePasses,AutofillAmbientAutofill"],
})
const results = []
const queue = [...pages]
await Promise.all(
  Array.from({ length: Math.min(workers, queue.length) }, async () => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      colorScheme: "light",
      reducedMotion: "reduce",
    })
    await context.addInitScript(
      ({ ds, ex, pg }) => {
        window.__dsAudit = { ds: new Set(ds), ex: new Set(ex), pg: new Set(pg) }
      },
      { ds: [...dsNames], ex: [...exampleNames], pg: [...playgroundNames] }
    )
    const page = await context.newPage()
    while (queue.length) {
      const { id, pass } = queue.shift()
      const started = Date.now()
      try {
        results.push({ ...(await auditPage(page, id, pass)), pass: pass.name })
        console.log(`✓ ${id} [${pass.name}] (${Date.now() - started} ms)`)
      } catch (error) {
        results.push({ id, pass: pass.name, error: String(error).slice(0, 400), findings: [], tabsClicked: 0 })
        console.log(`✗ ${id} [${pass.name}]: ${String(error).slice(0, 200)}`)
      }
    }
    await context.close()
  })
)
await browser.close()

results.sort((a, b) => a.id.localeCompare(b.id) || a.pass.localeCompare(b.pass))
fs.writeFileSync(path.join(outDir, "runtime.json"), JSON.stringify(results, null, 2))

const totals = {}
for (const r of results) for (const f of r.findings) {
  const key = `${f.scope}:${f.kind}`
  totals[key] = (totals[key] ?? 0) + 1
}
console.log(`\n${results.length} pages, ${results.reduce((n, r) => n + r.tabsClicked, 0)} tab clicks`)
console.log(`errors: ${results.filter((r) => r.error).map((r) => r.id).join(", ") || "none"}`)
for (const [key, n] of Object.entries(totals).sort()) console.log(`  ${key.padEnd(36)} ${n}`)
console.log(`Wrote ${path.join(outDir, "runtime.json")}`)

// ---------------------------------------------------------------------------

async function auditPage(page, id, pass) {
  await page.goto(`${base}/${pass.query}#${id}`, { waitUntil: "domcontentloaded" })
  await page.waitForSelector("main h1, main h2, main h3, main .bh-template-thumbnail", { timeout: 30000 })
  await page.waitForLoadState("networkidle").catch(() => {})
  await page.waitForTimeout(600)
  // Open every collapsed "View code" panel so code blocks are checked too.
  await page.evaluate(() => {
    for (const button of document.querySelectorAll('main button[aria-expanded="false"]')) {
      if (/view code|show code/i.test(button.textContent ?? "")) button.click()
    }
  })
  await page.waitForTimeout(300)

  const findings = new Map()
  const add = (list, state) => {
    for (const f of list) {
      const key = `${f.scope}|${f.kind}|${f.owner}|${f.tag}|${f.prop ?? ""}|${f.value ?? ""}|${f.cls ?? ""}`
      if (!findings.has(key)) findings.set(key, { ...f, states: [state], count: f.count ?? 1 })
      else {
        const existing = findings.get(key)
        if (!existing.states.includes(state) && existing.states.length < 6) existing.states.push(state)
      }
    }
  }

  add(await page.evaluate(auditInPage, { rootSelector: "main" }), "initial")

  // Click through every tab. Re-query each round because tabs change the DOM.
  let clicked = 0
  const seen = new Set()
  for (let round = 0; round < 400; round++) {
    const next = await page.evaluate((seenKeys) => {
      const seen = new Set(seenKeys)
      const tabs = [...document.querySelectorAll('main [role="tab"]')]
      for (const [index, tab] of tabs.entries()) {
        const list = tab.closest('[role="tablist"]')
        const card = tab.closest("article, section, [id]")
        const key = `${card?.id ?? ""}|${list?.getAttribute("aria-label") ?? ""}|${tab.textContent.trim()}|${index}`
        if (seen.has(key)) continue
        const rect = tab.getBoundingClientRect()
        if (!rect.width || tab.getAttribute("aria-disabled") === "true" || tab.disabled) {
          seen.add(key)
          continue
        }
        tab.setAttribute("data-ds-audit-next", "")
        return { key, label: `${card?.id ?? "page"} › ${tab.textContent.trim().slice(0, 40)}` }
      }
      return null
    }, [...seen])
    if (!next) break
    seen.add(next.key)
    const tab = page.locator("[data-ds-audit-next]").first()
    try {
      await tab.scrollIntoViewIfNeeded({ timeout: 2000 })
      await tab.click({ timeout: 3000 })
      clicked++
      await page.waitForTimeout(120)
      const scopeFindings = await page.evaluate(auditInPage, { fromTab: true })
      add(scopeFindings, next.label)
    } catch {
      // Tab moved or vanished; move on.
    }
    await page.evaluate(() =>
      document.querySelectorAll("[data-ds-audit-next]").forEach((el) => el.removeAttribute("data-ds-audit-next"))
    )
  }

  const tokenStats = await page.evaluate(() => window.__dsTokenStats)
  return { id, tabsClicked: clicked, tokenStats, findings: [...findings.values()] }
}

// Runs inside the page.
function auditInPage({ rootSelector, fromTab }) {
  const { ds, ex, pg } = window.__dsAudit
  let root = document.querySelector(rootSelector ?? "main")
  if (fromTab) {
    const tab = document.querySelector("[data-ds-audit-next]")
    root =
      tab?.closest("article") ??
      document.getElementById(tab?.getAttribute("aria-controls") ?? "")?.parentElement ??
      tab?.closest("section") ??
      document.querySelector("main")
  }
  if (!root) return []

  // ---- token value sets, one per frame (light / dark demo frames, chrome) ----
  window.__dsTokenNames ??= (() => {
    const names = new Set()
    const aliases =
      /^--(background|foreground|card|card-foreground|popover|popover-foreground|primary|primary-foreground|secondary|secondary-foreground|muted|muted-foreground|accent|accent-foreground|success|success-foreground|warning|warning-foreground|destructive|destructive-foreground|border|input|ring|chart-\d+|sidebar[\w-]*|radius[\w-]*)$/
    const walk = (rules) => {
      for (const rule of rules) {
        if (rule.style) for (const prop of rule.style) {
          if (prop.startsWith("--bh-") || prop.startsWith("--elevation-") || aliases.test(prop)) names.add(prop)
        }
        if (rule.cssRules) walk(rule.cssRules)
      }
    }
    for (const sheet of document.styleSheets) {
      try { walk(sheet.cssRules) } catch {}
    }
    return [...names]
  })()

  // Parse computed color strings (rgb, color(srgb), oklab, oklch) to 0–255 RGBA.
  const colorCache = (window.__dsColorCache ??= new Map())
  const toRgba = (c) => {
    if (colorCache.has(c)) return colorCache.get(c)
    const out = parseColor(String(c).trim()) ?? [0, 0, 0, 0]
    colorCache.set(c, out)
    return out
  }
  function parseColor(c) {
    if (!c || c === "transparent" || c === "none") return [0, 0, 0, 0]
    const m = c.match(/^([a-z-]+)\((.*)\)$/)
    if (!m) return null
    const [fn, body] = [m[1], m[2]]
    const [main, alphaPart] = body.includes("/") ? body.split("/") : [body, null]
    const parts = main.replace(/,/g, " ").trim().split(/\s+/)
    const num = (s, scale = 1) => (s === "none" ? 0 : s.endsWith("%") ? (parseFloat(s) / 100) * scale : parseFloat(s))
    let alpha = alphaPart != null ? num(alphaPart.trim(), 1) : 1
    const enc = (x) => {
      const v = Math.max(0, Math.min(1, x))
      return Math.round((v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055) * 255)
    }
    if (fn === "rgb" || fn === "rgba") {
      if (parts.length === 4 && alphaPart == null) alpha = num(parts[3], 1)
      return [num(parts[0], 255), num(parts[1], 255), num(parts[2], 255), alpha].map((v, i) => (i < 3 ? Math.round(v) : v))
    }
    if (fn === "color") {
      const space = parts.shift()
      const [r, g, b] = parts.map((p) => num(p, 1))
      if (space === "srgb") return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255), alpha]
      if (space === "srgb-linear") return [enc(r), enc(g), enc(b), alpha]
      return null
    }
    if (fn === "oklab" || fn === "oklch") {
      const L = num(parts[0], 1)
      let a
      let b
      if (fn === "oklab") {
        a = num(parts[1], 0.4)
        b = num(parts[2], 0.4)
      } else {
        const C = num(parts[1], 0.4)
        const h = (num(parts[2]) * Math.PI) / 180
        a = C * Math.cos(h)
        b = C * Math.sin(h)
      }
      const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
      const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
      const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
      return [
        enc(4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s),
        enc(-1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s),
        enc(-0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s),
        alpha,
      ]
    }
    return null
  }

  const frameCache = (window.__dsFrameCache ??= new WeakMap())
  const tokensFor = (frame) => {
    if (frameCache.has(frame)) return frameCache.get(frame)
    const wrap = document.createElement("div")
    wrap.style.cssText = "position:absolute;visibility:hidden;color:rgb(1, 2, 3);contain:strict;width:0;height:0;transition:none !important"
    const probe = document.createElement("div")
    wrap.appendChild(probe)
    frame.appendChild(wrap)
    const colors = []
    const lengths = new Set([0])
    for (const name of window.__dsTokenNames) {
      probe.style.cssText = `transition:none !important;animation:none !important;color:var(${name});padding-left:var(${name});box-shadow:var(${name})`
      const cs = getComputedStyle(probe)
      if (cs.color !== "rgb(1, 2, 3)") colors.push({ name, rgba: toRgba(cs.color) })
      const ml = parseFloat(cs.paddingLeft)
      if (cs.paddingLeft.endsWith("px") && ml) lengths.add(Math.round(ml * 100) / 100)
      if (cs.boxShadow !== "none") {
        for (const m of cs.boxShadow.matchAll(/(rgba?\([^)]*\)|oklch\([^)]*\)|oklab\([^)]*\)|color\([^)]*\))/g)) {
          colors.push({ name: `${name} (shadow)`, rgba: toRgba(m[1]) })
        }
      }
    }
    wrap.remove()
    const result = { colors, lengths }
    window.__dsTokenStats = { names: window.__dsTokenNames.length, colors: colors.length, lengths: lengths.size }
    frameCache.set(frame, result)
    return result
  }

  const matchColor = (rgba, tokens) => {
    const near = (t, tol) =>
      Math.abs(t.rgba[0] - rgba[0]) <= tol && Math.abs(t.rgba[1] - rgba[1]) <= tol && Math.abs(t.rgba[2] - rgba[2]) <= tol
    const tol = rgba[3] < 0.25 ? 12 : 3
    const exact = tokens.colors.find((t) => near(t, tol) && Math.abs(t.rgba[3] - rgba[3]) <= 0.03)
    if (exact) return { status: "token", name: exact.name }
    const tinted = tokens.colors.find((t) => near(t, tol))
    if (tinted) return { status: "token-alpha", name: tinted.name }
    return { status: "off" }
  }

  // ---- ownership via React dev owner chain ----
  const fiberKey = (el) => Object.keys(el).find((k) => k.startsWith("__reactFiber$"))
  const typeName = (t) => {
    if (!t || typeof t === "string") return null
    if (typeof t === "function") return t.displayName || t.name || null
    return t.displayName || typeName(t.render) || typeName(t.type) || null
  }
  const ownerOf = (el) => {
    const key = fiberKey(el)
    if (!key) return { who: "none", name: null }
    let owner = el[key]._debugOwner
    let first = null
    for (let i = 0; owner && i < 30; i++, owner = owner._debugOwner) {
      const raw = typeName(owner.type)
      const name = raw && !ds.has(raw) && !ex.has(raw) && !pg.has(raw) ? raw.replace(/\d+$/, "") : raw
      if (!name) continue
      first ??= name
      if (ds.has(name)) return { who: "ds", name }
      if (ex.has(name)) return { who: "example", name }
      if (pg.has(name)) return { who: "playground", name }
    }
    return { who: "library", name: first }
  }

  const controlSelector =
    'button, input:not([type="hidden"]), select, textarea, table, a[href], img, hr, label, dialog, progress, meter, ' +
    '[role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="slider"], ' +
    '[role="menuitem"], [role="option"], [role="dialog"], [role="progressbar"], [role="separator"], [contenteditable="true"]'

  const out = []
  const push = (f) => out.push(f)
  const frames = new Map()
  const all = [root, ...root.querySelectorAll("*")]

  for (const el of all) {
    if (el.closest("[data-ds-audit-skip], script, style, template, noscript")) continue
    if (el.closest('[aria-hidden="true"]') && !el.closest("[data-demo-mode]")) continue
    const rects = el.getClientRects()
    if (!rects.length) continue
    const cs = getComputedStyle(el)
    if (cs.visibility === "hidden" || cs.display === "none") continue

    const frameEl = el.closest("[data-demo-mode], [data-docs-example-preview], .bh-template-thumbnail__canvas, .bh-template-detail__showcase")
    const demoFrame = frameEl === el ? null : frameEl
    const scope = demoFrame ? "demo" : "chrome"
    const frame = demoFrame ?? document.body
    if (!frames.has(frame)) frames.set(frame, tokensFor(frame))
    const tokens = frames.get(frame)
    const owner = ownerOf(el)
    const tag = el.tagName.toLowerCase()
    const cls = typeof el.className === "string" ? el.className.slice(0, 160) : el.getAttribute("class")?.slice(0, 160)
    let slot = el.getAttribute("data-slot")
    // A data-slot on an element written by playground code is only real when a
    // DS component's Slot (asChild) put it there. Otherwise it is copied markup.
    if (slot && (owner.who === "playground" || owner.who === "example")) {
      let parent = el[fiberKey(el)]?.return
      let viaSlot = false
      for (let i = 0; parent && i < 6; i++, parent = parent.return) {
        const name = typeName(parent.type)
        if (!name) continue
        viaSlot = /Slot/.test(name)
        break
      }
      if (!viaSlot) {
        push({ scope: el.closest("[data-demo-mode], [data-docs-example-preview], .bh-template-thumbnail__canvas, .bh-template-detail__showcase") ? "demo" : "chrome", kind: "copied-slot", owner: owner.name, ownerKind: owner.who, tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 160), where: el.closest("[id]")?.id ?? "", sample: (el.textContent ?? "").trim().slice(0, 50), detail: `data-slot="${slot}"` })
        slot = null
      }
    }
    const where = el.closest("[id]")?.id ?? ""
    const sample = (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 50)
    const base = { scope, owner: owner.name ?? owner.who, ownerKind: owner.who, tag, cls, where, sample, mode: demoFrame?.getAttribute("data-demo-mode") ?? (document.documentElement.classList.contains("dark") ? "dark" : "light") }

    // 1. hand-built controls
    if (el.matches(controlSelector) && !slot && (owner.who === "playground" || owner.who === "example")) {
      const insideSlotParent = el.parentElement?.closest("[data-slot]")
      push({ ...base, kind: "raw-control", detail: insideSlotParent ? `inside ${insideSlotParent.getAttribute("data-slot")}` : "" })
    }

    // 2. styled look-alikes written by playground code
    if (!slot && (owner.who === "playground" || owner.who === "example") && !el.matches(controlSelector)) {
      const bg = toRgba(cs.backgroundColor)
      const hasBorder = ["Top", "Right", "Bottom", "Left"].some(
        (s) => parseFloat(cs[`border${s}Width`]) > 0 && cs[`border${s}Style`] !== "none"
      )
      const radius = parseFloat(cs.borderTopLeftRadius) || parseFloat(cs.borderBottomRightRadius)
      const shadow = cs.boxShadow !== "none"
      if ((bg[3] > 0 && (hasBorder || radius || shadow)) || (hasBorder && radius) || shadow) {
        push({ ...base, kind: "styled-box", detail: [bg[3] > 0 && "bg", hasBorder && "border", radius && `radius ${radius}`, shadow && "shadow"].filter(Boolean).join(", ") })
      }
    }

    // 3. token values
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
    const checks = []
    if (hasText) checks.push(["color", cs.color])
    if (toRgba(cs.backgroundColor)[3] > 0 && cs.backgroundImage === "none") checks.push(["background-color", cs.backgroundColor])
    for (const s of ["Top", "Right", "Bottom", "Left"]) {
      if (parseFloat(cs[`border${s}Width`]) > 0 && cs[`border${s}Style`] !== "none") checks.push([`border-color`, cs[`border${s}Color`]])
    }
    if (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0) checks.push(["outline-color", cs.outlineColor])
    // Only SVG shapes that actually paint: skip groups, defs, clip paths and
    // gradients, and paint with zero width or opacity (chart engines leave
    // these behind, e.g. ECharts' invisible legend background).
    const svgShape =
      el instanceof SVGGeometryElement || el instanceof SVGTextContentElement
    if (svgShape && !el.closest("defs, clipPath, mask, pattern, symbol") && parseFloat(cs.opacity) > 0) {
      if (cs.fill && cs.fill !== "none" && !cs.fill.startsWith("url") && parseFloat(cs.fillOpacity) > 0) checks.push(["svg-fill", cs.fill])
      if (cs.stroke && cs.stroke !== "none" && !cs.stroke.startsWith("url") && parseFloat(cs.strokeWidth) > 0 && parseFloat(cs.strokeOpacity) > 0) checks.push(["svg-stroke", cs.stroke])
    }
    if (cs.boxShadow !== "none") {
      for (const m of cs.boxShadow.matchAll(/(rgba?\([^)]*\)|oklch\([^)]*\)|oklab\([^)]*\)|color\([^)]*\))/g)) checks.push(["shadow-color", m[1]])
    }
    const seenProp = new Set()
    for (const [prop, value] of checks) {
      const rgba = toRgba(value)
      if (rgba[3] === 0) continue
      const m = matchColor(rgba, tokens)
      if (m.status === "token") continue
      const key = prop + value
      if (seenProp.has(key)) continue
      seenProp.add(key)
      push({ ...base, kind: m.status === "off" ? "off-token-color" : "token-with-alpha", prop, value, detail: m.name ?? "" })
    }
    if (hasText) {
      const fs = Math.round(parseFloat(cs.fontSize) * 100) / 100
      if (!tokens.lengths.has(fs)) push({ ...base, kind: "off-token-type", prop: "font-size", value: `${fs}px` })
      if (cs.lineHeight !== "normal") {
        const lh = Math.round(parseFloat(cs.lineHeight) * 100) / 100
        if (!tokens.lengths.has(lh)) push({ ...base, kind: "off-token-type", prop: "line-height", value: `${lh}px` })
      }
    }
    for (const corner of ["TopLeft", "TopRight", "BottomRight", "BottomLeft"]) {
      const v = cs[`border${corner}Radius`]
      if (v.includes("%")) continue
      const r = Math.round(parseFloat(v) * 100) / 100
      if (!r || r >= 999 || tokens.lengths.has(r)) continue
      const box = el.getBoundingClientRect()
      if (r >= Math.min(box.width, box.height) / 2 - 0.5) continue // pill / circle
      push({ ...base, kind: "off-token-radius", prop: "border-radius", value: `${r}px` })
      break
    }
  }
  return out
}

// ---------------------------------------------------------------------------

function componentNames(dir) {
  const names = new Set()
  for (const file of walk(dir)) {
    if (!/\.(tsx|ts)$/.test(file)) continue
    const source = fs.readFileSync(file, "utf8")
    for (const m of source.matchAll(/(?:function|const|let|class)\s+([A-Z][A-Za-z0-9_]*)/g)) names.add(m[1])
    for (const m of source.matchAll(/displayName\s*=\s*["'`]([^"'`]+)["'`]/g)) names.add(m[1])
  }
  return names
}

function pageIds() {
  const source = fs.readFileSync(path.join(playgroundRoot, "src", "app", "page-definitions.ts"), "utf8")
  const ids = []
  for (const block of source.split(/\n  \{\n/).slice(1)) {
    const group = block.match(/group:\s*"([^"]+)"/)?.[1]
    const id = block.match(/\bid:\s*"([^"]+)"/)?.[1]
    if (id && group && group !== "Internal") ids.push(id)
  }
  return [...new Set(ids)]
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
