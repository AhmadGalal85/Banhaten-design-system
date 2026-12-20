import { Button } from "@/components/ui/button"
import {
  HorizontalStepItem,
  ProgressSteps,
  Steps,
  VerticalStepItem,
  type StepAlignment,
  type StepColor,
  type StepDirection,
  type StepIndicator,
  type StepItem,
  type StepPosition,
} from "@/banban-components/Steps"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const stepIndicators: StepIndicator[] = ["icon", "number", "dot-sm", "dot-lg"]
const anatomyIndicators: StepIndicator[] = ["icon", "number"]
const stepDirections: StepDirection[] = ["horizontal", "vertical"]
const stepAlignments: Array<Exclude<StepAlignment, "middle">> = ["leading", "trailing"]
const horizontalAlignments: StepAlignment[] = ["leading", "middle", "trailing"]
const horizontalPositions: StepPosition[] = ["top", "bottom"]
const stepColors: StepColor[] = [
  "inverted",
  "default",
  "green",
  "aqua",
  "sky",
  "blue",
  "purple",
  "fuchsia",
  "rose",
  "red",
  "amber",
  "golden",
]

const captionClassName = "text-sm text-[var(--bh-content-subtle)]"

type EnrollmentStep = {
  actions: readonly [string, string]
  caption: string
  label: string
  slot: string
  support: string
}

// Enrolling at Banha University, the flow the Figma number steps show.
const enrollmentSteps: Record<"ltr" | "rtl", EnrollmentStep[]> = {
  ltr: [
    { actions: ["Confirm", "Change"], caption: "Based on your score", label: "Choose faculty", slot: "Faculty of Arts", support: "1 min" },
    { actions: ["Upload", "Later"], caption: "ID and photos", label: "Upload documents", slot: "4 of 5 uploaded", support: "5 min" },
    { actions: ["Pay now", "Later"], caption: "Online or at your faculty", label: "Pay fees", slot: "EGP 1,450 due", support: "2 min" },
  ],
  rtl: [
    { actions: ["تأكيد", "تغيير"], caption: "حسب مجموعك", label: "اختيار الكلية", slot: "كلية الآداب", support: "دقيقة" },
    { actions: ["رفع", "لاحقًا"], caption: "البطاقة والصور", label: "رفع المستندات", slot: "تم رفع 4 من 5", support: "5 دقائق" },
    { actions: ["ادفع الآن", "لاحقًا"], caption: "إلكترونيًا أو في الكلية", label: "دفع الرسوم", slot: "1,450 ج.م مستحقة", support: "دقيقتان" },
  ],
}

function toStepItem(step: EnrollmentStep, index: number): StepItem {
  return {
    actions: (
      <>
        <Button size="md" type="button" variant="default">
          {step.actions[0]}
        </Button>
        <Button size="md" type="button" variant="secondary">
          {step.actions[1]}
        </Button>
      </>
    ),
    caption: step.caption,
    label: step.label,
    number: index + 1,
    slotContent: <div className="ds-step-slot">{step.slot}</div>,
    supportText: step.support,
  }
}

function getStepItems(rtl: boolean): StepItem[] {
  return enrollmentSteps[rtl ? "rtl" : "ltr"].map(toStepItem)
}

// Writes one enrollment step as code, indented by `pad`.
function stepItemCode(step: EnrollmentStep, index: number, pad: string) {
  return [
    "{",
    "  actions: (",
    "    <>",
    `      <Button size="md" type="button" variant="default">${step.actions[0]}</Button>`,
    `      <Button size="md" type="button" variant="secondary">${step.actions[1]}</Button>`,
    "    </>",
    "  ),",
    `  caption: "${step.caption}",`,
    `  label: "${step.label}",`,
    `  number: ${index + 1},`,
    `  slotContent: <div className="ds-step-slot">${step.slot}</div>,`,
    `  supportText: "${step.support}",`,
    "}",
  ]
    .map((line) => pad + line)
    .join("\n")
}

function stepItemsCode(rtl: boolean) {
  const items = enrollmentSteps[rtl ? "rtl" : "ltr"]
    .map((step, index) => `${stepItemCode(step, index, "  ")},`)
    .join("\n")
  return `const items: StepItem[] = [\n${items}\n]\n\n`
}

const firstStepCode = `const step = ${stepItemCode(enrollmentSteps.ltr[0], 0, "").trimStart()}\n\n`
const firstStep = getStepItems(false)[0]

// Sending a parcel, the flow the Figma icon steps show.
const stepBaseItems: StepItem[] = [
  { caption: "Pickup in Banha", label: "Sender", number: 1 },
  { caption: "Name and address", label: "Receiver", number: 2 },
  { caption: "Documents, 2 kg", label: "Parcel", number: 3 },
  { caption: "Check and send", label: "Confirm", number: 4 },
]

const baseItemsCode = `const items: StepItem[] = [
  { caption: "Pickup in Banha", label: "Sender", number: 1 },
  { caption: "Name and address", label: "Receiver", number: 2 },
  { caption: "Documents, 2 kg", label: "Parcel", number: 3 },
  { caption: "Check and send", label: "Confirm", number: 4 },
]

`

const baseCode = `import { Steps, type StepItem } from "@/components/ui/expanded/Steps"

${baseItemsCode}export function StepsBase() {
  return <Steps items={items} />
}`

const indicatorsCode = `${baseItemsCode}<div className="grid w-full gap-6">
  {["icon", "number", "dot-sm", "dot-lg"].map((indicator) => (
    <div key={indicator} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{indicator}</p>
      <Steps indicator={indicator} items={items} />
    </div>
  ))}
</div>`

const verticalCode = `${stepItemsCode(false)}<Steps direction="vertical" items={items} />`

const alignmentCode = `${stepItemsCode(false)}<div className="grid w-full gap-6">
  {["leading", "trailing"].map((alignment) => (
    <div key={alignment} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{alignment}</p>
      <Steps alignment={alignment} direction="vertical" items={items} />
    </div>
  ))}
</div>`

const colorsCode = `const colors = [
  "inverted", "default", "green", "aqua", "sky", "blue",
  "purple", "fuchsia", "rose", "red", "amber", "golden",
]

<div className="grid w-full gap-4">
  {[colors.slice(0, 6), colors.slice(6)].map((row) => (
    <Steps
      key={row[0]}
      indicator="number"
      items={row.map((color) => ({ caption: color, color, label: "Step" }))}
    />
  ))}
</div>`

const trackColorCode = `${baseItemsCode}<Steps color="green" indicator="number" items={items} />`

const horizontalAlignmentCode = `<div className="grid w-full gap-6">
  {["leading", "middle", "trailing"].map((alignment) => (
    <div key={alignment} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{alignment}</p>
      <HorizontalStepItem
        alignment={alignment}
        caption="Pickup in Banha"
        indicator="number"
        label="Sender"
        number={1}
      />
    </div>
  ))}
</div>`

const positionCode = `<div className="grid w-full gap-6">
  {["top", "bottom"].map((position) => (
    <div key={position} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{position}</p>
      <HorizontalStepItem
        alignment="middle"
        caption="Pickup in Banha"
        indicator="number"
        label="Sender"
        number={1}
        position={position}
      />
    </div>
  ))}
</div>`

function verticalItemCode(prop: string) {
  return `${firstStepCode}<VerticalStepItem {...step} ${prop} indicator="number" />`
}

const progressItemsCode = `const items = [
  { label: "Faculty" },
  { label: "Documents" },
  { label: "Fees" },
  { label: "Medical check" },
]

`

const progressItems = [
  { label: "Faculty" },
  { label: "Documents" },
  { label: "Fees" },
  { label: "Medical check" },
]

const progressMarkersCode = `${progressItemsCode}<ProgressSteps activeIndex={2} ariaLabel="Enrollment progress" items={items} />`

const progressBarsCode = `${progressItemsCode}<ProgressSteps
  activeIndex={1}
  ariaLabel="Enrollment progress"
  items={items}
  label="Step 2 of 4"
  variant="bars"
/>`

const rtlCode = `${stepItemsCode(true)}<Steps dir="rtl" direction="vertical" indicator="number" items={items} />`

export default function StepsPage() {
  return (
    <ComponentDocPage
      componentId="steps"
      title="Steps"
      description="Shows the steps of a process and which one people are on."
      base={{
        children: <Steps items={stepBaseItems} />,
        code: baseCode,
        description:
          "A horizontal track with icon markers and no slotted content. Every alternative below varies one axis of this component.",
      }}
      anatomy={{
        description:
          "Measured from a single step item, the atomic unit both tracks repeat. Rows are the horizontal and vertical items; the indicator and alignment toggles re-measure the same item.",
        options: [
          {
            id: "item",
            label: "Item",
            values: stepDirections.map((stepDirection) => ({
              id: stepDirection,
              label: stepDirection,
            })),
          },
          {
            id: "indicator",
            label: "Indicator",
            values: anatomyIndicators.map((indicator) => ({
              id: indicator,
              label: indicator,
            })),
          },
          {
            id: "alignment",
            label: "Alignment",
            values: stepAlignments.map((alignment) => ({
              id: alignment,
              label: alignment,
            })),
          },
        ],
        render: (selection) => {
          const alignment =
            selection.alignment === "trailing" ? "trailing" : "leading"
          const indicator = selection.indicator as StepIndicator

          if (selection.item === "vertical") {
            return (
              <VerticalStepItem
                alignment={alignment}
                caption="Caption"
                hasActionButtons={false}
                hasSlotContent={false}
                indicator={indicator}
                label="Label"
                number={1}
                showBottomPadding={false}
                showLine={false}
                supportText="Support"
              />
            )
          }

          return (
            <HorizontalStepItem
              alignment={alignment}
              caption="Caption"
              indicator={indicator}
              label="Label"
              number={1}
            />
          )
        },
      }}
      alternatives={stepsAlternatives}
    />
  )
}

const stepsAlternatives: DocAlternative[] = [
  {
    id: "grouped-horizontal",
    title: "Indicators",
    code: indicatorsCode,
    children: (
      <div className="grid w-full gap-6">
        {stepIndicators.map((indicator) => (
          <div key={indicator} className="grid gap-2">
            <p className={captionClassName}>{indicator}</p>
            <Steps indicator={indicator} items={stepBaseItems} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "grouped-vertical",
    title: "Vertical",
    code: verticalCode,
    children: <Steps direction="vertical" items={getStepItems(false)} />,
  },
  {
    id: "vertical-items",
    title: "Alignment",
    code: alignmentCode,
    children: (
      <div className="grid w-full gap-6">
        {stepAlignments.map((alignment) => (
          <div key={alignment} className="grid gap-2">
            <p className={captionClassName}>{alignment}</p>
            <Steps
              alignment={alignment}
              direction="vertical"
              items={getStepItems(false)}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "marker-colors",
    title: "Colors",
    code: colorsCode,
    children: (
      <div className="grid w-full gap-4" data-testid="steps-marker-colors">
        {[stepColors.slice(0, 6), stepColors.slice(6)].map((row) => (
          <Steps
            key={row[0]}
            indicator="number"
            items={row.map((color) => ({ caption: color, color, label: "Step" }))}
          />
        ))}
      </div>
    ),
  },
  {
    id: "track-color",
    title: "Track color",
    code: trackColorCode,
    children: <Steps color="green" indicator="number" items={stepBaseItems} />,
  },
  {
    id: "horizontal-alignment",
    title: "Item alignment",
    code: horizontalAlignmentCode,
    children: (
      <div className="grid w-full gap-6">
        {horizontalAlignments.map((alignment) => (
          <div key={alignment} className="grid gap-2">
            <p className={captionClassName}>{alignment}</p>
            <HorizontalStepItem
              alignment={alignment}
              caption="Pickup in Banha"
              indicator="number"
              label="Sender"
              number={1}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "horizontal-items",
    title: "Marker position",
    code: positionCode,
    children: (
      <div className="grid w-full gap-6">
        {horizontalPositions.map((position) => (
          <div key={position} className="grid gap-2">
            <p className={captionClassName}>{position}</p>
            <HorizontalStepItem
              alignment="middle"
              caption="Pickup in Banha"
              indicator="number"
              label="Sender"
              number={1}
              position={position}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "content-toggles",
    title: "Without actions",
    code: verticalItemCode("hasActionButtons={false}"),
    children: (
      <VerticalStepItem {...firstStep} hasActionButtons={false} indicator="number" />
    ),
  },
  {
    id: "without-slot",
    title: "Without slot content",
    code: verticalItemCode("hasSlotContent={false}"),
    children: (
      <VerticalStepItem {...firstStep} hasSlotContent={false} indicator="number" />
    ),
  },
  {
    id: "without-caption",
    title: "Without caption",
    code: verticalItemCode("hasCaption={false}"),
    children: (
      <VerticalStepItem {...firstStep} hasCaption={false} indicator="number" />
    ),
  },
  {
    id: "without-support-text",
    title: "Without support text",
    code: verticalItemCode("hasSupportText={false}"),
    children: (
      <VerticalStepItem {...firstStep} hasSupportText={false} indicator="number" />
    ),
  },
  {
    id: "without-line",
    title: "Without connector line",
    code: verticalItemCode("showBottomPadding={false} showLine={false}"),
    children: (
      <VerticalStepItem
        {...firstStep}
        indicator="number"
        showBottomPadding={false}
        showLine={false}
      />
    ),
  },
  {
    id: "progress-markers",
    title: "Progress markers",
    code: progressMarkersCode,
    children: (
      <ProgressSteps
        activeIndex={2}
        ariaLabel="Enrollment progress"
        items={progressItems}
      />
    ),
  },
  {
    id: "progress-bars",
    title: "Progress bars",
    code: progressBarsCode,
    children: (
      <ProgressSteps
        activeIndex={1}
        ariaLabel="Enrollment progress"
        items={progressItems}
        label="Step 2 of 4"
        variant="bars"
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <Steps
        dir="rtl"
        direction="vertical"
        indicator="number"
        items={getStepItems(true)}
      />
    ),
  },
]
