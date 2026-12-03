import * as React from "react"
import {
  AccountBalance as AccountBalanceIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { RadioCard } from "@/components/ui/radio-card"
import {
  radioCardStates,
  radioCardTypes,
  type RadioCardDirection,
  type RadioCardState,
  type RadioCardType,
} from "./shared/specs"

const baseCode = `import { RadioCard } from "@/components/ui/radio-card"

export function RadioCardBase() {
  return <RadioCard description="AC, reserved seat, EGP 75" label="First class" />
}`

const statesCode = `const demoProps = {
  description: "AC, reserved seat, EGP 75",
  label: "First class",
  supportDescription: "Half price with student ID",
  supportLabel: "Student",
}

<div className="grid gap-3 xl:grid-cols-2">
  {radioCardStates.map((state) => (
    <RadioCard
      {...demoProps}
      key={state.id}
      data-audit-radio-card
      checked={state.id === "active"}
      direction="ltr"
      disabled={state.id === "disabled"}
      inputProps={{ readOnly: true }}
      state={state.id}
      type="with-icon"
    />
  ))}
</div>`

const rtlMatrixCode = `const rtlDemoProps = {
  description: "مكيفة بمقعد محجوز، 75 ج.م",
  label: "الدرجة الأولى",
  supportDescription: "نصف السعر ببطاقة الطالب",
  supportLabel: "طالب",
}

<div className="grid gap-3 xl:grid-cols-2">
  {radioCardStates.map((state) => (
    <RadioCard
      {...rtlDemoProps}
      key={state.id}
      data-audit-radio-card
      checked={state.id === "active"}
      direction="rtl"
      disabled={state.id === "disabled"}
      inputProps={{ readOnly: true }}
      state={state.id}
      type="company-icon"
    />
  ))}
</div>`

const cardTypes = [
  "with-icon",
  "icon-radio-right",
  "payment",
  "with-avatar",
  "company-icon",
  "icon-radio-left",
  "radio-label",
] as const

const tickets = [
  { value: "first", label: "First class", description: "AC, reserved seat, EGP 75" },
  { value: "second", label: "Second class", description: "AC, open seating, EGP 45" },
  { value: "third", label: "Third class", description: "Fan, open seating, EGP 15" },
]

export function RadioCardPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="radio-card"
      title="Radio Card"
      description="A card that people select to pick one option from a set."
      tokens={tokens}
      base={{
        children: (
          <RadioCard
            data-audit-radio-card
            description="AC, reserved seat, EGP 75"
            label="First class"
          />
        ),
        code: baseCode,
        description:
          "A single with-icon radio card in its default, unselected state. Every alternative below varies one axis of this component.",
      }}
      anatomy={{
        description:
          "Measured from the live card. Rows are the seven Figma content types; the state and direction toggles re-measure the same card, including the 12px RTL gap used by the company icon and icon-radio-left types.",
        options: [
          {
            id: "type",
            label: "Type",
            values: radioCardTypes.map((cardType) => ({
              id: cardType.id,
              label: cardType.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: radioCardStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
          {
            id: "direction",
            label: "Direction",
            values: [
              { id: "ltr", label: "ltr" },
              { id: "rtl", label: "rtl" },
            ],
          },
        ],
        render: (selection) => {
          const rtl = selection.direction === "rtl"

          return (
            <RadioCard
              checked={selection.state === "active"}
              description={rtl ? "مكيفة بمقعد محجوز، 75 ج.م" : "AC, reserved seat, EGP 75"}
              direction={selection.direction as RadioCardDirection}
              disabled={selection.state === "disabled"}
              inputProps={{ readOnly: true }}
              label={rtl ? "الدرجة الأولى" : "First class"}
              state={selection.state as RadioCardState}
              supportDescription={rtl ? "نصف السعر ببطاقة الطالب" : "Half price with student ID"}
              supportLabel={rtl ? "طالب" : "Student"}
              type={selection.type as RadioCardType}
            />
          )
        },
      }}
      alternatives={radioCardAlternatives}
    />
  )
}

function RadioCardPreview({
  type,
  state,
  direction,
  dataAudit = false,
}: {
  type: RadioCardType
  state: RadioCardState
  direction: RadioCardDirection
  dataAudit?: boolean
}) {
  const demoProps =
    direction === "rtl"
      ? {
          description:
            "مكيفة بمقعد محجوز، 75 ج.م",
          label: "الدرجة الأولى",
          supportDescription: "نصف السعر ببطاقة الطالب",
          supportLabel: "طالب",
        }
      : {
          description: "AC, reserved seat, EGP 75",
          label: "First class",
          supportDescription: "Half price with student ID",
          supportLabel: "Student",
        }

  return (
    <RadioCard
      {...demoProps}
      data-audit-radio-card={dataAudit ? true : undefined}
      checked={state === "active"}
      direction={direction}
      disabled={state === "disabled"}
      inputProps={{ readOnly: true }}
      state={state}
      type={type}
    />
  )
}

/**
 * The Figma component-set matrix for one direction: every content type crossed
 * with every state, annotated with the Figma height for that pairing.
 */
function RadioCardStateMatrix({
  direction,
}: {
  direction: RadioCardDirection
}) {
  return (
    <div className="grid gap-5">
      {radioCardTypes.map((cardType) => (
        <div key={`${direction}-${cardType.id}`} className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="font-medium">{cardType.label}</p>
            <p className="text-muted-foreground">
              {direction === "rtl" ? cardType.rtlHeight : cardType.ltrHeight}
            </p>
          </div>
          <div className="grid gap-3 xl:grid-cols-2">
            {radioCardStates.map((state) => (
              <RadioCardPreview
                key={`${direction}-${cardType.id}-${state.id}`}
                dataAudit
                direction={direction}
                state={state.id}
                type={cardType.id}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [ticket, setTicket] = React.useState("first")

  return (
    <div className="grid gap-3">
      <div aria-label="Ticket class" className="flex flex-wrap items-start gap-4" role="radiogroup">
        {tickets.map((option) => (
          <RadioCard
            data-audit-radio-card
            key={option.value}
            checked={ticket === option.value}
            description={option.description}
            inputProps={{
              name: "ticket-class",
              value: option.value,
              onChange: () => setTicket(option.value),
            }}
            label={option.label}
          />
        ))}
      </div>
      <p className="text-sm text-[var(--bh-content-subtle)]">Selected: {ticket}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const radioCardAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Types",
    code: `const types = [
  "with-icon",
  "icon-radio-right",
  "payment",
  "with-avatar",
  "company-icon",
  "icon-radio-left",
  "radio-label",
] as const

// One column, every card at the column's width, so the support text on
// icon-radio-left has room to sit on one line.
return (
  <div className="grid w-full max-w-[480px] gap-4">
    {types.map((type) => (
      <RadioCard
        key={type}
        className="w-full"
        description="AC, reserved seat, EGP 75"
        inputProps={{ name: "radio-card-types" }}
        label="First class"
        supportDescription="Half price with student ID"
        supportLabel="Student"
        type={type}
      />
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full max-w-[480px] gap-4">
        {cardTypes.map((type) => (
          <RadioCard
            data-audit-radio-card
            key={type}
            className="w-full"
            description="AC, reserved seat, EGP 75"
            inputProps={{ name: "radio-card-types" }}
            label="First class"
            supportDescription="Half price with student ID"
            supportLabel="Student"
            type={type}
          />
        ))}
      </div>
    ),
  },
  {
    id: "selected",
    title: "Selected",
    code: `<RadioCard checked description="AC, reserved seat, EGP 75" label="First class" />`,
    children: (
      <RadioCard
        data-audit-radio-card
        checked
        description="AC, reserved seat, EGP 75"
        label="First class"
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<div className="flex flex-wrap items-start gap-4">
  <RadioCard disabled description="Sold out for Friday" label="Sleeper cabin" />
  <RadioCard checked disabled description="Booked for you" label="First class" />
</div>`,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        <RadioCard
          data-audit-radio-card
          disabled
          description="Sold out for Friday"
          label="Sleeper cabin"
        />
        <RadioCard
          data-audit-radio-card
          checked
          disabled
          description="Booked for you"
          label="First class"
        />
      </div>
    ),
  },
  {
    id: "support-slots",
    title: "Without support description",
    code: `<RadioCard
  description="AC, reserved seat, EGP 75"
  label="First class"
  showSupportDescription={false}
  supportDescription="Half price with student ID"
  supportLabel="Student"
  type="icon-radio-left"
/>`,
    children: (
      <RadioCard
        data-audit-radio-card
        description="AC, reserved seat, EGP 75"
        label="First class"
        showSupportDescription={false}
        supportDescription="Half price with student ID"
        supportLabel="Student"
        type="icon-radio-left"
      />
    ),
  },
  {
    id: "without-support-items",
    title: "Without support items",
    code: `<RadioCard
  description="AC, reserved seat, EGP 75"
  label="First class"
  showSupportItems={false}
  supportDescription="Half price with student ID"
  supportLabel="Student"
  type="icon-radio-left"
/>`,
    children: (
      <RadioCard
        data-audit-radio-card
        description="AC, reserved seat, EGP 75"
        label="First class"
        showSupportItems={false}
        supportDescription="Half price with student ID"
        supportLabel="Student"
        type="icon-radio-left"
      />
    ),
  },
  {
    id: "without-description",
    title: "Without description",
    code: `<RadioCard
  description="AC, reserved seat, EGP 75"
  label="First class"
  showDescription={false}
/>`,
    children: (
      <RadioCard
        data-audit-radio-card
        description="AC, reserved seat, EGP 75"
        label="First class"
        showDescription={false}
      />
    ),
  },
  {
    id: "media",
    title: "Custom icon",
    code: `<div className="flex flex-wrap items-start gap-4">
  <RadioCard
    description="Pay from your phone number"
    icon={<AccountBalanceWalletIcon aria-hidden="true" />}
    inputProps={{ name: "payout-method", defaultChecked: true }}
    label="Mobile wallet"
  />
  <RadioCard
    description="Settles in one working day"
    icon={<AccountBalanceIcon aria-hidden="true" />}
    inputProps={{ name: "payout-method" }}
    label="Bank transfer"
  />
</div>`,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        <RadioCard
          data-audit-radio-card
          description="Pay from your phone number"
          icon={<AccountBalanceWalletIcon aria-hidden="true" />}
          inputProps={{ name: "payout-method", defaultChecked: true }}
          label="Mobile wallet"
        />
        <RadioCard
          data-audit-radio-card
          description="Settles in one working day"
          icon={<AccountBalanceIcon aria-hidden="true" />}
          inputProps={{ name: "payout-method" }}
          label="Bank transfer"
        />
      </div>
    ),
  },
  {
    id: "custom-media",
    title: "Custom media",
    code: `<RadioCard
  description="Charge the Atrib Labs account"
  label="Ahmed Galal"
  media={
    <Avatar>
      <AvatarImage alt="" src="/avatars/avatar-01.jpg" />
    </Avatar>
  }
  type="with-avatar"
/>`,
    children: (
      <RadioCard
        data-audit-radio-card
        description="Charge the Atrib Labs account"
        label="Ahmed Galal"
        media={
          <Avatar>
            <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
          </Avatar>
        }
        type="with-avatar"
      />
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const tickets = [
  { value: "first", label: "First class", description: "AC, reserved seat, EGP 75" },
  { value: "second", label: "Second class", description: "AC, open seating, EGP 45" },
  { value: "third", label: "Third class", description: "Fan, open seating, EGP 15" },
]

const [ticket, setTicket] = React.useState("first")

return (
  <div className="grid gap-3">
    <div aria-label="Ticket class" className="flex flex-wrap items-start gap-4" role="radiogroup">
      {tickets.map((option) => (
        <RadioCard
          key={option.value}
          checked={ticket === option.value}
          description={option.description}
          inputProps={{
            name: "ticket-class",
            value: option.value,
            onChange: () => setTicket(option.value),
          }}
          label={option.label}
        />
      ))}
    </div>
    <p className="text-sm text-[var(--bh-content-subtle)]">Selected: {ticket}</p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="flex flex-wrap items-start gap-4">
  <RadioCard
    description="مكيفة بمقعد محجوز، 75 ج.م"
    direction="rtl"
    inputProps={{ name: "seat-class-rtl", defaultChecked: true }}
    label="الدرجة الأولى"
    supportDescription="نصف السعر ببطاقة الطالب"
    supportLabel="طالب"
    type="company-icon"
  />
  <RadioCard
    description="مكيفة بمقاعد غير محجوزة، 45 ج.م"
    direction="rtl"
    inputProps={{ name: "seat-class-rtl" }}
    label="الدرجة الثانية"
    supportDescription="نصف السعر ببطاقة الطالب"
    supportLabel="طالب"
    type="company-icon"
  />
</div>`,
    children: (
      <div dir="rtl" className="flex flex-wrap items-start gap-4">
        <RadioCard
          data-audit-radio-card
          description="مكيفة بمقعد محجوز، 75 ج.م"
          direction="rtl"
          inputProps={{ name: "seat-class-rtl", defaultChecked: true }}
          label="الدرجة الأولى"
          supportDescription="نصف السعر ببطاقة الطالب"
          supportLabel="طالب"
          type="company-icon"
        />
        <RadioCard
          data-audit-radio-card
          description="مكيفة بمقاعد غير محجوزة، 45 ج.م"
          direction="rtl"
          inputProps={{ name: "seat-class-rtl" }}
          label="الدرجة الثانية"
          supportDescription="نصف السعر ببطاقة الطالب"
          supportLabel="طالب"
          type="company-icon"
        />
      </div>
    ),
  },
  {
    id: "states",
    title: "State matrix",
    code: statesCode,
    children: <RadioCardStateMatrix direction="ltr" />,
  },
  {
    id: "rtl-matrix",
    title: "RTL state matrix",
    code: rtlMatrixCode,
    children: <RadioCardStateMatrix direction="rtl" />,
  },
]
