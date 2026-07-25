import * as React from "react"
import { LandmarkIcon, WalletIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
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
  return <RadioCard description="checkbox card description" label="Label" />
}`

const typesCode = `<div className="flex flex-wrap items-start gap-4">
  {radioCardTypes.map((cardType) => (
    <RadioCard
      key={cardType.id}
      data-audit-radio-card
      description="checkbox card description"
      direction="ltr"
      inputProps={{ readOnly: true }}
      label="Label"
      supportDescription="Support Description"
      supportLabel="Support"
      type={cardType.id}
    />
  ))}
</div>`

const statesCode = `const demoProps = {
  description: "checkbox card description",
  label: "Label",
  supportDescription: "Support Description",
  supportLabel: "Support",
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

const supportCode = `<div className="flex flex-wrap items-start gap-4">
  <RadioCard
    data-audit-radio-card
    description="checkbox card description"
    inputProps={{ readOnly: true }}
    label="Label"
    supportDescription="Support Description"
    supportLabel="Support"
    type="icon-radio-left"
  />
  <RadioCard
    data-audit-radio-card
    description="checkbox card description"
    inputProps={{ readOnly: true }}
    label="Label"
    showSupportDescription={false}
    supportDescription="Support Description"
    supportLabel="Support"
    type="icon-radio-left"
  />
  <RadioCard
    data-audit-radio-card
    description="checkbox card description"
    inputProps={{ readOnly: true }}
    label="Label"
    showSupportItems={false}
    supportDescription="Support Description"
    supportLabel="Support"
    type="icon-radio-left"
  />
  <RadioCard
    data-audit-radio-card
    description="checkbox card description"
    inputProps={{ readOnly: true }}
    label="Label"
    showDescription={false}
    type="with-icon"
  />
</div>`

const mediaCode = `import { LandmarkIcon, WalletIcon } from "lucide-react"

<div className="flex flex-wrap items-start gap-4">
  <RadioCard
    data-audit-radio-card
    description="Pay from your linked account"
    icon={<WalletIcon aria-hidden="true" className="size-[var(--bh-space-4xl-20)]" />}
    inputProps={{ readOnly: true }}
    label="Wallet"
    type="with-icon"
  />
  <RadioCard
    data-audit-radio-card
    checked
    description="Transfer settles in one business day"
    icon={<LandmarkIcon aria-hidden="true" className="size-[var(--bh-space-4xl-20)]" />}
    inputProps={{ readOnly: true }}
    label="Bank transfer"
    type="with-icon"
  />
  <RadioCard
    data-audit-radio-card
    description="checkbox card description"
    inputProps={{ readOnly: true }}
    label="Label"
    media={
      <span
        aria-hidden="true"
        className="flex size-[var(--bh-space-7xl-40)] items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-purple-soft)] text-sm font-medium"
      >
        AG
      </span>
    }
    type="with-avatar"
  />
</div>`

const rtlCode = `const rtlDemoProps = {
  description: "وصف بطاقة مربع الاختيار",
  label: "التسمية",
  supportDescription: "وصف داعم",
  supportLabel: "دعم",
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
      description="Selectable card control from Figma node 197:46462: seven content types, default, active and disabled states, support slots, custom media, 338px card width, and the explicit Figma RTL order."
      tokens={tokens}
      base={{
        children: (
          <RadioCard
            data-audit-radio-card
            description="checkbox card description"
            label="Label"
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
              description={rtl ? "وصف البطاقة" : "Description"}
              direction={selection.direction as RadioCardDirection}
              disabled={selection.state === "disabled"}
              inputProps={{ readOnly: true }}
              label={rtl ? "التسمية" : "Label"}
              state={selection.state as RadioCardState}
              supportDescription={rtl ? "وصف داعم" : "Support Description"}
              supportLabel={rtl ? "دعم" : "Support"}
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
            "وصف بطاقة مربع الاختيار",
          label: "التسمية",
          supportDescription: "وصف داعم",
          supportLabel: "دعم",
        }
      : {
          description: "checkbox card description",
          label: "Label",
          supportDescription: "Support Description",
          supportLabel: "Support",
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

const radioCardAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Types",
    description:
      "The seven content types from the Figma component set, all unselected: icon, right and left radio placement, payment, avatar, company icon, and the compact radio + label row.",
    code: typesCode,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        {radioCardTypes.map((cardType) => (
          <RadioCardPreview
            key={cardType.id}
            dataAudit
            direction="ltr"
            state="default"
            type={cardType.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "Every type crossed with default, active, and disabled in the LTR order - 21 cards, each annotated with its Figma height. Hover styling is native.",
    code: statesCode,
    children: <RadioCardStateMatrix direction="ltr" />,
  },
  {
    id: "support-slots",
    title: "Support slots and toggles",
    description:
      "`showSupportItems`, `showSupportDescription`, and `showDescription` drop a text row without changing the card width or padding.",
    code: supportCode,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        <RadioCard
          data-audit-radio-card
          description="checkbox card description"
          inputProps={{ readOnly: true }}
          label="Label"
          supportDescription="Support Description"
          supportLabel="Support"
          type="icon-radio-left"
        />
        <RadioCard
          data-audit-radio-card
          description="checkbox card description"
          inputProps={{ readOnly: true }}
          label="Label"
          showSupportDescription={false}
          supportDescription="Support Description"
          supportLabel="Support"
          type="icon-radio-left"
        />
        <RadioCard
          data-audit-radio-card
          description="checkbox card description"
          inputProps={{ readOnly: true }}
          label="Label"
          showSupportItems={false}
          supportDescription="Support Description"
          supportLabel="Support"
          type="icon-radio-left"
        />
        <RadioCard
          data-audit-radio-card
          description="checkbox card description"
          inputProps={{ readOnly: true }}
          label="Label"
          showDescription={false}
          type="with-icon"
        />
      </div>
    ),
  },
  {
    id: "media",
    title: "Custom icon and media",
    description:
      "`icon` swaps the default user glyph while keeping the 20px icon box; `media` replaces the whole visual slot, so an avatar or brand mark can be dropped in.",
    code: mediaCode,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        <RadioCard
          data-audit-radio-card
          description="Pay from your linked account"
          icon={
            <WalletIcon
              aria-hidden="true"
              className="size-[var(--bh-space-4xl-20)]"
            />
          }
          inputProps={{ readOnly: true }}
          label="Wallet"
          type="with-icon"
        />
        <RadioCard
          data-audit-radio-card
          checked
          description="Transfer settles in one business day"
          icon={
            <LandmarkIcon
              aria-hidden="true"
              className="size-[var(--bh-space-4xl-20)]"
            />
          }
          inputProps={{ readOnly: true }}
          label="Bank transfer"
          type="with-icon"
        />
        <RadioCard
          data-audit-radio-card
          description="checkbox card description"
          inputProps={{ readOnly: true }}
          label="Label"
          media={
            <span
              aria-hidden="true"
              className="flex size-[var(--bh-space-7xl-40)] items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-purple-soft)] text-sm font-medium"
            >
              AG
            </span>
          }
          type="with-avatar"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "The same 21-card matrix in the explicit Figma RTL order with Arabic copy: the radio moves to the start edge, text right-aligns, and the company icon and icon-radio-left types switch to the 12px card gap.",
    code: rtlCode,
    children: <RadioCardStateMatrix direction="rtl" />,
  },
]
