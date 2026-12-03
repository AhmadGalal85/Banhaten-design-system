import {
  ConfirmationNumber as ConfirmationNumberIcon,
  LocationOn as LocationOnIcon,
  Train as TrainIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
    label: "Cairo",
    showLine: false,
    state: "finished",
  },
]

const progressSteps: TimelineStep[] = [
  {
    caption: "From the pharmacy at 10:20",
    date: "16 Nov 2026",
    id: "timeline-progress-1",
    label: "Picked up",
    state: "finished",
  },
  {
    caption: "Rider is 10 minutes away",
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
    label: "القاهرة",
    showLine: false,
    state: "inactive",
  },
]

const baseCode = `import { Timeline, type TimelineStep } from "@/components/ui/expanded/Timeline"

const steps: TimelineStep[] = [
  { caption: "Coach 3, seat 42", date: "15 Nov 2026", id: "1", label: "Ticket booked", state: "finished" },
  { caption: "Left at 07:40", date: "16 Nov 2026", id: "2", label: "Banha", state: "finished" },
  { caption: "Arrived at 08:37", date: "16 Nov 2026", id: "3", label: "Cairo", showLine: false, state: "finished" },
]

export function TimelineBase() {
  return <Timeline ariaLabel="Trip timeline" steps={steps} />
}`

const stepsCode = `const steps: TimelineStep[] = [
  { caption: "Coach 3, seat 42", date: "15 Nov 2026", id: "1", label: "Ticket booked", state: "finished" },
  { caption: "Left at 07:40", date: "16 Nov 2026", id: "2", label: "Banha", state: "finished" },
  { caption: "Arrived at 08:37", date: "16 Nov 2026", id: "3", label: "Cairo", showLine: false, state: "finished" },
]

`

const orientationsCode = `${stepsCode}<div className="grid w-full gap-8">
  <Timeline ariaLabel="vertical timeline" orientation="vertical" steps={steps} />
  <Timeline ariaLabel="horizontal timeline" orientation="horizontal" steps={steps} />
</div>`

const variantsCode = `${stepsCode}<div className="grid w-full gap-8">
  <Timeline ariaLabel="default markers" steps={steps} variant="default" />
  <Timeline ariaLabel="icon markers" steps={steps} variant="icon" />
</div>`

const statesCode = `const progressSteps: TimelineStep[] = [
  { caption: "From the pharmacy at 10:20", date: "16 Nov 2026", id: "1", label: "Picked up", state: "finished" },
  { caption: "Rider is 10 minutes away", date: "16 Nov 2026", id: "2", label: "Out for delivery", state: "active" },
  { caption: "Expected by 13:00", date: "16 Nov 2026", id: "3", label: "Delivered", showLine: false, state: "inactive" },
]

<Timeline ariaLabel="Delivery progress" steps={progressSteps} />`

const customIconsCode = `const steps: TimelineStep[] = [
  {
    caption: "Coach 3, seat 42",
    date: "15 Nov 2026",
    icon: <ConfirmationNumberIcon aria-hidden="true" className="ds-timeline__check" />,
    id: "1",
    label: "Ticket booked",
    state: "finished",
  },
  {
    caption: "Left at 07:40",
    date: "16 Nov 2026",
    icon: <TrainIcon aria-hidden="true" className="ds-timeline__check" />,
    id: "2",
    label: "Banha",
    state: "finished",
  },
  {
    caption: "Arrived at 08:37",
    date: "16 Nov 2026",
    icon: <LocationOnIcon aria-hidden="true" className="ds-timeline__check" />,
    id: "3",
    label: "Cairo",
    showLine: false,
    state: "finished",
  },
]

<Timeline ariaLabel="Trip with icons" steps={steps} variant="icon" />`

const itemCode = `<TimelineItem
  caption="Left at 07:40"
  date="16 Nov 2026"
  label="Banha"
  orientation="vertical"
  showLine={false}
  state="active"
  variant="icon"
/>`

const stackedDatesCode = `${stepsCode}<Timeline
  ariaLabel="Stacked dates"
  steps={steps.map((step) => ({
    ...step,
    showBottomDate: true,
    showLeadingDate: false,
    showTopDate: true,
  }))}
/>`

const withoutCaptionCode = `${stepsCode}<Timeline
  ariaLabel="Labels only"
  steps={steps.map((step) => ({ ...step, showCaption: false }))}
/>`

const rtlCode = `const rtlSteps: TimelineStep[] = [
  { caption: "عربة 3، مقعد 42", date: "15 نوفمبر 2026", id: "1", label: "حجز التذكرة", state: "finished" },
  { caption: "المغادرة 07:40", date: "16 نوفمبر 2026", id: "2", label: "بنها", state: "active" },
  { caption: "الوصول 08:37", date: "16 نوفمبر 2026", id: "3", label: "القاهرة", showLine: false, state: "inactive" },
]

<Timeline ariaLabel="الجدول الزمني" dir="rtl" steps={rtlSteps} />`

const iconSteps: TimelineStep[] = [
  {
    caption: "Coach 3, seat 42",
    date: "15 Nov 2026",
    icon: <ConfirmationNumberIcon aria-hidden="true" className="ds-timeline__check" />,
    id: "timeline-icon-1",
    label: "Ticket booked",
    state: "finished",
  },
  {
    caption: "Left at 07:40",
    date: "16 Nov 2026",
    icon: <TrainIcon aria-hidden="true" className="ds-timeline__check" />,
    id: "timeline-icon-2",
    label: "Banha",
    state: "finished",
  },
  {
    caption: "Arrived at 08:37",
    date: "16 Nov 2026",
    icon: <LocationOnIcon aria-hidden="true" className="ds-timeline__check" />,
    id: "timeline-icon-3",
    label: "Cairo",
    showLine: false,
    state: "finished",
  },
]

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
      description="Shows events in order along a line, with their dates."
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
    title: "Orientation",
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
    title: "Variants",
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
    title: "States",
    code: statesCode,
    children: <Timeline ariaLabel="Delivery progress" steps={progressSteps} />,
  },
  {
    id: "custom-icons",
    title: "Custom icons",
    code: customIconsCode,
    children: (
      <Timeline ariaLabel="Trip with icons" steps={iconSteps} variant="icon" />
    ),
  },
  {
    id: "items",
    title: "Standalone item",
    code: itemCode,
    children: (
      <TimelineItem
        caption="Left at 07:40"
        date="16 Nov 2026"
        label="Banha"
        orientation="vertical"
        showLine={false}
        state="active"
        variant="icon"
      />
    ),
  },
  {
    id: "dates",
    title: "Stacked dates",
    code: stackedDatesCode,
    children: (
      <Timeline
        ariaLabel="Stacked dates"
        steps={baseSteps.map((step) => ({
          ...step,
          showBottomDate: true,
          showLeadingDate: false,
          showTopDate: true,
        }))}
      />
    ),
  },
  {
    id: "without-caption",
    title: "Without caption",
    code: withoutCaptionCode,
    children: (
      <Timeline
        ariaLabel="Labels only"
        steps={baseSteps.map((step) => ({ ...step, showCaption: false }))}
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: <Timeline ariaLabel="الجدول الزمني" dir="rtl" steps={rtlSteps} />,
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
