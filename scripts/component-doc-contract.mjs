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
export const usageGuidanceStart = "<!-- usage-guidance:start -->"
export const usageGuidanceEnd = "<!-- usage-guidance:end -->"

/** The required usage-guidance fields, in the order the docs show them. */
export const usageGuidanceKeys = ["recommendedFor", "avoidWhen"]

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

export function registryContractBlock(component) {
  const rows = [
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
  return `${escapeTableCell(prop.type)}; default ${formatDefaultValue(prop.default)}; ${escapeTableCell(prop.description)}`
}

function formatDefaultValue(value) {
  return value === null ? "null" : JSON.stringify(value)
}

function escapeTableCell(value) {
  return String(value).replaceAll("|", "\\|")
}
