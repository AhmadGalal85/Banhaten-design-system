import {
  CitationMark,
  CitationProse,
  InlineCitations,
  type CitationSource,
} from "@/components/ui/inline-citations"

const sources: CitationSource[] = [
  {
    host: "arxiv.org",
    label: "Attention Is All You Need",
    url: "https://arxiv.org/abs/1706.03762",
  },
  {
    host: "arxiv.org",
    label: "Efficient Transformers: A Survey",
    url: "https://arxiv.org/abs/2009.06732",
  },
]

export function InlineCitationsDemo() {
  return (
    <InlineCitations className="max-w-[var(--bh-space-19xl-384)]" sources={sources}>
      <CitationProse>
        Transformers scale well with data and compute
        <CitationMark n={1} />, though attention is quadratic in sequence length
        <CitationMark n={2} />.
      </CitationProse>
    </InlineCitations>
  )
}
