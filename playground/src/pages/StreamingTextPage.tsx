import * as React from "react"

import { Button } from "@/components/ui/button"
import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const response =
  "The survey covers three courses: design, statistics and English. I'll start with design, then statistics, and finish with English."

const arabicResponse =
  "يشمل الاستبيان ثلاث مواد: التصميم والإحصاء والإنجليزية. سأبدأ بالتصميم، ثم الإحصاء، وأنهي بالإنجليزية."

const stackClassName =
  "grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-3xl-16)]"

/** The helper every typed example's code defines. */
const typedResponseCode = `function TypedResponse({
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
}`

const baseCode = `import * as React from "react"

import { Button } from "@/components/ui/button"
import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

const response =
  "${response}"

${typedResponseCode}

export function StreamingTextBase() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="${stackClassName}">
      <TypedResponse key={run} text={response} />
      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}`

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

function ReplayButton({
  children = "Replay",
  onReplay,
}: {
  children?: React.ReactNode
  onReplay: () => void
}) {
  return (
    <div>
      <Button onClick={onReplay} size="md" variant="soft">
        {children}
      </Button>
    </div>
  )
}

function BaseExample() {
  const [run, setRun] = React.useState(0)

  return (
    <div className={stackClassName}>
      <TypedResponse key={run} text={response} />
      <ReplayButton onReplay={() => setRun((value) => value + 1)} />
    </div>
  )
}

function TransportExample() {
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
    <div className={stackClassName}>
      <StreamingText streaming={streaming} text={partial} />
      <div>
        <Button disabled={streaming} onClick={start} size="md" variant="soft">
          Stream words
        </Button>
      </div>
    </div>
  )
}

function SpeedExample() {
  const [run, setRun] = React.useState(0)

  return (
    <div className={stackClassName}>
      <TypedResponse key={`slow-${run}`} speed={80} text={response} />
      <TypedResponse key={`fast-${run}`} speed={600} text={response} />
      <ReplayButton onReplay={() => setRun((value) => value + 1)} />
    </div>
  )
}

function NoCaretExample() {
  const [run, setRun] = React.useState(0)

  return (
    <div className={stackClassName}>
      <TypedResponse caret={false} key={run} text={response} />
      <ReplayButton onReplay={() => setRun((value) => value + 1)} />
    </div>
  )
}

function RtlExample() {
  const [run, setRun] = React.useState(0)

  return (
    <div className={stackClassName} dir="rtl">
      <TypedResponse key={run} text={arabicResponse} />
      <ReplayButton onReplay={() => setRun((value) => value + 1)}>
        إعادة التشغيل
      </ReplayButton>
    </div>
  )
}

export function StreamingTextPage() {
  return (
    <ComponentDocPage
      componentId="streaming-text"
      title="Streaming Text"
      description="Text that appears word by word as an AI response arrives."
      base={{
        children: <BaseExample />,
        code: baseCode,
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

const replayCode = (label = "Replay") => `    <div>
      <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
        ${label}
      </Button>
    </div>`

const alternatives: DocAlternative[] = [
  {
    id: "transport",
    title: "From your transport",
    code: `const response =
  "${response}"

const [partial, setPartial] = React.useState("")
const [streaming, setStreaming] = React.useState(false)

// Your transport appends tokens; the component only renders them.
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
  <div className="${stackClassName}">
    <StreamingText streaming={streaming} text={partial} />
    <div>
      <Button disabled={streaming} onClick={start} size="md" variant="soft">
        Stream words
      </Button>
    </div>
  </div>
)`,
    children: <TransportExample />,
  },
  {
    id: "complete",
    title: "Complete",
    code: `<StreamingText
  className="max-w-[var(--bh-space-19xl-384)]"
  text="${response}"
/>`,
    children: (
      <StreamingText className="max-w-[var(--bh-space-19xl-384)]" text={response} />
    ),
  },
  {
    id: "speed",
    title: "Speed",
    code: `${typedResponseCode}

const [run, setRun] = React.useState(0)

return (
  <div className="${stackClassName}">
    <TypedResponse key={\`slow-\${run}\`} speed={80} text={response} />
    <TypedResponse key={\`fast-\${run}\`} speed={600} text={response} />
${replayCode()}
  </div>
)`,
    children: <SpeedExample />,
  },
  {
    id: "no-caret",
    title: "Without caret",
    code: `${typedResponseCode}

const [run, setRun] = React.useState(0)

return (
  <div className="${stackClassName}">
    <TypedResponse caret={false} key={run} text={response} />
${replayCode()}
  </div>
)`,
    children: <NoCaretExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `const arabicResponse =
  "${arabicResponse}"

${typedResponseCode}

const [run, setRun] = React.useState(0)

return (
  <div className="${stackClassName}" dir="rtl">
    <TypedResponse key={run} text={arabicResponse} />
${replayCode("إعادة التشغيل")}
  </div>
)`,
    children: <RtlExample />,
  },
]
