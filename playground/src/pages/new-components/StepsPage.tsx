import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  HorizontalStepItem,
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
import { DemoCard } from "./shared"

const stepIndicators: StepIndicator[] = ["icon", "number"]
const stepDirections: StepDirection[] = ["horizontal", "vertical"]
const stepAlignments: Array<Exclude<StepAlignment, "middle">> = ["leading", "trailing"]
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

// Enrolling at Banha University, the flow the Figma number steps show.
const enrollmentSteps = {
  ltr: [
    { actions: ["Confirm", "Change"], caption: "Based on your score", label: "Choose faculty", slot: "Faculty of Arts", support: "1 min" },
    { actions: ["Upload", "Later"], caption: "ID and photos", label: "Upload documents", slot: "4 of 5 uploaded", support: "5 min" },
    { actions: ["Pay now", "Later"], caption: "Online or at your faculty", label: "Pay fees", slot: "EGP 1,450 due", support: "2 min" },
    { actions: ["Book time", "Directions"], caption: "At the university clinic", label: "Medical check", slot: "22 Nov at 10:00", support: "30 min" },
    { actions: ["Track card", "Get help"], caption: "From student affairs", label: "Student ID", slot: "Ready on 25 Nov", support: "3 days" },
    { actions: ["Add to calendar", "Skip"], caption: "Meet your tutors", label: "Orientation day", slot: "29 Nov at 09:00", support: "2 hours" },
  ],
  rtl: [
    { actions: ["تأكيد", "تغيير"], caption: "حسب مجموعك", label: "اختيار الكلية", slot: "كلية الآداب", support: "دقيقة" },
    { actions: ["رفع", "لاحقًا"], caption: "البطاقة والصور", label: "رفع المستندات", slot: "تم رفع 4 من 5", support: "5 دقائق" },
    { actions: ["ادفع الآن", "لاحقًا"], caption: "إلكترونيًا أو في الكلية", label: "دفع الرسوم", slot: "1,450 ج.م مستحقة", support: "دقيقتان" },
    { actions: ["احجز موعدًا", "الاتجاهات"], caption: "في عيادة الجامعة", label: "الكشف الطبي", slot: "22 نوفمبر، 10:00", support: "30 دقيقة" },
    { actions: ["تتبّع البطاقة", "مساعدة"], caption: "من شؤون الطلاب", label: "بطاقة الطالب", slot: "جاهزة 25 نوفمبر", support: "3 أيام" },
    { actions: ["أضف للتقويم", "تخطي"], caption: "تعرّف على أساتذتك", label: "يوم التعريف", slot: "29 نوفمبر، 09:00", support: "ساعتان" },
  ],
}

function getStepItems(rtl: boolean): StepItem[] {
  return enrollmentSteps[rtl ? "rtl" : "ltr"].map((step, index) => ({
    actions: (
      <>
        <Button size="sm" type="button" variant="default">
          {step.actions[0]}
        </Button>
        <Button size="sm" type="button" variant="secondary">
          {step.actions[1]}
        </Button>
      </>
    ),
    caption: step.caption,
    label: step.label,
    number: index + 1,
    slotContent: <div className="ds-step-slot">{step.slot}</div>,
    supportText: step.support,
  }))
}

// Sending a Nile Shipping parcel to Toukh, the flow the Figma icon steps show.
const stepBaseItems: StepItem[] = [
  { caption: "Atrib Labs, Banha", label: "Sender", number: 1 },
  { caption: "Toukh, Qalyubia", label: "Receiver", number: 2 },
  { caption: "Documents, 2 kg", label: "Parcel", number: 3 },
  { caption: "Check and send", label: "Confirm", number: 4 },
]

const baseCode = `import { Steps, type StepItem } from "@/banban-components/Steps"

const items: StepItem[] = [
  { caption: "Atrib Labs, Banha", label: "Sender", number: 1 },
  { caption: "Toukh, Qalyubia", label: "Receiver", number: 2 },
  { caption: "Documents, 2 kg", label: "Parcel", number: 3 },
  { caption: "Check and send", label: "Confirm", number: 4 },
]

export function StepsBase() {
  return <Steps items={items} />
}`

const groupedHorizontalCode = `{["icon", "number"].map((indicator) => (
  <Steps
    key={indicator}
    direction="horizontal"
    indicator={indicator}
    items={getStepItems(false)}
  />
))}`

const groupedVerticalCode = `{["icon", "number"].map((indicator) => (
  <div key={indicator} className="grid max-w-md gap-2">
    <Steps direction="vertical" indicator={indicator} items={getStepItems(false)} />
  </div>
))}`

const verticalItemsCode = `{["leading", "trailing"].map((alignment) => (
  <VerticalStepItem
    {...getStepItems(false)[0]}
    key={alignment}
    alignment={alignment}
    indicator="icon"
  />
))}`

const horizontalItemsCode = `{["top", "bottom"].map((position) => (
  <HorizontalStepItem
    {...getStepItems(false)[0]}
    key={position}
    alignment="middle"
    indicator="icon"
    position={position}
  />
))}`

const markerColorsCode = `const labels = ["Choose faculty", "Upload documents", "Pay fees", "Medical check", "Student ID", "Orientation day"]

<Steps
  indicator="number"
  items={["inverted", "default", "green", "aqua", "sky", "blue"].map((color, index) => ({
    caption: color,
    color,
    label: labels[index],
  }))}
/>

<Steps color="green" indicator="number" items={items} />
<Steps indicator="dot-sm" items={items} />
<Steps indicator="dot-lg" items={items} />`

const contentTogglesCode = `<VerticalStepItem
  {...getStepItems(false)[0]}
  hasActionButtons={false}
  hasSlotContent={false}
  indicator="number"
/>

<VerticalStepItem
  {...getStepItems(false)[0]}
  hasCaption={false}
  hasSlotContent={false}
  hasSupportText={false}
  indicator="number"
/>

<VerticalStepItem
  {...getStepItems(false)[0]}
  indicator="number"
  showBottomPadding={false}
  showLine={false}
/>`

const rtlCode = `{["icon", "number"].map((indicator) => (
  <div key={indicator} className="grid gap-4" dir="rtl">
    <Steps
      direction="horizontal"
      dir="rtl"
      indicator={indicator}
      items={getStepItems(true)}
    />
    <Steps
      direction="vertical"
      dir="rtl"
      indicator={indicator}
      items={getStepItems(true)}
    />
  </div>
))}

<VerticalStepItem
  {...getStepItems(true)[0]}
  alignment="leading"
  dir="rtl"
  indicator="number"
/>

<HorizontalStepItem
  {...getStepItems(true)[0]}
  alignment="trailing"
  dir="rtl"
  indicator="number"
  position="top"
/>`

export default function StepsPage() {
  return (
    <ComponentDocPage
      componentId="steps"
      title="Steps"
      description="Grouped progress indicators plus the standalone step items behind them: horizontal and vertical tracks, icon and number markers, leading, middle and trailing alignment, marker position, content toggles, and RTL layouts."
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
            values: stepIndicators.map((indicator) => ({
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
    title: "Horizontal track",
    description:
      "Six grouped steps laid out horizontally with icon markers and with number markers. Connector lines fill the space between markers.",
    code: groupedHorizontalCode,
    children: (
      <DemoCard title="Grouped steps / horizontal">
        <div className="grid gap-6">
          {stepIndicators.map((indicator) => (
            <div key={indicator} className="grid gap-2">
              <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                LTR / horizontal / {indicator}
              </p>
              <Steps
                direction="horizontal"
                indicator={indicator}
                items={getStepItems(false)}
              />
            </div>
          ))}
        </div>
      </DemoCard>
    ),
  },
  {
    id: "grouped-vertical",
    title: "Vertical track",
    description:
      "The same six steps stacked vertically, where each item carries support text, slot content, and action buttons alongside the connector rail.",
    code: groupedVerticalCode,
    children: (
      <DemoCard title="Grouped steps / vertical">
        <div className="grid gap-6">
          {stepIndicators.map((indicator) => (
            <div key={indicator} className="grid max-w-md gap-2">
              <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                LTR / vertical / {indicator}
              </p>
              <Steps
                direction="vertical"
                indicator={indicator}
                items={getStepItems(false)}
              />
            </div>
          ))}
        </div>
      </DemoCard>
    ),
  },
  {
    id: "vertical-items",
    title: "Vertical step items",
    description:
      "`VerticalStepItem` on its own. Leading alignment puts the marker rail before the copy, trailing puts it after.",
    code: verticalItemsCode,
    children: (
      <DemoCard title="Vertical step items">
        <div className="grid gap-5">
          {stepAlignments.map((alignment) => (
            <VerticalStepItem
              {...getStepItems(false)[0]}
              key={alignment}
              alignment={alignment}
              indicator="icon"
            />
          ))}
        </div>
      </DemoCard>
    ),
  },
  {
    id: "horizontal-items",
    title: "Horizontal step items",
    description:
      "`HorizontalStepItem` on its own. `position` moves the marker track above or below the label, and middle alignment centers the copy under the marker.",
    code: horizontalItemsCode,
    children: (
      <DemoCard title="Horizontal step items">
        <div className="grid gap-5">
          {horizontalPositions.map((position) => (
            <HorizontalStepItem
              {...getStepItems(false)[0]}
              key={position}
              alignment="middle"
              indicator="icon"
              position={position}
            />
          ))}
        </div>
      </DemoCard>
    ),
  },
  {
    id: "marker-colors",
    title: "Marker colors and dots",
    description:
      "`color` sets the marker fill from Figma StepNumberItem: inverted (the default), default (muted with a border), or an accent. `indicator=\"dot-sm\"` and `\"dot-lg\"` swap the marker for a 12px or 20px neutral dot in the same 28px box.",
    code: markerColorsCode,
    children: (
      <DemoCard title="Marker colors and dots">
        <div className="grid gap-6">
          <div className="grid gap-4" data-testid="steps-marker-colors">
            {[stepColors.slice(0, 6), stepColors.slice(6)].map((row) => (
              <Steps
                key={row[0]}
                direction="horizontal"
                indicator="number"
                items={row.map((color, index) => ({
                  caption: color,
                  color,
                  label: enrollmentSteps.ltr[index].label,
                }))}
              />
            ))}
          </div>
          {(["dot-sm", "dot-lg"] as const).map((indicator) => (
            <div key={indicator} className="grid gap-2">
              <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                {indicator}
              </p>
              <Steps direction="horizontal" indicator={indicator} items={stepBaseItems} />
            </div>
          ))}
        </div>
      </DemoCard>
    ),
  },
  {
    id: "content-toggles",
    title: "Content toggles",
    description:
      "`hasActionButtons`, `hasSlotContent`, `hasCaption`, `hasSupportText`, `showLine`, and `showBottomPadding` strip a vertical item down to the parts a flow actually needs.",
    code: contentTogglesCode,
    children: (
      <DemoCard title="Vertical item content toggles">
        <div className="grid gap-5">
          <VerticalStepItem
            {...getStepItems(false)[0]}
            hasActionButtons={false}
            hasSlotContent={false}
            indicator="number"
          />
          <VerticalStepItem
            {...getStepItems(false)[0]}
            hasCaption={false}
            hasSlotContent={false}
            hasSupportText={false}
            indicator="number"
          />
          <VerticalStepItem
            {...getStepItems(false)[0]}
            indicator="number"
            showBottomPadding={false}
            showLine={false}
          />
        </div>
      </DemoCard>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic copy across both tracks and both standalone items: markers, connector lines, support text, and action rows all mirror from the dir attribute.",
    code: rtlCode,
    children: (
      <div className="grid gap-5">
        <DemoCard title="Grouped steps RTL">
          <div className="grid gap-6">
            {stepIndicators.map((indicator) => (
              <div key={indicator} className="grid gap-4">
                <div className="grid gap-2" dir="rtl">
                  <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                    RTL / horizontal / {indicator}
                  </p>
                  <Steps
                    direction="horizontal"
                    dir="rtl"
                    indicator={indicator}
                    items={getStepItems(true)}
                  />
                </div>
                <div className="grid max-w-md gap-2" dir="rtl">
                  <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                    RTL / vertical / {indicator}
                  </p>
                  <Steps
                    direction="vertical"
                    dir="rtl"
                    indicator={indicator}
                    items={getStepItems(true)}
                  />
                </div>
              </div>
            ))}
          </div>
        </DemoCard>

        <div className="grid gap-5 xl:grid-cols-2">
          <DemoCard title="Vertical step item RTL">
            <VerticalStepItem
              {...getStepItems(true)[0]}
              alignment="leading"
              dir="rtl"
              indicator="number"
            />
          </DemoCard>

          <DemoCard title="Horizontal step item RTL">
            <HorizontalStepItem
              {...getStepItems(true)[0]}
              alignment="trailing"
              dir="rtl"
              indicator="number"
              position="top"
            />
          </DemoCard>
        </div>
      </div>
    ),
  },
]
