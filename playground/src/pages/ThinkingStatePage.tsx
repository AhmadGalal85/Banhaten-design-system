import { ThinkingState } from "@/components/ui/thinking-state"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const baseCode = `import { ThinkingState } from "@/components/ui/thinking-state"

export function ThinkingStateBase() {
  return <ThinkingState />
}`

const tonesCode = `<div className="grid gap-4">
  <ThinkingState tone="subtle" />
  <ThinkingState tone="default" />
</div>`

const doneCode = `<ThinkingState status="done">Thought</ThinkingState>`

const rtlCode = `<div dir="rtl">
  <ThinkingState>جارٍ التفكير</ThinkingState>
</div>`

export function ThinkingStatePage() {
  return (
    <ComponentDocPage
      componentId="thinking-state"
      title="Thinking State"
      description="A shimmering status label for the beat before an agent responds, built on Shimmer Text, the shared primitive behind every Banhaten AI shimmer."
      base={{
        children: <ThinkingState />,
        code: baseCode,
        description:
          "The default label on the body-xs-medium scale. The brightness valley sweeps in reading direction on the shared AI shimmer duration.",
      }}
      anatomy={{
        description:
          "The label is a single status span; its type scale and colors are the only measured parts.",
        measureSelector: '[data-slot="thinking-state"]',
        options: [
          {
            id: "tone",
            label: "Tone",
            values: [
              { id: "subtle", label: "subtle" },
              { id: "default", label: "default" },
            ],
          },
        ],
        render: (selection) => (
          <ThinkingState tone={selection.tone as "subtle" | "default"} />
        ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "tones",
    title: "Tones",
    description:
      "Subtle pairs content-subtle with content-disabled for secondary status; default pairs content-default with content-subtle when the label is the primary line.",
    code: tonesCode,
    children: (
      <div className="grid gap-[var(--bh-space-3xl-16)]">
        <ThinkingState tone="subtle" />
        <ThinkingState tone="default" />
      </div>
    ),
  },
  {
    id: "done",
    title: "Done",
    description:
      "Set status to done once thinking ends, the same prop Thinking Reasoning takes. The same color contract renders without the sweep, which is also the reduced-motion rendering.",
    code: doneCode,
    children: <ThinkingState status="done">Thought</ThinkingState>,
  },
  {
    id: "rtl",
    title: "RTL label",
    description:
      "Arabic copy inherits direction and the shine sweeps from the reading start through mirrored keyframes.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <ThinkingState>جارٍ التفكير</ThinkingState>
      </div>
    ),
  },
]
