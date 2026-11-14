// Markdown docs for coding agents, served next to the playground:
//
//   /llms.txt            index of the guides and every component page (llmstxt.org)
//   /llms-full.txt       every guide and component page in one file
//   /docs/**.md          the repo's markdown docs, at their repo paths
//   /CHANGELOG.md        the changelog the component pages link to
//
// The markdown keeps its repo layout, so relative links between pages keep
// working. Vite serves these in dev and emits them into dist on build.

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..")
const docAliases = { "onboarding-step": "onboarding-step-list-item" }

export function componentDocPath(componentId) {
  return `/docs/design-system/components/${docAliases[componentId] ?? componentId}.md`
}

export function collectAgentDocs(root = repoRoot) {
  const files = new Map()
  const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8").replace(/\r\n/g, "\n")

  for (const entry of fs.readdirSync(path.join(root, "docs"), { recursive: true })) {
    const relative = `docs/${String(entry).replaceAll("\\", "/")}`
    if (relative.endsWith(".md")) files.set(`/${relative}`, read(relative))
  }
  files.set("/CHANGELOG.md", read("CHANGELOG.md"))

  const manifest = JSON.parse(read("package.json"))
  const registry = JSON.parse(read("registry/index.json"))
  const guides = parseGuides(read("docs/design-system/README.md"))
  const components = Object.entries(registry.components)
    .map(([id, component]) => {
      const url = componentDocPath(id)
      const source = files.get(url) ?? ""
      const title = source.match(/^# (.+)$/m)?.[1]?.trim() ?? id
      return { id, title, url, description: component.description ?? "", source }
    })
    .sort((a, b) => a.title.localeCompare(b.title))

  files.set("/llms.txt", llmsIndex(manifest, guides, components))
  files.set(
    "/llms-full.txt",
    [
      `# ${manifest.displayName ?? "Banhaten design system"}`,
      "",
      `> ${manifest.description}`,
      "",
      ...guides.map((guide) => fullSection(guide.url, files.get(guide.url))),
      ...components.map((component) => fullSection(component.url, component.source)),
    ].join("\n")
  )

  return files
}

function parseGuides(readme) {
  return [...readme.matchAll(/^- \[([^\]]+)\]\(\.\/([^)]+\.md)\):\s*(.+)$/gm)]
    .filter(([, , file]) => !file.startsWith("components/"))
    .map(([, title, file, description]) => ({
      title,
      url: `/docs/design-system/${file}`,
      description: description.trim(),
    }))
}

function llmsIndex(manifest, guides, components) {
  return [
    "# Banhaten design system",
    "",
    `> ${manifest.description}`,
    "",
    "Banhaten ships React components as source. `npx banhaten add <component>` copies a component and its tokens into a project, the way shadcn/ui does. Each component page below is markdown generated from the component's registry contract and checked in CI: when to use it, keyboard, accessibility test status, recent changes, API, and the registry contract.",
    "",
    "Coding agents can query the same data over MCP with `npx banhaten mcp` (tools: list_components, search_components, get_component_docs, get_component_source), or on the command line with `npx banhaten docs <component>`.",
    "",
    "## Guides",
    "",
    ...guides.map((guide) => `- [${guide.title}](${guide.url}): ${guide.description}`),
    "",
    "## Components",
    "",
    ...components.map(
      (component) => `- [${component.title}](${component.url}): ${firstSentence(component.description)}`
    ),
    "",
    "## Optional",
    "",
    "- [Changelog](/CHANGELOG.md): every release, newest first",
    "- [Full text](/llms-full.txt): every guide and component page in one file",
    "",
  ].join("\n")
}

function fullSection(url, source = "") {
  return [`<!-- source: ${url} -->`, "", source.trim(), "", "---", ""].join("\n")
}

function firstSentence(text) {
  const sentence = text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text
  return sentence.trim()
}

const contentTypes = {
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
}

/** Serves the agent docs in dev and emits them on build. */
export function agentDocsPlugin() {
  return {
    name: "banhaten-agent-docs",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname)
        if (!/\.(?:md|txt)$/.test(pathname) || pathname === "/robots.txt") return next()
        const source = collectAgentDocs().get(pathname)
        if (source === undefined) return next()
        response.setHeader("Content-Type", contentTypes[path.extname(pathname)])
        response.setHeader("Cache-Control", "no-cache")
        response.end(source)
      })
    },
    generateBundle() {
      for (const [url, source] of collectAgentDocs()) {
        this.emitFile({ type: "asset", fileName: url.slice(1), source })
      }
    },
  }
}
