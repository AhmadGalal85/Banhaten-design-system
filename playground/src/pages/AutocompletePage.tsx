import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { castPortrait } from "../lib/portraits"
import { Autocomplete } from "@/components/ui/autocomplete"
import { SelectItemAvatar } from "@/components/ui/select"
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

// People options show their own cast portrait, as in Figma.
function withPortraits<T extends { label: string }>(options: T[]) {
  return options.map((option) => ({
    ...option,
    media: <SelectItemAvatar src={castPortrait(option.label)} />,
  }))
}

const peopleOptions = withPortraits([
  {
    value: "ahmed",
    label: "Ahmed Galal",
    addonText: "Design system",
    itemType: "avatar" as const,
    keywords: ["tokens", "foundations"],
  },
  {
    value: "nora",
    label: "Laila Mansour",
    addonText: "People & HR",
    itemType: "avatar" as const,
    keywords: ["leave", "payroll"],
  },
  {
    value: "layla",
    label: "Farida Mostafa",
    addonText: "Support",
    itemType: "avatar" as const,
    keywords: ["tickets", "customers"],
  },
  {
    value: "omar",
    label: "Naguib Fawzy",
    addonText: "On leave",
    itemType: "avatar" as const,
    disabled: true,
  },
])

// Atrib Labs clients, each with the status of its project.
const projectOptions = [
  { value: "tokens", label: "Nile Shipping", addonText: "In review", itemType: "dot" as const },
  { value: "inputs", label: "Atrib Clinics", addonText: "Ready", itemType: "dot" as const },
  { value: "tables", label: "Qalyubia Fresh", addonText: "Planned", itemType: "dot" as const },
  { value: "forms", label: "Moshtohor Farms", addonText: "Discovery", itemType: "dot" as const },
]

const rtlPeopleOptions = withPortraits([
  {
    value: "ahmed",
    label: "أحمد جلال",
    addonText: "نظام التصميم",
    itemType: "avatar" as const,
  },
  {
    value: "nora",
    label: "ليلى منصور",
    addonText: "الموارد البشرية",
    itemType: "avatar" as const,
  },
  {
    value: "layla",
    label: "فريدة مصطفى",
    addonText: "الدعم",
    itemType: "avatar" as const,
  },
])

const rtlProjectOptions = [
  {
    value: "tokens",
    label: "النيل للشحن",
    addonText: "قيد المراجعة",
    itemType: "dot" as const,
  },
  {
    value: "inputs",
    label: "عيادات أتريب",
    addonText: "جاهز",
    itemType: "dot" as const,
  },
  {
    value: "tables",
    label: "قليوبية فريش",
    addonText: "مخطط",
    itemType: "dot" as const,
  },
]

const baseCode = `import { Autocomplete } from "@/components/ui/autocomplete"

const peopleOptions = [
  { value: "ahmed", label: "Ahmed Galal", addonText: "Design system", itemType: "avatar" },
  { value: "nora", label: "Laila Mansour", addonText: "People & HR", itemType: "avatar" },
  { value: "layla", label: "Farida Mostafa", addonText: "Support", itemType: "avatar" },
  { value: "omar", label: "Naguib Fawzy", addonText: "On leave", itemType: "avatar", disabled: true },
]

export function AutocompleteBase() {
  return (
    <Autocomplete
      helperText="Search by name, team, or keyword."
      label="Owner"
      options={peopleOptions}
      placeholder="Search people"
    />
  )
}`

const modesCode = `{["ltr", "rtl"].map((dir) => (
  <div key={dir} dir={dir}>
    {["single", "multiple"].map((mode) => (
      <Autocomplete
        key={mode}
        defaultOpen
        defaultValue={mode === "multiple" ? ["tokens", "inputs"] : "ahmed"}
        dir={dir}
        helperText={
          mode === "multiple"
            ? "Search by client name."
            : "Search by name, team, or keyword."
        }
        label={mode === "multiple" ? "Clients" : "Owner"}
        options={mode === "multiple" ? projectOptions : peopleOptions}
        placeholder={mode === "multiple" ? "Add clients" : "Search people"}
        selectionMode={mode}
        state="filled"
      />
    ))}
  </div>
))}`

const variantsCode = `<div className="grid gap-4 md:grid-cols-2">
  <Autocomplete
    helperText="Search by name, team, or keyword."
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
    variant="default"
  />
  <Autocomplete
    helperText="Search by name, team, or keyword."
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
    variant="soft"
  />
</div>`

const sizesCode = `<div className="grid gap-4 md:grid-cols-2">
  <Autocomplete
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
    size="md"
  />
  <Autocomplete
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
    size="sm"
  />
</div>`

const statesCode = `<div className="grid gap-4 md:grid-cols-2">
  <Autocomplete label="Owner" options={peopleOptions} state="default" />
  <Autocomplete
    defaultValue="ahmed"
    label="Owner"
    options={peopleOptions}
    state="filled"
  />
  <Autocomplete
    errorMessage="Choose an available option."
    label="Owner"
    options={peopleOptions}
    state="error"
  />
  <Autocomplete label="Owner" options={peopleOptions} state="disabled" />
</div>`

const stateMatrixCode = `{["default", "soft"].map((variant) => (
  <div key={variant}>
    {["md", "sm"].map((size) => (
      <div key={size} className="grid gap-3 md:grid-cols-2">
        {["default", "filled", "error", "disabled"].map((state) => (
          <Autocomplete
            key={state}
            defaultValue={state === "filled" ? "ahmed" : undefined}
            errorMessage="Choose an available option."
            helperText="Search by name, team, or keyword."
            label="Owner"
            options={peopleOptions}
            placeholder="Search people"
            size={size}
            state={state}
            variant={variant}
          />
        ))}
      </div>
    ))}
  </div>
))}`

const multipleCode = `<Autocomplete
  defaultValue={["tokens", "inputs"]}
  helperText="Selected values render with the Tag component. Backspace removes the last tag."
  label="Clients"
  options={projectOptions}
  placeholder="Add clients"
  selectionMode="multiple"
/>`

const emptyCode = `<Autocomplete
  defaultInputValue="Seif"
  emptyText="No teammates match that search"
  helperText='The empty state is announced with role="status".'
  label="Owner"
  options={peopleOptions}
  placeholder="Search people"
/>`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  <Autocomplete
    defaultValue="nora"
    dir="rtl"
    helperText="ابحث بالاسم أو الفريق."
    label="المالك"
    options={rtlPeopleOptions}
    placeholder="ابحث عن شخص"
    state="filled"
  />
  <Autocomplete
    defaultValue={["tokens", "inputs"]}
    dir="rtl"
    helperText="ابحث باسم العميل."
    label="العملاء"
    options={rtlProjectOptions}
    placeholder="أضف عملاء"
    selectionMode="multiple"
  />
</div>`

export function AutocompletePage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  void direction

  return (
    <ComponentDocPage
      componentId="autocomplete"
      title="Autocomplete"
      description="Composable combobox field built from Input, Select menu rows, and Tag selections: single and multiple modes, default and soft styles, lg and md sizes, filled, error and disabled states, filtering with an empty state, and RTL layout."
      tokens={tokens}
      base={{
        children: (
          <Autocomplete
            helperText="Search by name, team, or keyword."
            label="Owner"
            options={peopleOptions}
            placeholder="Search people"
          />
        ),
        code: baseCode,
        description:
          "A single-selection combobox with a label, placeholder, and helper text. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Measured from the input surface the combobox renders, the only inline root of the field. The menu is a popover and is measured through the Select menu rows instead.",
        measureSelector: "[data-slot=input-surface]",
        options: [
          {
            id: "size",
            label: "Size",
            values: autocompleteSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: autocompleteVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: autocompleteStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
        ],
        render: (selection) => (
          <Autocomplete
            defaultValue={selection.state === "filled" ? "ahmed" : undefined}
            options={peopleOptions}
            placeholder="Search people"
            size={selection.size as AutocompleteSize}
            state={selection.state as AutocompleteState}
            variant={selection.variant as AutocompleteVariant}
          />
        ),
      }}
      alternatives={autocompleteAlternatives}
    />
  )
}

function AutocompletePreview({
  direction,
  mode,
  open = false,
  size = "md",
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
      ? "العملاء"
      : "المالك"
    : mode === "multiple"
      ? "Clients"
      : "Owner"
  const helperText = isRtl
    ? mode === "multiple"
      ? "ابحث باسم العميل."
      : "ابحث بالاسم أو الفريق."
    : mode === "multiple"
      ? "Search by client name."
      : "Search by name, team, or keyword."
  const placeholder =
    mode === "multiple"
      ? isRtl
        ? "أضف عملاء"
        : "Add clients"
      : directionConfig.placeholder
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
      placeholder={placeholder}
      selectionMode={mode}
      size={size}
      state={state}
      variant={variant}
    />
  )
}

const autocompleteAlternatives: DocAlternative[] = [
  {
    id: "modes",
    title: "Modes",
    description:
      "Single-value autocomplete and multiple-value autocomplete using the same Input and Select menu anatomy, in both directions with the menu open.",
    code: modesCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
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
    ),
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "Default draws the tokenized input border and component shadow; soft drops the border for a filled surface only.",
    code: variantsCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {autocompleteVariants.map((variant) => (
          <AutocompletePreview
            key={variant.id}
            direction="ltr"
            mode="single"
            variant={variant.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Large and medium fields. The size also picks the tag size used for multiple selections: md for lg fields, xs for md fields.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {autocompleteSizes.map((size) => (
          <AutocompletePreview
            key={size.id}
            direction="ltr"
            mode="single"
            size={size.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "Default, filled, error, and disabled. Error swaps the border token and the helper text for the error message; disabled blocks the menu from opening.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {autocompleteStates.map((state) => (
          <AutocompletePreview
            key={state.id}
            direction="ltr"
            mode="single"
            state={state.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "state-matrix",
    title: "States and styles",
    description:
      "Default and soft fields across sizes and visual states, with menu rows supplied by the Select component.",
    code: stateMatrixCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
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
    ),
  },
  {
    id: "multiple",
    title: "Multiple selection",
    description:
      "Selected values render as Tags above the field, each with its own remove control; Backspace on an empty query removes the last one.",
    code: multipleCode,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          defaultValue={["tokens", "inputs"]}
          helperText="Selected values render with the Tag component. Backspace removes the last tag."
          label="Clients"
          options={projectOptions}
          placeholder="Add clients"
          selectionMode="multiple"
        />
      </div>
    ),
  },
  {
    id: "empty",
    title: "Filtering and empty state",
    description:
      "Filtering matches the label, the value, and any keywords on the option. When nothing matches, the menu renders the empty message as a live status.",
    code: emptyCode,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          defaultInputValue="Seif"
          emptyText="No teammates match that search"
          helperText='The empty state is announced with role="status".'
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the search icon, the tag row, and the selected check inside the menu without any per-locale overrides.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-4">
        <AutocompletePreview
          direction="rtl"
          mode="single"
          state="filled"
        />
        <AutocompletePreview direction="rtl" mode="multiple" />
      </div>
    ),
  },
]
