import * as React from "react"

import { Button } from "@/components/ui/button"
import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const response =
  "The survey covers three Banha University courses: design, statistics and English. I will start with design, summarize statistics next, and finish with English so each summary is easy to share."

const arabicResponse =
  "يشمل الاستبيان ثلاث مواد في جامعة بنها: التصميم والإحصاء والإنجليزية. سأبدأ بالتصميم، ثم ألخص الإحصاء، وأنهي بالإنجليزية حتى تسهل مشاركة كل ملخص على حدة."

const baseCode = `import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

export function StreamingTextBase({ response }: { response: string }) {
  const typed = useTypewriter(response)
  return <StreamingText streaming={typed.typing} text={typed.text} />
}`

const transportCode = `// Your transport appends tokens; the component only renders them.
<StreamingText streaming={isStreaming} text={partial} />`

const speedCode = `const slow = useTypewriter(response, { speed: 80 })
const fast = useTypewriter(response, { speed: 600 })

<div className="grid gap-4">
  <StreamingText streaming={slow.typing} text={slow.text} />
  <StreamingText streaming={fast.typing} text={fast.text} />
</div>`

const noCaretCode = `<StreamingText caret={false} streaming={typed.typing} text={typed.text} />`

const rtlCode = `const typed = useTypewriter(arabicResponse)

<div dir="rtl">
  <StreamingText streaming={typed.typing} text={typed.text} />
</div>`

function TypedResponse({
  caret,
  speed,
  text,
}: {
  caret?: boolean
  speed?: number
  text: string
}) {
  const typed = useTypewriter(text, { speed })
  return <StreamingText caret={caret} streaming={typed.typing} text={typed.text} />
}

function Replayable({
  children,
}: {
  children: (run: number) => React.ReactNode
}) {
  const [run, setRun] = React.useState(0)

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-3xl-16)]">
      {children(run)}
      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}

function TransportStream() {
  const [partial, setPartial] = React.useState("")
  const [streaming, setStreaming] = React.useState(false)

  const start = () => {
    setPartial("")
    setStreaming(true)
    const words = response.split(" ")
    let index = 0
    const interval = window.setInterval(() => {
      index += 1
      setPartial(words.slice(0, index).join(" "))
      if (index >= words.length) {
        window.clearInterval(interval)
        setStreaming(false)
      }
    }, 90)
  }

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-3xl-16)]">
      <StreamingText streaming={streaming} text={partial} />
      <div>
        <Button disabled={streaming} onClick={start} size="md" variant="soft">
          Stream words
        </Button>
      </div>
    </div>
  )
}

export function StreamingTextPage() {
  return (
    <ComponentDocPage
      componentId="streaming-text"
      title="Streaming Text"
      description="Token-by-token text with a slim caret that stays solid while streaming and blinks once the response is complete, plus a useTypewriter hook that reveals a finished text locally."
      base={{
        children: (
          <Replayable>{(run) => <TypedResponse key={run} text={response} />}</Replayable>
        ),
        code: baseCode,
        description:
          "useTypewriter reveals the response at 220 characters per second; StreamingText renders it on the body-sm scale with a two-pixel caret from the space scale.",
      }}
      anatomy={{
        description:
          "The paragraph is the measured root; the caret is a one-em, token-width inline block that trails the text.",
        measureSelector: '[data-slot="streaming-text"]',
        options: [
          {
            id: "state",
            label: "State",
            values: [
              { id: "streaming", label: "streaming" },
              { id: "complete", label: "complete" },
            ],
          },
        ],
        render: (selection) => (
          <StreamingText
            streaming={selection.state === "streaming"}
            text="Summarizing the course survey"
          />
        ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "transport",
    title: "Streaming from your transport",
    description:
      "Render the tokens delivered so far and keep streaming on until the response ends; the component only owns the caret and the busy state.",
    code: transportCode,
    children: <TransportStream />,
  },
  {
    id: "speed",
    title: "Reveal speed",
    description:
      "useTypewriter measures speed in characters per second, so the same value reads the same across long and short responses.",
    code: speedCode,
    children: (
      <Replayable>
        {(run) => (
          <div className="grid gap-[var(--bh-space-3xl-16)]">
            <TypedResponse key={`slow-${run}`} speed={80} text={response} />
            <TypedResponse key={`fast-${run}`} speed={600} text={response} />
          </div>
        )}
      </Replayable>
    ),
  },
  {
    id: "no-caret",
    title: "Without caret",
    description:
      "Hide the caret when the surrounding message already carries its own streaming indicator.",
    code: noCaretCode,
    children: (
      <Replayable>
        {(run) => <TypedResponse caret={false} key={run} text={response} />}
      </Replayable>
    ),
  },
  {
    id: "rtl",
    title: "RTL streaming",
    description:
      "Arabic text inherits direction; the caret follows through a logical start margin and trails the text at its end edge.",
    code: rtlCode,
    children: (
      <Replayable>
        {(run) => (
          <div dir="rtl">
            <TypedResponse key={run} text={arabicResponse} />
          </div>
        )}
      </Replayable>
    ),
  },
]
