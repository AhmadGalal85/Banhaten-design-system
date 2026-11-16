import { describe, expect, it } from "vitest"

import { splitTokenLines, tokenizeCode, type CodeTokenKind } from "../pages/shared/highlight-code"

const kindsOf = (code: string) => {
  const tokens = tokenizeCode(code)
  const kinds = new Map<string, CodeTokenKind>()
  for (const token of tokens) {
    for (const word of token.text.split(/[^\w$@/.-]+/).filter(Boolean)) {
      if (!kinds.has(word)) kinds.set(word, token.kind)
    }
  }
  return kinds
}

describe("tokenizeCode", () => {
  it("reads imports, functions, JSX tags, attributes and children", () => {
    const kinds = kindsOf(`import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <div className="flex gap-3">
      <Button variant="outline" disabled>
        Sign in for free
      </Button>
    </div>
  )
}`)

    expect(kinds.get("import")).toBe("keyword")
    expect(kinds.get("from")).toBe("keyword")
    expect(kinds.get("Example")).toBe("function")
    expect(kinds.get("div")).toBe("tag")
    expect(kinds.get("Button")).toBe("type")
    expect(kinds.get("className")).toBe("attr")
    expect(kinds.get("variant")).toBe("attr")
    expect(kinds.get("disabled")).toBe("attr")
    // JSX text stays plain, even words that are keywords in code.
    expect(kinds.get("in")).toBe("plain")
    expect(kinds.get("for")).toBe("plain")
  })

  it("keeps generics, comparisons and expressions out of JSX", () => {
    const kinds = kindsOf(`const [count, setCount] = React.useState<number>(0)
// a comment
const ready = count < 3 ? true : null`)

    expect(kinds.get("const")).toBe("keyword")
    expect(kinds.get("useState")).toBe("function")
    expect(kinds.get("number")).toBe("constant")
    expect(kinds.get("0")).toBe("constant")
    expect(kinds.get("comment")).toBe("comment")
    expect(kinds.get("true")).toBe("constant")
    expect(kinds.get("null")).toBe("constant")
  })

  it("leaves shell commands plain and keeps every character", () => {
    const code = "npx banhaten add button"
    expect(tokenizeCode(code, "bash")).toEqual([{ kind: "plain", text: code }])

    const tsx = `<Card>{items.map((item) => <Item key={item.id} />)}</Card>`
    expect(tokenizeCode(tsx).map((token) => token.text).join("")).toBe(tsx)
  })

  it("splits tokens into numbered lines", () => {
    const lines = splitTokenLines(tokenizeCode("const a = 1\n\nconst b = 2"))
    expect(lines).toHaveLength(3)
    expect(lines[1]).toEqual([])
  })
})
