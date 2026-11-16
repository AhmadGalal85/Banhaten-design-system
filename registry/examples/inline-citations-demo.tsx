import {
  CitationMark,
  CitationProse,
  InlineCitations,
  type CitationSource,
} from "@/components/ui/inline-citations"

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

export function InlineCitationsDemo() {
  return (
    <InlineCitations className="max-w-[var(--bh-space-19xl-384)]" sources={sources}>
      <CitationProse>
        Express trains to Cairo take 40 minutes
        <CitationMark n={1} />, though crowding is heavy on Thursday evenings
        <CitationMark n={2} />.
      </CitationProse>
    </InlineCitations>
  )
}
