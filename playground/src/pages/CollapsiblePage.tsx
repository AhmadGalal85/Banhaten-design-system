import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const panelClassName =
  "w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"

const baseCode = `import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function CollapsibleBase() {
  return (
    <Collapsible className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <CollapsibleTrigger>Workspace details</CollapsibleTrigger>
      <CollapsibleContent>
        Billing, members, and audit controls are grouped in this section.
      </CollapsibleContent>
    </Collapsible>
  )
}`

const defaultOpenCode = `<Collapsible
  defaultOpen
  className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
>
  <CollapsibleTrigger>Workspace details</CollapsibleTrigger>
  <CollapsibleContent>
    Billing, members, and audit controls are grouped in this section.
  </CollapsibleContent>
</Collapsible>`

const controlledCode = `import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function CollapsibleControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {open ? "Section is open" : "Section is closed"}
        </p>
        <Button onClick={() => setOpen((current) => !current)} size="sm" variant="outline">
          Toggle from outside
        </Button>
      </div>
      <Collapsible
        onOpenChange={setOpen}
        open={open}
        className="rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
      >
        <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
        <CollapsibleContent>
          Retention window, export schedule, and webhook delivery.
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}`

const disabledCode = `<Collapsible
  disabled
  className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
>
  <CollapsibleTrigger>Audit log (enterprise plan)</CollapsibleTrigger>
  <CollapsibleContent>
    Upgrade to read the full audit trail.
  </CollapsibleContent>
</Collapsible>`

const richContentCode = `<Collapsible
  defaultOpen
  className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
>
  <CollapsibleTrigger>What is included</CollapsibleTrigger>
  <CollapsibleContent>
    <ul className="m-0 grid list-disc gap-1 ps-5">
      <li>Unlimited members and guest seats</li>
      <li>Single sign-on with SCIM provisioning</li>
      <li>Ninety day audit retention</li>
    </ul>
  </CollapsibleContent>
</Collapsible>`

const stackedCode = `<div className="grid w-full max-w-md divide-y divide-[var(--bh-border-subtle)] rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  {[
    {
      body: "Cards, bank transfer, and invoice billing are all supported.",
      title: "How does billing work?",
    },
    {
      body: "Seats are prorated the moment a member joins or leaves.",
      title: "Can I change seats mid cycle?",
    },
    {
      body: "Exports run nightly and land in your connected storage bucket.",
      title: "Where do exports go?",
    },
  ].map((entry) => (
    <Collapsible key={entry.title}>
      <CollapsibleTrigger>{entry.title}</CollapsibleTrigger>
      <CollapsibleContent>{entry.body}</CollapsibleContent>
    </Collapsible>
  ))}
</div>`

const rtlCode = `<div dir="rtl" className="w-full max-w-md">
  <Collapsible
    defaultOpen
    className="rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
  >
    <CollapsibleTrigger>تفاصيل مساحة العمل</CollapsibleTrigger>
    <CollapsibleContent>
      الفوترة والأعضاء وعناصر التدقيق مجمعة في هذا القسم.
    </CollapsibleContent>
  </Collapsible>
</div>`

export function CollapsiblePage() {
  return (
    <ComponentDocPage
      componentId="collapsible"
      title="Collapsible"
      description="Radix Collapsible disclosure: default and controlled open state, disabled triggers, rich content, stacked disclosure lists, and mirrored RTL layout."
      base={{
        children: (
          <Collapsible className={panelClassName}>
            <CollapsibleTrigger>Workspace details</CollapsibleTrigger>
            <CollapsibleContent>
              Billing, members, and audit controls are grouped in this section.
            </CollapsibleContent>
          </Collapsible>
        ),
        code: baseCode,
        description:
          "A closed disclosure. The trigger is the only tokenized surface the component ships; the surrounding card is yours to style.",
      }}
      anatomy={{
        description:
          "Measured on the trigger, which is the component's only inline box. Padding, gap, radius, and type stay identical between the closed and open states — only the chevron rotates.",
        measureSelector: "[data-slot=collapsible-trigger]",
        options: [
          {
            id: "state",
            label: "State",
            values: [
              { id: "closed", label: "closed" },
              { id: "open", label: "open" },
            ],
          },
        ],
        render: (selection) => (
          <Collapsible className="w-60" open={selection.state === "open"}>
            <CollapsibleTrigger>Details</CollapsibleTrigger>
          </Collapsible>
        ),
      }}
      alternatives={collapsibleAlternatives}
    />
  )
}

const collapsibleAlternatives: DocAlternative[] = [
  {
    id: "default-open",
    title: "Default open",
    description:
      "`defaultOpen` starts the section expanded while leaving the state uncontrolled; the chevron rotates from the trigger's own data-state.",
    code: defaultOpenCode,
    children: (
      <Collapsible defaultOpen className={panelClassName}>
        <CollapsibleTrigger>Workspace details</CollapsibleTrigger>
        <CollapsibleContent>
          Billing, members, and audit controls are grouped in this section.
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    description:
      "`open` plus `onOpenChange` hands the state to you, so an outside control can open and close the same section.",
    code: controlledCode,
    children: <CollapsibleControlledExample />,
  },
  {
    id: "disabled",
    title: "Disabled",
    description:
      "`disabled` on the root disables the trigger button, so the section cannot be expanded by pointer or keyboard.",
    code: disabledCode,
    children: (
      <Collapsible disabled className={panelClassName}>
        <CollapsibleTrigger>Audit log (enterprise plan)</CollapsibleTrigger>
        <CollapsibleContent>
          Upgrade to read the full audit trail.
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    id: "rich-content",
    title: "Rich content",
    description:
      "The content slot accepts any markup; it only supplies the inline padding, the subtle content color, and the overflow clip used while animating.",
    code: richContentCode,
    children: (
      <Collapsible defaultOpen className={panelClassName}>
        <CollapsibleTrigger>What is included</CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="m-0 grid list-disc gap-1 ps-5">
            <li>Unlimited members and guest seats</li>
            <li>Single sign-on with SCIM provisioning</li>
            <li>Ninety day audit retention</li>
          </ul>
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    id: "stacked",
    title: "Stacked disclosures",
    description:
      "Independent collapsibles stacked in one card: each keeps its own state, unlike Accordion, where opening one row can close another.",
    code: stackedCode,
    children: (
      <div className="grid w-full max-w-md divide-y divide-[var(--bh-border-subtle)] rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
        {[
          {
            body: "Cards, bank transfer, and invoice billing are all supported.",
            title: "How does billing work?",
          },
          {
            body: "Seats are prorated the moment a member joins or leaves.",
            title: "Can I change seats mid cycle?",
          },
          {
            body: "Exports run nightly and land in your connected storage bucket.",
            title: "Where do exports go?",
          },
        ].map((entry) => (
          <Collapsible key={entry.title}>
            <CollapsibleTrigger>{entry.title}</CollapsibleTrigger>
            <CollapsibleContent>{entry.body}</CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the trigger: the label starts on the right, the chevron moves to the left edge, and the content padding follows the same logical properties.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full max-w-md">
        <Collapsible
          defaultOpen
          className="rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        >
          <CollapsibleTrigger>تفاصيل مساحة العمل</CollapsibleTrigger>
          <CollapsibleContent>
            الفوترة والأعضاء وعناصر التدقيق مجمعة في هذا القسم.
          </CollapsibleContent>
        </Collapsible>
      </div>
    ),
  },
]

function CollapsibleControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {open ? "Section is open" : "Section is closed"}
        </p>
        <Button
          onClick={() => setOpen((current) => !current)}
          size="sm"
          variant="outline"
        >
          Toggle from outside
        </Button>
      </div>
      <Collapsible
        onOpenChange={setOpen}
        open={open}
        className="rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
      >
        <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
        <CollapsibleContent>
          Retention window, export schedule, and webhook delivery.
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
