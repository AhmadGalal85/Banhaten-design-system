// `banhaten migrate sizes`: rewrite old control `size` values in a consumer
// project to the shared size scale (xs 28, sm 32, md 36, lg 40, xl 48,
// 2xl 52). The old and new names overlap, so an old `size="sm"` still
// type-checks after `banhaten update` and silently renders one step smaller.
//
// Every value is mapped in a single pass from the old name to the new one and
// never chained. Because the name sets overlap, running the map twice would
// shift sizes again, so the planner refuses to run when it cannot tell which
// scale the project is on: a `migrations.sizes` record in the install receipt
// means it already ran, and names that only exist on the new scale (Button
// "md", "2xl", ButtonGroup "lg", Input "sm", ...) mean the project was
// migrated by hand.

import fs from "node:fs/promises"
import path from "node:path"

import { findTokenBlockRange } from "./global-css.js"
import {
  createBracketRange,
  findMatchingBracket,
  findObjectProperty,
  parseImportDeclarations,
  skipWhitespaceAndComments,
} from "./source-scanner.js"

export const SIZE_MIGRATION_ID = "sizes"

const BUTTON_MAP = Object.freeze({
  xs: "sm",
  sm: "md",
  lg: "xl",
  xl: "2xl",
  "icon-2xs": "icon-xs",
  "icon-xs": "icon-sm",
  "icon-sm": "icon-md",
  "icon-lg": "icon-xl",
  "icon-xl": "icon-2xl",
})

// oldOnly: names that exist only on the old scale for that component.
// newOnly: names that exist only on the new scale. Seeing one proves the
// project (or that line) was already migrated.
const BUTTON = {
  family: "Button",
  map: BUTTON_MAP,
  oldOnly: ["xs", "icon-2xs"],
  newOnly: ["md", "2xl", "icon-md", "icon-2xl"],
}
// The old Toolbar buttons had xs, sm, default and icon-xs, icon-sm, icon, so
// lg and icon-lg only exist on the new scale there.
const TOOLBAR = {
  family: "Button",
  map: BUTTON_MAP,
  oldOnly: ["xs", "icon-xs"],
  newOnly: ["md", "lg", "icon-md", "icon-lg"],
}
const GROUP = {
  family: "ButtonGroup",
  map: Object.freeze({ xs: "sm", sm: "md", md: "lg" }),
  oldOnly: ["xs"],
  newOnly: ["lg"],
}
const FIELD = {
  family: "Input",
  map: Object.freeze({ md: "sm", lg: "md", comfortable: "lg" }),
  oldOnly: ["comfortable"],
  newOnly: ["sm"],
}
const NATIVE_FIELD = {
  family: "NativeSelect",
  map: Object.freeze({ md: "sm", lg: "md" }),
  oldOnly: ["lg"],
  newOnly: ["sm"],
}
const TABS = {
  family: "Tabs",
  map: Object.freeze({ md: "lg", sm: "md", xs: "sm" }),
  oldOnly: ["xs"],
  newOnly: ["lg"],
}
const SKELETON_BUTTON = {
  family: "SkeletonButton",
  map: Object.freeze({ sm: "md", lg: "xl", xl: "2xl" }),
  oldOnly: ["sm"],
  newOnly: ["md", "2xl"],
}

export const SIZE_PROP_MAPS = Object.freeze({
  Button: BUTTON,
  InputGroupButton: BUTTON,
  ToolbarButton: TOOLBAR,
  ToolbarIconButton: TOOLBAR,
  ButtonGroup: GROUP,
  ButtonGroupItem: GROUP,
  ToggleGroup: GROUP,
  ToggleGroupItem: GROUP,
  Input: FIELD,
  Select: FIELD,
  SelectTrigger: FIELD,
  InputOTP: FIELD,
  Autocomplete: FIELD,
  NativeSelect: NATIVE_FIELD,
  InputGroup: NATIVE_FIELD,
  SkeletonButton: SKELETON_BUTTON,
  Tabs: TABS,
  TabsList: TABS,
})

export const SIZE_CALL_MAPS = Object.freeze({
  buttonVariants: BUTTON,
  toolbarButtonVariants: TOOLBAR,
})

const BUTTON_TOKEN_SHIFT = { "2xs": "xs", xs: "sm", sm: "md", md: "lg", lg: "xl", xl: "2xl" }
const GROUP_TOKEN_SHIFT = { xs: "sm", sm: "md", md: "lg" }
const FIELD_TOKEN_SHIFT = { md: "sm", lg: "md", comfortable: "lg" }

// One alternation, so each token is renamed exactly once per run.
const TOKEN_PATTERN = new RegExp(
  "--bh-(?:" +
    [
      "button-(2xs|xs|sm|md|lg|xl)-(height|padding-x|padding-y)",
      "button-gap-(xs)",
      "button-group-(xs|sm|md)-([a-z0-9-]*[a-z0-9])",
      "input-(md|lg|comfortable)-(height|padding-x)",
      "select-trigger-(height|padding-y)-(md|lg|comfortable)",
      "input-otp-slot-(md|lg|comfortable)-width",
    ].join("|") +
    ")(?![\\w-])",
  "g"
)
const OLD_ONLY_TOKEN_PATTERN = new RegExp(
  "--bh-(?:" +
    [
      "button-2xs-(?:height|padding-x|padding-y)",
      "button-gap-xs",
      "button-group-xs-[a-z0-9-]*[a-z0-9]",
      "input-comfortable-(?:height|padding-x)",
      "select-trigger-(?:height|padding-y)-comfortable",
      "input-otp-slot-comfortable-width",
    ].join("|") +
    ")(?![\\w-])",
  "g"
)
const NEW_ONLY_TOKEN_PATTERN = new RegExp(
  "--bh-(?:" +
    [
      "button-2xl-(?:height|padding-x|padding-y)",
      "button-gap-sm",
      "button-group-lg-[a-z0-9-]*[a-z0-9]",
      "input-sm-(?:height|padding-x)",
      "select-trigger-(?:height|padding-y)-sm",
      "input-otp-slot-sm-width",
    ].join("|") +
    ")(?![\\w-])",
  "g"
)

const OLD_SIZE_NAMES = new Set(
  [...Object.values(SIZE_PROP_MAPS)].flatMap((entry) => Object.keys(entry.map))
)
const DATA_SIZE_PATTERN = /data-size\s*[~|^$*]?=\s*(?:\{\s*)?\\?["'`]?([\w-]+)/g

const SOURCE_EXTENSIONS = new Set([
  ".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts",
])
const STYLE_EXTENSIONS = new Set([".css", ".scss", ".sass", ".less", ".pcss"])
const SKIPPED_DIRECTORIES = new Set([
  "node_modules",
  "bower_components",
  "dist",
  "build",
  "out",
  "coverage",
  "storybook-static",
])
const MAX_SCANNED_FILE_BYTES = 2 * 1024 * 1024

// Fingerprints of installed component files that still carry the old names.
const OLD_SCALE_COMPONENT_FINGERPRINTS = {
  "button.tsx": /["']icon-2xs["']\s*:/,
  "input.tsx": /\bcomfortable\s*:\s*["'`]/,
}

export async function planSizeMigration({ cwd, uiAlias, uiDirectory, receipt }) {
  const recorded = receipt?.migrations?.[SIZE_MIGRATION_ID]
  if (recorded) {
    return {
      status: "already-applied",
      recorded,
      files: [],
      changes: [],
      followUps: [],
      evidence: { old: [], new: [] },
    }
  }

  const context = {
    cwd,
    uiAlias: normalizeAlias(uiAlias),
    uiDirectory: path.resolve(uiDirectory),
  }
  const scanned = []
  const evidence = { old: [], new: [] }
  const followUps = []

  for (const filePath of await collectProjectFiles(context)) {
    const extension = path.extname(filePath).toLowerCase()
    const source = await fs.readFile(filePath, "utf8")
    const file = relative(cwd, filePath)
    const lines = createLineIndex(source)
    const scan = { filePath, file, source, lines, edits: [], followUps: [], blockRange: null }

    if (STYLE_EXTENSIONS.has(extension)) {
      scanStyleFile(scan, evidence)
    } else {
      scanSourceFile(scan, context, evidence)
    }

    scanDataSizeSelectors(scan)
    scanned.push(scan)
  }

  if (evidence.new.length > 0 && evidence.old.length > 0) {
    throw new Error(
      "this project mixes old and new size names, so it looks partly migrated and " +
        "the old names cannot be told apart from new ones.\n" +
        `  Old-scale names: ${formatEvidence(evidence.old)}\n` +
        `  New-scale names: ${formatEvidence(evidence.new)}\n` +
        "Finish the remaining sizes by hand (see the map in docs/design-system/registry-and-cli.md), " +
        "or revert the partial migration and run `banhaten migrate sizes` again."
    )
  }

  if (evidence.new.length > 0) {
    return {
      status: "already-on-new-scale",
      files: [],
      changes: [],
      followUps: [],
      evidence,
    }
  }

  const files = []
  const changes = []
  for (const scan of scanned) {
    followUps.push(...scan.followUps)
    if (scan.edits.length === 0) continue

    const edits = [...scan.edits].sort((left, right) => left.start - right.start)
    let next = ""
    let cursor = 0
    for (const edit of edits) {
      next += scan.source.slice(cursor, edit.start) + edit.to
      cursor = edit.end
      changes.push({
        file: scan.file,
        line: edit.line,
        kind: edit.kind,
        component: edit.component,
        from: edit.from,
        to: edit.to,
      })
    }
    next += scan.source.slice(cursor)
    files.push({
      filePath: scan.filePath,
      file: scan.file,
      current: scan.source,
      next,
      changes: edits.length,
    })
  }

  followUps.push(...(await findOldScaleComponents(context)))

  return {
    status: "migrate",
    files,
    changes,
    followUps,
    evidence,
  }
}

export function printSizeMigration(report, runtimeOptions) {
  if (runtimeOptions.json) {
    console.log(JSON.stringify(report, null, 2))
    return
  }
  if (runtimeOptions.silent) return

  console.log(`${report.dryRun ? "Dry run: " : ""}${report.title}`)
  for (const note of report.notes) console.log(`- ${note}`)

  const changesByFile = new Map()
  for (const change of report.changes) {
    if (!changesByFile.has(change.file)) changesByFile.set(change.file, [])
    changesByFile.get(change.file).push(change)
  }

  for (const write of report.writes) {
    console.log(`- ${write.status} ${write.file}${write.changes ? ` (${plural(write.changes, "change")})` : ""}`)
    for (const change of changesByFile.get(write.file) || []) {
      console.log(`    ${change.line}: ${describeChange(change)}`)
    }
  }

  if (report.followUps.length > 0) {
    console.log("\nManual follow-ups:")
    for (const item of report.followUps) {
      console.log(`- ${item.file}:${item.line} ${item.reason}`)
      if (item.text) console.log(`    ${item.text}`)
    }
  }

  if (report.dryRun && report.changes.length > 0) {
    console.log("\nRe-run with --write to apply these changes.")
  }
}

export function describeChange(change) {
  if (change.kind === "token") return `${change.from} -> ${change.to}`
  if (change.kind === "call") {
    return `${change.component}({ size: "${change.from}" }) -> "${change.to}"`
  }
  return `${change.component} size "${change.from}" -> "${change.to}"`
}

function scanSourceFile(scan, context, evidence) {
  const bindings = collectBindings(scan, context)

  if (bindings.tags.size > 0 || bindings.namespaces.size > 0) {
    scanJsxTags(scan, bindings, evidence)
  }
  if (bindings.calls.size > 0) {
    scanVariantCalls(scan, bindings, evidence)
  }

  // Token names in class strings or style objects: count them as evidence but
  // leave them to the author, since the brief only rewrites CSS overrides.
  for (const match of scan.source.matchAll(TOKEN_PATTERN)) {
    scan.followUps.push(
      followUp(scan, match.index, `uses ${match[0]}; rename it to ${renameToken(match)}`)
    )
  }
  collectTokenEvidence(scan, evidence, null)
}

function scanStyleFile(scan, evidence) {
  let blockRange = null
  try {
    blockRange = findTokenBlockRange(scan.source, scan.file)
    scan.blockRange = blockRange
  } catch (error) {
    scan.blockRange = { start: 0, end: scan.source.length }
    scan.followUps.push({
      file: scan.file,
      line: 1,
      reason: `${error.message} Token overrides in this file were not checked.`,
      text: "",
    })
    return
  }

  for (const match of scan.source.matchAll(TOKEN_PATTERN)) {
    if (insideRange(blockRange, match.index)) continue
    const to = renameToken(match)
    scan.edits.push({
      start: match.index,
      end: match.index + match[0].length,
      line: lineAt(scan.lines, match.index),
      kind: "token",
      component: null,
      from: match[0],
      to,
    })
  }

  collectTokenEvidence(scan, evidence, blockRange)
}

function collectTokenEvidence(scan, evidence, blockRange) {
  for (const [pattern, bucket] of [
    [OLD_ONLY_TOKEN_PATTERN, evidence.old],
    [NEW_ONLY_TOKEN_PATTERN, evidence.new],
  ]) {
    for (const match of scan.source.matchAll(pattern)) {
      if (insideRange(blockRange, match.index)) continue
      bucket.push({
        file: scan.file,
        line: lineAt(scan.lines, match.index),
        label: match[0],
      })
    }
  }
}

function renameToken(match) {
  const [
    ,
    buttonSize,
    buttonPart,
    buttonGap,
    groupSize,
    groupPart,
    fieldSize,
    fieldPart,
    selectPart,
    selectSize,
    otpSize,
  ] = match

  if (buttonSize) return `--bh-button-${BUTTON_TOKEN_SHIFT[buttonSize]}-${buttonPart}`
  if (buttonGap) return "--bh-button-gap-sm"
  if (groupSize) return `--bh-button-group-${GROUP_TOKEN_SHIFT[groupSize]}-${groupPart}`
  if (fieldSize) return `--bh-input-${FIELD_TOKEN_SHIFT[fieldSize]}-${fieldPart}`
  if (selectSize) return `--bh-select-trigger-${selectPart}-${FIELD_TOKEN_SHIFT[selectSize]}`
  if (otpSize) return `--bh-input-otp-slot-${FIELD_TOKEN_SHIFT[otpSize]}-width`
  throw new Error(`unexpected token ${match[0]}`)
}

function collectBindings(scan, context) {
  const tags = new Map()
  const calls = new Map()
  const namespaces = new Set()
  let declarations = []

  try {
    declarations = parseImportDeclarations(scan.source)
  } catch {
    return { tags, calls, namespaces }
  }

  for (const declaration of declarations) {
    if (!isUiModule(declaration.moduleSpecifier, scan.filePath, context)) continue

    const text = scan.source.slice(declaration.start, declaration.end)
    const clause = text
      .replace(/^import\s+/, "")
      .replace(/\s+from\s*["'][^"']*["'][\s;]*$/, "")
    if (/^type\s/.test(clause)) continue

    const namespace = clause.match(/\*\s*as\s+([A-Za-z_$][\w$]*)/)
    if (namespace) namespaces.add(namespace[1])

    const open = clause.indexOf("{")
    const close = clause.lastIndexOf("}")
    if (open === -1 || close < open) continue

    for (const rawSpecifier of clause.slice(open + 1, close).split(",")) {
      const specifier = rawSpecifier.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "").trim()
      if (!specifier || specifier.startsWith("type ")) continue
      const match = specifier.match(/^([A-Za-z_$][\w$]*)(?:\s+as\s+([A-Za-z_$][\w$]*))?$/)
      if (!match) continue
      const imported = match[1]
      const local = match[2] || imported
      if (SIZE_PROP_MAPS[imported]) tags.set(local, imported)
      if (SIZE_CALL_MAPS[imported]) calls.set(local, imported)
    }
  }

  return { tags, calls, namespaces }
}

function scanJsxTags(scan, bindings, evidence) {
  const { source } = scan
  const tagPattern = /<([A-Za-z_$][\w$]*)(?:\.([A-Za-z_$][\w$]*))?/g

  for (const match of source.matchAll(tagPattern)) {
    // `Foo<Button>` is a type argument, not JSX; `return <Button` is JSX.
    if (!canStartJsx(source, match.index)) continue

    const component = match[2]
      ? bindings.namespaces.has(match[1]) && SIZE_PROP_MAPS[match[2]] ? match[2] : null
      : bindings.tags.get(match[1])
    if (!component) continue

    const tagName = match[0].slice(1)
    const attributes = parseJsxAttributes(source, match.index + match[0].length)
    if (!attributes) {
      scan.followUps.push(
        followUp(scan, match.index, `could not read the <${tagName}> props; check its size by hand`)
      )
      continue
    }

    const entry = SIZE_PROP_MAPS[component]
    const size = attributes.attributes.find((attribute) => attribute.name === "size")
    for (const spread of attributes.spreads) {
      // A later `size` prop wins over anything the spread sets.
      if (size && size.start > spread.start) continue
      const text = source.slice(spread.start, spread.end)
      // An inline object shows its keys; anything else (`{...props}`, `{...getProps()}`) may set size.
      const inlineObject = /^\{\s*\.\.\.\s*\{/.test(text)
      if (inlineObject && !/\bsize\b/.test(text)) continue
      const reason = inlineObject ? "spreads props that set size" : `spreads ${text} that may set size`
      scan.followUps.push(
        followUp(scan, spread.start, `<${tagName}> ${reason}; map the value by hand (${describeMap(entry)})`)
      )
    }

    if (!size) continue
    if (size.kind === "boolean") continue

    const literal = size.kind === "string"
      ? { start: size.valueStart, end: size.valueEnd, value: source.slice(size.valueStart, size.valueEnd) }
      : readLiteralExpression(source, size.valueStart, size.valueEnd)

    if (!literal) {
      scan.followUps.push(
        followUp(scan, size.start, `<${tagName}> size is not a string literal; map the value by hand (${describeMap(entry)})`)
      )
      continue
    }

    recordValue(scan, evidence, {
      entry,
      component,
      kind: "prop",
      literal,
      label: `<${tagName}> size "${literal.value}"`,
    })
  }
}

function scanVariantCalls(scan, bindings, evidence) {
  const { source } = scan

  for (const [local, imported] of bindings.calls) {
    const pattern = new RegExp(`(?<![\\w$.])${escapeRegExp(local)}\\s*\\(`, "g")
    const entry = SIZE_CALL_MAPS[imported]

    for (const match of source.matchAll(pattern)) {
      const argumentStart = skipWhitespaceAndComments(source, match.index + match[0].length)
      if (source[argumentStart] === ")") continue

      if (source[argumentStart] !== "{") {
        scan.followUps.push(
          followUp(scan, match.index, `${local}() gets its options from a variable; map any size by hand (${describeMap(entry)})`)
        )
        continue
      }

      let property
      try {
        property = findObjectProperty(
          source,
          createBracketRange(source, argumentStart, "{"),
          "size"
        )
      } catch {
        scan.followUps.push(
          followUp(scan, match.index, `${local}() size is not a plain property; map the value by hand (${describeMap(entry)})`)
        )
        continue
      }
      if (!property) continue

      const literal = readLiteralExpression(source, property.valueStart, property.valueEnd)
      if (!literal) {
        scan.followUps.push(
          followUp(scan, property.start, `${local}() size is not a string literal; map the value by hand (${describeMap(entry)})`)
        )
        continue
      }

      recordValue(scan, evidence, {
        entry,
        component: imported,
        kind: "call",
        literal,
        label: `${local}({ size: "${literal.value}" })`,
      })
    }
  }
}

function recordValue(scan, evidence, { entry, component, kind, literal, label }) {
  const line = lineAt(scan.lines, literal.start)
  if (entry.newOnly.includes(literal.value)) {
    evidence.new.push({ file: scan.file, line, label })
  } else if (entry.oldOnly.includes(literal.value)) {
    evidence.old.push({ file: scan.file, line, label })
  }

  const to = entry.map[literal.value]
  if (!to) return

  scan.edits.push({
    start: literal.start,
    end: literal.end,
    line,
    kind,
    component,
    from: literal.value,
    to,
  })
}

function scanDataSizeSelectors(scan) {
  for (const match of scan.source.matchAll(DATA_SIZE_PATTERN)) {
    if (insideRange(scan.blockRange, match.index)) continue
    if (!OLD_SIZE_NAMES.has(match[1])) continue
    scan.followUps.push(
      followUp(scan, match.index, `data-size "${match[1]}" may name an old size; check the selector against the new scale`)
    )
  }
}

// Read JSX attributes from just after the tag name up to `>` or `/>`.
// Returns null when the syntax is not something this scanner understands.
function parseJsxAttributes(source, index) {
  const attributes = []
  const spreads = []

  if (source[index] === "<") return null

  while (index < source.length) {
    index = skipWhitespaceAndComments(source, index)
    const char = source[index]

    if (char === ">") return { attributes, spreads }
    if (char === "/" && source[index + 1] === ">") return { attributes, spreads }

    if (char === "{") {
      const end = matchBrace(source, index)
      if (end === -1) return null
      spreads.push({ start: index, end: end + 1 })
      index = end + 1
      continue
    }

    const name = /[A-Za-z_$][\w$:.-]*/y
    name.lastIndex = index
    const nameMatch = name.exec(source)
    if (!nameMatch) return null

    const start = index
    index = skipWhitespaceAndComments(source, index + nameMatch[0].length)
    if (source[index] !== "=") {
      attributes.push({ name: nameMatch[0], kind: "boolean", start })
      continue
    }

    index = skipWhitespaceAndComments(source, index + 1)
    const quote = source[index]
    if (quote === "\"" || quote === "'") {
      const close = source.indexOf(quote, index + 1)
      if (close === -1) return null
      attributes.push({
        name: nameMatch[0],
        kind: "string",
        start,
        valueStart: index + 1,
        valueEnd: close,
      })
      index = close + 1
      continue
    }

    if (quote === "{") {
      const close = matchBrace(source, index)
      if (close === -1) return null
      attributes.push({
        name: nameMatch[0],
        kind: "expression",
        start,
        valueStart: index + 1,
        valueEnd: close,
      })
      index = close + 1
      continue
    }

    return null
  }

  return null
}

// A whole-expression string literal: "md", 'md' or `md` (no interpolation).
function readLiteralExpression(source, start, end) {
  const text = source.slice(start, end)
  const match = text.match(/^(\s*)(["'`])([\w-]*)\2\s*$/)
  if (!match) return null
  const valueStart = start + match[1].length + 1
  return { start: valueStart, end: valueStart + match[3].length, value: match[3] }
}

function matchBrace(source, index) {
  try {
    return findMatchingBracket(source, index, "{", "}")
  } catch {
    return -1
  }
}

async function findOldScaleComponents(context) {
  const followUps = []
  for (const [fileName, pattern] of Object.entries(OLD_SCALE_COMPONENT_FINGERPRINTS)) {
    const filePath = path.join(context.uiDirectory, fileName)
    let source
    try {
      source = await fs.readFile(filePath, "utf8")
    } catch {
      continue
    }
    const match = source.match(pattern)
    if (!match) continue
    followUps.push({
      file: relative(context.cwd, filePath),
      line: lineAt(createLineIndex(source), match.index),
      reason: "is still the old-scale component; run `banhaten update` so it accepts the new size names",
      text: "",
    })
  }
  return followUps
}

async function collectProjectFiles(context) {
  const files = []

  async function walk(directory) {
    let entries
    try {
      entries = await fs.readdir(directory, { withFileTypes: true })
    } catch {
      return
    }
    entries.sort((left, right) => left.name.localeCompare(right.name))

    for (const entry of entries) {
      const target = path.join(directory, entry.name)
      if (entry.isDirectory()) {
        if (entry.name.startsWith(".") || SKIPPED_DIRECTORIES.has(entry.name)) continue
        if (samePath(target, context.uiDirectory)) continue
        await walk(target)
        continue
      }
      if (!entry.isFile()) continue

      const extension = path.extname(entry.name).toLowerCase()
      if (!SOURCE_EXTENSIONS.has(extension) && !STYLE_EXTENSIONS.has(extension)) continue
      const stats = await fs.stat(target)
      if (stats.size > MAX_SCANNED_FILE_BYTES) continue
      files.push(target)
    }
  }

  await walk(context.cwd)
  return files
}

function isUiModule(specifier, filePath, context) {
  if (specifier === context.uiAlias || specifier.startsWith(`${context.uiAlias}/`)) {
    return true
  }
  if (specifier.startsWith("./") || specifier.startsWith("../")) {
    const resolved = path.resolve(path.dirname(filePath), specifier)
    return isInsideOrSame(context.uiDirectory, resolved)
  }
  return false
}

function normalizeAlias(alias) {
  return String(alias || "@/components/ui").replace(/\/+$/, "")
}

function describeMap(entry) {
  return Object.entries(entry.map)
    .map(([from, to]) => `${from}->${to}`)
    .join(", ")
}

function formatEvidence(items) {
  const shown = items.slice(0, 5).map((item) => `${item.file}:${item.line} ${item.label}`)
  const more = items.length > shown.length ? ` and ${items.length - shown.length} more` : ""
  return `${shown.join("; ")}${more}`
}

function followUp(scan, index, reason) {
  const line = lineAt(scan.lines, index)
  return {
    file: scan.file,
    line,
    reason,
    text: lineText(scan, line),
  }
}

function lineText(scan, line) {
  const start = scan.lines[line - 1]
  const end = line < scan.lines.length ? scan.lines[line] : scan.source.length
  const text = scan.source.slice(start, end).trim()
  return text.length > 140 ? `${text.slice(0, 137)}...` : text
}

function createLineIndex(source) {
  const starts = [0]
  for (let index = 0; index < source.length; index += 1) {
    if (source[index] === "\n") starts.push(index + 1)
  }
  return starts
}

function lineAt(starts, index) {
  let low = 0
  let high = starts.length - 1
  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    if (starts[middle] <= index) low = middle
    else high = middle - 1
  }
  return low + 1
}

const KEYWORDS_BEFORE_JSX = new Set([
  "return", "yield", "await", "default", "case", "else", "do", "in", "of",
])

function canStartJsx(source, index) {
  let cursor = index - 1
  while (cursor >= 0 && /\s/.test(source[cursor])) cursor -= 1
  if (cursor < 0) return true

  const char = source[cursor]
  if (char === ")" || char === "]") return false
  if (!/[\w$]/.test(char)) return true

  let wordStart = cursor
  while (wordStart > 0 && /[\w$]/.test(source[wordStart - 1])) wordStart -= 1
  return KEYWORDS_BEFORE_JSX.has(source.slice(wordStart, cursor + 1))
}

function insideRange(range, index) {
  return Boolean(range) && index >= range.start && index < range.end
}

function isInsideOrSame(parent, child) {
  const relativePath = path.relative(parent, child)
  return relativePath === "" || (!relativePath.startsWith("..") && !path.isAbsolute(relativePath))
}

function samePath(left, right) {
  return path.relative(left, right) === ""
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function plural(count, noun) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`
}

function relative(cwd, targetPath) {
  return path.relative(cwd, targetPath).replaceAll("\\", "/")
}
