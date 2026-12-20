import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const contract = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "registry", "component-contract.json"), "utf8")
)

export const capabilityKeys = Object.keys(contract.capabilities)
export const previewInstall = "Preview only. Installation will be available after the first npm release."
export const registryContractStart = "<!-- registry-contract:start -->"
export const registryContractEnd = "<!-- registry-contract:end -->"
export const componentStatusStart = "<!-- component-status:start -->"
export const componentStatusEnd = "<!-- component-status:end -->"
export const lifecycleLabels = {
  stable: "Stable",
  beta: "Beta",
  deprecated: "Deprecated",
}
/** The Banhaten Design system 3.0 library file every `figma` link points into. */
export const figmaLibraryFileKey = "LVAWtr5A5oEcAvsBmk6vdt"
export const accessibilityStatusStart = "<!-- accessibility-status:start -->"
export const accessibilityStatusEnd = "<!-- accessibility-status:end -->"
/** Runs axe-core on every component page, and the RTL/324px sweep, in CI. */
export const accessibilitySweepSpec = "playground/e2e/component-quality.spec.ts"
export const recentChangesStart = "<!-- recent-changes:start -->"
export const recentChangesEnd = "<!-- recent-changes:end -->"
/** How many changelog entries a component page shows before pointing at CHANGELOG.md. */
export const recentChangesLimit = 6
export const doDontStart = "<!-- do-dont:start -->"
export const doDontEnd = "<!-- do-dont:end -->"
export const keyboardStart = "<!-- keyboard:start -->"
export const keyboardEnd = "<!-- keyboard:end -->"
export const usageGuidanceStart = "<!-- usage-guidance:start -->"
export const usageGuidanceEnd = "<!-- usage-guidance:end -->"

/** The required usage-guidance fields, in the order the docs show them. */
export const usageGuidanceKeys = ["recommendedFor", "avoidWhen"]

/**
 * The block under the page title: the contract's lifecycle, tier and first
 * release, so the support promise is the first thing a reader sees, then the
 * Figma page and main components when the library has them.
 */
export function componentStatusBlock(component) {
  const lifecycle = lifecycleLabels[component.lifecycle] ?? component.lifecycle
  const tier = component.status === "expanded" ? "pattern" : "component"
  const released =
    component.since === "unreleased"
      ? "not released yet"
      : `available since ${component.since}`
  const lines = [
    componentStatusStart,
    `> **${lifecycle}** ${tier}, ${released}. See the [release policy](../release-policy.md) for what each lifecycle promises.`,
  ]
  const figma = figmaLine(component.figma)
  if (figma) lines.push(">", figma)
  lines.push(componentStatusEnd)
  return lines.join("\n")
}

function figmaLine(figma) {
  if (!figma) return null
  const links = (figma.components ?? []).map(
    (component) => `[${component.name}](${component.url})`
  )
  return links.length > 0
    ? `> **Figma:** [library page](${figma.page}), main components ${links.join(", ")}.`
    : `> **Figma:** [library page](${figma.page}).`
}

/**
 * The "When to use" section rendered from the contract's `recommendedFor`
 * and `avoidWhen`. It is the first section of every component page so readers
 * and agents meet the fit rules before the API.
 */
export function usageGuidanceBlock(component) {
  const list = (items = []) => items.map((item) => `- ${item}`)
  return [
    usageGuidanceStart,
    "## When to use",
    "",
    "Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.",
    "",
    "### Use it for",
    "",
    ...list(component.recommendedFor),
    "",
    "### Avoid",
    "",
    ...list(component.avoidWhen),
    usageGuidanceEnd,
  ].join("\n")
}

/**
 * The "Keyboard" section rendered from the contract's `keyboard` rows, or
 * null when the contract documents none. A Where column appears only when a
 * row names the focus context it applies to.
 */
export function keyboardBlock(component) {
  const rows = component.keyboard ?? []
  if (rows.length === 0) return null

  const hasContext = rows.some((row) => row.context)
  const header = hasContext ? "| Where | Keys | Action |" : "| Keys | Action |"
  const divider = hasContext ? "| --- | --- | --- |" : "| --- | --- |"
  const line = (row) => {
    const keys = row.keys.map((key) => `\`${key}\``).join(" or ")
    const cells = [keys, escapeTableCell(row.action)]
    if (hasContext) cells.unshift(escapeTableCell(row.context ?? ""))
    return `| ${cells.join(" | ")} |`
  }

  return [
    keyboardStart,
    "## Keyboard",
    "",
    "Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.",
    "",
    header,
    divider,
    ...rows.map(line),
    keyboardEnd,
  ].join("\n")
}

/**
 * The "Accessibility status" table: what the test suite proves for this
 * component, generated from registry/accessibility-status.json. A row says
 * Tested only when a test case backs it.
 */
export function accessibilityStatusBlock(status) {
  const rows = accessibilityStatusRows(status).map(
    (row) => `| ${row.check} | ${row.status} | ${escapeTableCell(row.evidence)} |`
  )
  return [
    accessibilityStatusStart,
    "## Accessibility status",
    "",
    "Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.",
    "",
    "| Check | Status | Evidence |",
    "| --- | --- | --- |",
    ...rows,
    accessibilityStatusEnd,
  ].join("\n")
}

/**
 * The rows of the Accessibility status table. `status` is one component's
 * entry in registry/accessibility-status.json. The playground's
 * RegistryAccessibilityStatus mirrors this wording; keep them in step.
 */
export function accessibilityStatusRows(status, sweep = accessibilitySweepSpec) {
  const files = (entries) => {
    const counts = new Map()
    for (const entry of entries) counts.set(entry.file, (counts.get(entry.file) ?? 0) + 1)
    return [...counts].map(([file, count]) => `\`${file}\` (${count})`).join(", ")
  }
  const tested = (entries, untested) =>
    entries.length > 0
      ? {
          status: `Tested, ${entries.length} ${entries.length === 1 ? "test" : "tests"}`,
          evidence: files(entries),
        }
      : { status: "Not tested", evidence: untested }
  const rtlTests = status.rtl.length > 0 ? ` Plus ${files(status.rtl)}.` : ""

  return [
    {
      check: "Automated scan",
      key: "automated",
      status: "Covered by CI",
      evidence: `axe-core scans the component's playground page on every run in \`${sweep}\`.`,
    },
    {
      check: "Keyboard",
      key: "keyboard",
      ...tested(status.keyboard, "No component test presses keys yet."),
    },
    {
      check: "Roles, names and states",
      key: "semantics",
      ...tested(
        status.semantics,
        "No component test checks roles, accessible names or ARIA states yet."
      ),
    },
    {
      check: "Right to left",
      key: "rtl",
      status: "Covered by CI",
      evidence: `\`${sweep}\` renders the page right to left at 324px and checks the direction and overflow.${rtlTests}`,
    },
    {
      check: "Screen reader",
      key: "screen-reader",
      status: "Not tested",
      evidence: "No manual pass with NVDA, JAWS or VoiceOver is recorded yet.",
    },
  ]
}

/**
 * The "Recent changes" section: the component's latest CHANGELOG.md entries,
 * newest first, from registry/component-changes.json.
 */
export function recentChangesBlock(entries = []) {
  const lines = [
    recentChangesStart,
    "## Recent changes",
    "",
  ]

  if (entries.length === 0) {
    lines.push(
      "Generated from CHANGELOG.md by `npm run changes:build`. No changelog entry is about this component yet; see the [changelog](../../../CHANGELOG.md) for changes across the system."
    )
    lines.push(recentChangesEnd)
    return lines.join("\n")
  }

  const shown = entries.slice(0, recentChangesLimit)
  const more =
    entries.length > shown.length
      ? ` Showing the latest ${shown.length} of ${entries.length}; the [changelog](../../../CHANGELOG.md) has the rest.`
      : " The [changelog](../../../CHANGELOG.md) has changes across the system."
  lines.push(`Generated from CHANGELOG.md by \`npm run changes:build\`.${more}`)

  let version = null
  for (const entry of shown) {
    if (entry.version !== version) {
      version = entry.version
      lines.push("", `### ${releaseLabel(entry)}`, "")
    }
    lines.push(`- **${entry.type}:** ${entry.text}`)
    for (const detail of entry.details) lines.push(`  - ${detail}`)
  }

  lines.push(recentChangesEnd)
  return lines.join("\n")
}

export function releaseLabel(entry) {
  if (entry.version === "unreleased") return "Next release"
  return entry.date ? `${entry.version} (${entry.date})` : entry.version
}

/**
 * The "Do and don't" section from the contract's `doDont` pairs, or null when
 * the component has none.
 */
export function doDontBlock(component) {
  const pairs = component.doDont ?? []
  if (pairs.length === 0) return null

  return [
    doDontStart,
    "## Do and don't",
    "",
    "Generated from `doDont` in the component's registry contract.",
    "",
    "| Do | Don't |",
    "| --- | --- |",
    ...pairs.map((pair) => `| ${escapeTableCell(pair.do)} | ${escapeTableCell(pair.dont)} |`),
    doDontEnd,
  ].join("\n")
}

export function registryContractBlock(component) {
  const rows = [
    ["lifecycle", [component.lifecycle]],
    ["since", [component.since]],
    ["supportedExports", formatSupportedExportModules(component.supportedExports)],
    ["parts", component.parts],
    ["registryDependencies", component.registryDependencies ?? []],
    ...Object.entries(component.props ?? {}).map(([name, prop]) => [
      `props.${name}`,
      [formatComponentProp(prop)],
    ]),
    ...capabilityKeys
      .filter((key) => Array.isArray(component[key]) && component[key].length > 0)
      .map((key) => [key, component[key]]),
  ]

  return [
    registryContractStart,
    "## Registry Contract",
    "",
    "This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.",
    "`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.",
    "",
    "| Field | Values |",
    "| --- | --- |",
    ...rows.map(
      ([key, values]) =>
        `| \`${key}\` | ${values.length ? values.map((value) => `\`${value}\``).join(", ") : "None"} |`
    ),
    registryContractEnd,
  ].join("\n")
}

function formatSupportedExportModules(modules = []) {
  return modules.map(
    (module) => `${module.source}: ${module.values.join(", ")}`
  )
}

function formatComponentProp(prop) {
  const since = prop.since ? `; since ${prop.since}` : ""
  return `${escapeTableCell(prop.type)}; default ${formatDefaultValue(prop.default)}; ${escapeTableCell(prop.description)}${since}`
}

function formatDefaultValue(value) {
  return value === null ? "null" : JSON.stringify(value)
}

function escapeTableCell(value) {
  return String(value).replaceAll("|", "\\|")
}
