import fs from "node:fs"
import path from "node:path"

/**
 * Material Symbols ships each style as ONE module holding all ~3,900 icons
 * (`export const Name = b("<path>")`). Rollup keeps a module in a single
 * chunk, so every icon used anywhere in the playground ended up in the
 * initial bundle next to the app shell — each new page grew first load.
 *
 * In production builds this plugin rewrites named imports such as
 *   import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/rounded"
 * into one tiny module per icon, so an icon ships with the chunks that use it.
 * It runs after TypeScript/JSX are compiled and reads imports from the real
 * AST, so import text inside code samples and strings is never touched.
 * Imports it does not recognise are left exactly as they were.
 */
const packageName = "@nine-thirty-five/material-symbols-react"
const virtualPrefix = "virtual:material-icon/"
const resolvedPrefix = "\0material-icon/"
const iconLine = /^export const ([A-Za-z0-9_$]+) = \/\*#__PURE__\*\/ b\("([^"]*)"\);$/gm

export function splitMaterialIconsPlugin({ distRoot }) {
  const tables = new Map()

  // Follows the style's `export * from "…"` barrel to the file with the icons.
  function iconTable(style) {
    if (tables.has(style)) return tables.get(style)
    let table = null
    if (/^[a-z0-9/]+$/.test(style)) {
      let file = path.join(distRoot, style, "index.js")
      for (let hop = 0; hop < 4 && fs.existsSync(file); hop += 1) {
        const source = fs.readFileSync(file, "utf8")
        const reexport = source.trim().match(/^export \* from ['"]([^'"]+)['"];?$/)
        if (reexport) {
          file = path.resolve(path.dirname(file), reexport[1])
          continue
        }
        const icons = new Map()
        for (const match of source.matchAll(iconLine)) icons.set(match[1], match[2])
        if (icons.size) table = icons
        break
      }
    }
    tables.set(style, table)
    return table
  }

  return {
    name: "banhaten-split-material-icons",
    apply: "build",
    resolveId(id) {
      return id.startsWith(virtualPrefix) ? resolvedPrefix + id.slice(virtualPrefix.length) : null
    },
    load(id) {
      if (!id.startsWith(resolvedPrefix)) return null
      const rest = id.slice(resolvedPrefix.length)
      const style = rest.slice(0, rest.lastIndexOf("/"))
      const name = rest.slice(rest.lastIndexOf("/") + 1)
      const d = iconTable(style)?.get(name)
      if (d === undefined) this.error(`Unknown Material Symbols icon ${style}/${name}`)
      const base = path.join(distRoot, "_base.js").replaceAll("\\", "/")
      return `import b from ${JSON.stringify(base)};\nexport default /*#__PURE__*/ b(${JSON.stringify(d)});\n`
    },
    transform(code, id) {
      if (id.startsWith("\0") || id.includes("node_modules") || id.includes("?")) return null
      if (!/\.[cm]?[jt]sx?$/.test(id) || !code.includes(packageName + "/")) return null

      let ast
      try {
        ast = this.parse(code)
      } catch {
        return null
      }

      const edits = []
      for (const node of ast.body) {
        if (node.type !== "ImportDeclaration") continue
        const source = node.source.value
        if (typeof source !== "string" || !source.startsWith(packageName + "/")) continue
        const style = source.slice(packageName.length + 1)
        const table = iconTable(style)
        if (!table || node.specifiers.length === 0) continue
        const named = node.specifiers.every(
          (spec) =>
            spec.type === "ImportSpecifier" &&
            spec.imported.type === "Identifier" &&
            table.has(spec.imported.name)
        )
        if (!named) continue
        const replacement = node.specifiers
          .map(
            (spec) =>
              `import ${spec.local.name} from ${JSON.stringify(`${virtualPrefix}${style}/${spec.imported.name}`)};`
          )
          .join("")
        edits.push([node.start, node.end, replacement])
      }
      if (!edits.length) return null

      let output = code
      for (const [start, end, replacement] of edits.reverse()) {
        output = output.slice(0, start) + replacement + output.slice(end)
      }
      return { code: output, map: null }
    },
  }
}
