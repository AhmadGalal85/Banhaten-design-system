import { readFileSync } from "node:fs"

import { assertSchema } from "../src/cli/schema-validation.js"

export const tokenSchema = JSON.parse(readFileSync(
  new URL("../schema/tokens.schema.json", import.meta.url),
  "utf8",
))
const cssVariableName = new RegExp(tokenSchema.$defs.cssVariableName.pattern)

export function assertTokenCatalog(catalog, label = "Compiled token catalog") {
  assertSchema(catalog, tokenSchema, label)
}

// Source scanners use the public schema's naming rule rather than maintaining
// a separate list of token namespaces.
export function isTokenCustomProperty(name) {
  return cssVariableName.test(name)
}
