import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsiblePanel,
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
      <CollapsibleTrigger>Trip details</CollapsibleTrigger>
      <CollapsibleContent>
        Train to Cairo at 8:10 AM, coach 3, seat 14. Arrives 8:55.
      </CollapsibleContent>
    </Collapsible>
  )
}`

const defaultOpenCode = `<Collapsible
  defaultOpen
  className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
>
  <CollapsibleTrigger>Trip details</CollapsibleTrigger>
  <CollapsibleContent>
    Train to Cairo at 8:10 AM, coach 3, seat 14. Arrives 8:55.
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
        <Button onClick={() => setOpen((current) => !current)} size="md" variant="outline">
          Toggle from outside
        </Button>
      </div>
      <Collapsible
        onOpenChange={setOpen}
        open={open}
        className="rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
      >
        <CollapsibleTrigger>Seat preferences</CollapsibleTrigger>
        <CollapsibleContent>
          Window or aisle, quiet coach, and a reminder before departure.
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}`

const disabledCode = `<Collapsible
  disabled
  className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
>
  <CollapsibleTrigger>Return trip (sold out)</CollapsibleTrigger>
  <CollapsibleContent>
    No seats are left on the 6:30 PM return.
  </CollapsibleContent>
</Collapsible>`

const richContentCode = `<Collapsible
  defaultOpen
  className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
>
  <CollapsibleTrigger>What is included</CollapsibleTrigger>
  <CollapsibleContent>
    <ul className="m-0 grid list-disc gap-1 ps-5">
      <li>A reserved seat in coach 3</li>
      <li>Free Wi-Fi on board</li>
      <li>Free changes until 7:10 AM</li>
    </ul>
  </CollapsibleContent>
</Collapsible>`

const stackedCode = `<div className="grid w-full max-w-md divide-y divide-[var(--bh-border-subtle)] rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  {[
    {
      body: "Pay by card, mobile wallet or cash at the station.",
      title: "How do I pay for tickets?",
    },
    {
      body: "Yes, up to an hour before the train leaves, at no extra cost.",
      title: "Can I change my seat later?",
    },
    {
      body: "Tickets land in your email and in the app's Trips tab.",
      title: "Where do tickets go?",
    },
  ].map((entry) => (
    <Collapsible key={entry.title}>
      <CollapsibleTrigger>{entry.title}</CollapsibleTrigger>
      <CollapsibleContent>{entry.body}</CollapsibleContent>
    </Collapsible>
  ))}
</div>`

const customTriggerCode = `<Collapsible className="grid w-full max-w-md">
  <CollapsibleTrigger asChild>
    <Button className="justify-self-start" size="md" variant="outline">
      Delivery notes
    </Button>
  </CollapsibleTrigger>
  <CollapsibleContent>
    <p className="pt-3">Ring the bell twice. The building has no lift.</p>
  </CollapsibleContent>
</Collapsible>`

const animatedPanelCode = `<Collapsible className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <CollapsibleTrigger>Delivery options</CollapsibleTrigger>
  <CollapsiblePanel>
    <p className="px-[var(--bh-space-xl-12)] pb-[var(--bh-space-xl-12)] text-sm text-[var(--bh-content-subtle)]">
      Same-day delivery for orders placed before 2:00 PM.
    </p>
  </CollapsiblePanel>
</Collapsible>`

const rtlCode = `<div dir="rtl" className="w-full max-w-md">
  <Collapsible
    defaultOpen
    className="rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
  >
    <CollapsibleTrigger>تفاصيل الرحلة</CollapsibleTrigger>
    <CollapsibleContent>
      قطار إلى القاهرة الساعة 8:10 صباحاً، العربة 3، المقعد 14. يصل 8:55.
    </CollapsibleContent>
  </Collapsible>
</div>`

export function CollapsiblePage() {
  return (
    <ComponentDocPage
      componentId="collapsible"
      title="Collapsible"
      description="Deprecated: use a one-item Accordion instead. Collapsible remains available in 0.15.0."
      base={{
        children: (
          <Collapsible className={panelClassName}>
            <CollapsibleTrigger>Trip details</CollapsibleTrigger>
            <CollapsibleContent>
              Train to Cairo at 8:10 AM, coach 3, seat 14. Arrives 8:55.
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
        <CollapsibleTrigger>Trip details</CollapsibleTrigger>
        <CollapsibleContent>
          Train to Cairo at 8:10 AM, coach 3, seat 14. Arrives 8:55.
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
        <CollapsibleTrigger>Return trip (sold out)</CollapsibleTrigger>
        <CollapsibleContent>
          No seats are left on the 6:30 PM return.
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
            <li>A reserved seat in coach 3</li>
            <li>Free Wi-Fi on board</li>
            <li>Free changes until 7:10 AM</li>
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
            body: "Pay by card, mobile wallet or cash at the station.",
            title: "How do I pay for tickets?",
          },
          {
            body: "Yes, up to an hour before the train leaves, at no extra cost.",
            title: "Can I change my seat later?",
          },
          {
            body: "Tickets land in your email and in the app's Trips tab.",
            title: "Where do tickets go?",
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
    id: "custom-trigger",
    title: "Custom trigger",
    code: customTriggerCode,
    children: (
      <Collapsible className="grid w-full max-w-md">
        <CollapsibleTrigger asChild>
          <Button className="justify-self-start" size="md" variant="outline">
            Delivery notes
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="pt-3">Ring the bell twice. The building has no lift.</p>
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    id: "animated-panel",
    title: "Animated panel",
    code: animatedPanelCode,
    children: (
      <Collapsible className={panelClassName}>
        <CollapsibleTrigger>Delivery options</CollapsibleTrigger>
        <CollapsiblePanel>
          <p className="px-[var(--bh-space-xl-12)] pb-[var(--bh-space-xl-12)] text-sm text-[var(--bh-content-subtle)]">
            Same-day delivery for orders placed before 2:00 PM.
          </p>
        </CollapsiblePanel>
      </Collapsible>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full max-w-md">
        <Collapsible
          defaultOpen
          className="rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        >
          <CollapsibleTrigger>تفاصيل الرحلة</CollapsibleTrigger>
          <CollapsibleContent>
            قطار إلى القاهرة الساعة 8:10 صباحاً، العربة 3، المقعد 14. يصل 8:55.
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
          size="md"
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
        <CollapsibleTrigger>Seat preferences</CollapsibleTrigger>
        <CollapsibleContent>
          Window or aisle, quiet coach, and a reminder before departure.
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
