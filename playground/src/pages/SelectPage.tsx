import * as React from "react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { Menu } from "@/components/ui/menu"
import {
  Select,
  SelectHelperText,
  SelectLabel,
  SelectMenu,
  SelectMenuItem,
  SelectRoot,
  SelectTrigger,
} from "@/components/ui/select"
import {
  selectDirections,
  selectItemStates,
  selectItemTypes,
  selectSelectionTypes,
  selectShadowSpecs,
  selectSizes,
  selectStates,
  selectTokenNames,
  selectVariants,
  type SelectDirection,
  type SelectItemState,
  type SelectItemType,
  type SelectSelectionType,
  type SelectSize,
  type SelectState,
  type SelectVariant,
} from "./shared/specs"

export function SelectPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="select" className="pb-8">
      <ComponentPageHeader
        title="Select"
        description="Focused inspection page for Figma nodes 473:77743 and 188:19634: select trigger styles, lg/md sizes, error/filled/disabled states, menu surface, check and checkbox selection, item media types, and RTL layout."
      />

      <RegistryComponentDocs componentId="select" />

      
      <section id="select-trigger-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Trigger Matrix"
          description="Default and soft trigger styles across lg/md sizes and the supported visual states."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {selectVariants.map((variant) => (
            <div
              key={variant.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <h3 className="text-sm font-semibold">{variant.label}</h3>
              <div className="mt-4 grid gap-4">
                {selectSizes.map((size) => (
                  <div key={`${variant.id}-${size.id}`} className="grid gap-3">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <p className="font-medium">{size.label}</p>
                      <p className="text-muted-foreground">
                        {size.fieldHeight}px field / {size.triggerPaddingY}px vertical padding
                      </p>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {selectStates.map((state) => (
                        <SelectPreview
                          key={`${variant.id}-${size.id}-${state.id}`}
                          direction="ltr"
                          itemType="avatar"
                          selectionType="default"
                          size={size.id}
                          state={state.id}
                          variant={variant.id}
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

      <section id="select-item-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Menu Item Use Cases"
          description="Every supported row type from the Figma menu-item matrix, shown with default check selection and checkbox selection in both directions."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {selectDirections.map((itemDirection) => (
            <div
              key={itemDirection.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
              dir={itemDirection.id}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{itemDirection.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {itemDirection.id === "rtl"
                      ? "Selected check moves to inline-start"
                      : "Selected check sits at inline-end"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">400px Figma rows</p>
              </div>

              <div className="mt-4 grid gap-4">
                {selectSelectionTypes.map((selectionType) => (
                  <div key={`${itemDirection.id}-${selectionType.id}`} className="grid gap-2">
                    <p className="text-xs font-medium">{selectionType.label}</p>
                    <SelectMenu className="w-full">
                      {selectItemTypes.map((itemType, index) => (
                        <SelectMenuItem
                          key={`${itemDirection.id}-${selectionType.id}-${itemType.id}`}
                          addonText={itemDirection.itemAddon}
                          dir={itemDirection.id}
                          itemType={itemType.id}
                          label={getSelectItemLabel(itemType.id, itemDirection)}
                          selected={index === 3}
                          selectionType={selectionType.id}
                          disabled={index === 6}
                        />
                      ))}
                    </SelectMenu>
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
function SelectPreview({
  direction,
  itemState = "default",
  itemType,
  openMenu = false,
  selectionType,
  size,
  state,
  variant,
}: {
  direction: SelectDirection
  itemState?: SelectItemState
  itemType: SelectItemType
  openMenu?: boolean
  selectionType: SelectSelectionType
  size: SelectSize
  state: SelectState
  variant: SelectVariant
}) {
  const directionConfig = getSelectDirectionConfig(direction)
  const isFilled = state === "filled"
  const selectId = React.useId()
  const helperId = `${selectId}-helper`
  const label = direction === "rtl" ? "\u0645\u0644\u0635\u0642" : "Label"
  const helperText =
    direction === "rtl"
      ? "\u0647\u0630\u0647 \u0646\u0635 \u062a\u0644\u0645\u064a\u062d."
      : "This is a hint text"
  const errorMessage =
    direction === "rtl" ? "\u0631\u0633\u0627\u0644\u0629 \u062e\u0637\u0623" : "Error message"
  const helperContent = state === "error" ? errorMessage : helperText
  const menuItems = selectItemTypes.slice(0, 6).map((type, index) => (
    <SelectMenuItem
      key={`${direction}-${type.id}-${index}`}
      addonText={directionConfig.itemAddon}
      dir={direction}
      itemType={index === 0 ? itemType : type.id}
      label={getSelectItemLabel(index === 0 ? itemType : type.id, directionConfig)}
      selected={index === 3}
      selectionType={selectionType}
      disabled={index === 0 && itemState === "disabled"}
    />
  ))

  if (openMenu) {
    return (
      <SelectRoot
        data-state={state}
        data-variant={variant}
        dir={direction}
      >
        <SelectLabel htmlFor={selectId}>{label}</SelectLabel>

        <div data-slot="select-control" className="relative w-full">
          <SelectTrigger
            aria-describedby={helperId}
            aria-expanded
            aria-haspopup="listbox"
            aria-invalid={state === "error" || undefined}
            disabled={state === "disabled"}
            id={selectId}
            placeholder={directionConfig.placeholder}
            size={size}
            state={state}
            value={isFilled ? directionConfig.value : undefined}
            variant={variant}
          />
          <SelectMenu className="absolute start-0 top-[calc(100%+var(--bh-select-menu-offset))] z-[var(--bh-z-popover)]">
            {menuItems}
          </SelectMenu>
        </div>

        <SelectHelperText
          id={helperId}
          type={state === "error" ? "error" : "default"}
        >
          {helperContent}
        </SelectHelperText>
      </SelectRoot>
    )
  }

  return (
    <Select
      data-variant={variant}
      dir={direction}
      errorMessage={errorMessage}
      helperText={helperText}
      label={label}
      placeholder={directionConfig.placeholder}
      size={size}
      state={state}
      triggerProps={{
        disabled: state === "disabled",
      }}
      value={isFilled ? directionConfig.value : undefined}
      variant={variant}
    >
      {menuItems}
    </Select>
  )
}
function getSelectDirectionConfig(direction: SelectDirection) {
  return (
    selectDirections.find((item) => item.id === direction) ||
    selectDirections[0]
  )
}

function getSelectItemLabel(
  itemType: SelectItemType,
  directionConfig: (typeof selectDirections)[number]
) {
  if (directionConfig.id === "rtl") {
    const labels: Record<SelectItemType, string> = {
      default: "\u062d\u062f\u062f",
      icon: "\u0625\u0636\u0627\u0641\u0629",
      avatar: "\u0645\u0633\u062a\u062e\u062f\u0645",
      company: "\u0634\u0631\u0643\u0629",
      payment: "\u062f\u0641\u0639",
      dot: "\u062d\u0627\u0644\u0629",
    }

    return labels[itemType]
  }

  const labels: Record<SelectItemType, string> = {
    default: directionConfig.itemLabel,
    icon: "Add item",
    avatar: "Select user",
    company: "Company",
    payment: "Payment method",
    dot: "Status",
  }

  return labels[itemType]
}

function getSelectShadowToken(state: SelectState, variant: SelectVariant) {
  if (state === "disabled" || variant === "soft") return "none"

  return "--shadow-select-trigger"
}
