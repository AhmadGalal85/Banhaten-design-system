import {
  Timeline,
  TimelineItem,
  type TimelineItemState,
  type TimelineOrientation,
  type TimelineStep,
  type TimelineVariant,
} from "@/banban-components/Timeline"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"
import { MatrixFrame } from "./shared"

const timelineOrientations: TimelineOrientation[] = ["vertical", "horizontal"]
const timelineVariants: TimelineVariant[] = ["default", "icon"]
const timelineStates: TimelineItemState[] = ["finished", "active", "inactive"]

const baseSteps: TimelineStep[] = [
  {
    caption: "Coach 3, seat 42",
    date: "15 Nov 2026",
    id: "timeline-base-1",
    label: "Ticket booked",
    state: "finished",
  },
  {
    caption: "Left at 07:40",
    date: "16 Nov 2026",
    id: "timeline-base-2",
    label: "Banha",
    state: "finished",
  },
  {
    caption: "Arrived at 08:37",
    date: "16 Nov 2026",
    id: "timeline-base-3",
    label: "Ramses",
    showLine: false,
    state: "finished",
  },
]

const progressSteps: TimelineStep[] = [
  {
    caption: "From Farid Nada Pharmacy at 10:20",
    date: "16 Nov 2026",
    id: "timeline-progress-1",
    label: "Picked up",
    state: "finished",
  },
  {
    caption: "Rider is near Al-Fellal",
    date: "16 Nov 2026",
    id: "timeline-progress-2",
    label: "Out for delivery",
    state: "active",
  },
  {
    caption: "Expected by 13:00",
    date: "16 Nov 2026",
    id: "timeline-progress-3",
    label: "Delivered",
    showLine: false,
    state: "inactive",
  },
]

const rtlSteps: TimelineStep[] = [
  {
    caption: "عربة 3، مقعد 42",
    date: "15 نوفمبر 2026",
    id: "timeline-rtl-1",
    label: "حجز التذكرة",
    state: "finished",
  },
  {
    caption: "المغادرة 07:40",
    date: "16 نوفمبر 2026",
    id: "timeline-rtl-2",
    label: "بنها",
    state: "active",
  },
  {
    caption: "الوصول 08:37",
    date: "16 نوفمبر 2026",
    id: "timeline-rtl-3",
    label: "رمسيس",
    showLine: false,
    state: "inactive",
  },
]

const baseCode = `import { Timeline, type TimelineStep } from "@/components/ui/expanded/Timeline"

const steps: TimelineStep[] = [
  { caption: "Coach 3, seat 42", date: "15 Nov 2026", id: "1", label: "Ticket booked", state: "finished" },
  { caption: "Left at 07:40", date: "16 Nov 2026", id: "2", label: "Banha", state: "finished" },
  { caption: "Arrived at 08:37", date: "16 Nov 2026", id: "3", label: "Ramses", showLine: false, state: "finished" },
]

export function TimelineBase() {
  return <Timeline ariaLabel="Trip timeline" steps={steps} />
}`

const orientationsCode = `<div className="grid w-full gap-8">
  <Timeline ariaLabel="Vertical timeline" orientation="vertical" steps={steps} />
  <Timeline
    ariaLabel="Horizontal timeline"
    orientation="horizontal"
    steps={steps}
  />
</div>`

const variantsCode = `<div className="grid w-full gap-8">
  <Timeline ariaLabel="Default markers" steps={steps} variant="default" />
  <Timeline ariaLabel="Icon markers" steps={steps} variant="icon" />
</div>`

const statesCode = `<div className="grid w-full gap-8">
  <Timeline ariaLabel="Delivery progress" steps={progressSteps} />
  <Timeline
    ariaLabel="Delivery progress with icon markers"
    steps={progressSteps}
    variant="icon"
  />
</div>`

const itemsCode = `<div className="grid w-full gap-6">
  {["finished", "active", "inactive"].map((state) => (
    <TimelineItem
      key={state}
      caption="Left at 07:40"
      date="16 Nov 2026"
      label="Banha"
      orientation="vertical"
      showLine={false}
      state={state}
      variant="icon"
    />
  ))}
</div>`

const datesCode = `<div className="grid w-full gap-8">
  <Timeline ariaLabel="Leading dates" steps={steps} />
  <Timeline
    ariaLabel="Stacked dates"
    steps={steps.map((step) => ({
      ...step,
      showBottomDate: true,
      showLeadingDate: false,
      showTopDate: true,
    }))}
  />
  <Timeline
    ariaLabel="Labels only"
    steps={steps.map((step) => ({ ...step, showCaption: false }))}
  />
</div>`

const rtlCode = `<div dir="rtl" className="grid w-full gap-8">
  <Timeline ariaLabel="الجدول الزمني" dir="rtl" steps={rtlSteps} />
  <Timeline
    ariaLabel="الجدول الزمني الأفقي"
    dir="rtl"
    orientation="horizontal"
    steps={rtlSteps}
    variant="icon"
  />
</div>`

const matrixCode = `const timelineOrientations: TimelineOrientation[] = ["vertical", "horizontal"]
const timelineVariants: TimelineVariant[] = ["default", "icon"]
const timelineStates: TimelineItemState[] = ["finished", "active", "inactive"]

<MatrixFrame label="Timeline matrix">
  {timelineOrientations.map((orientation) =>
    timelineVariants.map((variant) => (
      <Timeline
        ariaLabel={\`\${orientation} \${variant} timeline\`}
        key={\`\${orientation}-\${variant}\`}
        orientation={orientation}
        steps={baseSteps}
        variant={variant}
      />
    )),
  )}
</MatrixFrame>`

function TimelineMatrix({ dir = "ltr" }: { dir?: "ltr" | "rtl" }) {
  const steps = dir === "rtl" ? rtlSteps : baseSteps
  const itemLabel = dir === "rtl" ? "بنها" : "Banha"
  const itemCaption = dir === "rtl" ? "المغادرة 07:40" : "Left at 07:40"
  const itemDate = dir === "rtl" ? "16 نوفمبر 2026" : "16 Nov 2026"

  return (
    <div className="grid gap-[var(--bh-space-8xl-48)]">
      {timelineOrientations.map((orientation) => (
        <section className="grid gap-[var(--bh-space-5xl-24)]" key={orientation}>
          <h3 className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] text-[var(--bh-content-subtle)]">
            {orientation}
          </h3>

          <div className="grid gap-[var(--bh-space-6xl-32)]">
            {timelineVariants.map((variant) => (
              <Timeline
                ariaLabel={`${dir.toUpperCase()} ${variant} ${orientation} timeline`}
                dir={dir}
                key={`${orientation}-${variant}`}
                orientation={orientation}
                steps={steps}
                variant={variant}
              />
            ))}
          </div>

          <div className="grid gap-[var(--bh-space-4xl-20)]">
            {timelineVariants.map((variant) =>
              timelineStates.map((state) => (
                <TimelineItem
                  caption={itemCaption}
                  date={itemDate}
                  dir={dir}
                  key={`${orientation}-${variant}-${state}`}
                  label={itemLabel}
                  orientation={orientation}
                  showTopDate
                  state={state}
                  variant={variant}
                />
              )),
            )}
          </div>
        </section>
      ))}
    </div>
  )
}

export default function TimelinePage() {
  return (
    <ComponentDocPage
      componentId="timeline"
      title="Timeline"
      description="Sequenced progress rail in vertical and horizontal orientations, with default and icon markers, finished, active, and inactive item states, leading, top, and bottom dates, captions, and bilingual RTL layout."
      base={{
        children: <Timeline ariaLabel="Trip timeline" steps={baseSteps} />,
        code: baseCode,
        description:
          "A vertical timeline of finished steps with leading dates and captions. Every alternative below varies one axis of this component.",
      }}
      anatomy={{
        description:
          "Measured from a single vertical TimelineItem, the atomic unit the Timeline repeats.",
        options: [
          {
            id: "state",
            label: "State",
            values: timelineStates.map((state) => ({
              id: state,
              label: state,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: timelineVariants.map((variant) => ({
              id: variant,
              label: variant,
            })),
          },
        ],
        render: (selection) => (
          <TimelineItem
            caption="Left at 07:40"
            date="16 Nov 2026"
            label="Banha"
            orientation="vertical"
            state={selection.state as TimelineItemState}
            variant={selection.variant as TimelineVariant}
          />
        ),
      }}
      alternatives={timelineAlternatives}
    />
  )
}

const timelineAlternatives: DocAlternative[] = [
  {
    id: "orientations",
    title: "Orientations",
    description:
      "Vertical stacks the rail beside a leading date column; horizontal lays the markers out in a row and moves the date above each label.",
    code: orientationsCode,
    children: (
      <div className="grid w-full gap-8">
        {timelineOrientations.map((orientation) => (
          <Timeline
            key={orientation}
            ariaLabel={`${orientation} timeline`}
            orientation={orientation}
            steps={baseSteps}
          />
        ))}
      </div>
    ),
  },
  {
    id: "variants",
    title: "Marker variants",
    description:
      "Default draws a filled dot; icon expands the marker into a token-sized badge that carries a check, or any icon passed on the step.",
    code: variantsCode,
    children: (
      <div className="grid w-full gap-8">
        {timelineVariants.map((variant) => (
          <Timeline
            key={variant}
            ariaLabel={`${variant} markers`}
            steps={baseSteps}
            variant={variant}
          />
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "Item states",
    description:
      "Finished, active, and inactive steps in one rail. State drives the marker fill, the connector color, and the content emphasis.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-8">
        <Timeline ariaLabel="Delivery progress" steps={progressSteps} />
        <Timeline
          ariaLabel="Delivery progress with icon markers"
          steps={progressSteps}
          variant="icon"
        />
      </div>
    ),
  },
  {
    id: "items",
    title: "Standalone items",
    description:
      "`TimelineItem` can be rendered on its own when the surrounding list is composed elsewhere; `showLine={false}` drops the connector.",
    code: itemsCode,
    children: (
      <div className="grid w-full gap-6">
        {timelineStates.map((state) => (
          <TimelineItem
            key={state}
            caption="Left at 07:40"
            date="16 Nov 2026"
            label="Banha"
            orientation="vertical"
            showLine={false}
            state={state}
            variant="icon"
          />
        ))}
      </div>
    ),
  },
  {
    id: "dates",
    title: "Dates and captions",
    description:
      "`showLeadingDate`, `showTopDate`, and `showBottomDate` place the timestamp beside, above, or below the copy; `showCaption` removes the secondary line.",
    code: datesCode,
    children: (
      <div className="grid w-full gap-8">
        <Timeline ariaLabel="Leading dates" steps={baseSteps} />
        <Timeline
          ariaLabel="Stacked dates"
          steps={baseSteps.map((step) => ({
            ...step,
            showBottomDate: true,
            showLeadingDate: false,
            showTopDate: true,
          }))}
        />
        <Timeline
          ariaLabel="Labels only"
          steps={baseSteps.map((step) => ({ ...step, showCaption: false }))}
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the rail, the date column, the caption alignment, and the horizontal marker order without any per-locale overrides.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-8">
        <Timeline ariaLabel="الجدول الزمني" dir="rtl" steps={rtlSteps} />
        <Timeline
          ariaLabel="الجدول الزمني الأفقي"
          dir="rtl"
          orientation="horizontal"
          steps={rtlSteps}
          variant="icon"
        />
      </div>
    ),
  },
  {
    id: "matrix",
    title: "Variant matrix",
    description:
      "Every combination of the exported TimelineOrientation, TimelineVariant, and TimelineItemState unions, in both directions. Adding a member to any union adds a row here automatically.",
    code: matrixCode,
    children: (
      <div className="grid w-full min-w-0 gap-[var(--bh-space-8xl-48)]">
        <MatrixFrame label="Timeline matrix">
          <TimelineMatrix />
        </MatrixFrame>
        <MatrixFrame label="Timeline matrix (RTL)">
          <TimelineMatrix dir="rtl" />
        </MatrixFrame>
      </div>
    ),
  },
]
