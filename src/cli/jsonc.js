// JSONC parsing and the tsconfig/jsconfig path-alias editor.

import {
  appendArrayElement,
  createBracketRange,
  expectArrayLiteralValue,
  expectObjectLiteralValue,
  findObjectProperty,
  insertObjectProperty,
  isWhitespace,
  skipWhitespaceAndComments
} from "./source-scanner.js"

export function parseJsonc(content) {
  return JSON.parse(stripTrailingJsonCommas(stripJsonComments(content)))
}

function stripJsonComments(content) {
  let output = ""
  let inString = false
  let escaped = false

  for (let index = 0; index < content.length; index += 1) {
    const char = content[index]
    const next = content[index + 1]

    if (inString) {
      output += char

      if (escaped) {
        escaped = false
      } else if (char === "\\") {
        escaped = true
      } else if (char === "\"") {
        inString = false
      }

      continue
    }

    if (char === "\"") {
      inString = true
      output += char
      continue
    }

    if (char === "/" && next === "/") {
      output += "  "
      index += 2

      while (index < content.length && content[index] !== "\n" && content[index] !== "\r") {
        output += " "
        index += 1
      }

      if (index < content.length) {
        output += content[index]
        if (content[index] === "\r" && content[index + 1] === "\n") {
          index += 1
          output += content[index]
        }
      }

      continue
    }

    if (char === "/" && next === "*") {
      output += "  "
      index += 2

      while (index < content.length) {
        if (content[index] === "*" && content[index + 1] === "/") {
          output += "  "
          index += 1
          break
        }

        output += content[index] === "\n" || content[index] === "\r" ? content[index] : " "
        index += 1
      }

      continue
    }

    output += char
  }

  return output
}

function stripTrailingJsonCommas(content) {
  let output = ""
  let inString = false
  let escaped = false

  for (let index = 0; index < content.length; index += 1) {
    const char = content[index]

    if (inString) {
      output += char
      if (escaped) {
        escaped = false
      } else if (char === "\\") {
        escaped = true
      } else if (char === "\"") {
        inString = false
      }
      continue
    }

    if (char === "\"") {
      inString = true
      output += char
      continue
    }

    if (char === ",") {
      let lookahead = index + 1
      while (isWhitespace(content[lookahead])) lookahead += 1
      if (content[lookahead] === "}" || content[lookahead] === "]") {
        output += " "
        continue
      }
    }

    output += char
  }

  return output
}

// The scanner reports syntax problems without naming a dialect. Callers own
// that context, so a malformed tsconfig never reads as a broken Vite config.
function asTypescriptConfigError(error) {
  if (error instanceof Error && !/^TypeScript config: /.test(error.message)) {
    error.message = `TypeScript config: ${error.message}`
  }
  return error
}

export function updateJsoncAliasSource(source, options) {
  try {
    return updateJsoncAliasSourceUnchecked(source, options)
  } catch (error) {
    throw asTypescriptConfigError(error)
  }
}

function updateJsoncAliasSourceUnchecked(source, { aliasPattern, targetPattern }) {
  const rootStart = skipWhitespaceAndComments(source, 0)
  if (source[rootStart] !== "{") {
    throw new Error("TypeScript config must contain an object literal")
  }

  const rootRange = createBracketRange(source, rootStart, "{")
  const compilerOptionsProperty = findObjectProperty(
    source,
    rootRange,
    "compilerOptions"
  )
  const aliasPropertyText = `${JSON.stringify(aliasPattern)}: [${JSON.stringify(targetPattern)}],`

  if (!compilerOptionsProperty) {
    return insertObjectProperty(
      source,
      rootRange,
      `"compilerOptions": {\n  "paths": {\n    ${aliasPropertyText}\n  },\n},`
    )
  }

  const compilerOptionsRange = expectObjectLiteralValue(
    source,
    compilerOptionsProperty,
    "TypeScript compilerOptions must be an object literal"
  )
  const pathsProperty = findObjectProperty(source, compilerOptionsRange, "paths")

  if (!pathsProperty) {
    return insertObjectProperty(
      source,
      compilerOptionsRange,
      `"paths": {\n  ${aliasPropertyText}\n},`
    )
  }

  const pathsRange = expectObjectLiteralValue(
    source,
    pathsProperty,
    "TypeScript compilerOptions.paths must be an object literal"
  )
  const aliasProperty = findObjectProperty(source, pathsRange, aliasPattern)

  if (!aliasProperty) {
    return insertObjectProperty(source, pathsRange, aliasPropertyText)
  }

  const aliasTargets = expectArrayLiteralValue(
    source,
    aliasProperty,
    `TypeScript path ${aliasPattern} must be an array literal`
  )
  return appendArrayElement(source, aliasTargets, JSON.stringify(targetPattern))
}
