// Scores every finished run in a batch: scope, lint, doctor, typecheck, build
// and a rendered screenshot.
//
//   node bench/agent/score.mjs --batch pilot
//   node bench/agent/score.mjs --batch pilot --run sign-in__aided__r1 --force
//
// Writes runs/<id>/score.json and runs/<id>/screenshot.png.
import { execFile } from "node:child_process"
import { createRequire } from "node:module"
import fs from "node:fs"
import http from "node:http"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { promisify } from "node:util"

import { batchesRoot, loadTasks, parseArgs, readJson, repoRoot, workRoot, writeJson } from "./lib/config.mjs"
import { diffTrees, hashTree } from "./lib/files.mjs"
import { lintFiles, RULES } from "./lib/lint.mjs"

const execFileAsync = promisify(execFile)
const options = parseArgs(process.argv.slice(2))
if (!options.batch) throw new Error("Pass --batch <name>")
const batchDir = path.join(batchesRoot, String(options.batch))
const runsDir = path.join(batchDir, "runs")
const tasks = Object.fromEntries(loadTasks().map((task) => [task.id, task]))

const registry = readJson(path.join(repoRoot, "registry", "index.json"))
const designSystemExports = new Set()
for (const component of Object.values(registry.components)) {
  for (const entry of component.supportedExports ?? []) {
    for (const name of entry.values ?? []) if (/^[A-Z]/.test(name)) designSystemExports.add(name)
  }
}

const { inspectBanhatenProject } = await import(pathToFileURL(path.join(repoRoot, "src", "cli", "doctor.js")).href)
const DOCTOR_CODES = new Set([
  "raw-control-geometry",
  "removed-button-variant",
  "ambiguous-input-leading-icon",
  "ambiguous-input-information-icon",
  "legacy-input-shortcut",
])

const ids = fs.existsSync(runsDir)
  ? fs.readdirSync(runsDir).filter((id) => !options.run || String(options.run).split(",").includes(id)).sort()
  : []
const browser = await openBrowser()
let scored = 0
try {
  for (const id of ids) {
    const runDir = path.join(runsDir, id)
    const meta = readJson(path.join(runDir, "run.json"))
    if (!meta?.finishedAt) {
      console.log(`[skip] ${id} has not finished`)
      continue
    }
    if (!options.force && fs.existsSync(path.join(runDir, "score.json"))) {
      console.log(`[skip] ${id} already scored`)
      continue
    }
    const score = await scoreRun(runDir, meta)
    writeJson(path.join(runDir, "score.json"), score)
    scored += 1
    console.log(`[score] ${id}: ${score.violations} violation(s), tsc ${score.typecheck.ok ? "ok" : `${score.typecheck.errors} error(s)`}, build ${score.build.ok ? "ok" : "failed"}, render ${score.render.ok ? "ok" : "failed"}`)
  }
} finally {
  await browser?.close()
}
console.log(`Scored ${scored} run(s). Report with: node bench/agent/report.mjs --batch ${options.batch}`)

async function scoreRun(runDir, meta) {
  const projectDir = path.join(runDir, "project")
  const task = tasks[meta.task]
  const { changed, deleted } = diffTrees(readJson(path.join(runDir, "before.json"), {}), hashTree(projectDir))
  const outOfScope = [...changed, ...deleted].filter((file) => !file.startsWith("src/screens/"))
  const screenFiles = listFiles(projectDir, "src/screens").filter((file) => /\.(tsx?|jsx?)$/.test(file))

  const lint = lintFiles(projectDir, screenFiles, { designSystemExports, requiredHeight: task.requiredHeight ?? null })

  // Needs the system has a component for, met by none of those components.
  // An entry like "AgentInput[models=]" counts a part that draws the component itself: AgentInput
  // imported and `models=` in the screen source (AgentInput renders its own ModelSelector).
  const imported = new Set(lint.stats.dsImports)
  const source = screenFiles.map((file) => fs.readFileSync(path.join(projectDir, file), "utf8")).join("\n")
  const meets = (entry) => {
    const match = /^([A-Za-z0-9]+)\[(.+)\]$/.exec(entry)
    return match ? imported.has(match[1]) && source.includes(match[2]) : imported.has(entry)
  }
  const missed = (task.expect ?? []).filter((item) => !item.anyOf.some(meets))
  for (const item of missed) {
    lint.findings.push({ rule: "missed-component", file: "src/screens", line: 0, detail: `${item.need} (${item.anyOf.join(" / ")})` })
  }
  lint.counts["missed-component"] = missed.length

  const doctorReport = await inspectBanhatenProject({ cwd: projectDir, registryVersion: readJson(path.join(repoRoot, "package.json")).version })
  const doctor = doctorReport.diagnostics.filter((item) => item.file?.startsWith("src/screens/") && DOCTOR_CODES.has(item.code))
  const doctorCounts = {}
  for (const item of doctor) doctorCounts[item.code] = (doctorCounts[item.code] ?? 0) + 1

  const typecheck = await runTypecheck(projectDir)
  const build = await runBuild(projectDir, runDir)
  const render = build.ok ? await renderScreen(path.join(runDir, "dist"), path.join(runDir, "screenshot.png"), task.locale) : { ok: false, skipped: "build failed" }
  fs.rmSync(path.join(runDir, "dist"), { recursive: true, force: true })

  const violations = RULES.reduce((sum, rule) => sum + lint.counts[rule], 0) + missed.length + doctor.length
  const calls = Object.keys(meta.toolCalls ?? {})
  const placeholderLeft = screenFiles.includes("src/screens/Screen.tsx") && /return null/.test(fs.readFileSync(path.join(projectDir, "src/screens/Screen.tsx"), "utf8")) && lint.stats.lines < 10

  return {
    id: meta.id,
    task: meta.task,
    locale: meta.locale,
    condition: meta.condition,
    repeat: meta.repeat,
    scoredAt: new Date().toISOString(),
    agent: {
      ok: meta.exitCode === 0 && !meta.timedOut && !meta.result?.is_error,
      exitCode: meta.exitCode,
      timedOut: meta.timedOut,
      costUsd: meta.result?.total_cost_usd ?? null,
      turns: meta.result?.num_turns ?? null,
      durationMs: meta.durationMs,
      models: meta.modelsUsed,
      toolCalls: meta.toolCalls,
      deniedCalls: meta.deniedCalls ?? {},
      failedCalls: meta.failedCalls ?? {},
      denied: Object.values(meta.deniedCalls ?? {}).reduce((sum, count) => sum + count, 0),
      usedMcp: calls.some((name) => name.startsWith("mcp__banhaten")),
      usedCli: calls.some((name) => name.includes(":banhaten ")),
      ranDoctor: calls.some((name) => name.endsWith(":banhaten doctor")),
      ranTypecheck: calls.some((name) => name.endsWith(":tsc")),
    },
    expectMet: (task.expect ?? []).length - missed.length,
    expectTotal: (task.expect ?? []).length,
    delivered: !placeholderLeft && screenFiles.length > 0,
    outOfScope,
    screenFiles,
    violations,
    counts: { ...lint.counts, doctor: doctor.length },
    doctorCounts,
    stats: lint.stats,
    typecheck,
    build,
    render,
    findings: [
      ...lint.findings,
      ...doctor.map((item) => ({ rule: `doctor:${item.code}`, file: item.file, line: item.line, detail: item.message })),
    ],
  }
}

function listFiles(root, relativeDir) {
  const out = []
  const start = path.join(root, relativeDir)
  if (!fs.existsSync(start)) return out
  const visit = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) visit(full)
      else out.push(path.relative(root, full).replaceAll("\\", "/"))
    }
  }
  visit(start)
  return out.sort()
}

async function runTypecheck(projectDir) {
  const tsc = path.join(projectDir, "node_modules", "typescript", "bin", "tsc")
  try {
    await execFileAsync(process.execPath, [tsc, "--noEmit", "-p", "tsconfig.app.json"], { cwd: projectDir, maxBuffer: 32 * 1024 * 1024 })
    return { ok: true, errors: 0, screenErrors: 0 }
  } catch (error) {
    const output = `${error.stdout ?? ""}${error.stderr ?? ""}`
    const lines = output.split("\n").filter((line) => /error TS\d+/.test(line))
    return {
      ok: false,
      errors: lines.length,
      screenErrors: lines.filter((line) => line.replaceAll("\\", "/").startsWith("src/screens/")).length,
      sample: lines.slice(0, 8),
    }
  }
}

async function runBuild(projectDir, runDir) {
  const vite = path.join(projectDir, "node_modules", "vite", "bin", "vite.js")
  try {
    await execFileAsync(process.execPath, [vite, "build", "--outDir", path.join(runDir, "dist"), "--emptyOutDir", "--base", "./", "--logLevel", "error"], { cwd: projectDir, maxBuffer: 32 * 1024 * 1024 })
    return { ok: true }
  } catch (error) {
    return { ok: false, error: `${error.stderr ?? error.message}`.split("\n").slice(0, 12).join("\n") }
  }
}

async function openBrowser() {
  const require = createRequire(path.join(repoRoot, "playground", "package.json"))
  const { chromium } = require("playwright")
  // Chromium keeps only the last --disable-features, so Playwright's own list
  // is replaced by one merged list that also turns off two autofill features.
  const bundle = fs.readFileSync(path.join(repoRoot, "playground", "node_modules", "playwright-core", "lib", "coreBundle.js"), "utf8")
  const start = bundle.indexOf("disabledFeatures = [")
  const listSource = bundle.slice(start, bundle.indexOf("].filter(Boolean)", start))
  const defaults = [...listSource.matchAll(/^\s*"([A-Za-z]+)",?\s*$/gm)].map((match) => match[1])
  if (defaults.length < 5) throw new Error("Could not read Playwright's default disabled features")
  const merged = [...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"]
  const profileDir = path.join(workRoot, "automation-profile")
  fs.mkdirSync(profileDir, { recursive: true })
  return chromium.launchPersistentContext(profileDir, {
    headless: true,
    viewport: { width: 1440, height: 900 },
    colorScheme: "light",
    reducedMotion: "reduce",
    ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
    args: [`--disable-features=${merged.join(",")}`],
  })
}

async function renderScreen(distDir, screenshotPath, locale) {
  const server = await serveStatic(distDir)
  const page = await browser.newPage()
  const errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text())
  })
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}/index.html`, { waitUntil: "networkidle", timeout: 30_000 })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(300)
    const facts = await page.evaluate(() => {
      const root = document.getElementById("root")
      const arabic = /[؀-ۿ]/
      let arabicNodes = 0
      let rtlNodes = 0
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const node = walker.currentNode
        if (!arabic.test(node.textContent ?? "")) continue
        arabicNodes += 1
        if (node.parentElement && getComputedStyle(node.parentElement).direction === "rtl") rtlNodes += 1
      }
      return {
        textLength: (root?.innerText ?? "").trim().length,
        arabicNodes,
        rtlShare: arabicNodes ? rtlNodes / arabicNodes : null,
        overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
        height: document.documentElement.scrollHeight,
      }
    })
    await page.screenshot({ path: screenshotPath, fullPage: true })
    const blank = facts.textLength < 20
    const rtlOk = locale === "ar" ? (facts.rtlShare ?? 0) >= 0.9 : null
    return { ok: !blank && errors.length === 0, blank, errors: errors.slice(0, 8), rtlOk, ...facts }
  } catch (error) {
    return { ok: false, errors: [...errors, error.message].slice(0, 8) }
  } finally {
    await page.close()
    server.close()
  }
}

function serveStatic(root) {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".woff": "font/woff", ".json": "application/json" }
  const server = http.createServer((request, response) => {
    const url = decodeURIComponent(new URL(request.url, "http://x").pathname)
    const file = path.join(root, url === "/" ? "index.html" : url)
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      response.writeHead(404)
      response.end()
      return
    }
    response.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" })
    fs.createReadStream(file).pipe(response)
  })
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)))
}
