#!/usr/bin/env node

// Starts `banhaten mcp` and talks to it the way an MCP client does: initialize,
// the initialized notification, tools/list, then each tool. Stdout must carry
// only JSON-RPC messages.

import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import path from "node:path"
import readline from "node:readline"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const child = spawn(process.execPath, [path.join(repoRoot, "src", "cli", "index.js"), "mcp"], {
  cwd: repoRoot,
  stdio: ["pipe", "pipe", "pipe"],
})

const waiting = new Map()
const stray = []
let stderr = ""
child.stderr.on("data", (chunk) => {
  stderr += chunk
})
readline.createInterface({ input: child.stdout }).on("line", (line) => {
  const message = JSON.parse(line)
  const resolve = waiting.get(message.id)
  if (resolve) {
    waiting.delete(message.id)
    resolve(message)
  } else {
    stray.push(message)
  }
})

let nextId = 1
function request(method, params) {
  const id = nextId++
  child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`)
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${method} timed out. stderr: ${stderr}`)), 15_000)
    waiting.set(id, (message) => {
      clearTimeout(timer)
      resolve(message)
    })
  })
}
function notify(method, params) {
  child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method, params })}\n`)
}
const call = (name, args) => request("tools/call", { name, arguments: args })

try {
  const init = await request("initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "banhaten-test", version: "0.0.0" },
  })
  assert.equal(init.result.protocolVersion, "2025-06-18")
  assert.equal(init.result.serverInfo.name, "banhaten")
  assert.ok(init.result.capabilities.tools)

  const older = await request("initialize", { protocolVersion: "1999-01-01", capabilities: {} })
  assert.equal(older.result.protocolVersion, "2025-06-18", "unknown versions get the latest")

  notify("notifications/initialized")

  const tools = await request("tools/list", {})
  assert.deepEqual(
    tools.result.tools.map((tool) => tool.name),
    ["list_components", "search_components", "get_component_docs", "get_component_source"]
  )

  const list = await call("list_components", {})
  assert.equal(list.result.isError, false)
  assert.ok(list.result.structuredContent.components.length > 50)
  assert.ok(list.result.structuredContent.components.some((entry) => entry.name === "button"))

  const search = await call("search_components", { query: "date" })
  assert.ok(search.result.structuredContent.matches.some((entry) => entry.name === "date-picker"))

  const docs = await call("get_component_docs", { name: "select" })
  assert.equal(docs.result.structuredContent.install, "npx banhaten add select")
  assert.match(docs.result.content[0].text, /^select: /)
  assert.match(docs.result.content[0].text, /## When to use/)
  assert.match(docs.result.content[0].text, /## Accessibility status/)

  const source = await call("get_component_source", { name: "button" })
  assert.equal(source.result.structuredContent.file.source, "components/button.tsx")
  assert.match(source.result.structuredContent.content, /export/)

  // Example recipes are readable, so an agent can copy the documented filter bar instead of rebuilding it.
  const recipe = await call("get_component_source", { name: "toolbar", file: "examples/collection-filter-bar-demo.tsx" })
  assert.equal(recipe.result.isError, false)
  assert.equal(recipe.result.structuredContent.file.example, true)
  assert.match(recipe.result.structuredContent.content, /export function/)

  const missingFile = await call("get_component_source", { name: "toolbar", file: "examples/nope.tsx" })
  assert.equal(missingFile.result.isError, true)
  assert.match(missingFile.result.content[0].text, /Readable files: .*examples\/collection-filter-bar-demo\.tsx/)

  const unknown = await call("get_component_docs", { name: "not-a-component" })
  assert.equal(unknown.result.isError, true)
  assert.match(unknown.result.content[0].text, /unknown component/)

  const badTool = await call("delete_everything", {})
  assert.equal(badTool.error.code, -32602)

  const badMethod = await request("resources/list", {})
  assert.equal(badMethod.error.code, -32601)

  const ping = await request("ping")
  assert.deepEqual(ping.result, {})

  assert.deepEqual(stray, [], "the notification must not get a reply")
  console.log("CLI MCP server test passed (4 tools, initialize, ping, errors).")
} finally {
  child.stdin.end()
}

const exitCode = await new Promise((resolve) => child.on("close", resolve))
assert.equal(exitCode, 0, `banhaten mcp exited with ${exitCode}. stderr: ${stderr}`)
