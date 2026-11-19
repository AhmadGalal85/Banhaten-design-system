import {
  OnboardingStepListItem,
  type OnboardingStepState,
} from "@/banban-components/OnboardingStepListItem"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const onboardingStates: OnboardingStepState[] = ["finished", "active", "inactive"]

const onboardingDirections: Array<"ltr" | "rtl"> = ["ltr", "rtl"]

// The first three of a new joiner's tasks at Atrib Labs, in both languages.
const firstWeekSteps: Record<OnboardingStepState, { ltr: string; rtl: string }> = {
  active: { ltr: "Upload your ID", rtl: "ارفع بطاقتك" },
  finished: { ltr: "Sign your contract", rtl: "وقّع عقدك" },
  inactive: { ltr: "Add bank details", rtl: "أضف بيانات البنك" },
}

const baseCode = `import { OnboardingStepListItem } from "@/components/ui/expanded/OnboardingStepListItem"

export function OnboardingStepBase() {
  return <OnboardingStepListItem label="Sign your contract" />
}`

const statesCode = `<div className="grid max-w-sm gap-4">
  <OnboardingStepListItem label="Sign your contract" state="finished" />
  <OnboardingStepListItem label="Upload your ID" state="active" />
  <OnboardingStepListItem label="Add bank details" state="inactive" />
</div>`

const linesCode = `<div className="grid max-w-sm gap-4">
  <OnboardingStepListItem
    label="Sign your contract"
    showLeadingLine={false}
    state="finished"
  />
  <OnboardingStepListItem label="Set up your laptop" state="finished" />
  <OnboardingStepListItem
    label="Ship your first task"
    showTrailingLine={false}
    state="finished"
  />
</div>`

const checklistCode = `<ol className="grid max-w-sm gap-4">
  <li>
    <OnboardingStepListItem
      label="Sign your contract"
      showLeadingLine={false}
      state="finished"
    />
  </li>
  <li>
    <OnboardingStepListItem label="Upload your ID" state="finished" />
  </li>
  <li>
    <OnboardingStepListItem label="Add bank details" state="active" />
  </li>
  <li>
    <OnboardingStepListItem label="Set up your laptop" state="inactive" />
  </li>
</ol>`

const labelsCode = `<div className="grid max-w-sm gap-4">
  <OnboardingStepListItem state="finished" />
  <OnboardingStepListItem state="active" />
  <OnboardingStepListItem state="inactive" />
</div>`

const rtlCode = `<div className="grid max-w-sm gap-4" dir="rtl">
  <OnboardingStepListItem dir="rtl" label="وقّع عقدك" state="finished" />
  <OnboardingStepListItem dir="rtl" label="ارفع بطاقتك" state="active" />
  <OnboardingStepListItem dir="rtl" label="أضف بيانات البنك" state="inactive" />
</div>`

export default function OnboardingStepPage() {
  return (
    <ComponentDocPage
      componentId="onboarding-step"
      title="Onboarding Step List Item"
      description="One step in a setup checklist, marked done, current or still to do."
      base={{
        children: <OnboardingStepListItem label="Sign your contract" />,
        code: baseCode,
        description:
          "A finished step with both connector segments and a label. Every alternative below varies one axis of this component.",
      }}
      anatomy={{
        options: [
          {
            id: "state",
            label: "State",
            values: onboardingStates.map((state) => ({
              id: state,
              label: state,
            })),
          },
          {
            id: "direction",
            label: "Direction",
            values: onboardingDirections.map((direction) => ({
              id: direction,
              label: direction,
            })),
          },
        ],
        render: (selection) => (
          <OnboardingStepListItem
            dir={selection.direction as "ltr" | "rtl"}
            label={selection.direction === "rtl" ? "خطوة" : "Step"}
            state={selection.state as OnboardingStepState}
          />
        ),
      }}
      alternatives={onboardingAlternatives}
    />
  )
}

const onboardingAlternatives: DocAlternative[] = [
  {
    id: "states",
    title: "States",
    code: statesCode,
    children: (
      <div className="grid max-w-sm gap-4">
        <OnboardingStepListItem label="Sign your contract" state="finished" />
        <OnboardingStepListItem label="Upload your ID" state="active" />
        <OnboardingStepListItem label="Add bank details" state="inactive" />
      </div>
    ),
  },
  {
    id: "lines",
    title: "Connector lines",
    code: linesCode,
    children: (
      <div className="grid max-w-sm gap-4">
        <OnboardingStepListItem
          label="Sign your contract"
          showLeadingLine={false}
          state="finished"
        />
        <OnboardingStepListItem label="Set up your laptop" state="finished" />
        <OnboardingStepListItem
          label="Ship your first task"
          showTrailingLine={false}
          state="finished"
        />
      </div>
    ),
  },
  {
    id: "checklist",
    title: "Setup flow",
    code: checklistCode,
    children: (
      <ol className="grid max-w-sm gap-4">
        <li>
          <OnboardingStepListItem
            label="Sign your contract"
            showLeadingLine={false}
            state="finished"
          />
        </li>
        <li>
          <OnboardingStepListItem
            label="Upload your ID"
            state="finished"
          />
        </li>
        <li>
          <OnboardingStepListItem label="Add bank details" state="active" />
        </li>
        <li>
          <OnboardingStepListItem
            label="Set up your laptop"
            state="inactive"
          />
        </li>
      </ol>
    ),
  },
  {
    id: "labels",
    title: "Without a label",
    code: labelsCode,
    children: (
      <div className="grid max-w-sm gap-4">
        {onboardingStates.map((state) => (
          <OnboardingStepListItem key={state} state={state} />
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div className="grid max-w-sm gap-4" dir="rtl">
        {onboardingStates.map((state) => (
          <OnboardingStepListItem
            key={state}
            dir="rtl"
            label={firstWeekSteps[state].rtl}
            state={state}
          />
        ))}
      </div>
    ),
  },
]
