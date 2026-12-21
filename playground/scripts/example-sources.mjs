import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const playground = fileURLToPath(new URL("..", import.meta.url))
const examples = path.join(playground, "src/app/examples")
const screenRoot = path.join(examples, "screens")
const registryFile = path.resolve(playground, "../registry/index.json")
const helpers = new Map([
  ["@/lib/brands/account-logos", path.join(playground, "src/lib/brands/account-logos.ts")],
  ["@/lib/portraits", path.join(playground, "src/lib/portraits.ts")],
  ["../../shared/settings-menu", path.join(examples, "shared/settings-menu.tsx")],
  ["../../shared/record-table", path.join(examples, "shared/record-table.tsx")],
  ["../../shared/block", path.join(examples, "shared/block.tsx")],
  ["./block", path.join(examples, "shared/block.tsx")],
  ["../../shared/responsive-shell", path.join(examples, "shared/responsive-shell.tsx")],
  ["./responsive-shell", path.join(examples, "shared/responsive-shell.tsx")],
  ["../../shared/app-shell", path.join(examples, "shared/app-shell.tsx")],
  ["./app-shell", path.join(examples, "shared/app-shell.tsx")],
  ["./record-table", path.join(examples, "shared/record-table.tsx")],
  ["../../shared/clinic-dashboard", path.join(examples, "shared/clinic-dashboard.tsx")],
  ["../../shared/workspace-sidebar", path.join(examples, "shared/workspace-sidebar.tsx")],
  ["./workspace-sidebar", path.join(examples, "shared/workspace-sidebar.tsx")],
  ["../../shared/season-sidebar", path.join(examples, "shared/season-sidebar.tsx")],
  ["../../shared/quota-sidebar", path.join(examples, "shared/quota-sidebar.tsx")],
  ["../../shared/google-mark", path.join(examples, "shared/google-mark.tsx")],
])
const iconPackage = "@nine-thirty-five/material-symbols-react"
const mediaRoots = ["src/assets/avatars", "src/assets/images", "src/app/examples/assets", "src/lib/brands"].map(
  (dir) => path.join(playground, dir) + path.sep
)

function screenFiles() {
  const files = new Map()
  for (const folder of fs.readdirSync(screenRoot, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue
    for (const file of fs.readdirSync(path.join(screenRoot, folder.name))) {
      if (!file.endsWith(".tsx")) continue
      files.set(`examples-source/${folder.name}/${file.slice(0, -4)}.json`, path.join(screenRoot, folder.name, file))
    }
  }
  return files
}

function createRegistry() {
  const { components } = JSON.parse(fs.readFileSync(registryFile, "utf8"))
  const owners = new Map()
  for (const [name, entry] of Object.entries(components)) {
    for (const { target } of entry.files) {
      if (/^\{\{ui\}\}\/.*\.tsx?$/.test(target)) {
        owners.set(target.replace("{{ui}}", "@/components/ui").replace(/\.tsx?$/, ""), name)
      }
    }
  }
  return { components, owners }
}

// Build one TSX module from the same imports as the preview. References stay lazy,
// and a private import or an unhandled image fails the build instead of a user's app.
function bundle(file, { components, owners }) {
  const assets = new Map()
  const visited = new Set()
  const imports = new Map()
  const modules = []
  const ids = new Set()
  const preview = new Set()
  const attributes = new Set()
  let icons = false

  function media(src) {
    if (!mediaRoots.some((root) => src.startsWith(root)) && src !== path.resolve(playground, "../Logo/Banhaten logo.png")) {
      throw new Error("Unsupported example asset " + src)
    }
    if (!assets.has(src)) assets.set(src, assets.size)
    return "exampleMedia[" + assets.get(src) + "]"
  }

  function visit(src) {
    if (visited.has(src)) return
    visited.add(src)
    const code = fs.readFileSync(src, "utf8")
    const ast = ts.createSourceFile(src, code, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX)
    let start = 0
    for (const statement of ast.statements) {
      if (!ts.isImportDeclaration(statement)) continue
      const specifier = statement.moduleSpecifier.text
      start = statement.end
      if (specifier === "react") {
        if (statement.importClause?.namedBindings?.name?.text !== "React") throw new Error("Unsupported React import in " + src)
        continue
      }
      if (helpers.has(specifier)) {
        visit(helpers.get(specifier))
        continue
      }
      const owner = owners.get(specifier)
      if (owner) ids.add(owner)
      else if (specifier.startsWith(iconPackage + "/")) icons = true
      else throw new Error("Unsupported example import " + specifier + " in " + src)
      const clause = statement.importClause
      if (!clause?.namedBindings || !ts.isNamedImports(clause.namedBindings) || clause.name) {
        throw new Error("Expected named imports for " + specifier)
      }
      const names = imports.get(specifier) ?? new Set()
      for (const item of clause.namedBindings.elements) {
        names.add((clause.isTypeOnly ? "type " : "") + item.getText(ast))
      }
      imports.set(specifier, names)
    }
    function collectAttributes(node) {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const name = node.tagName.getText(ast)
        // RecordTable forwards its table props to the registry Table.
        const tag = name === "RecordTable" ? "Table" : name
        for (const prop of node.attributes.properties) {
          if (!ts.isJsxAttribute(prop)) continue
          attributes.add(prop.name.getText(ast))
          attributes.add(tag + "." + prop.name.getText(ast))
        }
      }
      ts.forEachChild(node, collectAttributes)
    }
    collectAttributes(ast)
    const body = code.slice(start).trim()
      .replace(/new URL\(\s*["']([^"']+\.(?:jpg|png|svg))["'],\s*import\.meta\.url\s*\)\.href/g,
        (_, rel) => media(path.resolve(path.dirname(src), rel)))
    if (/import\.meta|src=["']\/|GapMarker|Missing component/.test(body)) {
      throw new Error("Unresolved preview dependency in " + src)
    }
    modules.push(body)
  }

  visit(file)
  const body = modules.join("\n\n")
  const seen = new Set()
  let iconsIncluded = false
  function include(id) {
    if (seen.has(id)) return
    seen.add(id)
    const entry = components[id]
    if (entry.since === "unreleased") preview.add(id)
    if (entry.dependencies?.[iconPackage]) iconsIncluded = true
    for (const child of entry.registryDependencies ?? []) include(child)
  }
  for (const id of ids) {
    include(id)
    for (const [name, prop] of Object.entries(components[id].props ?? {})) {
      if (prop.since === "unreleased" && attributes.has(name)) preview.add(name)
    }
  }
  const lines = ['"use client"', ""]
  const unreleased = [...preview].sort()
  // Keep the version note in the copied TSX.
  if (unreleased.length) lines.push(`// Requires a Banhaten build with these unreleased APIs: ${unreleased.join(", ")}.`, "")
  if (/\bReact\./.test(body)) lines.push('import * as React from "react"')
  for (const [specifier, names] of imports) {
    lines.push(`import { ${[...names].join(", ")} } from "${specifier}"`)
  }
  if (assets.size) lines.push("", "const exampleMedia = getExampleMedia()")
  lines.push("", body, "")
  if (assets.size) {
    lines.push("function getExampleMedia() {", "  return [")
    for (const src of assets.keys()) {
      const mime = src.endsWith(".svg") ? "image/svg+xml" : src.endsWith(".png") ? "image/png" : "image/jpeg"
      lines.push(`    "data:${mime};base64,${fs.readFileSync(src, "base64")}",`)
    }
    lines.push("  ]", "}", "")
  }
  return {
    source: lines.join("\n"),
    components: [...ids].sort(),
    packages: icons && !iconsIncluded ? [iconPackage] : [],
    unreleased,
    assetCount: assets.size,
  }
}

export function exampleSourcesPlugin() {
  return {
    name: "example-sources",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const key = req.url?.split("?")[0].slice(1)
        if (!key?.startsWith("examples-source/")) return next()
        const file = screenFiles().get(key)
        if (!file) return next()
        res.setHeader("Content-Type", "application/json")
        res.end(JSON.stringify(bundle(file, createRegistry())))
      })
    },
    generateBundle() {
      const registry = createRegistry()
      for (const [fileName, file] of screenFiles()) {
        this.emitFile({ type: "asset", fileName, source: JSON.stringify(bundle(file, registry)) })
      }
    },
  }
}
