import * as React from "react"

import { Button } from "@/components/ui/button"
import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const reasoning = [
  "Reading the October invoice and the signed purchase order.",
  "The invoice bills 14 boxes, but only 12 were delivered.",
  "The EGP 1,850 delivery fee matches the contract.",
  "I'll flag the two missing boxes and ask for a corrected invoice.",
  "Checking earlier invoices for the same mistake.",
  "Drafting a short reply to Naguib with the totals.",
]

const arabicReasoning = [
  "أقرأ فاتورة أكتوبر وأمر الشراء الموقّع.",
  "تحتسب الفاتورة 14 صندوقًا، لكن وصل 12 فقط.",
  "رسوم التوصيل البالغة 1,850 ج.م تطابق العقد.",
  "سأشير إلى الصندوقين الناقصين وأطلب فاتورة مصححة.",
]

const delays = [700, 900, 800, 850, 800, 900]
const collapseBeat = 360

function useScriptedReasoning(run: number, steps: readonly string[]) {
  const [revealed, setRevealed] = React.useState(0)
  const [status, setStatus] = React.useState<"thinking" | "done">("thinking")

  React.useEffect(() => {
    setRevealed(0)
    setStatus("thinking")

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(steps.length)
      setStatus("done")
      return
    }

    const timers: number[] = []
    let elapsed = 0
    steps.forEach((_, index) => {
      elapsed += delays[index % delays.length]
      timers.push(window.setTimeout(() => setRevealed(index + 1), elapsed))
    })
    timers.push(window.setTimeout(() => setStatus("done"), elapsed + collapseBeat))

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [run, steps])

  return { status, steps: steps.slice(0, revealed) }
}

const baseCode = `import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

// Append sentences as they arrive; flip status to "done" when the model stops.
export function ThinkingReasoningBase({ steps, done }) {
  return (
    <ThinkingReasoning
      duration={5}
      reserveSpace
      status={done ? "done" : "thinking"}
      steps={steps}
    />
  )
}`

const stepsCode = `const steps = [
  "Reading the October invoice and the signed purchase order.",
  "The invoice bills 14 boxes, but only 12 were delivered.",
  "The EGP 1,850 delivery fee matches the contract.",
  "I'll flag the two missing boxes and ask for a corrected invoice.",
  "Checking earlier invoices for the same mistake.",
  "Drafting a short reply to Naguib with the totals.",
]`

const thinkingCode = `${stepsCode}

return <ThinkingReasoning status="thinking" steps={steps} />`

const doneCode = `${stepsCode}

return <ThinkingReasoning duration={5} status="done" steps={steps} />`

const defaultOpenCode = `${stepsCode}

return <ThinkingReasoning defaultOpen duration={5} status="done" steps={steps} />`

const shortCode = `<ThinkingReasoning
  defaultOpen
  duration={2}
  status="done"
  steps={[
    "Reading the October invoice and the signed purchase order.",
    "The invoice bills 14 boxes, but only 12 were delivered.",
  ]}
/>`

const controlledCode = `${stepsCode}

const [open, setOpen] = React.useState(false)

return (
  <div className="grid w-full gap-[var(--bh-space-3xl-16)]">
    <ThinkingReasoning
      duration={5}
      onOpenChange={setOpen}
      open={open}
      status="done"
      steps={steps}
    />
    <div>
      <Button onClick={() => setOpen((value) => !value)} size="sm" variant="soft">
        {open ? "Hide reasoning" : "Show reasoning"}
      </Button>
    </div>
  </div>
)`

const labelsCode = `<div dir="rtl" className="w-full">
  <ThinkingReasoning
    defaultOpen
    duration={4}
    labels={{
      duration: (seconds) => \` لمدة \${seconds} ث\`,
      thinking: "جارٍ التفكير…",
      thought: "فكّر",
    }}
    status="done"
    steps={[
      "أقرأ فاتورة أكتوبر وأمر الشراء الموقّع.",
      "تحتسب الفاتورة 14 صندوقًا، لكن وصل 12 فقط.",
      "رسوم التوصيل البالغة 1,850 ج.م تطابق العقد.",
      "سأشير إلى الصندوقين الناقصين وأطلب فاتورة مصححة.",
    ]}
  />
</div>`

function ScriptedBlock({
  reserveSpace,
  steps,
}: {
  reserveSpace?: boolean
  steps: readonly string[]
}) {
  const [run, setRun] = React.useState(0)
  const scripted = useScriptedReasoning(run, steps)

  return (
    <div className="grid w-full gap-[var(--bh-space-3xl-16)]">
      <ThinkingReasoning
        duration={Math.round(
          steps.reduce((sum, _, index) => sum + delays[index % delays.length], 0) /
            1000
        )}
        key={run}
        reserveSpace={reserveSpace}
        status={scripted.status}
        steps={scripted.steps}
      />
      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}

function ControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid w-full gap-[var(--bh-space-3xl-16)]">
      <ThinkingReasoning
        duration={5}
        onOpenChange={setOpen}
        open={open}
        status="done"
        steps={reasoning}
      />
      <div>
        <Button onClick={() => setOpen((value) => !value)} size="sm" variant="soft">
          {open ? "Hide reasoning" : "Show reasoning"}
        </Button>
      </div>
    </div>
  )
}

export function ThinkingReasoningPage() {
  return (
    <ComponentDocPage
      componentId="thinking-reasoning"
      title="Thinking Reasoning"
      description="A collapsible block that shows an AI's reasoning as it thinks."
      base={{
        children: <ScriptedBlock reserveSpace steps={reasoning} />,
        code: baseCode,
        description:
          "Six scripted sentences arrive over about five seconds, the viewport caps at the reasoning max-height token and auto-scrolls behind fades, then the block folds into its summary.",
      }}
      anatomy={{
        description:
          "The block is measured at its root; width comes from the reasoning width token and rows clamp to two lines of the body-xs scale.",
        measureSelector: '[data-slot="thinking-reasoning"]',
        options: [
          {
            id: "status",
            label: "Status",
            values: [
              { id: "thinking", label: "thinking" },
              { id: "done", label: "done" },
            ],
          },
        ],
        render: (selection) => (
          <ThinkingReasoning
            duration={2}
            status={selection.status as "thinking" | "done"}
            steps={reasoning.slice(0, 2)}
          />
        ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "thinking",
    title: "Thinking",
    code: thinkingCode,
    children: <ThinkingReasoning status="thinking" steps={reasoning} />,
  },
  {
    id: "done",
    title: "Done",
    code: doneCode,
    children: <ThinkingReasoning duration={5} status="done" steps={reasoning} />,
  },
  {
    id: "done-open",
    title: "Default open",
    code: defaultOpenCode,
    children: (
      <ThinkingReasoning defaultOpen duration={5} status="done" steps={reasoning} />
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "short",
    title: "Short reasoning",
    code: shortCode,
    children: (
      <ThinkingReasoning
        defaultOpen
        duration={2}
        status="done"
        steps={reasoning.slice(0, 2)}
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: labelsCode,
    children: (
      <div dir="rtl" className="w-full">
        <ThinkingReasoning
          defaultOpen
          duration={4}
          labels={{
            duration: (seconds) => ` لمدة ${seconds} ث`,
            thinking: "جارٍ التفكير…",
            thought: "فكّر",
          }}
          status="done"
          steps={arabicReasoning}
        />
      </div>
    ),
  },
]
