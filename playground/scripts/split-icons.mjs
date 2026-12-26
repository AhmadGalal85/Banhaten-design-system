import fs from "node:fs"
import path from "node:path"

/**
 * The icon file is ONE module holding every Banhaten icon. Rollup keeps a
 * module in a single chunk, so every icon used anywhere in the playground
 * would load with the app shell.
 *
 * In production builds this plugin rewrites named imports such as
 *   import { AddIcon } from "@/components/ui/icons"
 * into one tiny module per icon, so an icon ships with the chunks that use it.
 * It runs after TypeScript/JSX are compiled and reads imports from the real
 * AST, so import text inside code samples and strings is never touched.
 * Imports it does not recognise are left exactly as they were.
 */
const moduleName = "@/components/ui/icons"
const virtualPrefix = "virtual:banhaten-icon/"
const resolvedPrefix = "\0banhaten-icon/"
const iconLine = /^export const (\w+) = \/\*#__PURE__\*\/ ((?:line|solid)\(.*\))$/gm

export function splitIconsPlugin({ iconsFile }) {
  const source = fs.readFileSync(iconsFile, "utf8")
  const icons = new Map([...source.matchAll(iconLine)].map((match) => [match[1], match[2]]))
  // Everything above the first icon is the shared factory.
  const factory = `${source.slice(0, source.search(/^export const \w+Icon = /m))}\nexport { line, solid }\n`
  const factoryId = path.join(path.dirname(iconsFile), "icons.factory.tsx").replaceAll("\\", "/")

  return {
    name: "banhaten-split-icons",
    apply: "build",
    resolveId(id) {
      if (id === factoryId) return id
      return id.startsWith(virtualPrefix) ? resolvedPrefix + id.slice(virtualPrefix.length) : null
    },
    load(id) {
      if (id === factoryId) return factory
      if (!id.startsWith(resolvedPrefix)) return null
      const name = id.slice(resolvedPrefix.length)
      const icon = icons.get(name)
      if (icon === undefined) this.error(`Unknown Banhaten icon ${name}`)
      return `import { line, solid } from ${JSON.stringify(factoryId)};\nexport default /*#__PURE__*/ ${icon};\n`
    },
    transform(code, id) {
      if (id.startsWith("\0") || id.includes("node_modules") || id.includes("?")) return null
      if (!/\.[cm]?[jt]sx?$/.test(id) || !code.includes(moduleName)) return null

      let ast
      try {
        ast = this.parse(code)
      } catch {
        return null
      }

      const edits = []
      for (const node of ast.body) {
        if (node.type !== "ImportDeclaration" || node.source.value !== moduleName) continue
        const named =
          node.specifiers.length > 0 &&
          node.specifiers.every(
            (spec) =>
              spec.type === "ImportSpecifier" &&
              spec.imported.type === "Identifier" &&
              icons.has(spec.imported.name)
          )
        if (!named) continue
        const replacement = node.specifiers
          .map(
            (spec) =>
              `import ${spec.local.name} from ${JSON.stringify(virtualPrefix + spec.imported.name)};`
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
