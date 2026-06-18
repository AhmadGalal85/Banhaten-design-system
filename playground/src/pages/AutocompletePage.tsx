import * as React from "react"
import {
  ComponentPageHeader,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Autocomplete } from "@/components/ui/autocomplete"
import {
  autocompleteDirections,
  autocompleteModes,
  autocompleteSizes,
  autocompleteStates,
  autocompleteVariants,
  type AutocompleteDirection,
  type AutocompleteMode,
  type AutocompleteSize,
  type AutocompleteState,
  type AutocompleteVariant,
} from "./shared/specs"

const peopleOptions = [
  {
    value: "ahmed",
    label: "Ahmed Galal",
    addonText: "Design system",
    itemType: "avatar" as const,
    keywords: ["tokens", "foundations"],
  },
  {
    value: "nora",
    label: "Nora Ali",
    addonText: "Product",
    itemType: "avatar" as const,
    keywords: ["research", "roadmap"],
  },
  {
    value: "layla",
    label: "Layla Hassan",
    addonText: "Engineering",
    itemType: "avatar" as const,
    keywords: ["frontend", "platform"],
  },
  {
    value: "omar",
    label: "Omar Saleh",
    addonText: "Unavailable",
    itemType: "avatar" as const,
    disabled: true,
  },
]

const projectOptions = [
  { value: "tokens", label: "Token audit", addonText: "In review", itemType: "dot" as const },
  { value: "inputs", label: "Input system", addonText: "Ready", itemType: "dot" as const },
  { value: "tables", label: "Table promotion", addonText: "Planned", itemType: "dot" as const },
  { value: "forms", label: "Form patterns", addonText: "Discovery", itemType: "dot" as const },
]

const rtlPeopleOptions = [
  {
    value: "ahmed",
    label: "أحمد جلال",
    addonText: "النظام",
    itemType: "avatar" as const,
  },
  {
    value: "nora",
    label: "نورا علي",
    addonText: "المنتج",
    itemType: "avatar" as const,
  },
  {
    value: "layla",
    label: "ليلى حسن",
    addonText: "الهندسة",
    itemType: "avatar" as const,
  },
]

const rtlProjectOptions = [
  {
    value: "tokens",
    label: "تدقيق الرموز",
    addonText: "قيد المراجعة",
    itemType: "dot" as const,
  },
  {
    value: "inputs",
    label: "نظام الإدخال",
    addonText: "جاهز",
    itemType: "dot" as const,
  },
  {
    value: "tables",
    label: "ترقية الجداول",
    addonText: "مخطط",
    itemType: "dot" as const,
  },
]

export function AutocompletePage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  void direction
  void tokens

  return (
    <section id="autocomplete" className="pb-8">
      <ComponentPageHeader
        title="Autocomplete"
        description="Composable combobox field built from Input, Select menu rows, and Tag selections with filtering, keyboard navigation, single and multiple modes, and RTL layout."
      />

      <RegistryComponentDocs componentId="autocomplete" />

      <section id="autocomplete-modes" className="border-b border-border py-8">
        <SectionHeader
          title="Modes"
          description="Single-value autocomplete and multiple-value autocomplete using the same Input and Select menu anatomy."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {autocompleteDirections.map((itemDirection) => (
            <div
              key={itemDirection.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
              dir={itemDirection.id}
            >
              <h3 className="text-sm font-semibold">{itemDirection.label}</h3>
              <div className="mt-4 grid gap-5">
                {autocompleteModes.map((mode) => (
                  <AutocompletePreview
                    key={`${itemDirection.id}-${mode.id}`}
                    direction={itemDirection.id}
                    mode={mode.id}
                    open
                    state="filled"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="autocomplete-states" className="border-b border-border py-8">
        <SectionHeader
          title="States And Styles"
          description="Default and soft fields across sizes and visual states, with menu rows supplied by the Select component."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {autocompleteVariants.map((variant) => (
            <div
              key={variant.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <h3 className="text-sm font-semibold">{variant.label}</h3>
              <div className="mt-4 grid gap-4">
                {autocompleteSizes.map((size) => (
                  <div key={`${variant.id}-${size.id}`} className="grid gap-3">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <p className="font-medium">{size.label}</p>
                      <p className="text-muted-foreground">
                        {size.fieldHeight}px input field
                      </p>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {autocompleteStates.map((state) => (
                        <AutocompletePreview
                          key={`${variant.id}-${size.id}-${state.id}`}
                          direction="ltr"
                          mode="single"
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
    </section>
  )
}

function AutocompletePreview({
  direction,
  mode,
  open = false,
  size = "lg",
  state = "default",
  variant = "default",
}: {
  direction: AutocompleteDirection
  mode: AutocompleteMode
  open?: boolean
  size?: AutocompleteSize
  state?: AutocompleteState
  variant?: AutocompleteVariant
}) {
  const directionConfig =
    autocompleteDirections.find((item) => item.id === direction) ||
    autocompleteDirections[0]
  const isRtl = direction === "rtl"
  const options = isRtl
    ? mode === "multiple"
      ? rtlProjectOptions
      : rtlPeopleOptions
    : mode === "multiple"
      ? projectOptions
      : peopleOptions
  const label = isRtl
    ? mode === "multiple"
      ? "أعمال مرتبطة"
      : "المالك"
    : mode === "multiple"
      ? "Related work"
      : "Owner"
  const helperText = isRtl
    ? "ابحث بالاسم أو الفريق."
    : "Search by name, team, or keyword."
  const errorMessage = isRtl
    ? "حدد خيارا متاحا."
    : "Choose an available option."
  const defaultValue =
    mode === "multiple"
      ? ["tokens", "inputs"]
      : state === "filled"
        ? directionConfig.value
        : undefined

  return (
    <Autocomplete
      defaultOpen={open}
      defaultValue={defaultValue}
      dir={direction}
      errorMessage={errorMessage}
      helperText={helperText}
      label={label}
      options={options}
      placeholder={directionConfig.placeholder}
      selectionMode={mode}
      size={size}
      state={state}
      variant={variant}
    />
  )
}
