import { parseArgs as parseNodeArgs } from "node:util"

const OPTION_DEFINITIONS = {
  cwd: { type: "string" },
  file: { type: "string" },
  "dry-run": { type: "boolean" },
  force: { type: "boolean" },
  help: { type: "boolean", short: "h" },
  json: { type: "boolean" },
  silent: { type: "boolean", short: "s" },
  version: { type: "boolean", short: "v" },
  write: { type: "boolean" },
  yes: { type: "boolean", short: "y" },
}

const GLOBAL_OPTIONS = ["help", "silent", "version", "yes"]

const COMMAND_SCHEMAS = {
  add: commandSchema({
    minPositionals: 1,
    maxPositionals: Number.POSITIVE_INFINITY,
    options: ["cwd", "dry-run", "force", "json"],
  }),
  diff: commandSchema({
    maxPositionals: Number.POSITIVE_INFINITY,
    options: ["cwd", "json"],
  }),
  docs: commandSchema({
    minPositionals: 1,
    maxPositionals: Number.POSITIVE_INFINITY,
    options: ["json"],
  }),
  doctor: commandSchema({
    maxPositionals: 0,
    options: ["cwd", "json"],
  }),
  help: commandSchema(),
  init: commandSchema({
    maxPositionals: 0,
    options: ["cwd", "dry-run", "force", "json"],
  }),
  list: commandSchema({ maxPositionals: 0, options: ["json"] }),
  mcp: commandSchema({ maxPositionals: 0 }),
  migrate: commandSchema({
    minPositionals: 1,
    maxPositionals: 1,
    options: ["cwd", "dry-run", "json", "write"],
  }),
  search: commandSchema({
    minPositionals: 1,
    maxPositionals: Number.POSITIVE_INFINITY,
    options: ["json"],
  }),
  update: commandSchema({
    maxPositionals: Number.POSITIVE_INFINITY,
    options: ["cwd", "dry-run", "force", "json"],
  }),
  version: commandSchema({ maxPositionals: 0 }),
  view: commandSchema({
    minPositionals: 1,
    maxPositionals: 1,
    options: ["file", "json"],
  }),
}

export function parseCommandLine(argv) {
  let parsed

  try {
    parsed = parseNodeArgs({
      allowPositionals: true,
      args: argv,
      options: OPTION_DEFINITIONS,
      strict: true,
      tokens: true,
    })
  } catch (error) {
    throw new Error(normalizeParseError(error))
  }

  assertNoDuplicateOptions(parsed.tokens)
  assertNonEmptyValueOptions(parsed.values)

  const [command, ...positionals] = parsed.positionals
  const flags = { ...parsed.values }

  if (command === undefined) {
    assertRootOptions(flags)
    return { command: undefined, flags, positionals }
  }

  const schema = COMMAND_SCHEMAS[command]
  if (!schema) {
    throw new Error(`unknown command "${command}"`)
  }

  assertAllowedOptions(command, flags, schema)

  if (!flags.help && !flags.version) {
    assertPositionalCount(command, positionals, schema)
  }

  return { command, flags, positionals }
}

function commandSchema({
  minPositionals = 0,
  maxPositionals = 0,
  options = [],
} = {}) {
  return {
    minPositionals,
    maxPositionals,
    options: new Set([...GLOBAL_OPTIONS, ...options]),
  }
}

function assertRootOptions(flags) {
  const allowed = new Set(GLOBAL_OPTIONS)
  for (const name of Object.keys(flags)) {
    if (!allowed.has(name)) {
      throw new Error(`option "--${name}" requires a command`)
    }
  }
}

function assertAllowedOptions(command, flags, schema) {
  for (const name of Object.keys(flags)) {
    if (!schema.options.has(name)) {
      throw new Error(`option "--${name}" is not valid for command "${command}"`)
    }
  }
}

function assertPositionalCount(command, positionals, schema) {
  if (positionals.length < schema.minPositionals) {
    if (command === "add") {
      throw new Error("missing component name. Try `banhaten add button`.")
    }
    if (command === "search") {
      throw new Error("missing search query. Try `banhaten search input`.")
    }
    if (command === "migrate") {
      throw new Error("missing migration name. Try `banhaten migrate sizes`.")
    }
    throw new Error(
      `missing argument for command "${command}"`
    )
  }

  if (positionals.length > schema.maxPositionals) {
    const unexpected = positionals[schema.maxPositionals]
    throw new Error(
      `unexpected argument "${unexpected}" for command "${command}"`
    )
  }
}

function assertNoDuplicateOptions(tokens) {
  const seen = new Set()

  for (const token of tokens) {
    if (token.kind !== "option") continue
    if (seen.has(token.name)) {
      throw new Error(`option "--${token.name}" was provided more than once`)
    }
    seen.add(token.name)
  }
}

function assertNonEmptyValueOptions(values) {
  for (const name of ["cwd", "file"]) {
    if (name in values && values[name].trim() === "") {
      throw new Error(`option "--${name}" requires a non-empty value`)
    }
  }
}

function normalizeParseError(error) {
  if (error?.code === "ERR_PARSE_ARGS_UNKNOWN_OPTION") {
    const match = error.message.match(/Unknown option '([^']+)'/)
    return match ? `unknown option "${match[1]}"` : error.message
  }

  if (error?.code === "ERR_PARSE_ARGS_INVALID_OPTION_VALUE") {
    const missing = error.message.match(/Option '([^']+)' argument missing/)
    if (missing) {
      const optionName = missing[1]
        .split(", ")
        .at(-1)
        .replace(/\s*<value>\s*$/, "")
        .trim()
      return `option "${optionName}" requires a value`
    }

    const ambiguous = error.message.match(/Option '([^']+)' argument is ambiguous/)
    if (ambiguous) return `option "${ambiguous[1]}" requires a value`

    const booleanValue = error.message.match(/Option '([^']+)' does not take an argument/)
    if (booleanValue) return `option "${booleanValue[1]}" does not take a value`
  }

  return error?.message || String(error)
}
