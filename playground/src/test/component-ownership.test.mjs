import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import ts from "typescript"

const playgroundRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.."
)
const sourceRoot = path.join(playgroundRoot, "src")

const bannedConsumerPackages = [
  "@radix-ui/",
  "cmdk",
  "embla-carousel-react",
  "react-resizable-panels",
  "sonner",
]
const failures = []

for (const file of walk(sourceRoot)) {
  if (!/\.[cm]?[jt]sx?$/.test(file)) continue
  const source = fs.readFileSync(file, "utf8")
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  )

  for (const statement of sourceFile.statements) {
    if (!ts.isImportDeclaration(statement)) continue
    const moduleName = statement.moduleSpecifier.text
    if (
      bannedConsumerPackages.some(
        (packageName) =>
          moduleName === packageName || moduleName.startsWith(packageName)
      )
    ) {
      fail(file, sourceFile, statement, `direct consumer import from ${moduleName}`)
    }
  }
}

for (const relativePath of [
  "pages/ScrollAreaPage.tsx",
  "pages/new-components/ActivityHeatmapPage.tsx",
]) {
  const file = path.join(sourceRoot, relativePath)
  const source = fs.readFileSync(file, "utf8")
  const rawControl = source.match(/<(button|input|select|table|textarea)\b/)
  if (rawControl) {
    failures.push(
      `${relative(file)}: copyable docs contain raw <${rawControl[1]}> markup`
    )
  }
  const directVendor = bannedConsumerPackages.find((packageName) =>
    source.includes(`from "${packageName}`)
  )
  if (directVendor) {
    failures.push(
      `${relative(file)}: copyable docs import ${directVendor} directly`
    )
  }
}

if (failures.length > 0) {
  throw new Error(
    `Component ownership check failed (${failures.length}):\n${failures
      .map((failure) => `- ${failure}`)
      .join("\n")}`
  )
}

console.log(
  `Component ownership checks passed: zero raw controls in copyable docs and zero direct consumer UI-vendor imports.`
)

function walk(root) {
  const files = []
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const absolute = path.join(root, entry.name)
    if (entry.isDirectory()) files.push(...walk(absolute))
    else files.push(absolute)
  }
  return files
}


function fail(file, sourceFile, node, message) {
  const { line, character } = sourceFile.getLineAndCharacterOfPosition(
    node.getStart(sourceFile)
  )
  failures.push(
    `${relative(file)}:${line + 1}:${character + 1}: ${message}`
  )
}

function relative(file) {
  return path.relative(playgroundRoot, file)
}
