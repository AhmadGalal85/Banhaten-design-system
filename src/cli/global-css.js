const FONT_IMPORTS = [
  '@import "@fontsource/inter/400.css";',
  '@import "@fontsource/inter/500.css";',
  '@import "@fontsource/inter/600.css";',
  '@import "@fontsource/inter/700.css";',
  '@import "@fontsource/noto-sans-arabic/arabic-400.css";',
  '@import "@fontsource/noto-sans-arabic/arabic-500.css";',
  '@import "@fontsource/noto-sans-arabic/arabic-600.css";',
  '@import "@fontsource/noto-sans-arabic/arabic-700.css";',
]
const TAILWIND_IMPORT = '@import "tailwindcss";'
const CSS_START = "/* Banhaten design system tokens:"
const CSS_END = "/* End Banhaten design system tokens. */"

export function removeExistingTokenBlock(content, fileLabel = "CSS file") {
  const lines = splitLinesPreservingEndings(content)
  const kept = []
  const removed = []
  let found = false
  let inTokenBlock = false

  for (const line of lines) {
    const trimmed = line.trimStart()

    if (trimmed.startsWith(CSS_START)) {
      if (found || inTokenBlock) {
        throw new Error(`${fileLabel}: multiple Banhaten token blocks found.`)
      }
      found = true
      inTokenBlock = true
      removed.push(line)
      continue
    }

    if (trimmed.startsWith(CSS_END)) {
      if (!inTokenBlock) {
        throw new Error(`${fileLabel}: Banhaten token end marker has no start marker.`)
      }
      inTokenBlock = false
      removed.push(line)
      continue
    }

    if (!inTokenBlock) {
      kept.push(line)
    } else {
      removed.push(line)
    }
  }

  if (inTokenBlock) {
    throw new Error(`${fileLabel}: Banhaten token block is missing its end marker.`)
  }

  return { block: removed.join(""), content: kept.join(""), found }
}

// Return the character range of the generated token block, or null when the
// file has none. Codemods use it to leave the managed block to init/update.
export function findTokenBlockRange(content, fileLabel = "CSS file") {
  const { found } = removeExistingTokenBlock(content, fileLabel)
  if (!found) return null

  const lines = splitLinesPreservingEndings(content)
  let offset = 0
  let start = -1
  for (const line of lines) {
    const trimmed = line.trimStart()
    if (start === -1 && trimmed.startsWith(CSS_START)) start = offset
    if (start !== -1 && trimmed.startsWith(CSS_END)) {
      return { start, end: offset + line.length }
    }
    offset += line.length
  }

  return null
}

export function ensureGlobalCssImports(content) {
  const cleaned = splitLinesPreservingEndings(content)
    .filter((line) => {
      const importSpecifier = readCssImportSpecifier(line)
      return (
        importSpecifier !== "tailwindcss" &&
        !isManagedFontImport(importSpecifier)
      )
    })
    .join("")
    .trimStart()
  return `${TAILWIND_IMPORT}\n${FONT_IMPORTS.join("\n")}\n${cleaned}`
}

// Starter stylesheets that scaffolders write into the CSS file Banhaten adopts. Their rules are
// unlayered, so they beat Banhaten's `@layer base` (font, colors, a fixed-width centered #root).
// Detection needs every marker, so a project that has edited its stylesheet is never matched.
const STARTER_STYLESHEETS = [
  { name: "create-vite", markers: ["--accent: #aa3bff", "#root {", "color-scheme: light dark"] },
  { name: "create-vite", markers: ["#646cff", "color-scheme: light dark", "place-items: center"] },
]

export function detectStarterStylesheet(content) {
  for (const starter of STARTER_STYLESHEETS) {
    if (starter.markers.every((marker) => content.includes(marker))) return starter.name
  }
  return null
}

// Keeps the stylesheet's own @import lines and drops the starter rules.
export function stripStarterStylesheet(content) {
  return splitLinesPreservingEndings(content)
    .filter((line) => readCssImportSpecifier(line) !== null)
    .join("")
}

const GLOBAL_SELECTOR =
  /^(?::root|html|body|#root|#app|#__next|\*|h[1-6]|p|a|button|input|code)(?:$|[\s:.[>+~,])/
const LAYER_FREE_BLOCK_AT_RULES = ["@media", "@supports", "@container"]

// Lists unlayered rules outside the Banhaten token block that target page-level selectors.
// Such rules outrank everything Banhaten puts in `@layer base`.
export function findUnlayeredGlobalRules(content) {
  // Blank out the generated block and comments line by line so reported line numbers stay true.
  let inTokenBlock = false
  const source = splitLinesPreservingEndings(content)
    .map((line) => {
      const trimmed = line.trimStart()
      if (trimmed.startsWith(CSS_START)) inTokenBlock = true
      const blank = inTokenBlock
      if (trimmed.startsWith(CSS_END)) inTokenBlock = false
      return blank ? line.replace(/[^\r\n]/g, " ") : line
    })
    .join("")
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
  const rules = []
  // Each frame: is this block a place where unlayered style rules can appear?
  const stack = [true]
  let prelude = ""
  let preludeStart = 0

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index]
    if (character === "{") {
      const header = prelude.trim()
      const unlayeredContext = stack[stack.length - 1]
      if (header.startsWith("@")) {
        stack.push(
          unlayeredContext && LAYER_FREE_BLOCK_AT_RULES.some((rule) => header.startsWith(rule))
        )
      } else {
        if (unlayeredContext) {
          const selectors = header.split(",").map((selector) => selector.trim()).filter(Boolean)
          const globalSelectors = selectors.filter((selector) => GLOBAL_SELECTOR.test(selector))
          if (globalSelectors.length) {
            rules.push({
              line: source.slice(0, preludeStart).split("\n").length,
              selector: globalSelectors.join(", "),
            })
          }
        }
        // Declarations and nested rules inside a style rule are already reported with it.
        stack.push(false)
      }
      prelude = ""
      preludeStart = index + 1
    } else if (character === "}") {
      if (stack.length > 1) stack.pop()
      prelude = ""
      preludeStart = index + 1
    } else if (character === ";") {
      prelude = ""
      preludeStart = index + 1
    } else {
      if (!prelude.trim() && /\S/.test(character)) preludeStart = index
      prelude += character
    }
  }

  return rules
}

function splitLinesPreservingEndings(content) {
  const lines = []
  let lineStart = 0
  let index = 0

  while (index < content.length) {
    if (content[index] === "\r" && content[index + 1] === "\n") {
      lines.push(content.slice(lineStart, index + 2))
      index += 2
      lineStart = index
      continue
    }

    if (content[index] === "\n") {
      lines.push(content.slice(lineStart, index + 1))
      index += 1
      lineStart = index
      continue
    }

    index += 1
  }

  if (lineStart < content.length) {
    lines.push(content.slice(lineStart))
  }

  return lines
}

function readCssImportSpecifier(line) {
  const trimmed = line.trim()
  const importPrefix = "@import"
  if (!trimmed.startsWith(importPrefix)) return null

  let index = importPrefix.length
  while (trimmed[index] === " " || trimmed[index] === "\t") {
    index += 1
  }

  const quote = trimmed[index]
  if (quote !== "\"" && quote !== "'") return null

  const start = index + 1
  index = start
  while (index < trimmed.length && trimmed[index] !== quote) {
    index += 1
  }

  if (index >= trimmed.length) return null
  const specifier = trimmed.slice(start, index)
  index += 1

  while (trimmed[index] === " " || trimmed[index] === "\t") {
    index += 1
  }

  if (trimmed[index] === ";") index += 1

  while (trimmed[index] === " " || trimmed[index] === "\t") {
    index += 1
  }

  return index === trimmed.length ? specifier : null
}

function isManagedFontImport(specifier) {
  if (!specifier) return false
  if (specifier === "@fontsource/inter") return true
  if (specifier === "@fontsource-variable/inter") return true
  if (specifier === "@fontsource/noto-sans-arabic") return true
  // The Arabic default before Noto Sans Arabic. Still managed, so an upgrade replaces it.
  if (specifier === "@fontsource/ibm-plex-sans-arabic") return true

  for (const weight of ["400", "500", "600", "700"]) {
    if (specifier === `@fontsource/inter/${weight}.css`) return true
    if (
      specifier ===
      `@fontsource/noto-sans-arabic/arabic-${weight}.css`
    ) return true
    if (
      specifier ===
      `@fontsource/ibm-plex-sans-arabic/arabic-${weight}.css`
    ) return true
  }

  return false
}
