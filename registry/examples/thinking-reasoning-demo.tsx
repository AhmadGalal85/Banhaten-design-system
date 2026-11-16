import * as React from "react"

import { Button } from "@/components/ui/button"
import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

const reasoning = [
  "Reading the October invoice from Nile Shipping, then matching each line to the purchase order Naguib signed.",
  "The invoice bills 14 pallets from Banha to Alexandria, but the delivery notes show that only 12 arrived.",
  "Checking the fuel surcharge against the contract rate and confirming the EGP 1,850 handling fee was agreed.",
  "Planning to flag the two missing pallets and to ask Nile Shipping for a corrected invoice before Thursday.",
  "Scanning the September and August invoices to see whether the same pallet count error happened before.",
  "Drafting a short reply to Naguib with the totals and the EGP 4,200 difference.",
]

// Per-sentence arrival cadence in milliseconds; sums to roughly five seconds.
const delays = [700, 900, 800, 850, 800, 900]
const collapseBeat = 360

/**
 * Replays a scripted reasoning stream. A real integration appends each
 * sentence as it arrives and flips the status to done when the model stops.
 */
function useScriptedReasoning(run: number) {
  const [revealed, setRevealed] = React.useState(0)
  const [status, setStatus] = React.useState<"thinking" | "done">("thinking")

  React.useEffect(() => {
    setRevealed(0)
    setStatus("thinking")

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(reasoning.length)
      setStatus("done")
      return
    }

    const timers: number[] = []
    let elapsed = 0
    delays.forEach((delay, index) => {
      elapsed += delay
      timers.push(window.setTimeout(() => setRevealed(index + 1), elapsed))
    })
    timers.push(
      window.setTimeout(() => setStatus("done"), elapsed + collapseBeat)
    )

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [run])

  return { status, steps: reasoning.slice(0, revealed) }
}

export function ThinkingReasoningDemo() {
  const [run, setRun] = React.useState(0)
  const { status, steps } = useScriptedReasoning(run)

  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <ThinkingReasoning
        duration={5}
        key={run}
        reserveSpace
        status={status}
        steps={steps}
      />

      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}
