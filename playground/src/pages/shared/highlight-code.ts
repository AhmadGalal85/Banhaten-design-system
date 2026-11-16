/**
 * A small TSX highlighter for the docs code blocks. It only has to read the
 * snippets the docs show (imports, components, JSX, props types), so it lexes
 * those in one pass and tracks JSX tags, children and `{…}` expressions with a
 * frame stack. Anything it misreads still renders, just in the plain color.
 */

export type CodeTokenKind =
  | "plain"
  | "keyword"
  | "string"
  | "constant"
  | "function"
  | "type"
  | "tag"
  | "attr"
  | "comment"

export type CodeToken = { kind: CodeTokenKind; text: string }

const keywords = new Set([
  "as", "async", "await", "break", "case", "catch", "class", "const", "continue",
  "declare", "default", "delete", "do", "else", "enum", "export", "extends",
  "finally", "for", "from", "function", "if", "implements", "import", "in",
  "infer", "instanceof", "interface", "keyof", "let", "namespace", "new", "of",
  "private", "protected", "public", "readonly", "return", "satisfies", "static",
  "super", "switch", "this", "throw", "try", "type", "typeof", "var", "void",
  "while", "yield",
])

const constants = new Set([
  "true", "false", "null", "undefined", "NaN", "Infinity",
  "string", "number", "boolean", "any", "unknown", "never", "object", "symbol", "bigint",
])

type Frame =
  | { type: "code" }
  | { type: "expr"; depth: number }
  | { type: "tag"; closing: boolean; named: boolean }
  | { type: "children" }

const identifier = /[A-Za-z_$][\w$]*/y
const tagName = /[A-Za-z_$][\w$.:-]*/y
const attrName = /[A-Za-z_$][\w$:-]*/y
const whitespace = /\s+/y
const number = /\d[\d_]*(?:\.\d+)?/y
const childrenText = /[^<{]+/y

export function tokenizeCode(code: string, language = "tsx"): CodeToken[] {
  if (!/^(tsx|ts|jsx|js|typescript|javascript)$/.test(language)) {
    return [{ kind: "plain", text: code }]
  }

  const tokens: CodeToken[] = []
  const frames: Frame[] = [{ type: "code" }]
  let i = 0
  let previousChar = ""
  let previousWord = ""

  const push = (kind: CodeTokenKind, text: string) => {
    const last = tokens[tokens.length - 1]
    if (last && last.kind === kind) last.text += text
    else tokens.push({ kind, text })
    const trimmed = text.trimEnd()
    if (kind !== "comment" && trimmed) {
      previousChar = trimmed[trimmed.length - 1]
      previousWord = /[\w$]$/.test(trimmed) ? (trimmed.match(/[\w$]+$/)?.[0] ?? "") : ""
    }
  }
  const match = (pattern: RegExp) => {
    pattern.lastIndex = i
    const found = pattern.exec(code)
    return found ? found[0] : null
  }
  const readString = () => {
    const quote = code[i]
    let end = i + 1
    while (end < code.length && code[end] !== quote) {
      if (code[end] === "\\") end += 1
      else if (code[end] === "\n" && quote !== "`") break
      end += 1
    }
    return code.slice(i, Math.min(end + 1, code.length))
  }
  const top = () => frames[frames.length - 1]

  while (i < code.length) {
    const frame = top()
    const char = code[i]

    if (frame.type === "children") {
      if (char === "{") {
        frames.push({ type: "expr", depth: 0 })
        push("plain", char)
        i += 1
        continue
      }
      if (char === "<") {
        const closing = code[i + 1] === "/"
        frames.push({ type: "tag", closing, named: false })
        push("plain", closing ? "</" : "<")
        i += closing ? 2 : 1
        continue
      }
      const text = match(childrenText) ?? char
      push("plain", text)
      i += text.length
      continue
    }

    if (frame.type === "tag") {
      const space = match(whitespace)
      if (space) {
        push("plain", space)
        i += space.length
        continue
      }
      if (!frame.named) {
        frame.named = true
        const name = match(tagName)
        if (name) {
          push(/^[A-Z]|\./.test(name) ? "type" : "tag", name)
          i += name.length
          continue
        }
      }
      if (char === "/" && code[i + 1] === ">") {
        frames.pop()
        push("plain", "/>")
        i += 2
        continue
      }
      if (char === ">") {
        frames.pop()
        if (frame.closing) {
          if (top().type === "children") frames.pop()
        } else {
          frames.push({ type: "children" })
        }
        push("plain", ">")
        i += 1
        continue
      }
      if (char === "{") {
        frames.push({ type: "expr", depth: 0 })
        push("plain", char)
        i += 1
        continue
      }
      if (char === '"' || char === "'" || char === "`") {
        const text = readString()
        push("string", text)
        i += text.length
        continue
      }
      const attr = match(attrName)
      if (attr) {
        push("attr", attr)
        i += attr.length
        continue
      }
      push("plain", char)
      i += 1
      continue
    }

    // Code: the top level, or a `{…}` expression inside JSX.
    const space = match(whitespace)
    if (space) {
      push("plain", space)
      i += space.length
      continue
    }
    if (char === "/" && code[i + 1] === "/") {
      const end = code.indexOf("\n", i)
      const text = code.slice(i, end < 0 ? code.length : end)
      push("comment", text)
      i += text.length
      continue
    }
    if (char === "/" && code[i + 1] === "*") {
      const end = code.indexOf("*/", i + 2)
      const text = code.slice(i, end < 0 ? code.length : end + 2)
      push("comment", text)
      i += text.length
      continue
    }
    if (char === '"' || char === "'" || char === "`") {
      const text = readString()
      push("string", text)
      i += text.length
      continue
    }
    if (char === "{" && frame.type === "expr") {
      frame.depth += 1
      push("plain", char)
      i += 1
      continue
    }
    if (char === "}" && frame.type === "expr") {
      if (frame.depth === 0) frames.pop()
      else frame.depth -= 1
      push("plain", char)
      i += 1
      continue
    }
    if (char === "=" && code[i + 1] === ">") {
      push("keyword", "=>")
      i += 2
      continue
    }
    if (char === "<") {
      const next = code[i + 1] ?? ""
      const jsxPosition = !/[\w$)\].]/.test(previousChar) || previousWord === "return"
      if (jsxPosition && /[A-Za-z>]/.test(next)) {
        frames.push({ type: "tag", closing: false, named: next === ">" })
        push("plain", "<")
        i += 1
        continue
      }
    }
    const digits = /\d/.test(char) && !/[\w$]/.test(code[i - 1] ?? "") ? match(number) : null
    if (digits) {
      push("constant", digits)
      i += digits.length
      continue
    }
    const word = match(identifier)
    if (word) {
      const after = i + word.length
      const kind: CodeTokenKind = keywords.has(word)
        ? "keyword"
        : constants.has(word)
          ? "constant"
          : code[after] === "(" || isGenericCall(code, after)
            ? "function"
            : /^[A-Z]/.test(word)
              ? "type"
              : "plain"
      push(kind, word)
      i += word.length
      continue
    }
    push("plain", char)
    i += 1
  }

  return tokens
}

/** True for `name<…>(`: a call with explicit type arguments, such as `useState<number>(0)`. */
function isGenericCall(code: string, start: number) {
  if (code[start] !== "<") return false
  let depth = 0
  for (let j = start; j < code.length; j += 1) {
    const char = code[j]
    if (char === "<") depth += 1
    else if (char === ">") {
      depth -= 1
      if (depth === 0) return code[j + 1] === "("
    } else if (char === "\n" || char === ";" || char === "{" || char === "}") {
      return false
    }
  }
  return false
}

/** Splits tokens into lines so each line can carry its own number. */
export function splitTokenLines(tokens: CodeToken[]): CodeToken[][] {
  const lines: CodeToken[][] = [[]]
  for (const token of tokens) {
    const parts = token.text.split("\n")
    parts.forEach((part, index) => {
      if (index > 0) lines.push([])
      if (part) lines[lines.length - 1].push({ kind: token.kind, text: part })
    })
  }
  return lines
}
