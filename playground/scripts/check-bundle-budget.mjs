import { readFile, stat } from "node:fs/promises"
import { gzipSync } from "node:zlib"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const distRoot = path.join(root, "dist")
const manifestPath = path.join(distRoot, ".vite", "manifest.json")
const manifest = JSON.parse(await readFile(manifestPath, "utf8"))
const entry = Object.values(manifest).find((chunk) => chunk.isEntry)

if (!entry) {
  throw new Error("Bundle budget could not find an entry chunk in the Vite manifest.")
}

const budgets = {
  // 172 since the move to Material Symbols: the icon package keeps every icon
  // of a style in one module, so all icons the site uses load with the entry
  // chunk (about 22 KiB gzipped) instead of splitting across lazy chunks.
  // 180 since the shell's search field is the DS Input rather than a raw
  // <input> (178.5 KiB in 0.14.0).
  initialJavaScriptGzip: 180 * 1024,
  initialCssGzip: 110 * 1024,
  entryJavaScriptRaw: 550 * 1024,
  lazyJavaScriptRaw: 400 * 1024,
  lazyJavaScriptGzip: 110 * 1024,
  minimumDynamicChunks: 50,
}

const initialChunks = collectInitialChunks(entry)
const initialFiles = new Set(initialChunks.map((chunk) => chunk.file))
const initialCssFiles = new Set(initialChunks.flatMap((chunk) => chunk.css || []))
const javaScriptChunks = Object.values(manifest).filter((chunk) =>
  chunk.file.endsWith(".js")
)
const dynamicFiles = new Set(
  Object.values(manifest).flatMap((chunk) => chunk.dynamicImports || [])
)

const initialJavaScriptGzip = await sumGzip(initialFiles)
const initialCssGzip = await sumGzip(initialCssFiles)
const failures = []

checkMaximum(
  "initial JavaScript gzip",
  initialJavaScriptGzip,
  budgets.initialJavaScriptGzip,
  failures
)
checkMaximum(
  "initial CSS gzip",
  initialCssGzip,
  budgets.initialCssGzip,
  failures
)

for (const chunk of javaScriptChunks) {
  const filePath = path.join(distRoot, chunk.file)
  const rawBytes = (await stat(filePath)).size
  const gzipBytes = gzipSync(await readFile(filePath)).byteLength
  const isInitial = initialFiles.has(chunk.file)

  checkMaximum(
    `${chunk.file} raw`,
    rawBytes,
    isInitial ? budgets.entryJavaScriptRaw : budgets.lazyJavaScriptRaw,
    failures
  )

  if (!isInitial) {
    checkMaximum(
      `${chunk.file} gzip`,
      gzipBytes,
      budgets.lazyJavaScriptGzip,
      failures
    )
  }
}

if (dynamicFiles.size < budgets.minimumDynamicChunks) {
  failures.push(
    `dynamic chunk count is ${dynamicFiles.size}; expected at least ${budgets.minimumDynamicChunks}`
  )
}

if (failures.length > 0) {
  throw new Error(`Bundle budget failed:\n- ${failures.join("\n- ")}`)
}

console.log(
  [
    "Bundle budget passed.",
    `initial JS: ${formatBytes(initialJavaScriptGzip)} gzip across ${initialFiles.size} files`,
    `initial CSS: ${formatBytes(initialCssGzip)} gzip across ${initialCssFiles.size} files`,
    `dynamic chunks: ${dynamicFiles.size}`,
  ].join(" ")
)

function collectInitialChunks(entryChunk) {
  const chunks = []
  const visited = new Set()

  function visit(chunk) {
    if (!chunk || visited.has(chunk.file)) return
    visited.add(chunk.file)
    chunks.push(chunk)

    for (const importedKey of chunk.imports || []) {
      visit(manifest[importedKey])
    }
  }

  visit(entryChunk)
  return chunks
}

async function sumGzip(files) {
  let total = 0

  for (const file of files) {
    total += gzipSync(await readFile(path.join(distRoot, file))).byteLength
  }

  return total
}

function checkMaximum(label, actual, maximum, failures) {
  if (actual > maximum) {
    failures.push(
      `${label} is ${formatBytes(actual)}; budget is ${formatBytes(maximum)}`
    )
  }
}

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`
}
