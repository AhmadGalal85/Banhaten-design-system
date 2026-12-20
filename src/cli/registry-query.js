import fs from "node:fs/promises"
import path from "node:path"
import { normalizeSearch, searchTerms } from "./search-terms.js"

export function getComponentList(registry) {
  return Object.entries(registry.components).map(([name, component]) => ({
    name,
    stability: component.status === "expanded" ? "pattern" : "stable",
    lifecycle: component.lifecycle || "stable",
    since: component.since || null,
    description: component.description || "",
    dependencies: Object.keys(component.dependencies || {}),
    registryDependencies: component.registryDependencies || [],
  }))
}

export function listComponents(registry, runtimeOptions) {
  const components = getComponentList(registry)

  if (runtimeOptions.json) {
    writeJson({ components })
    return
  }

  if (runtimeOptions.silent) return

  console.log("Available Banhaten design system components:")
  for (const { name, description, stability } of components) {
    console.log(`- ${name} [${stability}]: ${description}`)
  }
}

export function findComponents(registry, rawQuery) {
  const query = normalizeSearch(rawQuery)
  if (!query) {
    throw new Error("missing search query. Try `banhaten search input`.")
  }

  return Object.entries(registry.components)
    .filter(([name, component]) => {
      const haystack = [
        name,
        searchTerms(name),
        component.description,
        ...(component.parts || []),
        ...getSupportedExportNames(component),
        ...(component.registryDependencies || []),
        ...Object.entries(component.props || {}).flatMap(([name, prop]) => [
          name,
          prop.type,
          prop.description,
        ]),
      ]
        .filter(Boolean)
        .join(" ")

      return normalizeSearch(haystack).includes(query)
    })
    .map(([name, component]) => ({
      name,
      stability: component.status === "expanded" ? "pattern" : "stable",
      description: component.description || "",
      parts: component.parts || [],
      supportedExports: component.supportedExports || [],
    }))
}

export function searchComponents(registry, positionals, runtimeOptions) {
  const query = positionals.join(" ").trim().toLowerCase()
  const matches = findComponents(registry, query)

  if (runtimeOptions.json) {
    writeJson({ query, matches })
    return
  }

  if (runtimeOptions.silent) return

  if (matches.length === 0) {
    console.log(/[\u0600-\u06ff]/.test(query)
      ? `لم نعثر على مكونات مطابقة لعبارة «${query}».`
      : `No Banhaten components matched "${query}".`)
    return
  }

  console.log(`Banhaten components matching "${query}":`)
  for (const match of matches) {
    console.log(`- ${match.name} [${match.stability}]: ${match.description}`)
  }
}

export async function readComponentDocs(registry, packageRoot, name) {
  const component = getComponentOrThrow(registry, name)
  const docsPath = getComponentDocPath(name)
  const content = await fs.readFile(path.join(packageRoot, docsPath), "utf8")
  return {
    name,
    stability: component.status === "expanded" ? "pattern" : "stable",
    lifecycle: component.lifecycle || "stable",
    since: component.since || null,
    figma: component.figma || null,
    description: component.description || "",
    install: component.since === "unreleased" ? null : `npx banhaten add ${name}`,
    docsPath,
    files: component.files || [],
    examples: component.examples || [],
    parts: component.parts || [],
    props: component.props || {},
    defaults: component.defaults || {},
    densities: component.densities || [],
    kinds: component.kinds || [],
    variants: component.variants || [],
    sizes: component.sizes || [],
    states: component.states || [],
    layouts: component.layouts || [],
    recommendedFor: component.recommendedFor || [],
    avoidWhen: component.avoidWhen || [],
    doDont: component.doDont || [],
    recipes: component.recipes || [],
    supportedExports: component.supportedExports || [],
    tokens: component.tokens || [],
    rtl: component.rtl || null,
    content,
  }
}

// `banhaten docs input select date-picker` prints each page in turn, so an agent reads several
// components in one call instead of looping over the command.
// One unknown name doesn't cost the other pages: the known ones print, then the command fails
// naming the unknown ones (with a "did you mean" when the name is a file of another component).
export async function showComponentDocs(registry, packageRoot, positionals, runtimeOptions) {
  if (positionals.length <= 1) {
    const result = await readComponentDocs(registry, packageRoot, positionals[0])
    if (runtimeOptions.json) writeJson(result)
    else if (!runtimeOptions.silent) printComponentDocs(result)
    return
  }

  const results = []
  const unknown = []
  for (const name of positionals) {
    if (registry.components[name]) results.push(await readComponentDocs(registry, packageRoot, name))
    else unknown.push(name)
  }

  if (runtimeOptions.json) {
    writeJson(results)
  } else if (!runtimeOptions.silent) {
    results.forEach((result, index) => {
      if (index > 0) console.log("\n---\n")
      printComponentDocs(result)
    })
  }

  if (unknown.length > 0) {
    throw new Error(
      `unknown component${unknown.length > 1 ? "s" : ""} ${unknown.map((name) => unknownComponentText(registry, name)).join(", ")}. ` +
        "The other pages were printed. Run `banhaten list`."
    )
  }
}

function printComponentDocs(result) {
  const { name, docsPath, content } = result

  console.log(`${name} [${result.stability}]: ${result.description}`)
  console.log(`Lifecycle: ${result.lifecycle}${result.since ? `, since ${result.since}` : ""}`)
  console.log(result.install ? `Install: ${result.install}` : "Preview only. This component is unreleased.")
  console.log(`Docs: ${docsPath}`)
  if (result.figma) console.log(`Figma: ${result.figma.page}`)

  if (result.files.length > 0) {
    console.log("Files:")
    for (const file of result.files) {
      console.log(`- ${file.source} -> ${file.target}`)
    }
  }

  if (result.examples.length > 0) {
    console.log("Examples:")
    for (const example of result.examples) {
      console.log(`- ${example}`)
    }
  }

  console.log(`\n${content.trim()}`)
}

export async function readComponentSource(registry, registryRoot, name, requestedFile = null) {
  const component = getComponentOrThrow(registry, name)
  const files = component.files || []
  // Examples (the documented recipes, such as examples/collection-filter-bar-demo.tsx) are readable
  // too, so an agent can copy a recipe instead of rebuilding it.
  const examples = (component.examples || []).map((source) => ({ source, target: null, example: true }))
  const file =
    (requestedFile
      ? [...files, ...examples].find((entry) => entry.source === requestedFile)
      : files.find((entry) => /\.(ts|tsx|css)$/.test(entry.source)) || files[0]) ||
    null

  if (!file) {
    const available = [...files, ...examples].map((entry) => entry.source)
    throw new Error(
      requestedFile
        ? `component "${name}" has no file "${requestedFile}". Readable files: ${available.join(", ") || "none"}.`
        : `component "${name}" has no viewable registry files.`
    )
  }

  const sourcePath = path.join(registryRoot, file.source)
  const content = await fs.readFile(
    sourcePath,
    isTextRegistryFile(file.source) ? "utf8" : undefined
  )

  return {
    name,
    file,
    content: Buffer.isBuffer(content) ? content.toString("base64") : content,
    encoding: Buffer.isBuffer(content) ? "base64" : "utf8",
  }
}

export async function viewComponent(registry, registryRoot, positionals, flags, runtimeOptions) {
  const [name] = positionals
  const requestedFile = typeof flags.file === "string" ? flags.file : null
  const result = await readComponentSource(registry, registryRoot, name, requestedFile)

  if (runtimeOptions.json) {
    writeJson(result)
    return
  }

  if (runtimeOptions.silent) return

  console.log(result.content)
}

function getComponentOrThrow(registry, name) {
  if (!name) {
    throw new Error("missing component name. Try `banhaten docs button`.")
  }

  const component = registry.components[name]
  if (!component) {
    throw new Error(`unknown component ${unknownComponentText(registry, name)}. Run \`banhaten list\`.`)
  }

  return component
}

// `"table-elements" (did you mean "table"?)` when the name is one of a component's file names.
function unknownComponentText(registry, name) {
  const owner = Object.entries(registry.components).find(([, component]) =>
    (component.files || []).some((file) => path.basename(file.source).replace(/\.[^.]+$/, "") === name)
  )
  return owner ? `"${name}" (did you mean "${owner[0]}"?)` : `"${name}"`
}

export function getComponentDocPath(name) {
  const docAliases = {
    "onboarding-step": "onboarding-step-list-item",
  }
  const docId = docAliases[name] || name

  return `docs/design-system/components/${docId}.md`
}

function getSupportedExportNames(component) {
  return (component.supportedExports || []).flatMap(
    (module) => module.values || []
  )
}

function writeJson(value) {
  console.log(JSON.stringify(value, null, 2))
}

function isTextRegistryFile(source) {
  return !/\.(avif|eot|gif|ico|jpe?g|otf|png|ttf|webp|woff2?)$/i.test(source)
}
