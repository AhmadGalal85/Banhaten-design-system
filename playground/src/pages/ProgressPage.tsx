import { UploadCloudIcon } from "lucide-react"

import { Progress, type ProgressSize } from "@/components/ui/progress"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import {
  progressLabelPositions,
  progressSizes,
  progressTones,
  progressValues,
} from "./shared/specs"

const baseCode = `import { Progress } from "@/components/ui/progress"

export function ProgressBase() {
  return <Progress aria-label="Portfolio upload progress" label="Portfolio" value={40} />
}`

const valuesCode = `<div className="grid w-full max-w-md gap-4">
  <Progress aria-label="Ten percent" value={10} />
  <Progress aria-label="Forty percent" value={40} />
  <Progress aria-label="Complete" value={100} />
</div>`

const labelsCode = `<div className="grid w-full max-w-md gap-6">
  <Progress
    aria-label="Top label progress"
    helperText="2 of 5 files uploaded"
    label="Portfolio"
    optional="(Optional)"
    showInfo
    showSpinner
    value={40}
  />
  <Progress
    aria-label="Bottom label progress"
    label="Portfolio"
    labelPosition="bottom"
    value={40}
  />
  <Progress
    aria-label="Helper only progress"
    helperText="2 of 5 files uploaded"
    labelPosition="none"
    value={40}
  />
  <Progress
    aria-label="Inline indicator progress"
    label="Storage"
    labelPosition="inline"
    value={62}
  />
</div>`

const sizesCode = `<div className="grid w-full max-w-md gap-5">
  <Progress aria-label="Large progress" size="lg" value={50} />
  <Progress aria-label="Small progress" size="sm" value={50} />
</div>`

const tonesCode = `<div className="grid w-full max-w-md gap-4">
  <Progress aria-label="Default progress" value={60} />
  <Progress aria-label="Green progress" tone="green" value={60} />
  <Progress aria-label="Golden progress" tone="golden" value={60} />
  <Progress aria-label="Amber progress" tone="amber" value={60} />
  <Progress aria-label="Red progress" tone="red" value={60} />
  <Progress aria-label="Purple progress" tone="purple" value={60} />
  <Progress aria-label="Sky progress" tone="sky" value={60} />
  <Progress aria-label="Neutral progress" tone="neutral" value={60} />
</div>`

const statusCode = `<div className="grid w-full max-w-md gap-6">
  <Progress label="Uploading" status="loading" value={40} />
  <Progress label="Uploaded" status="completed" tone="green" value={100} />
  <Progress
    helperText="Upload failed. Try again."
    label="Upload"
    status="error"
    tone="red"
    value={40}
  />
</div>`

const indicatorCode = `<div className="grid w-full max-w-md gap-6">
  <Progress
    aria-label="Custom indicator progress"
    indicator="3 of 8 files"
    label="Sync"
    showSpinner
    value={38}
  />
  <Progress
    aria-label="Hidden indicator progress"
    label="Import"
    showIndicator={false}
    value={38}
  />
  <Progress
    aria-label="Spoken value progress"
    getValueLabel={(value) => \`\${value}% uploaded\`}
    label="Upload"
    value={72}
  />
</div>`

const rangeCode = `<div className="grid w-full max-w-md gap-6">
  <Progress
    aria-label="Steps completed"
    getValueLabel={(value) => \`Step \${value} of 8\`}
    helperText="Setup progress"
    indicator="5 / 8"
    label="Onboarding"
    max={8}
    min={0}
    value={5}
  />
  <Progress
    aria-label="Out of range value"
    helperText="Values outside min and max are clamped"
    label="Clamped"
    max={100}
    min={0}
    value={140}
  />
</div>`

const compositionCode = `function UploadProgress({
  fileName,
  value,
}: {
  fileName: string
  value: number
}) {
  return (
    <Progress
      aria-label={\`\${fileName} upload progress\`}
      getValueLabel={(current) => \`\${current}% uploaded\`}
      helperText={fileName}
      label="Upload"
      showSpinner={value < 100}
      value={value}
    />
  )
}`

const matrixCode = `const values = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

{(["ltr", "rtl"] as const).map((direction) => (
  <div key={direction} dir={direction}>
    {(["lg", "sm"] as const).map((size) => (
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

const rtlCode = `<div dir="rtl" className="grid w-full max-w-md gap-5">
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
</div>`

const anatomyValues = [25, 50, 75, 100]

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
      description="Read-only progress meter from the Figma progress nodes, with tokenized track, fill, labels, helper text, indicator, spinner, clamped ranges, and RTL inheritance."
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
        <div
          key={matrixDirection}
          className="rounded-md border border-border bg-card p-4"
          dir={matrixDirection}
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
        </div>
      ))}
    </div>
  )
}

const progressAlternatives: DocAlternative[] = [
  {
    id: "values",
    title: "Values",
    description:
      "The fill is clamped between min and max and stays anchored to the logical start edge.",
    code: valuesCode,
    children: (
      <div className="grid w-full max-w-md gap-4">
        <Progress aria-label="Ten percent" value={10} />
        <Progress aria-label="Forty percent" value={40} />
        <Progress aria-label="Complete" value={100} />
      </div>
    ),
  },
  {
    id: "labels",
    title: "Labels",
    description: `All ${progressLabelPositions.length} label compositions from Figma: top, bottom, helper text only, and an inline indicator beside the track.`,
    code: labelsCode,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <Progress
          aria-label="Top label progress"
          helperText="2 of 5 files uploaded"
          label="Portfolio"
          optional="(Optional)"
          showInfo
          showSpinner
          value={40}
        />
        <Progress
          aria-label="Bottom label progress"
          label="Portfolio"
          labelPosition="bottom"
          value={40}
        />
        <Progress
          aria-label="Helper only progress"
          helperText="2 of 5 files uploaded"
          labelPosition="none"
          value={40}
        />
        <Progress
          aria-label="Inline indicator progress"
          label="Storage"
          labelPosition="inline"
          value={62}
        />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Large uses the 8px spacing token for the track and small uses the 4px spacing token. Both keep the pill radius.",
    code: sizesCode,
    children: (
      <div className="grid w-full max-w-md gap-5">
        {progressSizes.map((size) => (
          <Progress
            key={size.id}
            aria-label={`${size.label} progress`}
            data-size={size.id}
            size={size.id}
            value={50}
          />
        ))}
      </div>
    ),
  },
  {
    id: "tones",
    title: "Tones",
    description: `All ${progressTones.length} fill colors from the Figma _Progress line: the brand indicator by default, then success, accent, danger, and neutral fills through the tone prop.`,
    code: tonesCode,
    children: (
      <div className="grid w-full max-w-md gap-4">
        {progressTones.map((tone) => (
          <Progress
            key={tone.id}
            aria-label={`${tone.label} progress`}
            label={tone.label}
            tone={tone.id}
            value={60}
          />
        ))}
      </div>
    ),
  },
  {
    id: "status",
    title: "Status",
    description:
      "The status prop adds the library _Progress Indicator icon after the value: a spinner while loading, a success check when completed, and a danger cross on error. Errors also turn the helper text danger; statusIcon takes a custom icon.",
    code: statusCode,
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
    id: "indicator",
    title: "Indicator and spinner",
    description:
      "The indicator defaults to the rounded percentage; it can be replaced, hidden, or paired with a spoken value label and a spinner.",
    code: indicatorCode,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <Progress
          aria-label="Custom indicator progress"
          indicator="3 of 8 files"
          label="Sync"
          showSpinner
          value={38}
        />
        <Progress
          aria-label="Hidden indicator progress"
          label="Import"
          showIndicator={false}
          value={38}
        />
        <Progress
          aria-label="Spoken value progress"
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
    description:
      "min and max drive both the percentage math and the progressbar semantics; out-of-range values are clamped instead of overflowing.",
    code: rangeCode,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <Progress
          aria-label="Steps completed"
          getValueLabel={(value) => `Step ${value} of 8`}
          helperText="Setup progress"
          indicator="5 / 8"
          label="Onboarding"
          max={8}
          min={0}
          value={5}
        />
        <Progress
          aria-label="Out of range value"
          helperText="Values outside min and max are clamped"
          label="Clamped"
          max={100}
          min={0}
          value={140}
        />
      </div>
    ),
  },
  {
    id: "composition",
    title: "Upload composition",
    description:
      "Progress keeps loading state outside the primitive, so upload, setup, and usage flows decide their own labels and value text.",
    code: compositionCode,
    children: (
      <div className="grid w-full max-w-md gap-4 rounded-lg border border-border bg-background p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-card text-muted-foreground">
            <UploadCloudIcon
              aria-hidden="true"
              className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]"
            />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">Upload Progress</h3>
            <p className="text-xs text-muted-foreground">ahmed-portfolio.pdf</p>
          </div>
        </div>
        <Progress
          aria-label="ahmed-portfolio.pdf upload progress"
          getValueLabel={(current) => `${current}% uploaded`}
          helperText="ahmed-portfolio.pdf"
          label="Upload"
          showSpinner
          value={72}
        />
      </div>
    ),
  },
  {
    id: "value-matrix",
    title: "Value matrix",
    description:
      "The Figma value matrix across 0-100 percent, both track sizes, and both directions, so the fill anchoring can be checked side by side.",
    code: matrixCode,
    children: <ProgressValueMatrix />,
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the label row, optional text, info icon, and indicator, and the fill grows from the logical start edge.",
    code: rtlCode,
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
]
