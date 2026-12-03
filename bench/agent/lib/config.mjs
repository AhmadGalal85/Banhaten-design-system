// Shared paths, conditions and the prompt for the agent benchmark.
//
// Two conditions get the same app and the same installed components, so the
// difference between them is only Banhaten's agent layer:
//   aided  components + .banhaten/USAGE.md (pulled in by CLAUDE.md) + the
//          banhaten package, so the agent can run search/docs/view/doctor and
//          reach the MCP server
//   bare   the same components copied into src/components/ui, with no usage
//          rules, no CLI, no MCP and no docs
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

export const benchRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
export const repoRoot = path.resolve(benchRoot, "..", "..")

// Runs live outside the repository so the agent never sees this repository's
// CLAUDE.md files, memory or sources while it works.
export const workRoot = path.resolve(process.env.BANHATEN_BENCH_DIR ?? path.join(repoRoot, "..", "banhaten-agent-bench"))
export const templatesRoot = path.join(workRoot, "templates")
export const batchesRoot = path.join(workRoot, "batches")

export const conditions = {
  aided: {
    id: "aided",
    label: "Banhaten with its agent layer",
    template: "aided",
    mcp: true,
  },
  bare: {
    id: "bare",
    label: "Same components, no agent layer",
    template: "bare",
    mcp: false,
  },
}

export function loadTasks() {
  const source = JSON.parse(fs.readFileSync(path.join(benchRoot, "tasks.json"), "utf8"))
  return source.tasks
}

// Identical for every condition. The task never names a component.
export function buildPrompt(task) {
  return [
    "This is a React 19 + TypeScript + Tailwind CSS v4 app. Its design system is already installed: components in src/components/ui, styles in src/index.css.",
    "",
    "Build the following screen.",
    "",
    task.prompt,
    "",
    "Requirements:",
    "- Put the screen in src/screens/Screen.tsx as its default export. App.tsx already renders it as the whole page. You may add more files under src/screens/.",
    "- Do not change files outside src/screens/.",
    "- Use realistic sample data written inline. No network calls.",
    "- Before you finish, run `npx tsc --noEmit -p tsconfig.app.json` and fix any errors it reports.",
  ].join("\n")
}

export function runId(taskId, conditionId, repeat) {
  return `${taskId}__${conditionId}__r${repeat}`
}

export function parseArgs(argv, defaults = {}) {
  const options = { ...defaults }
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index]
    if (!argument.startsWith("--")) {
      options._ = [...(options._ ?? []), argument]
      continue
    }
    const [rawKey, inlineValue] = argument.slice(2).split("=", 2)
    const key = rawKey.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
    if (inlineValue !== undefined) {
      options[key] = inlineValue
    } else if (argv[index + 1] && !argv[index + 1].startsWith("--")) {
      options[key] = argv[index + 1]
      index += 1
    } else {
      options[key] = true
    }
  }
  return options
}

export function listOption(value, all) {
  if (!value || value === true) return all
  const wanted = String(value).split(",").map((item) => item.trim()).filter(Boolean)
  const unknown = wanted.filter((item) => !all.includes(item))
  if (unknown.length) throw new Error(`Unknown value(s): ${unknown.join(", ")}. Known: ${all.join(", ")}`)
  return wanted
}

export function readJson(file, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"))
  } catch {
    return fallback
  }
}

export function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
}
