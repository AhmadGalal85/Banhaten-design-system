// Runs Claude Code headless on every task × condition × repeat.
//
//   node bench/agent/run.mjs --batch pilot --tasks sign-in --repeats 1
//   node bench/agent/run.mjs --batch full --repeats 3 --concurrency 3 --model sonnet
//
// Options
//   --batch <name>        folder under batches/ (default: a timestamp)
//   --tasks a,b           task ids from tasks.json (default: all)
//   --conditions a,b      aided,bare (default: both)
//   --repeats <n>         runs per task and condition (default 1)
//   --concurrency <n>     agents at once (default 2)
//   --model <name>        passed to claude --model (default: Claude Code's default)
//   --effort <level>      passed to claude --effort
//   --budget <usd>        per-run --max-budget-usd (default 5)
//   --timeout <minutes>   kill a run after this long (default 25)
//   --claude <path>       Claude Code binary (default: $BENCH_CLAUDE or "claude")
//   --force               rerun runs that already finished
//   --dry-run             prepare the run folders and print the command only
//
// Claude Code must be signed in (`claude auth login`) or have ANTHROPIC_API_KEY.
import { execFileSync, spawn } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

import { hashTree } from "./lib/files.mjs"

import {
  batchesRoot,
  buildPrompt,
  conditions,
  listOption,
  loadTasks,
  parseArgs,
  readJson,
  runId,
  templatesRoot,
  writeJson,
} from "./lib/config.mjs"

const options = parseArgs(process.argv.slice(2))
const allTasks = loadTasks()
const taskIds = listOption(options.tasks, allTasks.map((task) => task.id))
const conditionIds = listOption(options.conditions, Object.keys(conditions))
const repeats = Number(options.repeats ?? 1)
const concurrency = Number(options.concurrency ?? 2)
const timeoutMs = Number(options.timeout ?? 25) * 60_000
const budget = String(options.budget ?? 5)
const claude = String(options.claude ?? process.env.BENCH_CLAUDE ?? "claude")
const batch = String(options.batch ?? new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19))
const batchDir = path.join(batchesRoot, batch)

for (const id of conditionIds) {
  if (!fs.existsSync(path.join(templatesRoot, conditions[id].template, ".bench-ready"))) {
    throw new Error(`Template "${conditions[id].template}" is missing. Run node bench/agent/setup.mjs first.`)
  }
}

const claudeVersion = options.dryRun ? null : readClaudeVersion()
const templateInfo = readJson(path.join(templatesRoot, "templates.json"), {})
const batchFile = path.join(batchDir, "batch.json")
const previous = readJson(batchFile, {})
writeJson(batchFile, {
  ...previous,
  batch,
  updatedAt: new Date().toISOString(),
  createdAt: previous.createdAt ?? new Date().toISOString(),
  claudeVersion: claudeVersion ?? previous.claudeVersion ?? null,
  model: options.model ?? previous.model ?? "default",
  effort: options.effort ?? previous.effort ?? "default",
  banhatenVersion: templateInfo.banhatenVersion,
  tasks: [...new Set([...(previous.tasks ?? []), ...taskIds])],
  conditions: [...new Set([...(previous.conditions ?? []), ...conditionIds])],
  repeats: Math.max(previous.repeats ?? 0, repeats),
})

const jobs = []
for (const task of allTasks.filter((item) => taskIds.includes(item.id))) {
  for (let repeat = 1; repeat <= repeats; repeat += 1) {
    for (const conditionId of conditionIds) {
      jobs.push({ task, condition: conditions[conditionId], repeat })
    }
  }
}

console.log(`Batch ${batch}: ${jobs.length} run(s), ${concurrency} at a time → ${batchDir}`)
let next = 0
await Promise.all(Array.from({ length: Math.min(concurrency, jobs.length) }, async () => {
  while (next < jobs.length) {
    const job = jobs[next]
    next += 1
    await runJob(job)
  }
}))
console.log("Done. Score with: node bench/agent/score.mjs --batch " + batch)

function readClaudeVersion() {
  try {
    return execFileSync(claude, ["--version"], { encoding: "utf8", shell: needsShell(claude) }).trim()
  } catch (error) {
    throw new Error(`Could not run "${claude}". Pass --claude <path> or set BENCH_CLAUDE. (${error.message})`)
  }
}

function needsShell(command) {
  return process.platform === "win32" && /\.(cmd|bat)$/i.test(command)
}

async function runJob({ task, condition, repeat }) {
  const id = runId(task.id, condition.id, repeat)
  const runDir = path.join(batchDir, "runs", id)
  const projectDir = path.join(runDir, "project")
  const metaFile = path.join(runDir, "run.json")

  if (!options.force && readJson(metaFile)?.finishedAt) {
    console.log(`[skip] ${id} already ran`)
    return
  }

  prepareProject(condition, projectDir)
  writeJson(path.join(runDir, "before.json"), hashTree(projectDir))

  const prompt = buildPrompt(task)
  fs.writeFileSync(path.join(runDir, "prompt.txt"), prompt)
  const args = claudeArgs(condition)
  fs.writeFileSync(path.join(runDir, "command.txt"), [claude, ...args].map(quote).join(" ") + "\n")

  if (options.dryRun) {
    console.log(`[dry] ${id} prepared`)
    return
  }

  console.log(`[run] ${id}`)
  const started = Date.now()
  const outcome = await spawnAgent(args, prompt, projectDir, runDir)
  const transcript = readTranscript(path.join(runDir, "transcript.jsonl"))

  writeJson(metaFile, {
    id,
    task: task.id,
    locale: task.locale,
    condition: condition.id,
    repeat,
    model: options.model ?? "default",
    effort: options.effort ?? "default",
    startedAt: new Date(started).toISOString(),
    finishedAt: new Date().toISOString(),
    durationMs: Date.now() - started,
    exitCode: outcome.code,
    timedOut: outcome.timedOut,
    result: transcript.result,
    modelsUsed: transcript.models,
    toolCalls: transcript.toolCalls,
    deniedCalls: transcript.deniedCalls,
    failedCalls: transcript.failedCalls,
  })
  const cost = transcript.result?.total_cost_usd
  console.log(`[end] ${id} exit ${outcome.code}${outcome.timedOut ? " (timed out)" : ""} in ${Math.round((Date.now() - started) / 1000)}s${cost != null ? `, $${cost.toFixed(2)}` : ""}`)
}

function prepareProject(condition, projectDir) {
  const template = path.join(templatesRoot, condition.template)
  fs.rmSync(projectDir, { recursive: true, force: true })
  fs.mkdirSync(projectDir, { recursive: true })
  fs.cpSync(template, projectDir, {
    recursive: true,
    filter: (file) => {
      const relative = path.relative(template, file).replaceAll("\\", "/")
      return relative !== "node_modules" && !relative.startsWith("node_modules/") && relative !== ".bench-ready"
    },
  })
  // Every run shares the template's installed packages through one junction
  // per entry. The banhaten package is copied instead, so its docs sit inside
  // the agent's working folder: file tools refuse paths that resolve outside it.
  const sourceModules = path.join(template, "node_modules")
  const targetModules = path.join(projectDir, "node_modules")
  fs.mkdirSync(targetModules)
  for (const entry of fs.readdirSync(sourceModules)) {
    const source = path.join(sourceModules, entry)
    const target = path.join(targetModules, entry)
    if (entry === "banhaten") fs.cpSync(source, target, { recursive: true })
    else if (entry === ".bin" || entry === ".package-lock.json") fs.cpSync(source, target, { recursive: true })
    else fs.symlinkSync(source, target, "junction")
  }
}

function claudeArgs(condition) {
  const allowed = ["Bash(npx tsc:*)", "PowerShell(npx tsc:*)"]
  const denied = ["WebFetch", "WebSearch"]
  if (condition.mcp) {
    allowed.push("Bash(npx banhaten:*)", "PowerShell(npx banhaten:*)", "mcp__banhaten")
  } else {
    // npx would download the package from npm when it is not installed.
    denied.push("Bash(npx banhaten:*)", "PowerShell(npx banhaten:*)")
  }

  const args = [
    "-p",
    "--output-format", "stream-json",
    "--verbose",
    "--permission-mode", "acceptEdits",
    "--permission-prompts", "none",
    "--setting-sources", "project,local",
    "--strict-mcp-config",
    "--no-chrome",
    "--disable-slash-commands",
    "--no-session-persistence",
    "--max-budget-usd", budget,
    "--allowedTools", allowed.join(","),
    "--disallowedTools", denied.join(","),
  ]
  if (condition.mcp) args.push("--mcp-config", path.join(templatesRoot, "aided-mcp.json"))
  if (options.model) args.push("--model", String(options.model))
  if (options.effort) args.push("--effort", String(options.effort))
  return args
}

function quote(value) {
  return /[\s"*(),]/.test(value) ? `"${value.replaceAll('"', '\\"')}"` : value
}

function spawnAgent(args, prompt, cwd, runDir) {
  return new Promise((resolve) => {
    const out = fs.openSync(path.join(runDir, "transcript.jsonl"), "w")
    const err = fs.openSync(path.join(runDir, "stderr.log"), "w")
    const shell = needsShell(claude)
    const child = spawn(shell ? quote(claude) : claude, shell ? args.map(quote) : args, {
      cwd,
      shell,
      stdio: ["pipe", out, err],
      env: { ...process.env, CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1" },
      windowsHide: true,
    })
    let timedOut = false
    const timer = setTimeout(() => {
      timedOut = true
      killTree(child.pid)
    }, timeoutMs)
    child.stdin.end(prompt)
    child.on("close", (code) => {
      clearTimeout(timer)
      fs.closeSync(out)
      fs.closeSync(err)
      resolve({ code, timedOut })
    })
    child.on("error", (error) => {
      clearTimeout(timer)
      fs.appendFileSync(path.join(runDir, "stderr.log"), `${error.stack}\n`)
    })
  })
}

function killTree(pid) {
  if (!pid) return
  try {
    if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(pid), "/T", "/F"], { stdio: "ignore" })
    else process.kill(-pid, "SIGKILL")
  } catch {
    // Already gone.
  }
}

// Tool calls by name, with shell commands split out by what they ran. Calls
// that were refused for permission or came back as errors are counted apart,
// so "ran doctor" means doctor actually ran.
function readTranscript(file) {
  const toolCalls = {}
  const deniedCalls = {}
  const failedCalls = {}
  const models = new Set()
  const uses = new Map()
  let result = null
  if (!fs.existsSync(file)) return { toolCalls, deniedCalls, failedCalls, models: [], result }
  const events = fs.readFileSync(file, "utf8").split("\n").flatMap((line) => {
    try {
      return line.trim() ? [JSON.parse(line)] : []
    } catch {
      return []
    }
  })
  for (const event of events) {
    if (event.type === "assistant") {
      if (event.message?.model) models.add(event.message.model)
      for (const block of event.message?.content ?? []) {
        if (block.type === "tool_use") uses.set(block.id, toolLabel(block))
      }
    }
    if (event.type === "result") {
      const { result: _text, ...rest } = event
      result = rest
    }
  }
  const outcome = new Map()
  for (const event of events) {
    if (event.type !== "user") continue
    for (const block of event.message?.content ?? []) {
      if (block.type !== "tool_result" || !block.is_error) continue
      const text = JSON.stringify(block.content ?? "")
      outcome.set(block.tool_use_id, /Permission for this tool use was denied|requires approval/.test(text) ? "denied" : "failed")
    }
  }
  for (const [id, label] of uses) {
    const bucket = outcome.get(id) === "denied" ? deniedCalls : outcome.get(id) === "failed" ? failedCalls : toolCalls
    bucket[label] = (bucket[label] ?? 0) + 1
  }
  return { toolCalls, deniedCalls, failedCalls, models: [...models], result }
}

function toolLabel(block) {
  if ((block.name !== "Bash" && block.name !== "PowerShell") || typeof block.input?.command !== "string") return block.name
  // Paths contain "banhaten-agent-bench", so match the command word only.
  const subcommand = block.input.command.match(/(?:^|[\s;&|(])(?:npx\s+(?:--yes\s+)?)?banhaten\s+([a-z]+)/)
  if (subcommand) return `${block.name}:banhaten ${subcommand[1]}`
  if (/(?:^|[\s;&|(])(?:npx\s+)?tsc\b/.test(block.input.command)) return `${block.name}:tsc`
  return block.name
}
