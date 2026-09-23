import * as React from "react"

import { Button } from "@/components/ui/button"
import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

const reasoning = [
  "Reading the request and the current selection, then locating the jwt.verify call inside the auth middleware.",
  "The verify call sets no algorithms allowlist, so a token signed with none or a weak cipher could be accepted.",
  "Tracing where the signing secret is loaded from and confirming it is never logged or sent back to the client.",
  "Planning to pin the algorithm to HS256 and to validate the issuer and audience claims on every incoming request.",
  "Scanning the existing tests around the middleware so the fix stays covered and nothing downstream regresses.",
  "Drafting the patch with a focused regression test that rejects tampered, expired, and unsigned tokens.",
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
