import * as React from "react"

import { Button } from "@/components/ui/button"
import { ShimmerText } from "@/components/ui/shimmer-text"
import { ThinkingState } from "@/components/ui/thinking-state"

import { Case } from "./lab-kit"

export function ThinkingCases() {
  const [done, setDone] = React.useState(false)
  const status = done ? "done" : "thinking"

  return (
    <>
      <Case
        id="thinking-default"
        note="Judge the sweep's pace and contrast in both tones, and that done leaves plain text."
        title="Thinking, done, and tones"
      >
        <div className="grid gap-3">
          <ThinkingState status={status} />
          <ThinkingState status={status} tone="default">
            Reading invoices
          </ThinkingState>
          <p className="m-0 text-sm">
            Searching the workspace for{" "}
            <ShimmerText animated={!done} tone="default">
              nile-shipping-oct.pdf
            </ShimmerText>
          </p>
          <div>
            <Button onClick={() => setDone((value) => !value)} size="sm" variant="soft">
              {`Status: ${status}`}
            </Button>
          </div>
        </div>
      </Case>
      <Case dir="rtl" id="thinking-rtl" note="The sweep travels right to left." title="RTL">
        <ThinkingState>جارٍ التفكير</ThinkingState>
      </Case>
      <Case
        id="thinking-slot-override"
        note="A consumer's own data-slot must not cost the shimmer."
        title="Consumer-supplied data-slot"
      >
        <ShimmerText data-slot="custom-hook" tone="default">
          Custom hook keeps shimmer
        </ShimmerText>
      </Case>
    </>
  )
}
