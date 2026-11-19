import * as React from "react"

import { Button } from "@/components/ui/button"
import { RollingCount } from "@/components/ui/rolling-count"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const figureClassName =
  "m-0 text-[length:var(--bh-text-body-md-medium-font-size)] font-[var(--bh-text-body-md-medium-font-weight)] leading-[var(--bh-text-body-md-medium-line-height)] text-[var(--bh-content-default)]"

const rtlTextClassName =
  "m-0 text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] text-[var(--bh-content-default)]"

const total = 5

const baseCode = `import { RollingCount } from "@/components/ui/rolling-count"

export function RollingCountBase({ done, total }) {
  return (
    <RollingCount
      aria-label={\`\${done} of \${total} tasks done\`}
      value={\`\${done}/\${total}\`}
    />
  )
}`

const growthCode = `const [value, setValue] = React.useState(9)

return (
  <div className="grid justify-items-start gap-[var(--bh-space-xl-12)]">
    <p className="${figureClassName}">
      <RollingCount value={String(value)} />
    </p>
    <div className="flex gap-[var(--bh-space-md-8)]">
      <Button onClick={() => setValue((current) => current - 1)} size="md" variant="soft">
        Remove one
      </Button>
      <Button onClick={() => setValue((current) => current + 1)} size="md">
        Add one
      </Button>
    </div>
  </div>
)`

const formattedCode = `const [boxes, setBoxes] = React.useState(1)

return (
  <div className="grid justify-items-start gap-[var(--bh-space-xl-12)]">
    <p className="${figureClassName}">
      <RollingCount value={\`EGP \${(boxes * 180).toLocaleString("en-US")}\`} />
    </p>
    <div className="flex gap-[var(--bh-space-md-8)]">
      <Button
        disabled={boxes === 1}
        onClick={() => setBoxes((current) => current - 1)}
        size="md"
        variant="soft"
      >
        Remove a box
      </Button>
      <Button onClick={() => setBoxes((current) => current + 1)} size="md">
        Add a box
      </Button>
    </div>
  </div>
)`

const rtlCode = `<p
  className="${rtlTextClassName}"
  dir="rtl"
>
  أُنجزت <RollingCount aria-label="2 من 5" value="2/5" /> مهام
</p>`

function Progress() {
  const [done, setDone] = React.useState(2)

  return (
    <div className="grid justify-items-start gap-[var(--bh-space-xl-12)]">
      <p className={figureClassName}>
        <RollingCount
          aria-label={`${done} of ${total} tasks done`}
          value={`${done}/${total}`}
        />
      </p>
      <div className="flex gap-[var(--bh-space-md-8)]">
        <Button
          disabled={done === 0}
          onClick={() => setDone((value) => Math.max(0, value - 1))}
          size="md"
          variant="soft"
        >
          Undo
        </Button>
        <Button
          disabled={done === total}
          onClick={() => setDone((value) => Math.min(total, value + 1))}
          size="md"
        >
          Complete a task
        </Button>
      </div>
    </div>
  )
}

function Growth() {
  const [value, setValue] = React.useState(9)

  return (
    <div className="grid justify-items-start gap-[var(--bh-space-xl-12)]">
      <p className={figureClassName}>
        <RollingCount value={String(value)} />
      </p>
      <div className="flex gap-[var(--bh-space-md-8)]">
        <Button onClick={() => setValue((current) => current - 1)} size="md" variant="soft">
          Remove one
        </Button>
        <Button onClick={() => setValue((current) => current + 1)} size="md">
          Add one
        </Button>
      </div>
    </div>
  )
}

function Formatted() {
  const [boxes, setBoxes] = React.useState(1)

  return (
    <div className="grid justify-items-start gap-[var(--bh-space-xl-12)]">
      <p className={figureClassName}>
        <RollingCount value={`EGP ${(boxes * 180).toLocaleString("en-US")}`} />
      </p>
      <div className="flex gap-[var(--bh-space-md-8)]">
        <Button
          disabled={boxes === 1}
          onClick={() => setBoxes((current) => current - 1)}
          size="md"
          variant="soft"
        >
          Remove a box
        </Button>
        <Button onClick={() => setBoxes((current) => current + 1)} size="md">
          Add a box
        </Button>
      </div>
    </div>
  )
}

export function RollingCountPage() {
  return (
    <ComponentDocPage
      componentId="rolling-count"
      title="Rolling Count"
      description="A number that rolls each changed digit into place when it updates."
      base={{
        children: <Progress />,
        code: baseCode,
        description:
          "Only the characters that change roll: completing a task rolls the done count up while the separator and total stay put.",
      }}
      anatomy={{
        description:
          "Each character is its own one-em slot; the slots and the tabular figures are the measured parts.",
        measureSelector: '[data-slot="rolling-count"]',
        options: [
          {
            id: "value",
            label: "Value",
            values: [
              { id: "2/5", label: "Progress" },
              { id: "12", label: "Count" },
            ],
          },
        ],
        render: (selection) => (
          <p className={figureClassName}>
            <RollingCount value={selection.value} />
          </p>
        ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "growth",
    title: "Growing a digit",
    code: growthCode,
    children: <Growth />,
  },
  {
    id: "formatted",
    title: "Formatted value",
    code: formattedCode,
    children: <Formatted />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <p className={rtlTextClassName} dir="rtl">
        أُنجزت <RollingCount aria-label="2 من 5" value="2/5" /> مهام
      </p>
    ),
  },
]
