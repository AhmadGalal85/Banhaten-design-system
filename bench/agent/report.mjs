// Turns a scored batch into report.md, report.json and contact.html.
//
//   node bench/agent/report.mjs --batch pilot
import fs from "node:fs"
import path from "node:path"

import { batchesRoot, conditions, loadTasks, parseArgs, readJson, writeJson } from "./lib/config.mjs"
import { RULES } from "./lib/lint.mjs"

const options = parseArgs(process.argv.slice(2))
if (!options.batch) throw new Error("Pass --batch <name>")
const batchDir = path.join(batchesRoot, String(options.batch))
const batch = readJson(path.join(batchDir, "batch.json"), {})
const runsDir = path.join(batchDir, "runs")
const scores = fs.readdirSync(runsDir)
  .map((id) => readJson(path.join(runsDir, id, "score.json")))
  .filter(Boolean)
if (!scores.length) throw new Error("No scored runs. Run score.mjs first.")

const tasks = loadTasks().filter((task) => scores.some((score) => score.task === task.id))
const conditionIds = Object.keys(conditions).filter((id) => scores.some((score) => score.condition === id))
const allRules = [...RULES, "missed-component", "doctor"]

const mean = (values) => {
  const list = values.filter((value) => typeof value === "number" && Number.isFinite(value))
  return list.length ? list.reduce((sum, value) => sum + value, 0) / list.length : null
}
const median = (values) => {
  const list = values.filter((value) => typeof value === "number").sort((a, b) => a - b)
  if (!list.length) return null
  const middle = Math.floor(list.length / 2)
  return list.length % 2 ? list[middle] : (list[middle - 1] + list[middle]) / 2
}
const rate = (list, test) => (list.length ? list.filter(test).length / list.length : null)
const pct = (value) => (value == null ? "–" : `${Math.round(value * 100)}%`)
const num = (value, digits = 1) => (value == null ? "–" : value.toFixed(digits))

function summarize(list) {
  const arabic = list.filter((score) => score.locale === "ar")
  return {
    runs: list.length,
    delivered: rate(list, (score) => score.delivered),
    agentOk: rate(list, (score) => score.agent.ok),
    typecheckPass: rate(list, (score) => score.typecheck.ok),
    buildPass: rate(list, (score) => score.build.ok),
    renderOk: rate(list, (score) => score.render.ok),
    rtlOk: arabic.length ? rate(arabic, (score) => score.render.rtlOk === true) : null,
    outOfScopeEdits: rate(list, (score) => score.outOfScope.length > 0),
    violationsMean: mean(list.map((score) => score.violations)),
    violationsMedian: median(list.map((score) => score.violations)),
    cleanScreens: rate(list, (score) => score.violations === 0),
    perRule: Object.fromEntries(allRules.map((rule) => [rule, mean(list.map((score) => score.counts[rule] ?? 0))])),
    dsComponentsMean: mean(list.map((score) => score.stats.dsImports.length)),
    dsElementShare: mean(list.map((score) => (score.stats.jsxElements ? score.stats.dsElements / score.stats.jsxElements : null))),
    tokenRefsMean: mean(list.map((score) => score.stats.tokenRefs)),
    linesMean: mean(list.map((score) => score.stats.lines)),
    costMean: mean(list.map((score) => score.agent.costUsd)),
    minutesMean: mean(list.map((score) => (score.agent.durationMs ?? 0) / 60_000)),
    turnsMean: mean(list.map((score) => score.agent.turns)),
    usedMcp: rate(list, (score) => score.agent.usedMcp),
    usedCli: rate(list, (score) => score.agent.usedCli),
    ranDoctor: rate(list, (score) => score.agent.ranDoctor),
    ranTypecheck: rate(list, (score) => score.agent.ranTypecheck),
    deniedMean: mean(list.map((score) => score.agent.denied)),
    expectMet: (() => {
      const total = list.reduce((sum, score) => sum + (score.expectTotal ?? 0), 0)
      return total ? list.reduce((sum, score) => sum + (score.expectMet ?? 0), 0) / total : null
    })(),
  }
}

const byCondition = Object.fromEntries(conditionIds.map((id) => [id, summarize(scores.filter((score) => score.condition === id))]))
const byTask = Object.fromEntries(tasks.map((task) => [
  task.id,
  Object.fromEntries(conditionIds.map((id) => [id, summarize(scores.filter((score) => score.task === task.id && score.condition === id))])),
]))

const aided = byCondition.aided
const bare = byCondition.bare
const reduction = aided && bare && bare.violationsMean ? 1 - aided.violationsMean / bare.violationsMean : null

writeJson(path.join(batchDir, "report.json"), { batch, byCondition, byTask, reduction })

const lines = []
lines.push(`# Agent benchmark: ${batch.batch ?? options.batch}`)
lines.push("")
lines.push(`Claude Code ${batch.claudeVersion ?? "?"}, model ${batch.model ?? "default"}, effort ${batch.effort ?? "default"}, Banhaten ${batch.banhatenVersion ?? "?"}. ${scores.length} scored run(s) over ${tasks.length} task(s).`)
lines.push("")
if (reduction != null) {
  lines.push(`**Aided screens had ${pct(Math.abs(reduction))} ${reduction >= 0 ? "fewer" : "more"} design-system violations than bare screens** (${num(aided.violationsMean)} vs ${num(bare.violationsMean)} per screen).`)
  lines.push("")
}
lines.push("## By condition")
lines.push("")
const rows = [
  ["Runs", (s) => String(s.runs)],
  ["Screen delivered", (s) => pct(s.delivered)],
  ["Agent finished cleanly", (s) => pct(s.agentOk)],
  ["Typecheck passes", (s) => pct(s.typecheckPass)],
  ["Build passes", (s) => pct(s.buildPass)],
  ["Renders without errors", (s) => pct(s.renderOk)],
  ["Arabic screens fully RTL", (s) => pct(s.rtlOk)],
  ["Violations per screen (mean)", (s) => num(s.violationsMean)],
  ["Violations per screen (median)", (s) => num(s.violationsMedian)],
  ["Screens with zero violations", (s) => pct(s.cleanScreens)],
  ["Needs met with the system's component", (s) => pct(s.expectMet)],
  ...allRules.map((rule) => [`  ${rule}`, (s) => num(s.perRule[rule], 2)]),
  ["Edited files outside src/screens", (s) => pct(s.outOfScopeEdits)],
  ["Design-system components used", (s) => num(s.dsComponentsMean)],
  ["Share of JSX elements from the system", (s) => pct(s.dsElementShare)],
  ["Token references", (s) => num(s.tokenRefsMean)],
  ["Lines written", (s) => num(s.linesMean, 0)],
  ["Cost per run (USD)", (s) => (s.costMean == null ? "–" : `$${s.costMean.toFixed(2)}`)],
  ["Minutes per run", (s) => num(s.minutesMean)],
  ["Turns per run", (s) => num(s.turnsMean)],
  ["Used the MCP server", (s) => pct(s.usedMcp)],
  ["Used the banhaten CLI", (s) => pct(s.usedCli)],
  ["Ran banhaten doctor", (s) => pct(s.ranDoctor)],
  ["Ran the typecheck", (s) => pct(s.ranTypecheck)],
  ["Tool calls denied per run", (s) => num(s.deniedMean)],
]
lines.push(`| | ${conditionIds.map((id) => `${id} (${conditions[id].label})`).join(" | ")} |`)
lines.push(`|---|${conditionIds.map(() => "---:").join("|")}|`)
for (const [label, format] of rows) lines.push(`| ${label} | ${conditionIds.map((id) => format(byCondition[id])).join(" | ")} |`)
lines.push("")
lines.push("## By task (mean violations per screen)")
lines.push("")
lines.push(`| Task | ${conditionIds.join(" | ")} | Typecheck pass (${conditionIds.join(" / ")}) |`)
lines.push(`|---|${conditionIds.map(() => "---:").join("|")}|---:|`)
for (const task of tasks) {
  const cells = conditionIds.map((id) => num(byTask[task.id][id].violationsMean))
  const typecheck = conditionIds.map((id) => pct(byTask[task.id][id].typecheckPass)).join(" / ")
  lines.push(`| ${task.id}${task.locale === "ar" ? " (ar)" : ""} | ${cells.join(" | ")} | ${typecheck} |`)
}
lines.push("")
lines.push("## Most common findings")
lines.push("")
for (const id of conditionIds) {
  const tally = {}
  for (const score of scores.filter((item) => item.condition === id)) {
    for (const finding of score.findings) {
      const key = `${finding.rule}: ${finding.detail}`
      tally[key] = (tally[key] ?? 0) + 1
    }
  }
  lines.push(`**${id}**`)
  lines.push("")
  const top = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 12)
  if (!top.length) lines.push("- none")
  for (const [key, count] of top) lines.push(`- ${count}× \`${key}\``)
  lines.push("")
}
lines.push("Screenshots side by side: contact.html")
fs.writeFileSync(path.join(batchDir, "report.md"), `${lines.join("\n")}\n`)

const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char])
const cards = tasks.map((task) => {
  const columns = conditionIds.map((id) => {
    const shots = scores
      .filter((score) => score.task === task.id && score.condition === id)
      .sort((a, b) => a.repeat - b.repeat)
      .map((score) => {
        const file = `runs/${score.id}/screenshot.png`
        const image = fs.existsSync(path.join(batchDir, file)) ? `<a href="${file}"><img src="${file}" loading="lazy" alt=""></a>` : `<div class="missing">no screenshot</div>`
        const status = [`${score.violations} violation(s)`, score.typecheck.ok ? "tsc ok" : `tsc ${score.typecheck.errors} err`, score.render.ok ? "renders" : "render failed"]
        if (score.render.rtlOk === false) status.push("not RTL")
        return `<figure>${image}<figcaption>r${score.repeat} · ${escapeHtml(status.join(" · "))}</figcaption></figure>`
      })
      .join("")
    return `<div class="column"><h3>${escapeHtml(id)}</h3>${shots}</div>`
  }).join("")
  return `<section><h2>${escapeHtml(task.id)}</h2><p>${escapeHtml(task.prompt)}</p><div class="columns">${columns}</div></section>`
}).join("")

fs.writeFileSync(path.join(batchDir, "contact.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Agent benchmark ${escapeHtml(options.batch)}</title>
<style>
  :root { color-scheme: light; font: 14px/1.5 system-ui, sans-serif; }
  body { margin: 0 auto; padding: 24px 16px; max-width: 1600px; background: #fafafa; color: #18181b; }
  section { margin-block-end: 48px; }
  h2 { margin: 0 0 4px; font-size: 18px; }
  p { margin: 0 0 12px; color: #52525b; max-width: 90ch; }
  .columns { display: grid; grid-template-columns: repeat(${conditionIds.length}, minmax(0, 1fr)); gap: 16px; }
  .column h3 { margin: 0 0 8px; font-size: 14px; text-transform: uppercase; letter-spacing: .04em; color: #71717a; }
  figure { margin: 0 0 12px; background: #fff; border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; }
  img { display: block; width: 100%; max-height: 640px; object-fit: cover; object-position: top; }
  figcaption { padding: 6px 10px; font-size: 12px; color: #52525b; }
  .missing { padding: 40px; text-align: center; color: #a1a1aa; }
</style></head><body><h1>Agent benchmark: ${escapeHtml(options.batch)}</h1>${cards}</body></html>
`)
console.log(fs.readFileSync(path.join(batchDir, "report.md"), "utf8"))
