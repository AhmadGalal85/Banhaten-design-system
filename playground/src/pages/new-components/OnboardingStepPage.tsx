import {
  OnboardingStepListItem,
  type OnboardingStepState,
} from "@/banban-components/OnboardingStepListItem"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"
import { DemoCard } from "./shared"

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
  <OnboardingStepListItem label="Meet Laila from HR" state="active" />
  <OnboardingStepListItem state="active" />
</div>`

const rtlCode = `const steps = {
  finished: { ltr: "Sign your contract", rtl: "وقّع عقدك" },
  active: { ltr: "Upload your ID", rtl: "ارفع بطاقتك" },
  inactive: { ltr: "Add bank details", rtl: "أضف بيانات البنك" },
}

<div className="grid gap-5 md:grid-cols-2">
  {[false, true].map((rtl) => (
    <DemoCard key={String(rtl)} title={rtl ? "RTL" : "LTR"}>
      <div className="grid max-w-sm gap-4">
        {["finished", "active", "inactive"].map((state) => (
          <OnboardingStepListItem
            key={state}
            dir={rtl ? "rtl" : "ltr"}
            label={steps[state][rtl ? "rtl" : "ltr"]}
            state={state}
          />
        ))}
      </div>
    </DemoCard>
  ))}
</div>`

export default function OnboardingStepPage() {
  return (
    <ComponentDocPage
      componentId="onboarding-step"
      title="Onboarding Step List Item"
      description="Compact setup-flow row with finished, active, and inactive progress states, an optional connector rail, an optional label, and bilingual RTL layout."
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
    description:
      "Finished swaps the rail for a success check, active raises the row onto a bordered surface with brand content, and inactive drops to subtle content on a transparent surface.",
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
    description:
      "`showLeadingLine` and `showTrailingLine` trim the rail so the first and last rows of a flow do not draw a connector into empty space.",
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
    title: "In a setup flow",
    description:
      "Composed inside an ordered list: completed steps, the current step, and the steps still ahead read as one continuous rail.",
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
    description:
      "Omitting `label` collapses the row to its indicator rail, for dense progress rails that carry their copy elsewhere.",
    code: labelsCode,
    children: (
      <div className="grid max-w-sm gap-4">
        <OnboardingStepListItem label="Meet Laila from HR" state="active" />
        <OnboardingStepListItem state="active" />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "The same three states in LTR and RTL. Arabic copy mirrors the indicator side, the label alignment, and the connector rail with no per-locale overrides.",
    code: rtlCode,
    children: (
      <div className="grid w-full gap-5 md:grid-cols-2">
        {[false, true].map((rtl) => (
          <DemoCard key={String(rtl)} title={rtl ? "RTL" : "LTR"}>
            <div className="grid max-w-sm gap-4">
              {onboardingStates.map((state) => (
                <OnboardingStepListItem
                  key={state}
                  dir={rtl ? "rtl" : "ltr"}
                  label={firstWeekSteps[state][rtl ? "rtl" : "ltr"]}
                  state={state}
                />
              ))}
            </div>
          </DemoCard>
        ))}
      </div>
    ),
  },
]
