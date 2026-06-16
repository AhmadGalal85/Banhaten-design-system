import * as React from "react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { RadioCard } from "@/components/ui/radio-card"
import {
  radioCardDirections,
  radioCardStates,
  radioCardTokenNames,
  radioCardTypes,
  type RadioCardDirection,
  type RadioCardState,
  type RadioCardType,
} from "./shared/specs"

export function RadioCardPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="radio-card" className="pb-8">
      <ComponentPageHeader
        title="Radio Card"
        description="Focused inspection page for Figma node 197:46462: seven content types, four visual states, RTL variants, 338px card width, radio control geometry, typography, spacing, and surface shadow."
      />

      <RegistryComponentDocs componentId="radio-card" omitSections={["visualReference"]} />

      
      <section id="radio-card-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="All semantic variants from the Radio Card component set: seven types, default, active, disabled, and both LTR and RTL layout orders. Hover styling is native."
        />

        <div className="mt-5 grid gap-5 2xl:grid-cols-2">
          {radioCardDirections.map((item) => (
            <div
              key={item.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.id === "rtl"
                      ? "Explicit Figma RTL order with right-aligned Arabic text"
                      : "Default English order from the component set"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {radioCardTypes.length * radioCardStates.length} cards
                </p>
              </div>

              <div className="mt-4 grid gap-5">
                {radioCardTypes.map((cardType) => (
                  <div key={`${item.id}-${cardType.id}`} className="grid gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <p className="font-medium">{cardType.label}</p>
                      <p className="text-muted-foreground">
                        {item.id === "rtl" ? cardType.rtlHeight : cardType.ltrHeight}
                      </p>
                    </div>
                    <div className="grid gap-3 xl:grid-cols-2">
                      {radioCardStates.map((state) => (
                        <RadioCardPreview
                          key={`${item.id}-${cardType.id}-${state.id}`}
                          dataAudit
                          direction={item.id}
                          state={state.id}
                          type={cardType.id}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

          </section>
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
            "\u0648\u0635\u0641 \u0628\u0637\u0627\u0642\u0629 \u0645\u0631\u0628\u0639 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631",
          label: "\u0627\u0644\u062a\u0633\u0645\u064a\u0629",
          supportDescription: "\u0648\u0635\u0641 \u062f\u0627\u0639\u0645",
          supportLabel: "\u062f\u0639\u0645",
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
function getRadioCardExpectedGap(
  type: RadioCardType,
  direction: RadioCardDirection
) {
  if (direction === "rtl" && (type === "company-icon" || type === "icon-radio-left")) {
    return "12px"
  }

  return "10px"
}
