import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  StreamingText,
  useTypewriter,
  type StreamingTextElement,
} from "@/components/ui/streaming-text"

import { Case, Log, useLog } from "./lab-kit"

/** A locally revealed text: useTypewriter feeding StreamingText. */
function Typed({
  as,
  caret,
  onComplete,
  speed,
  text,
}: {
  as?: StreamingTextElement
  caret?: boolean
  onComplete?: () => void
  speed?: number
  text: string
}) {
  const typed = useTypewriter(text, { onComplete, speed })
  return <StreamingText as={as} caret={caret} streaming={typed.typing} text={typed.text} />
}

const streamText =
  "The survey covers three Banha University courses: design, statistics and English. I will start with design, summarize statistics next, and finish with English so each summary is easy to share."

/** Words delivered one at a time, the way a transport streams tokens. */
function useWordStream(text: string) {
  const [partial, setPartial] = React.useState("")
  const [streaming, setStreaming] = React.useState(false)
  const interval = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearInterval(interval.current), [])

  const start = () => {
    window.clearInterval(interval.current)
    const words = text.split(" ")
    let index = 0
    setPartial("")
    setStreaming(true)
    interval.current = window.setInterval(() => {
      index += 1
      setPartial(words.slice(0, index).join(" "))
      if (index >= words.length) {
        window.clearInterval(interval.current)
        setStreaming(false)
      }
    }, 90)
  }

  return { partial, start, streaming }
}

export function StreamingCases() {
  const { entries, log } = useLog()
  const [run, setRun] = React.useState(0)
  const [speed, setSpeed] = React.useState(220)
  const [caret, setCaret] = React.useState(true)
  const [chunks, setChunks] = React.useState(1)
  const appended = streamText.slice(0, 40 * chunks)
  const stream = useWordStream(streamText)

  return (
    <>
      <Case
        id="streaming-basic"
        note="Judge the reveal pace at each speed, and the caret settling into a slow blink once the text is complete."
        title="Local typewriter reveal"
      >
        <Typed
          caret={caret}
          key={run}
          onComplete={() => log(`onComplete run=${run}`)}
          speed={speed}
          text={streamText}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
            Replay
          </Button>
          <Button onClick={() => setSpeed(60)} size="md" variant="soft">
            Speed 60
          </Button>
          <Button onClick={() => setSpeed(220)} size="md" variant="soft">
            Speed 220
          </Button>
          <Button onClick={() => setSpeed(1200)} size="md" variant="soft">
            Speed 1200
          </Button>
          <Button onClick={() => setCaret((value) => !value)} size="md" variant="soft">
            Caret: {caret ? "on" : "off"}
          </Button>
        </div>
        <Log entries={entries} />
      </Case>

      <Case
        id="streaming-append"
        note="Each chunk should read as one continuous reveal, with no flicker at the seam."
        title="Appending text"
      >
        <Typed speed={400} text={appended} />
        <div className="mt-4 flex gap-2">
          <Button
            disabled={appended.length >= streamText.length}
            onClick={() => setChunks((count) => count + 1)}
            size="md"
            variant="soft"
          >
            Append chunk
          </Button>
          <Button onClick={() => setChunks(1)} size="md" variant="soft">
            Reset
          </Button>
        </div>
      </Case>

      <Case
        id="streaming-external"
        note="The host streams words and owns the streaming flag: a solid caret while words arrive, a blink when done."
        title="Caller-owned streaming"
      >
        <StreamingText streaming={stream.streaming} text={stream.partial} />
        <div className="mt-4">
          <Button onClick={stream.start} size="md" variant="soft">
            Stream words
          </Button>
        </div>
      </Case>

      <Case
        dir="rtl"
        id="streaming-rtl"
        note="The caret trails the Arabic text at its end edge, on the left."
        title="RTL reveal"
      >
        <Typed
          key={run}
          text="يشمل الاستبيان ثلاث مواد في جامعة بنها. سأبدأ بالتصميم، ثم ألخص الإحصاء، وأنهي بالإنجليزية."
        />
      </Case>

      <Case id="streaming-empty" note="An empty response shows only a resting caret." title="Empty text">
        <Typed text="" />
      </Case>

      <Case
        id="streaming-span"
        note="Inline in a sentence, the reveal keeps the line box steady."
        title="Inline span element"
      >
        <p className="m-0 text-sm">
          Summary:{" "}
          <Typed as="span" key={run} speed={300} text="three courses, 120 answers, all shared." />
        </p>
      </Case>
    </>
  )
}
