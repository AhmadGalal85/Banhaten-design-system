import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const contract = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "registry", "component-contract.json"), "utf8")
)

export const capabilityKeys = Object.keys(contract.capabilities)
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
