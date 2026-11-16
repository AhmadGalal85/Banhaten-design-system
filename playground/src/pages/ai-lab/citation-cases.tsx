import {
  CitationMark,
  CitationProse,
  InlineCitations,
} from "@/components/ui/inline-citations"

import { Case } from "./lab-kit"

const sources = [
  { host: "banhaten.com", label: "Banha–Ramses winter timetable", url: "https://banhaten.com/banha/winter-timetable" },
  {
    host: "banhaten.com",
    label: "Banha station rider survey, 2026, with a very long title that should truncate gracefully in the list",
    url: "https://banhaten.com/banha/rider-survey-2026",
  },
]

export function CitationCases() {
  return (
    <>
      <Case
        id="citations-basic"
        note="Chips sit on the superscript line without stretching it; hovering or focusing one names its source."
        title="Prose with sources"
      >
        <InlineCitations sources={sources}>
          <CitationProse>
            Express trains to Cairo take 40 minutes
            <CitationMark n={1} />, though crowding is heavy on Thursday evenings
            <CitationMark n={2} />.
          </CitationProse>
        </InlineCitations>
      </Case>
      <Case
        id="citations-missing"
        note="Mark 3 has no source and leaves no gap; the literal [1] reads as ordinary text."
        title="Missing, repeated, and literal markers"
      >
        <InlineCitations sources={sources}>
          <CitationProse>
            First claim
            <CitationMark n={1} />. Second claim
            <CitationMark n={3} />. Repeat of first
            <CitationMark n={1} />. Footnote style [1] stays literal.
          </CitationProse>
        </InlineCitations>
      </Case>
      <Case
        id="citations-custom-n"
        note="Sources numbered 4 and 7: the list keeps those numbers too."
        title="Explicit marker numbers"
      >
        <InlineCitations
          sources={[
            { ...sources[0], n: 4 },
            { ...sources[1], n: 7 },
          ]}
        >
          <CitationProse>
            Claim four
            <CitationMark n={4} /> and claim seven
            <CitationMark n={7} />.
          </CitationProse>
        </InlineCitations>
      </Case>
      <Case
        dir="rtl"
        id="citations-rtl"
        note="Chips follow the Arabic text, hosts stay left to right, and the list arrow points the other way."
        title="RTL prose with LTR hosts"
      >
        <InlineCitations
          labels={{ citation: (n, label) => `مرجع ${n}: ${label}`, sources: "المصادر" }}
          sources={sources}
        >
          <CitationProse>
            يبلغ القطار القاهرة في أربعين دقيقة
            <CitationMark n={1} />، رغم أن الازدحام شديد مساء كل خميس
            <CitationMark n={2} />.
          </CitationProse>
        </InlineCitations>
      </Case>
      <Case id="citations-no-list" title="Without the source list">
        <InlineCitations showSources={false} sources={sources}>
          <CitationProse>
            Claim
            <CitationMark n={1} /> and claim
            <CitationMark n={2} />.
          </CitationProse>
        </InlineCitations>
      </Case>
      <Case
        id="citations-no-sources"
        note="No sources: plain prose, with no divider left behind."
        title="No sources at all"
      >
        <InlineCitations sources={[]}>
          <CitationProse>
            Unsupported claim
            <CitationMark n={1} />.
          </CitationProse>
        </InlineCitations>
      </Case>
      <Case
        id="citations-unsafe"
        note="The second source's URL is not a web address: no chip in the prose, and its row stays plain, with no arrow or hover change."
        title="Only web addresses link"
      >
        <InlineCitations
          sources={[
            sources[0],
            { host: "untrusted.example", label: "Source with a data URL", url: "data:text/html,<p>Injected</p>" },
          ]}
        >
          <CitationProse>
            Web source
            <CitationMark n={1} />. Untrusted source
            <CitationMark n={2} />.
          </CitationProse>
        </InlineCitations>
      </Case>
    </>
  )
}
