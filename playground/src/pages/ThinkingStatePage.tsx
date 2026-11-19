import { ThinkingState } from "@/components/ui/thinking-state"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const baseCode = `import { ThinkingState } from "@/components/ui/thinking-state"

export function ThinkingStateBase() {
  return <ThinkingState />
}`

const tonesCode = `<div className="grid gap-[var(--bh-space-3xl-16)]">
  <ThinkingState tone="subtle" />
  <ThinkingState tone="default" />
</div>`

const labelCode = `<ThinkingState>Searching your files</ThinkingState>`

const doneCode = `<ThinkingState status="done">Thought</ThinkingState>`

const rtlCode = `<div dir="rtl">
  <ThinkingState>جارٍ التفكير</ThinkingState>
</div>`

export function ThinkingStatePage() {
  return (
    <ComponentDocPage
      componentId="thinking-state"
      title="Thinking State"
      description="A shimmering label that shows an agent is working on a reply."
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
    code: tonesCode,
    children: (
      <div className="grid gap-[var(--bh-space-3xl-16)]">
        <ThinkingState tone="subtle" />
        <ThinkingState tone="default" />
      </div>
    ),
  },
  {
    id: "label",
    title: "Custom label",
    code: labelCode,
    children: <ThinkingState>Searching your files</ThinkingState>,
  },
  {
    id: "done",
    title: "Done",
    code: doneCode,
    children: <ThinkingState status="done">Thought</ThinkingState>,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <ThinkingState>جارٍ التفكير</ThinkingState>
      </div>
    ),
  },
]
