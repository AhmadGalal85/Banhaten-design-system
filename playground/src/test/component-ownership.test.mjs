import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import ts from "typescript"

const playgroundRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.."
)
const sourceRoot = path.join(playgroundRoot, "src")
const backgroundsRoot = path.join(sourceRoot, "app", "backgrounds")

const bannedConsumerPackages = [
  "@radix-ui/",
  "cmdk",
  "embla-carousel-react",
  "react-resizable-panels",
  "sonner",
]
const nativeControlTags = new Set([
  "button",
  "input",
  "select",
  "table",
  "textarea",
])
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

let backgroundCount = 0
for (const directory of fs.readdirSync(backgroundsRoot, { withFileTypes: true })) {
  if (!directory.isDirectory()) continue
  const implementationPath = path.join(
    backgroundsRoot,
    directory.name,
    "index.tsx"
  )
  const scenarioPath = path.join(
    backgroundsRoot,
    directory.name,
    "scenario.ts"
  )
  if (!fs.existsSync(implementationPath)) continue
  backgroundCount += 1

  const source = fs.readFileSync(implementationPath, "utf8")
  const sourceFile = ts.createSourceFile(
    implementationPath,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )

  visit(sourceFile, (node) => {
    if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node)) {
      return
    }
    const tag = node.tagName.getText(sourceFile)
    if (nativeControlTags.has(tag)) {
      fail(
        implementationPath,
        sourceFile,
        node,
        `native <${tag}> bypasses the Banhaten owner`
      )
    }
  })

  if (fs.existsSync(scenarioPath)) {
    const scenario = fs.readFileSync(scenarioPath, "utf8")
    if (/kind\s*:\s*["']component["']/.test(scenario)) {
      failures.push(
        `${relative(scenarioPath)}: unresolved component-kind gap metadata`
      )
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
  `Component ownership checks passed: ${backgroundCount} backgrounds, zero component gaps, zero native controls, and zero direct consumer UI-vendor imports.`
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

function visit(node, callback) {
  callback(node)
  ts.forEachChild(node, (child) => visit(child, callback))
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
