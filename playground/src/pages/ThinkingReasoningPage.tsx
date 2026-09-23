import * as React from "react"

import { Button } from "@/components/ui/button"
import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const reasoning = [
  "Reading the request and the current selection, then locating the jwt.verify call inside the auth middleware.",
  "The verify call sets no algorithms allowlist, so a token signed with none or a weak cipher could be accepted.",
  "Tracing where the signing secret is loaded from and confirming it is never logged or sent back to the client.",
  "Planning to pin the algorithm to HS256 and to validate the issuer and audience claims on every incoming request.",
  "Scanning the existing tests around the middleware so the fix stays covered and nothing downstream regresses.",
  "Drafting the patch with a focused regression test that rejects tampered, expired, and unsigned tokens.",
]

const arabicReasoning = [
  "أقرأ الطلب والتحديد الحالي، ثم أحدد استدعاء التحقق داخل وسيط المصادقة.",
  "لا يحدد الاستدعاء قائمة خوارزميات مسموحة، لذا قد يُقبل رمز موقّع بخوارزمية ضعيفة.",
  "أتتبع مصدر سر التوقيع وأتأكد من أنه لا يُسجَّل ولا يُرسل إلى العميل.",
  "أخطط لتثبيت الخوارزمية والتحقق من المُصدر والجمهور في كل طلب وارد.",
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

const doneCode = `<ThinkingReasoning defaultOpen duration={5} status="done" steps={steps} />`

const shortCode = `<ThinkingReasoning duration={2} status="done" steps={steps.slice(0, 2)} />`

const labelsCode = `<div dir="rtl">
  <ThinkingReasoning
    duration={4}
    labels={{
      duration: (seconds) => \` لمدة \${seconds} ث\`,
      thinking: "جارٍ التفكير…",
      thought: "فكّر",
    }}
    status={status}
    steps={steps}
  />
</div>`

function ScriptedBlock({
  dir,
  labels,
  reserveSpace,
  steps,
}: {
  dir?: "rtl"
  labels?: React.ComponentProps<typeof ThinkingReasoning>["labels"]
  reserveSpace?: boolean
  steps: readonly string[]
}) {
  const [run, setRun] = React.useState(0)
  const scripted = useScriptedReasoning(run, steps)

  return (
    <div className="grid w-full gap-[var(--bh-space-3xl-16)]" dir={dir}>
      <ThinkingReasoning
        duration={Math.round(
          steps.reduce((sum, _, index) => sum + delays[index % delays.length], 0) /
            1000
        )}
        key={run}
        labels={labels}
        reserveSpace={reserveSpace}
        status={scripted.status}
        steps={scripted.steps}
      />
      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="soft">
          {dir === "rtl" ? "إعادة التشغيل" : "Replay"}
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
      description="An animated, collapsible reasoning block: a shimmering label reveals sentences as they arrive, auto-scrolls behind soft fades, then folds into a Thought for Ns summary that unfolds on demand."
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
    id: "done-open",
    title: "Finished and unfolded",
    description:
      "A completed block opened by default: the summary toggle is enabled, the viewport becomes keyboard scrollable, and fades follow the scroll position.",
    code: doneCode,
    children: (
      <ThinkingReasoning defaultOpen duration={5} status="done" steps={reasoning} />
    ),
  },
  {
    id: "short",
    title: "Short reasoning",
    description:
      "With fewer sentences than the cap the viewport grows to fit the content and no fades or auto-scroll apply.",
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
    title: "RTL with localized labels",
    description:
      "Arabic reasoning inherits direction; the header, chevron, and rows use logical alignment and every label is supplied through the labels prop.",
    code: labelsCode,
    children: (
      <ScriptedBlock
        dir="rtl"
        labels={{
          duration: (seconds) => ` لمدة ${seconds} ث`,
          thinking: "جارٍ التفكير…",
          thought: "فكّر",
        }}
        steps={arabicReasoning}
      />
    ),
  },
]
