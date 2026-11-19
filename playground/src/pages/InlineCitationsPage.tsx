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
    label: "Winter train timetable",
    url: "https://banhaten.com/banha/winter-timetable",
  },
  {
    host: "banhaten.com",
    label: "Rider survey, 2026",
    url: "https://banhaten.com/banha/rider-survey-2026",
  },
]

const arabicSources: CitationSource[] = [
  {
    host: "banhaten.com",
    label: "جدول القطارات الشتوي",
    url: "https://banhaten.com/banha/winter-timetable",
  },
  {
    host: "banhaten.com",
    label: "استبيان الركاب 2026",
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
  { host: "banhaten.com", label: "Winter train timetable", url: "https://banhaten.com/banha/winter-timetable" },
  { host: "banhaten.com", label: "Rider survey, 2026", url: "https://banhaten.com/banha/rider-survey-2026" },
]

export function InlineCitationsBase() {
  return (
    <InlineCitations sources={sources}>
      <CitationProse>
        Express trains to Cairo take 40 minutes
        <CitationMark n={1} />, but they are crowded on Thursday evenings
        <CitationMark n={2} />.
      </CitationProse>
    </InlineCitations>
  )
}`

const withoutSourcesCode = `<InlineCitations
  className="max-w-[var(--bh-space-19xl-384)]"
  showSources={false}
  sources={sources}
>
  <CitationProse>
    Express trains to Cairo take 40 minutes
    <CitationMark n={1} />.
  </CitationProse>
</InlineCitations>`

const segmentsCode = `// Model output with citations already attached to its spans.
const segments: { cite?: number; text: string }[] = [
  { cite: 1, text: "Express trains leave Banha every 30 minutes" },
  { cite: 2, text: ", so most riders skip the timetable" },
  { text: "." },
]

<InlineCitations className="max-w-[var(--bh-space-19xl-384)]" sources={sources}>
  <CitationProse>
    {segments.map((segment, index) => (
      <React.Fragment key={index}>
        {segment.text}
        {segment.cite ? <CitationMark n={segment.cite} /> : null}
      </React.Fragment>
    ))}
  </CitationProse>
</InlineCitations>`

const listCode = `<CitationList
  className="w-full max-w-[var(--bh-space-19xl-384)]"
  sources={sources}
/>`

const standaloneCode = `<p className="m-0 max-w-[var(--bh-space-19xl-384)]">
  The 9:00 AM train is back on the winter timetable
  <CitationMark
    href="https://banhaten.com/banha/winter-timetable"
    label="Winter train timetable"
    n={1}
  />
  .
</p>`

const labelsCode = `<InlineCitations
  className="max-w-[var(--bh-space-19xl-384)]"
  labels={{
    citation: (n, label) => \`Source \${n}, \${label}\`,
    sources: "Where this comes from",
  }}
  sources={sources}
>
  <CitationProse>
    Most riders take the train before 8:00 AM
    <CitationMark n={2} />.
  </CitationProse>
</InlineCitations>`

const rtlCode = `<div className="w-full max-w-[var(--bh-space-19xl-384)]" dir="rtl">
  <InlineCitations
    labels={{
      citation: (n, label) => \`مرجع \${n}: \${label}\`,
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
</div>`

const segments: { cite?: number; text: string }[] = [
  { cite: 1, text: "Express trains leave Banha every 30 minutes" },
  { cite: 2, text: ", so most riders skip the timetable" },
  { text: "." },
]

export function InlineCitationsPage() {
  return (
    <ComponentDocPage
      componentId="inline-citations"
      title="Inline Citations"
      description="Numbered links in text that point to the sources behind it."
      base={{
        children: (
          <InlineCitations className="max-w-[var(--bh-space-19xl-384)]" sources={sources}>
            <CitationProse>
              Express trains to Cairo take 40 minutes
              <CitationMark n={1} />, but they are crowded on Thursday evenings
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
    title: "Without source list",
    code: withoutSourcesCode,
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
    title: "From model output",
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
    code: listCode,
    children: (
      <CitationList
        className="w-full max-w-[var(--bh-space-19xl-384)]"
        sources={sources}
      />
    ),
  },
  {
    id: "standalone-mark",
    title: "Mark on its own",
    code: standaloneCode,
    children: (
      <p className="m-0 max-w-[var(--bh-space-19xl-384)]">
        The 9:00 AM train is back on the winter timetable
        <CitationMark
          href="https://banhaten.com/banha/winter-timetable"
          label="Winter train timetable"
          n={1}
        />
        .
      </p>
    ),
  },
  {
    id: "labels",
    title: "Custom labels",
    code: labelsCode,
    children: (
      <InlineCitations
        className="max-w-[var(--bh-space-19xl-384)]"
        labels={{
          citation: (n, label) => `Source ${n}, ${label}`,
          sources: "Where this comes from",
        }}
        sources={sources}
      >
        <CitationProse>
          Most riders take the train before 8:00 AM
          <CitationMark n={2} />.
        </CitationProse>
      </InlineCitations>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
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
