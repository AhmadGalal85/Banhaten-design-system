import * as React from "react"

import { Button } from "@/components/ui/button"
import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

import { Case, Log, useLog } from "./lab-kit"

const reasoning = [
  "Reading the October invoice and the signed purchase order.",
  "The invoice bills 14 boxes, but only 12 were delivered.",
  "The EGP 1,850 delivery fee matches the contract.",
  "I'll flag the two missing boxes and ask for a corrected invoice.",
  "Checking earlier invoices for the same mistake.",
  "Drafting a short reply to Naguib with the totals.",
  "Checking the totals in the reply match the order.",
  "Copying the billing team on the reply.",
]

export function ReasoningCases() {
  const { entries, log } = useLog()
  const [count, setCount] = React.useState(1)
  const [status, setStatus] = React.useState<"thinking" | "done">("thinking")
  const [open, setOpen] = React.useState(false)
  const [run, setRun] = React.useState(0)

  return (
    <>
      <Case
        id="reasoning-manual"
        note="Add steps until the block caps: each new line should glide in above the bottom fade. Finish folds it into the summary."
        title="Manually driven stream"
      >
        <ThinkingReasoning
          key={run}
          onOpenChange={(next) => log(`onOpenChange ${next}`)}
          status={status}
          steps={reasoning.slice(0, count)}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            disabled={count >= reasoning.length || status === "done"}
            onClick={() => setCount((value) => value + 1)}
            size="md"
            variant="soft"
          >
            Add step ({count}/{reasoning.length})
          </Button>
          <Button
            disabled={status === "done"}
            onClick={() => setStatus("done")}
            size="md"
            variant="soft"
          >
            Finish
          </Button>
          <Button
            onClick={() => {
              setCount(1)
              setStatus("thinking")
              setRun((value) => value + 1)
            }}
            size="md"
            variant="soft"
          >
            Reset
          </Button>
        </div>
        <Log entries={entries} />
      </Case>

      <Case
        id="reasoning-controlled"
        note="Unfolding scrolls from the top; the fades follow the scroll position."
        title="Controlled open, done on mount"
      >
        <ThinkingReasoning
          duration={12}
          onOpenChange={setOpen}
          open={open}
          status="done"
          steps={reasoning}
        />
        <div className="mt-4">
          <Button onClick={() => setOpen((value) => !value)} size="md" variant="soft">
            Toggle externally ({open ? "open" : "closed"})
          </Button>
        </div>
      </Case>

      <Case id="reasoning-done-mount" title="Done on mount, duration omitted">
        <ThinkingReasoning defaultOpen status="done" steps={reasoning.slice(0, 2)} />
      </Case>

      <Case
        id="reasoning-reserve"
        note="Driven by the stream above. The paragraph below stays put while the block folds."
        title="Reserve space"
      >
        <ThinkingReasoning
          duration={5}
          key={run}
          reserveSpace
          status={status}
          steps={reasoning.slice(0, count)}
        />
        <p className="m-0 mt-2 text-sm" data-lab-anchor="">
          Content below the block.
        </p>
      </Case>

      <Case dir="rtl" id="reasoning-rtl" title="RTL with localized labels">
        <ThinkingReasoning
          duration={4}
          labels={{
            duration: (seconds) => ` لمدة ${seconds} ث`,
            thinking: "جارٍ التفكير…",
            thought: "فكّر",
          }}
          status={status}
          steps={[
            "أقرأ فاتورة أكتوبر وأمر الشراء الموقّع.",
            "تحتسب الفاتورة 14 صندوقًا، لكن وصل 12 فقط.",
            "سأشير إلى الصندوقين الناقصين وأطلب فاتورة مصححة.",
          ].slice(0, Math.min(3, count))}
        />
      </Case>

      <Case id="reasoning-empty" note="Before the first step: the header alone." title="No steps">
        <ThinkingReasoning status="thinking" steps={[]} />
      </Case>
    </>
  )
}
