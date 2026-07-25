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

const baseCode = `import { OnboardingStepListItem } from "@/components/ui/expanded/OnboardingStepListItem"

export function OnboardingStepBase() {
  return <OnboardingStepListItem label="Create account" />
}`

const statesCode = `<div className="grid max-w-sm gap-4">
  <OnboardingStepListItem label="Create account" state="finished" />
  <OnboardingStepListItem label="Verify email" state="active" />
  <OnboardingStepListItem label="Invite your team" state="inactive" />
</div>`

const linesCode = `<div className="grid max-w-sm gap-4">
  <OnboardingStepListItem
    label="First step"
    showLeadingLine={false}
    state="finished"
  />
  <OnboardingStepListItem label="Middle step" state="finished" />
  <OnboardingStepListItem
    label="Last step"
    showTrailingLine={false}
    state="finished"
  />
</div>`

const checklistCode = `<ol className="grid max-w-sm gap-4">
  <li>
    <OnboardingStepListItem
      label="Create account"
      showLeadingLine={false}
      state="finished"
    />
  </li>
  <li>
    <OnboardingStepListItem label="Connect a repository" state="finished" />
  </li>
  <li>
    <OnboardingStepListItem label="Invite your team" state="active" />
  </li>
  <li>
    <OnboardingStepListItem label="Deploy to production" state="inactive" />
  </li>
</ol>`

const labelsCode = `<div className="grid max-w-sm gap-4">
  <OnboardingStepListItem label="Labelled step" state="active" />
  <OnboardingStepListItem state="active" />
</div>`

const rtlCode = `<div className="grid gap-5 md:grid-cols-2">
  {[false, true].map((rtl) => (
    <DemoCard key={String(rtl)} title={rtl ? "RTL" : "LTR"}>
      <div className="grid max-w-sm gap-4">
        {["finished", "active", "inactive"].map((state) => (
          <OnboardingStepListItem
            key={state}
            dir={rtl ? "rtl" : "ltr"}
            label={rtl ? "خطوة" : state}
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
        children: <OnboardingStepListItem label="Create account" />,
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
        <OnboardingStepListItem label="Create account" state="finished" />
        <OnboardingStepListItem label="Verify email" state="active" />
        <OnboardingStepListItem label="Invite your team" state="inactive" />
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
          label="First step"
          showLeadingLine={false}
          state="finished"
        />
        <OnboardingStepListItem label="Middle step" state="finished" />
        <OnboardingStepListItem
          label="Last step"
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
            label="Create account"
            showLeadingLine={false}
            state="finished"
          />
        </li>
        <li>
          <OnboardingStepListItem
            label="Connect a repository"
            state="finished"
          />
        </li>
        <li>
          <OnboardingStepListItem label="Invite your team" state="active" />
        </li>
        <li>
          <OnboardingStepListItem
            label="Deploy to production"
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
        <OnboardingStepListItem label="Labelled step" state="active" />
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
                  label={rtl ? "خطوة" : state}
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
