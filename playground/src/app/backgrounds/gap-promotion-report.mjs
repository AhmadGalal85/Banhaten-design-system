import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import ts from "typescript"

import { readBackgroundScenarioSources } from "./generate-catalog.mjs"

const promotionThreshold = 3
const scriptPath = fileURLToPath(import.meta.url)
const playgroundRoot = path.resolve(path.dirname(scriptPath), "../../..")
const reportPath = path.resolve(
  playgroundRoot,
  "../docs/design-system/gap-promotion-report.md"
)

const promotionRules = [
  {
    key: "application-workspace-shell",
    label: "Application/workspace shell",
    matches: (gap) =>
      gap.kind === "layout/composition pattern" &&
      /(?:workspace|dashboard|browser|app|screen).*shell|shell.*(?:workspace|dashboard|browser|app)/i.test(
        gap.label
      ),
  },
  {
    key: "sidebar-navigation",
    label: "Sidebar navigation",
    matches: (gap) =>
      gap.kind === "component" &&
      /sidebar.*navigation|navigation.*sidebar/i.test(gap.label),
  },
  {
    key: "data-table-pattern",
    label: "Data table pattern",
    matches: (gap) =>
      gap.kind === "component" && /\btable\b/i.test(gap.label),
  },
  {
    key: "progress-step-indicator",
    label: "Progress/step indicator",
    matches: (gap) =>
      gap.kind === "component" && /\b(progress|step|steps)\b/i.test(gap.label),
  },
  {
    key: "composer-pattern",
    label: "Composer pattern",
    matches: (gap) =>
      (gap.kind === "component" || gap.kind === "layout/composition pattern") &&
      /\b(composer|compose)\b/i.test(gap.label),
  },
  {
    key: "timeline-pattern",
    label: "Timeline pattern",
    matches: (gap) =>
      gap.kind === "component" && /\btimeline\b/i.test(gap.label),
  },
  {
    key: "brand-icon-assets",
    label: "Brand and product icon assets",
    matches: (gap) =>
      gap.kind === "icon asset" &&
      /\b(brand|company|provider|vendor|logo|mark|glyph|icon)\b/i.test(gap.label),
  },
  {
    key: "avatar-image-assets",
    label: "Avatar image assets",
    matches: (gap) =>
      gap.kind === "image asset" && /\b(avatar|portrait)\b/i.test(gap.label),
  },
  {
    key: "elevation-effects",
    label: "Elevation/blur semantic effects",
    matches: (gap) =>
      gap.kind === "token" && /\b(elevation|shadow|blur|glow)\b/i.test(gap.label),
  },
]

const report = buildReport(readBackgroundScenarioSources())
const markdown = renderMarkdown(report)
const args = process.argv.slice(2)

if (args.some((argument) => !["--check", "--json", "--write"].includes(argument))) {
  throw new Error(
    "Usage: node gap-promotion-report.mjs [--check | --json | --write]"
  )
}
if (args.filter((argument) => argument !== "--json").length > 1) {
  throw new Error("Choose only one of --check or --write")
}

if (args.includes("--check")) {
  const current = fs.existsSync(reportPath) ? fs.readFileSync(reportPath, "utf8") : ""
  if (current !== markdown) {
    const differenceIndex = firstDifferenceIndex(current, markdown)
    throw new Error(
      "gap-promotion-report.md is stale; run the gap promotion report and review the changed candidates " +
        `(first difference ${differenceIndex}, current ${current.length} bytes, expected ${markdown.length} bytes)`
    )
  }
  console.log(
    `Gap promotion report is current: ${report.candidates.length} candidates across ${report.backgroundCount} backgrounds.`
  )
} else if (args.includes("--write")) {
  fs.writeFileSync(reportPath, markdown)
  console.log(`Wrote ${path.relative(playgroundRoot, reportPath)}.`)
} else if (args.includes("--json")) {
  console.log(JSON.stringify(report, null, 2))
} else {
  process.stdout.write(markdown)
}

function buildReport(scenarios) {
  const groups = new Map()
  let gapCount = 0

  for (const scenario of scenarios) {
    for (const gap of readGaps(scenario)) {
      gapCount += 1
      const rule = classifyGap(gap)
      if (!rule) continue

      const group = groups.get(rule.key) || {
        backgrounds: new Set(),
        gaps: [],
        key: rule.key,
        label: rule.label,
      }
      group.backgrounds.add(scenario.id)
      group.gaps.push({
        background: scenario.id,
        id: gap.id,
        kind: gap.kind,
        label: gap.label,
        severity: gap.severity,
      })
      groups.set(rule.key, group)
    }
  }

  const candidates = [...groups.values()]
    .filter((group) => group.backgrounds.size >= promotionThreshold)
    .map((group) => ({
      backgroundCount: group.backgrounds.size,
      backgrounds: [...group.backgrounds].sort(),
      gaps: group.gaps.sort(
        (left, right) =>
          left.background.localeCompare(right.background) ||
          left.id.localeCompare(right.id)
      ),
      key: group.key,
      label: group.label,
    }))
    .sort(
      (left, right) =>
        right.backgroundCount - left.backgroundCount ||
        left.label.localeCompare(right.label)
    )

  return {
    backgroundCount: scenarios.length,
    candidateThreshold: promotionThreshold,
    candidates,
    gapCount,
  }
}

function readGaps(scenario) {
  const property = readProperty(scenario.descriptor, "gaps")
  const initializer = property ? unwrapExpression(property.initializer) : null
  if (!initializer || !ts.isArrayLiteralExpression(initializer)) return []

  return initializer.elements.flatMap((element) => {
    const object = unwrapExpression(element)
    if (!ts.isObjectLiteralExpression(object)) return []
    return [{
      id: readStringProperty(object, "id") || "unknown",
      kind: readStringProperty(object, "kind") || "unknown",
      label: readStringProperty(object, "label") || "unknown",
      promotionKey: readStringProperty(object, "promotionKey"),
      severity: readStringProperty(object, "severity") || "missing",
    }]
  })
}

function classifyGap(gap) {
  if (gap.promotionKey) {
    return {
      key: gap.promotionKey,
      label: titleCase(gap.promotionKey.replaceAll("-", " ")),
    }
  }
  return promotionRules.find((rule) => rule.matches(gap)) || null
}

function renderMarkdown(value) {
  const lines = [
    "# Gap promotion report",
    "",
    "This file is generated from background scenario gap metadata. A candidate appears when the same normalized need occurs in at least three distinct backgrounds. Heuristics cover common shells, navigation, tables, steps, composers, timelines, assets, and elevation; use `promotionKey` on a gap when an explicit cross-background grouping is more accurate.",
    "",
    `Scanned ${value.gapCount} gaps across ${value.backgroundCount} backgrounds. Found ${value.candidates.length} promotion candidates at the ${value.candidateThreshold}-background threshold.`,
    "",
  ]

  if (value.candidates.length === 0) {
    lines.push("No recurring promotion candidates currently meet the threshold.", "")
    return `${lines.join("\n").trimEnd()}\n`
  }

  for (const candidate of value.candidates) {
    lines.push(
      `## ${candidate.label}`,
      "",
      `Key: \`${candidate.key}\` · ${candidate.backgroundCount} backgrounds`,
      "",
      `Backgrounds: ${candidate.backgrounds.map((id) => `\`${id}\``).join(", ")}`,
      "",
      "| Background | Gap | Kind | Status |",
      "| --- | --- | --- | --- |"
    )
    for (const gap of candidate.gaps) {
      lines.push(
        `| \`${gap.background}\` | ${escapeTable(gap.label)} (\`${gap.id}\`) | ${escapeTable(gap.kind)} | ${gap.severity} |`
      )
    }
    lines.push("")
  }

  lines.push(
    "## Review rule",
    "",
    "A report entry is a prioritization signal, not automatic authorization to add a primitive. Review the mapped backgrounds, define the smallest stable API, migrate at least one real background, and remove the resolved gap metadata only after behavior, RTL, accessibility, and visual checks pass.",
    ""
  )
  return `${lines.join("\n").trimEnd()}\n`
}

function readProperty(objectLiteral, name) {
  return objectLiteral.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) &&
      (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) &&
      property.name.text === name
  )
}

function readStringProperty(objectLiteral, name) {
  const property = readProperty(objectLiteral, name)
  const value = property ? unwrapExpression(property.initializer) : null
  return value && ts.isStringLiteral(value) ? value.text : null
}

function unwrapExpression(expression) {
  let current = expression
  while (
    ts.isParenthesizedExpression(current) ||
    ts.isAsExpression(current) ||
    ts.isSatisfiesExpression(current) ||
    ts.isTypeAssertionExpression(current)
  ) {
    current = current.expression
  }
  return current
}

function titleCase(value) {
  return value.replace(/\b\w/g, (character) => character.toUpperCase())
}

function escapeTable(value) {
  return String(value).replaceAll("|", "\\|")
}

function firstDifferenceIndex(left, right) {
  const length = Math.min(left.length, right.length)
  for (let index = 0; index < length; index += 1) {
    if (left[index] !== right[index]) return index
  }
  return length
}
