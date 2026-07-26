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
