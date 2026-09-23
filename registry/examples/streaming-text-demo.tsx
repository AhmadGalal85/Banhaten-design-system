import * as React from "react"

import { Button } from "@/components/ui/button"
import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

const response =
  "The migration touches three files. I will add the sessions table first, wire the auth middleware next, and finish with the login flow so every step stays independently testable."

function TypedResponse({ text }: { text: string }) {
  const typed = useTypewriter(text)
  return <StreamingText streaming={typed.typing} text={typed.text} />
}

export function StreamingTextDemo() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="grid max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-3xl-16)]">
      <TypedResponse key={run} text={response} />

      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}
