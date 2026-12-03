import * as React from "react"
import { CloudUpload as CloudUploadIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Progress, type ProgressSize } from "@/components/ui/progress"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import { progressSizes, progressValues } from "./shared/specs"

const baseCode = `import { Progress } from "@/components/ui/progress"

export function ProgressBase() {
  return <Progress aria-label="Portfolio upload progress" label="Portfolio" value={40} />
}`

const matrixCode = `const values = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

{(["ltr", "rtl"] as const).map((direction) => (
  <div key={direction} dir={direction}>
    {(["sm", "lg"] as const).map((size) => (
      <div key={size} className="grid gap-3">
        {values.map((value) => (
          <Progress
            aria-label={\`\${direction} \${size} \${value}% progress\`}
            key={value}
            labelPosition="none"
            showIndicator={false}
            size={size}
            value={value}
          />
        ))}
      </div>
    ))}
  </div>
))}`

const anatomyValues = [25, 50, 75, 100]

const tones = [
  { tone: "default", label: "Default" },
  { tone: "green", label: "Green" },
  { tone: "golden", label: "Golden" },
  { tone: "amber", label: "Amber" },
  { tone: "red", label: "Red" },
  { tone: "purple", label: "Purple" },
  { tone: "sky", label: "Sky" },
  { tone: "neutral", label: "Neutral" },
] as const

export function ProgressPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="progress"
      title="Progress"
      description="Shows how far along a task is."
      tokens={tokens}
      base={{
        children: (
          <div className="w-full max-w-md">
            <Progress aria-label="Portfolio upload progress" label="Portfolio" value={40} />
          </div>
        ),
        code: baseCode,
        description:
          "A large track with a top label and the automatic percentage indicator. Every alternative below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Measured from the progress root reduced to its track, so the block size is the tokenized track height for each size. The fill is absolutely positioned inside the track and grows from the logical start edge.",
        measureSelector: "[data-slot=progress]",
        options: [
          {
            id: "size",
            label: "Size",
            values: progressSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "value",
            label: "Value",
            values: anatomyValues.map((value) => ({
              id: String(value),
              label: `${value}%`,
            })),
          },
        ],
        render: (selection) => (
          <div className="w-40">
            <Progress
              aria-label={`${selection.value} percent progress`}
              labelPosition="none"
              showIndicator={false}
              size={selection.size as ProgressSize}
              value={Number(selection.value)}
            />
          </div>
        ),
      }}
      alternatives={progressAlternatives}
    />
  )
}

function ProgressValueMatrix() {
  return (
    <div className="grid w-full gap-5 xl:grid-cols-2">
      {(["ltr", "rtl"] as Direction[]).map((matrixDirection) => (
        <CardSurface
          key={matrixDirection}
          className="block w-full p-4"
          dir={matrixDirection}
          size="comfortable"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">
              {matrixDirection.toUpperCase()}
            </h3>
            <span className="text-xs text-muted-foreground">
              logical start fill
            </span>
          </div>
          <div className="grid gap-5">
            {progressSizes.map((size) => (
              <div key={`${matrixDirection}-${size.id}`} className="grid gap-2">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium">{size.label}</span>
                  <span className="text-muted-foreground">
                    {size.expectedHeight}
                  </span>
                </div>
                <div className="grid gap-3">
                  {progressValues.map((value) => (
                    <Progress
                      aria-label={`${matrixDirection} ${size.label} ${value}% progress`}
                      key={`${matrixDirection}-${size.id}-${value}`}
                      labelPosition="none"
                      showIndicator={false}
                      size={size.id}
                      value={value}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardSurface>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [value, setValue] = React.useState(20)

  return (
    <div className="grid w-full max-w-md gap-4">
      <Progress label="Photos" value={value} />
      <div className="flex flex-wrap gap-3">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setValue((current) => Math.min(100, current + 20))}
        >
          Upload more
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setValue(0)}>
          Reset
        </Button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const progressAlternatives: DocAlternative[] = [
  {
    id: "values",
    title: "Values",
    code: `<div className="grid w-full max-w-md gap-4">
  <Progress aria-label="Ten percent" value={10} />
  <Progress aria-label="Forty percent" value={40} />
  <Progress aria-label="Complete" value={100} />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-4">
        <Progress aria-label="Ten percent" value={10} />
        <Progress aria-label="Forty percent" value={40} />
        <Progress aria-label="Complete" value={100} />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full max-w-md gap-5">
  <Progress label="Large" size="lg" value={50} />
  <Progress label="Small" size="sm" value={50} />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-5">
        <Progress label="Large" size="lg" value={50} />
        <Progress label="Small" size="sm" value={50} />
      </div>
    ),
  },
  {
    id: "labels",
    title: "Label position",
    code: `<div className="grid w-full max-w-md gap-6">
  <Progress label="Top" labelPosition="top" value={40} />
  <Progress label="Bottom" labelPosition="bottom" value={40} />
  <Progress label="Inline" labelPosition="inline" value={40} />
  <Progress aria-label="No label" labelPosition="none" value={40} />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <Progress label="Top" labelPosition="top" value={40} />
        <Progress label="Bottom" labelPosition="bottom" value={40} />
        <Progress label="Inline" labelPosition="inline" value={40} />
        <Progress aria-label="No label" labelPosition="none" value={40} />
      </div>
    ),
  },
  {
    id: "helper-text",
    title: "With helper text",
    code: `<div className="w-full max-w-md">
  <Progress helperText="2 of 5 files uploaded" label="Portfolio" value={40} />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress helperText="2 of 5 files uploaded" label="Portfolio" value={40} />
      </div>
    ),
  },
  {
    id: "optional",
    title: "Optional",
    code: `<div className="w-full max-w-md">
  <Progress label="Cover photo" optional="(Optional)" value={40} />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress label="Cover photo" optional="(Optional)" value={40} />
      </div>
    ),
  },
  {
    id: "info",
    title: "With info icon",
    code: `<div className="w-full max-w-md">
  <Progress infoLabel="About storage" label="Storage" showInfo value={62} />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress infoLabel="About storage" label="Storage" showInfo value={62} />
      </div>
    ),
  },
  {
    id: "tones",
    title: "Tones",
    code: `const tones = [
  { tone: "default", label: "Default" },
  { tone: "green", label: "Green" },
  { tone: "golden", label: "Golden" },
  { tone: "amber", label: "Amber" },
  { tone: "red", label: "Red" },
  { tone: "purple", label: "Purple" },
  { tone: "sky", label: "Sky" },
  { tone: "neutral", label: "Neutral" },
] as const

return (
  <div className="grid w-full max-w-md gap-4">
    {tones.map(({ tone, label }) => (
      <Progress key={tone} label={label} tone={tone} value={60} />
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full max-w-md gap-4">
        {tones.map(({ tone, label }) => (
          <Progress key={tone} label={label} tone={tone} value={60} />
        ))}
      </div>
    ),
  },
  {
    id: "status",
    title: "Status",
    code: `<div className="grid w-full max-w-md gap-6">
  <Progress label="Uploading" status="loading" value={40} />
  <Progress label="Uploaded" status="completed" tone="green" value={100} />
  <Progress
    helperText="Upload failed. Try again."
    label="Upload"
    status="error"
    tone="red"
    value={40}
  />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <Progress label="Uploading" status="loading" value={40} />
        <Progress label="Uploaded" status="completed" tone="green" value={100} />
        <Progress
          helperText="Upload failed. Try again."
          label="Upload"
          status="error"
          tone="red"
          value={40}
        />
      </div>
    ),
  },
  {
    id: "status-icon",
    title: "Custom status icon",
    code: `<div className="w-full max-w-md">
  <Progress
    label="Backup"
    statusIcon={<CloudUploadIcon aria-hidden="true" />}
    value={55}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress
          label="Backup"
          statusIcon={<CloudUploadIcon aria-hidden="true" />}
          value={55}
        />
      </div>
    ),
  },
  {
    id: "spinner",
    title: "With spinner",
    code: `<div className="w-full max-w-md">
  <Progress label="Sync" showSpinner value={38} />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress label="Sync" showSpinner value={38} />
      </div>
    ),
  },
  {
    id: "indicator",
    title: "Custom indicator",
    code: `<div className="w-full max-w-md">
  <Progress indicator="3 of 8 files" label="Sync" value={38} />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress indicator="3 of 8 files" label="Sync" value={38} />
      </div>
    ),
  },
  {
    id: "without-indicator",
    title: "Without indicator",
    code: `<div className="w-full max-w-md">
  <Progress label="Import" showIndicator={false} value={38} />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress label="Import" showIndicator={false} value={38} />
      </div>
    ),
  },
  {
    id: "value-label",
    title: "Spoken value",
    code: `<div className="w-full max-w-md">
  <Progress
    getValueLabel={(value) => \`\${value}% uploaded\`}
    label="Upload"
    value={72}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress
          getValueLabel={(value) => `${value}% uploaded`}
          label="Upload"
          value={72}
        />
      </div>
    ),
  },
  {
    id: "range",
    title: "Custom range",
    code: `<div className="w-full max-w-md">
  <Progress
    getValueLabel={(value) => \`Step \${value} of 8\`}
    indicator="5 / 8"
    label="Onboarding"
    max={8}
    min={0}
    value={5}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Progress
          getValueLabel={(value) => `Step ${value} of 8`}
          indicator="5 / 8"
          label="Onboarding"
          max={8}
          min={0}
          value={5}
        />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [value, setValue] = React.useState(20)

return (
  <div className="grid w-full max-w-md gap-4">
    <Progress label="Photos" value={value} />
    <div className="flex flex-wrap gap-3">
      <Button
        size="sm"
        variant="outline"
        onClick={() => setValue((current) => Math.min(100, current + 20))}
      >
        Upload more
      </Button>
      <Button size="sm" variant="ghost" onClick={() => setValue(0)}>
        Reset
      </Button>
    </div>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full max-w-md gap-5">
  <Progress
    aria-label="Arabic upload progress"
    helperText="2 من 5 ملفات"
    label="معرض الأعمال"
    optional="(اختياري)"
    showInfo
    showSpinner
    value={40}
  />
  <Progress
    aria-label="Arabic storage progress"
    indicator="٦٢٪"
    label="التخزين"
    labelPosition="inline"
    size="sm"
    value={62}
  />
</div>`,
    children: (
      <div dir="rtl" className="grid w-full max-w-md gap-5">
        <Progress
          aria-label="Arabic upload progress"
          helperText="2 من 5 ملفات"
          label="معرض الأعمال"
          optional="(اختياري)"
          showInfo
          showSpinner
          value={40}
        />
        <Progress
          aria-label="Arabic storage progress"
          indicator="٦٢٪"
          label="التخزين"
          labelPosition="inline"
          size="sm"
          value={62}
        />
      </div>
    ),
  },
  {
    id: "value-matrix",
    title: "Value matrix",
    code: matrixCode,
    children: <ProgressValueMatrix />,
  },
]
