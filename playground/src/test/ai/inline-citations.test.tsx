import { act, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  CitationMark,
  CitationProse,
  InlineCitations,
} from "@/components/ui/inline-citations"

const sources = [
  { host: "arxiv.org", label: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
  { host: "arxiv.org", label: "Efficient Transformers", url: "https://arxiv.org/abs/2009.06732" },
]

describe("InlineCitations", () => {
  it("links composed marks to their numbered sources and lists the sources", () => {
    render(
      <InlineCitations sources={sources}>
        <CitationProse>
          Transformers scale
          <CitationMark n={1} /> but attention is quadratic
          <CitationMark n={2} />.
        </CitationProse>
      </InlineCitations>
    )

    const first = screen.getByRole("link", { name: "Citation 1: Attention Is All You Need" })
    expect(first).toHaveAttribute("href", sources[0].url)
    expect(first).toHaveAttribute("target", "_blank")
    expect(screen.getByRole("link", { name: "Citation 2: Efficient Transformers" })).toBeInTheDocument()

    const list = screen.getByRole("navigation", { name: "Sources" })
    expect(list.querySelectorAll('[data-slot="citation-item"]')).toHaveLength(2)
    expect(list).toHaveTextContent("arxiv.org")
  })

  it("links every repeat of a number to the same source", () => {
    render(
      <InlineCitations showSources={false} sources={sources}>
        <CitationProse>
          First claim
          <CitationMark n={1} />. Repeat of first
          <CitationMark n={1} />.
        </CitationProse>
      </InlineCitations>
    )

    const links = screen.getAllByRole("link", { name: "Citation 1: Attention Is All You Need" })
    expect(links).toHaveLength(2)
    for (const link of links) expect(link).toHaveAttribute("href", sources[0].url)
  })

  it("keeps literal brackets as text and renders no chip for a mark without a source", () => {
    const { container } = render(
      <InlineCitations showSources={false} sources={sources}>
        <CitationProse>
          Written as [1] in plain text
          <CitationMark n={3} />.
        </CitationProse>
      </InlineCitations>
    )

    const prose = container.querySelector('[data-slot="citation-prose"]')!
    expect(prose).toHaveTextContent("Written as [1] in plain text.")
    expect(prose.querySelector('[data-slot="citation-mark"]')).toBeNull()
    expect(screen.queryByRole("link")).toBeNull()
  })

  it("renders neither chips nor an empty source list without sources", () => {
    const { container } = render(
      <InlineCitations sources={[]}>
        <CitationProse>
          Unsupported claim
          <CitationMark n={1} />.
        </CitationProse>
      </InlineCitations>
    )

    expect(screen.queryByRole("link")).toBeNull()
    expect(screen.queryByRole("navigation")).toBeNull()
    expect(container.querySelector('[data-slot="citation-list"]')).toBeNull()
  })

  it("matches marks by explicit source numbers and uses localized names", () => {
    render(
      <InlineCitations
        labels={{ citation: (n, label) => `مرجع ${n}: ${label}` }}
        sources={[{ ...sources[1], n: 7 }]}
      >
        <CitationProse>
          Claim
          <CitationMark n={7} />
        </CitationProse>
      </InlineCitations>
    )

    expect(screen.getByRole("link", { name: "مرجع 7: Efficient Transformers" })).toHaveAttribute(
      "href",
      sources[1].url
    )
  })

  it("names the source in a tooltip when a mark gets keyboard focus", async () => {
    render(
      <InlineCitations showSources={false} sources={sources}>
        <CitationProse>
          Claim
          <CitationMark n={1} />
        </CitationProse>
      </InlineCitations>
    )

    act(() => {
      screen.getByRole("link", { name: "Citation 1: Attention Is All You Need" }).focus()
    })
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Attention Is All You Need")
  })

  it("links a standalone mark through its own href", () => {
    render(<CitationMark href={sources[0].url} label={sources[0].label} n={1} />)
    expect(
      screen.getByRole("link", { name: "Citation 1: Attention Is All You Need" })
    ).toHaveAttribute("href", sources[0].url)
  })

  it("can hide the source list", () => {
    render(
      <InlineCitations showSources={false} sources={sources}>
        <CitationProse>
          Claim
          <CitationMark n={1} />.
        </CitationProse>
      </InlineCitations>
    )
    expect(screen.queryByRole("navigation")).toBeNull()
  })
})

describe("InlineCitations link safety", () => {
  // Citation URLs often come from model output, so only web addresses link.
  const unsafeUrls = [
    "javascript:alert(1)",
    " JavaScript:alert(1)",
    "java\tscript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
  ]

  it.each(unsafeUrls)("renders a %j source as plain text, never as a link", (url) => {
    const { container } = render(
      <InlineCitations sources={[{ host: "evil.example", label: "Injected source", url }]}>
        <CitationProse>
          Claim
          <CitationMark n={1} />
        </CitationProse>
      </InlineCitations>
    )

    expect(screen.queryByRole("link")).toBeNull()
    expect(container.querySelector("[href]")).toBeNull()
    expect(container.querySelector('[data-slot="citation-prose"] [data-slot="citation-mark"]')).toBeNull()
    const row = screen.getByRole("navigation", { name: "Sources" }).firstElementChild!
    expect(row).toHaveTextContent("Injected source")
    expect(row.querySelector('[data-slot="citation-item-arrow"]')).toBeNull()
  })

  it("renders nothing for a standalone mark with an unsafe href", () => {
    const { container } = render(
      <CitationMark href="javascript:alert(1)" label="Injected source" n={1} />
    )
    expect(container).toBeEmptyDOMElement()
  })

  it("links web addresses, including relative ones", () => {
    render(
      <InlineCitations
        showSources={false}
        sources={[
          { label: "Absolute", url: "https://example.com/paper" },
          { label: "Relative", url: "/docs/sessions" },
          { label: "Protocol-relative", url: "//example.com/notes" },
        ]}
      >
        <CitationProse>
          One
          <CitationMark n={1} /> two
          <CitationMark n={2} /> three
          <CitationMark n={3} />
        </CitationProse>
      </InlineCitations>
    )

    expect(screen.getByRole("link", { name: "Citation 1: Absolute" })).toHaveAttribute(
      "href",
      "https://example.com/paper"
    )
    expect(screen.getByRole("link", { name: "Citation 2: Relative" })).toHaveAttribute(
      "href",
      "/docs/sessions"
    )
    expect(screen.getByRole("link", { name: "Citation 3: Protocol-relative" })).toHaveAttribute(
      "href",
      "//example.com/notes"
    )
  })
})
