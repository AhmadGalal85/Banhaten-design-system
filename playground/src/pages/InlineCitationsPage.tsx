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
    host: "banhaten.com",
    label: "Banha–Ramses winter timetable",
    url: "https://banhaten.com/banha/winter-timetable",
  },
  {
    host: "banhaten.com",
    label: "Banha station rider survey, 2026",
    url: "https://banhaten.com/banha/rider-survey-2026",
  },
]

const arabicSources: CitationSource[] = [
  {
    host: "banhaten.com",
    label: "جدول قطارات بنها–رمسيس الشتوي",
    url: "https://banhaten.com/banha/winter-timetable",
  },
  {
    host: "banhaten.com",
    label: "استبيان ركاب محطة بنها 2026",
    url: "https://banhaten.com/banha/rider-survey-2026",
  },
]

const baseCode = `import {
  CitationMark,
  CitationProse,
  InlineCitations,
  type CitationSource,
} from "@/components/ui/inline-citations"

const sources: CitationSource[] = [
  { host: "banhaten.com", label: "Banha–Ramses winter timetable", url: "https://banhaten.com/banha/winter-timetable" },
  { host: "banhaten.com", label: "Banha station rider survey, 2026", url: "https://banhaten.com/banha/rider-survey-2026" },
]

export function InlineCitationsBase() {
  return (
    <InlineCitations sources={sources}>
      <CitationProse>
        Express trains to Cairo take 40 minutes
        <CitationMark n={1} />, though crowding is heavy on Thursday evenings
        <CitationMark n={2} />.
      </CitationProse>
    </InlineCitations>
  )
}`

const proseOnlyCode = `<InlineCitations showSources={false} sources={sources}>
  <CitationProse>
    Express trains to Cairo take 40 minutes<CitationMark n={1} />.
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
      يبلغ القطار القاهرة في أربعين دقيقة<CitationMark n={1} />، لكن
      الازدحام شديد مساء كل خميس<CitationMark n={2} />.
    </CitationProse>
  </InlineCitations>
</div>`

const segments: { cite?: number; text: string }[] = [
  { cite: 1, text: "Express trains leave Banha for Ramses every 30 minutes" },
  { cite: 2, text: ", which is why most riders skip the timetable" },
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
              Express trains to Cairo take 40 minutes
              <CitationMark n={1} />, though crowding is heavy on Thursday evenings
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
                40 minutes to Cairo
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
          Express trains to Cairo take 40 minutes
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
            يبلغ القطار القاهرة في أربعين دقيقة
            <CitationMark n={1} />، لكن الازدحام شديد مساء كل خميس
            <CitationMark n={2} />.
          </CitationProse>
        </InlineCitations>
      </div>
    ),
  },
]
