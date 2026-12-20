// A Model Context Protocol server over stdio, started by `banhaten mcp`.
// It answers from the installed package's registry and markdown docs, the
// same data `banhaten list`, `search`, `docs` and `view` print, so a coding
// agent can look components up without shelling out to the CLI.
//
// Messages are newline-delimited JSON-RPC 2.0 on stdin and stdout. Nothing
// else may be written to stdout; diagnostics go to stderr.

import readline from "node:readline"

import {
  findComponents,
  getComponentList,
  readComponentDocs,
  readComponentSource,
} from "./registry-query.js"

const supportedProtocolVersions = ["2025-06-18", "2025-03-26", "2024-11-05"]

export const mcpTools = [
  {
    name: "list_components",
    title: "List Banhaten components",
    description:
      "Every Banhaten component with its lifecycle, first release, description and dependencies. Start here to find a component's name.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "search_components",
    title: "Search Banhaten components",
    description:
      "Find components whose name, description, parts, exports or props mention the query, such as \"date\" or \"multi select\".",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to look for." },
      },
      required: ["query"],
      additionalProperties: false,
    },
  },
  {
    name: "get_component_docs",
    title: "Read a component's docs",
    description:
      "The component's full markdown page (when to use it, keyboard, accessibility status, recent changes, API and registry contract) plus its install command, props, Figma links and files.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Component name from list_components, such as \"select\"." },
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
  {
    name: "get_component_source",
    title: "Read a component's source",
    description:
      "The registry source that `npx banhaten add` copies into a project, or one of its examples. Without file, returns the first TypeScript or CSS file. Pass an examples path from get_component_docs (such as \"examples/collection-filter-bar-demo.tsx\") to read a documented recipe and copy it.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Component name from list_components." },
        file: {
          type: "string",
          description: "A path from get_component_docs files or examples, such as \"components/select.tsx\" or \"examples/collection-filter-bar-demo.tsx\".",
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
]

export function createMcpHandler({ registry, packageRoot, registryRoot, version }) {
  const callTool = async (name, args = {}) => {
    if (name === "list_components") {
      return { components: getComponentList(registry) }
    }
    if (name === "search_components") {
      return { query: args.query, matches: findComponents(registry, args.query) }
    }
    if (name === "get_component_docs") {
      return readComponentDocs(registry, packageRoot, args.name)
    }
    if (name === "get_component_source") {
      return readComponentSource(registry, registryRoot, args.name, args.file ?? null)
    }
    throw new RpcError(-32602, `Unknown tool "${name}".`)
  }

  return async function handle(message) {
    const { id, method, params } = message
    const isRequest = id !== undefined && id !== null

    if (method === "initialize") {
      const requested = params?.protocolVersion
      return result(id, {
        protocolVersion: supportedProtocolVersions.includes(requested)
          ? requested
          : supportedProtocolVersions[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "banhaten", title: "Banhaten design system", version },
        instructions:
          "Look up Banhaten components before writing UI: search_components or list_components to find one, get_component_docs for when to use it and its API, get_component_source for the code and for example recipes listed under examples. Install with the command get_component_docs returns.",
      })
    }
    if (method === "ping") return result(id, {})
    if (method === "tools/list") return result(id, { tools: mcpTools })
    if (method === "tools/call") {
      try {
        const data = await callTool(params?.name, params?.arguments)
        const text = typeof data.content === "string" && params?.name === "get_component_docs"
          ? `${summarizeDocs(data)}\n\n${data.content}`
          : JSON.stringify(data, null, 2)
        return result(id, {
          content: [{ type: "text", text }],
          structuredContent: data,
          isError: false,
        })
      } catch (error) {
        if (error instanceof RpcError) return failure(id, error.code, error.message)
        return result(id, {
          content: [{ type: "text", text: error instanceof Error ? error.message : String(error) }],
          isError: true,
        })
      }
    }
    // Notifications such as notifications/initialized need no answer.
    if (!isRequest) return null
    return failure(id, -32601, `Method not found: ${method}`)
  }
}

function summarizeDocs(docs) {
  const lines = [
    `${docs.name}: ${docs.description}`,
    `Lifecycle: ${docs.lifecycle}${docs.since ? `, since ${docs.since}` : ""}`,
    docs.install ? `Install: ${docs.install}` : "Preview only. This component is unreleased.",
  ]
  if (docs.figma) lines.push(`Figma: ${docs.figma.page}`)
  return lines.join("\n")
}

export function runMcpServer(options, { input = process.stdin, output = process.stdout } = {}) {
  const handle = createMcpHandler(options)
  const lines = readline.createInterface({ input, crlfDelay: Infinity })
  const send = (message) => output.write(`${JSON.stringify(message)}\n`)
  let pending = Promise.resolve()

  lines.on("line", (line) => {
    if (!line.trim()) return
    let message
    try {
      message = JSON.parse(line)
    } catch {
      send(failureMessage(null, -32700, "Parse error"))
      return
    }
    // Answer in order, one message at a time.
    pending = pending.then(async () => {
      const messages = Array.isArray(message) ? message : [message]
      const replies = []
      for (const entry of messages) {
        const reply = await handle(entry).catch((error) =>
          failureMessage(entry?.id ?? null, -32603, error instanceof Error ? error.message : String(error))
        )
        if (reply) replies.push(reply)
      }
      if (replies.length === 0) return
      send(Array.isArray(message) ? replies : replies[0])
    })
  })

  return new Promise((resolve) => {
    lines.on("close", () => pending.then(resolve))
  })
}

class RpcError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

function result(id, value) {
  return { jsonrpc: "2.0", id, result: value }
}

function failure(id, code, message) {
  return failureMessage(id, code, message)
}

function failureMessage(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } }
}
