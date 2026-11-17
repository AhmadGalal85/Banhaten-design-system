import * as React from "react"

import { Button } from "@/components/ui/button"
import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

const response =
  "The survey covers three Banha University courses: design, statistics and English. I will start with design, summarize statistics next, and finish with English so each summary is easy to share."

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
        <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}
