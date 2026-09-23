import * as React from "react"

import {
  CitationItem,
  CitationList,
  CitationMark,
  CitationProse,
  InlineCitations,
  type CitationSource,
} from "@/components/ui/inline-citations"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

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

const arabicSources: CitationSource[] = [
  {
    host: "arxiv.org",
    label: "الانتباه هو كل ما تحتاجه",
    url: "https://arxiv.org/abs/1706.03762",
  },
  {
    host: "arxiv.org",
    label: "المحولات الفعالة: مسح",
    url: "https://arxiv.org/abs/2009.06732",
  },
]

const baseCode = `import {
  CitationMark,
  CitationProse,
  InlineCitations,
  type CitationSource,
} from "@/components/ui/inline-citations"

const sources: CitationSource[] = [
  { host: "arxiv.org", label: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
  { host: "arxiv.org", label: "Efficient Transformers: A Survey", url: "https://arxiv.org/abs/2009.06732" },
]

export function InlineCitationsBase() {
  return (
    <InlineCitations sources={sources}>
      <CitationProse>
        Transformers scale well with data and compute
        <CitationMark n={1} />, though attention is quadratic in sequence length
        <CitationMark n={2} />.
      </CitationProse>
    </InlineCitations>
  )
}`

const proseOnlyCode = `<InlineCitations showSources={false} sources={sources}>
  <CitationProse>
    Transformers scale well with data and compute<CitationMark n={1} />.
  </CitationProse>
</InlineCitations>`

const segmentsCode = `// Model output with citations already attached to its spans.
type Segment = { cite?: number; text: string }

<InlineCitations sources={sources}>
  <CitationProse>
    {segments.map((segment, index) => (
      <React.Fragment key={index}>
        {segment.text}
        {segment.cite ? <CitationMark n={segment.cite} /> : null}
      </React.Fragment>
    ))}
  </CitationProse>
</InlineCitations>`

const listCode = `<CitationList sources={sources} />`

const rtlCode = `<div dir="rtl">
  <InlineCitations
    labels={{ citation: (n, label) => \`مرجع \${n}: \${label}\`, sources: "المصادر" }}
    sources={arabicSources}
  >
    <CitationProse>
      تتوسع المحولات جيداً مع البيانات والحوسبة<CitationMark n={1} />، لكن
      الانتباه تربيعي بالنسبة لطول التسلسل<CitationMark n={2} />.
    </CitationProse>
  </InlineCitations>
</div>`

const segments: { cite?: number; text: string }[] = [
  { cite: 1, text: "Attention lets every token attend to every other token" },
  { cite: 2, text: ", which is why long contexts get expensive" },
  { text: ". Wrapping a figure like [1] in plain text keeps it literal." },
]

export function InlineCitationsPage() {
  return (
    <ComponentDocPage
      componentId="inline-citations"
      title="Inline Citations"
      description="Prose with superscript citation chips that link to their sources and reveal the reference name on hover, plus a compact source list with host and external-link affordance."
      base={{
        children: (
          <InlineCitations className="max-w-[var(--bh-space-19xl-384)]" sources={sources}>
            <CitationProse>
              Transformers scale well with data and compute
              <CitationMark n={1} />, though attention is quadratic in sequence length
              <CitationMark n={2} />.
            </CitationProse>
          </InlineCitations>
        ),
        code: baseCode,
        description:
          "Each CitationMark finds its source by number and renders a chip on the citation-mark size token; the source list separates with the subtle border and reveals an external arrow on hover.",
      }}
      anatomy={{
        description:
          "The citation mark is the repeated atomic part. It keeps one size, radius, and type scale whether it sits in prose or in the source list.",
        measureSelector: '[data-slot="citation-mark"]',
        options: [
          {
            id: "placement",
            label: "Placement",
            values: [
              { id: "prose", label: "prose" },
              { id: "list", label: "list" },
            ],
          },
        ],
        render: (selection) =>
          selection.placement === "list" ? (
            <CitationItem
              host={sources[0].host}
              href={sources[0].url}
              label={sources[0].label}
              n={1}
            />
          ) : (
            <InlineCitations showSources={false} sources={sources}>
              <CitationProse>
                Cited claim
                <CitationMark n={1} />.
              </CitationProse>
            </InlineCitations>
          ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "prose-only",
    title: "Prose only",
    description:
      "Hide the source list when the conversation renders one consolidated reference panel elsewhere.",
    code: proseOnlyCode,
    children: (
      <InlineCitations
        className="max-w-[var(--bh-space-19xl-384)]"
        showSources={false}
        sources={sources}
      >
        <CitationProse>
          Transformers scale well with data and compute
          <CitationMark n={1} />.
        </CitationProse>
      </InlineCitations>
    ),
  },
  {
    id: "segments",
    title: "From structured model output",
    description:
      "Map the citation spans your model returns onto CitationMark. Nothing is parsed out of the text, so a literal [1] stays text.",
    code: segmentsCode,
    children: (
      <InlineCitations className="max-w-[var(--bh-space-19xl-384)]" sources={sources}>
        <CitationProse>
          {segments.map((segment, index) => (
            <React.Fragment key={index}>
              {segment.text}
              {segment.cite ? <CitationMark n={segment.cite} /> : null}
            </React.Fragment>
          ))}
        </CitationProse>
      </InlineCitations>
    ),
  },
  {
    id: "list",
    title: "Source list",
    description:
      "The reference list stands alone under any answer: number, label, host, and an arrow that settles into place on hover or focus.",
    code: listCode,
    children: (
      <CitationList
        className="w-full max-w-[var(--bh-space-19xl-384)]"
        sources={sources}
      />
    ),
  },
  {
    id: "rtl",
    title: "RTL citations",
    description:
      "Arabic prose inherits direction, chips keep logical margins, hosts stay LTR, and the external arrow mirrors.",
    code: rtlCode,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]" dir="rtl">
        <InlineCitations
          labels={{
            citation: (n, label) => `مرجع ${n}: ${label}`,
            sources: "المصادر",
          }}
          sources={arabicSources}
        >
          <CitationProse>
            تتوسع المحولات جيداً مع البيانات والحوسبة
            <CitationMark n={1} />، لكن الانتباه تربيعي بالنسبة لطول التسلسل
            <CitationMark n={2} />.
          </CitationProse>
        </InlineCitations>
      </div>
    ),
  },
]
