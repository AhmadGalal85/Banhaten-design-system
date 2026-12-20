import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { castPortrait } from "../lib/portraits"
import { arabicAutocompleteMessages, Autocomplete } from "@/components/ui/autocomplete"
import { SelectItemAvatar } from "@/components/ui/select"
import {
  autocompleteDirections,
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

// Projects, each with its status.
const projectOptions = [
  { value: "tokens", label: "Website redesign", addonText: "In review", itemType: "dot" as const },
  { value: "inputs", label: "Clinic booking app", addonText: "Ready", itemType: "dot" as const },
  { value: "tables", label: "Banha bookshop site", addonText: "Planned", itemType: "dot" as const },
  { value: "forms", label: "Support chat", addonText: "Discovery", itemType: "dot" as const },
]

const rtlPeopleOptions = withPortraits([
  {
    value: "ahmed",
    label: "أحمد جلال",
    addonText: "نظام التصميم",
    keywords: ["نظام التصميم"],
    itemType: "avatar" as const,
  },
  {
    value: "nora",
    label: "ليلى منصور",
    addonText: "الموارد البشرية",
    keywords: ["الموارد البشرية"],
    itemType: "avatar" as const,
  },
  {
    value: "layla",
    label: "فريدة مصطفى",
    addonText: "الدعم",
    keywords: ["الدعم"],
    itemType: "avatar" as const,
  },
])

const rtlProjectOptions = [
  {
    value: "tokens",
    label: "إعادة تصميم الموقع",
    addonText: "قيد المراجعة",
    itemType: "dot" as const,
  },
  {
    value: "inputs",
    label: "تطبيق حجز العيادة",
    addonText: "جاهز",
    itemType: "dot" as const,
  },
  {
    value: "tables",
    label: "موقع مكتبة بنها",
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

const projectOptionsSource = `const projectOptions = [
  { value: "tokens", label: "Website redesign", addonText: "In review", itemType: "dot" },
  { value: "inputs", label: "Clinic booking app", addonText: "Ready", itemType: "dot" },
  { value: "tables", label: "Banha bookshop site", addonText: "Planned", itemType: "dot" },
  { value: "forms", label: "Support chat", addonText: "Discovery", itemType: "dot" },
]`

export function AutocompletePage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="autocomplete"
      title="Autocomplete"
      description="A text field that suggests matching options as people type."
      tokens={tokens}
      base={{
        children: direction === "rtl" ? (
          <AutocompletePreview direction="rtl" mode="single" />
        ) : (
          <Autocomplete
            helperText="Search by name, team, or keyword."
            label="Owner"
            options={peopleOptions}
            placeholder="Search people"
          />
        ),
        code: direction === "rtl"
          ? `import { arabicAutocompleteMessages, Autocomplete } from "@/components/ui/autocomplete"

<Autocomplete
  dir="rtl"
  label="المالك"
  placeholder="ابحث عن شخص"
  helperText="ابحث بالاسم أو الفريق."
  messages={arabicAutocompleteMessages}
  options={[
    { value: "ahmed", label: "أحمد جلال", addonText: "نظام التصميم", keywords: ["نظام التصميم"] },
    { value: "nora", label: "ليلى منصور", addonText: "الموارد البشرية", keywords: ["الموارد البشرية"] },
    { value: "layla", label: "فريدة مصطفى", addonText: "الدعم", keywords: ["الدعم"] },
  ]}
/>`
          : baseCode,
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

/** Used by the "States and styles" matrix. */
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
      ? "المشاريع"
      : "المالك"
    : mode === "multiple"
      ? "Projects"
      : "Owner"
  const helperText = isRtl
    ? mode === "multiple"
      ? "ابحث باسم المشروع."
      : "ابحث بالاسم أو الفريق."
    : mode === "multiple"
      ? "Search by project name."
      : "Search by name, team, or keyword."
  const placeholder =
    mode === "multiple"
      ? isRtl
        ? "أضف مشاريع"
        : "Add projects"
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
      messages={isRtl ? arabicAutocompleteMessages : undefined}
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [owner, setOwner] = React.useState<string | string[] | undefined>("nora")

  return (
    <div className="grid w-full max-w-[420px] gap-3">
      <Autocomplete
        label="Owner"
        onValueChange={(value) => setOwner(value)}
        options={peopleOptions}
        placeholder="Search people"
        value={owner}
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Owner: {owner || "none"}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const sizes = ["sm", "md", "lg"] as const

const autocompleteAlternatives: DocAlternative[] = [
  {
    id: "modes",
    title: "Selection modes",
    code: `<div className="grid w-full gap-5 xl:grid-cols-2">
  <div className="grid min-w-0 content-start gap-5">
    <Autocomplete
      defaultOpen
      defaultValue="ahmed"
      dir="ltr"
      helperText="Search by name, team, or keyword."
      label="Owner"
      options={peopleOptions}
      placeholder="Search people"
      selectionMode="single"
      state="filled"
    />
    <Autocomplete
      defaultOpen
      defaultValue={["tokens", "inputs"]}
      dir="ltr"
      helperText="Search by project name."
      label="Projects"
      options={projectOptions}
      placeholder="Add projects"
      selectionMode="multiple"
      state="filled"
    />
  </div>
  <div dir="rtl" lang="ar" className="grid min-w-0 content-start gap-5">
    <Autocomplete
      defaultOpen
      defaultValue="nora"
      dir="rtl"
      messages={arabicAutocompleteMessages}
      helperText="ابحث بالاسم أو الفريق."
      label="المالك"
      options={rtlPeopleOptions}
      placeholder="ابحث عن شخص"
      selectionMode="single"
      state="filled"
    />
    <Autocomplete
      defaultOpen
      defaultValue={["tokens", "inputs"]}
      dir="rtl"
      messages={arabicAutocompleteMessages}
      helperText="ابحث باسم المشروع."
      label="المشاريع"
      options={rtlProjectOptions}
      placeholder="أضف مشاريع"
      selectionMode="multiple"
      state="filled"
    />
  </div>
</div>`,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <div className="grid min-w-0 content-start gap-5">
          <Autocomplete
            defaultOpen
            defaultValue="ahmed"
            dir="ltr"
            helperText="Search by name, team, or keyword."
            label="Owner"
            options={peopleOptions}
            placeholder="Search people"
            selectionMode="single"
            state="filled"
          />
          <Autocomplete
            defaultOpen
            defaultValue={["tokens", "inputs"]}
            dir="ltr"
            helperText="Search by project name."
            label="Projects"
            options={projectOptions}
            placeholder="Add projects"
            selectionMode="multiple"
            state="filled"
          />
        </div>
        <div dir="rtl" lang="ar" className="grid min-w-0 content-start gap-5">
          <Autocomplete
            defaultOpen
            defaultValue="nora"
            dir="rtl"
            messages={arabicAutocompleteMessages}
            helperText="ابحث بالاسم أو الفريق."
            label="المالك"
            options={rtlPeopleOptions}
            placeholder="ابحث عن شخص"
            selectionMode="single"
            state="filled"
          />
          <Autocomplete
            defaultOpen
            defaultValue={["tokens", "inputs"]}
            dir="rtl"
            messages={arabicAutocompleteMessages}
            helperText="ابحث باسم المشروع."
            label="المشاريع"
            options={rtlProjectOptions}
            placeholder="أضف مشاريع"
            selectionMode="multiple"
            state="filled"
          />
        </div>
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    code: `<div className="grid w-full gap-4 md:grid-cols-2">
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
</div>`,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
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
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `const sizes = ["sm", "md", "lg"] as const

return (
  <div className="grid w-full max-w-[420px] gap-4">
    {sizes.map((size) => (
      <Autocomplete
        key={size}
        label={\`Owner (\${size})\`}
        options={peopleOptions}
        placeholder="Search people"
        size={size}
      />
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full max-w-[420px] gap-4">
        {sizes.map((size) => (
          <Autocomplete
            key={size}
            label={`Owner (${size})`}
            options={peopleOptions}
            placeholder="Search people"
            size={size}
          />
        ))}
      </div>
    ),
  },
  {
    id: "default-value",
    title: "Default value",
    code: `<div className="grid w-full max-w-[420px]">
  <Autocomplete
    defaultValue="ahmed"
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
  />
</div>`,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          defaultValue="ahmed"
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<div className="grid w-full max-w-[420px]">
  <Autocomplete
    disabled
    helperText="Only admins can change the owner."
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
  />
</div>`,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          disabled
          helperText="Only admins can change the owner."
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />
      </div>
    ),
  },
  {
    id: "invalid",
    title: "Invalid",
    code: `<div className="grid w-full max-w-[420px]">
  <Autocomplete
    errorMessage="Choose an owner for this project."
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
    state="error"
  />
</div>`,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          errorMessage="Choose an owner for this project."
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
          state="error"
        />
      </div>
    ),
  },
  {
    id: "required",
    title: "Required",
    code: `<div className="grid w-full max-w-[420px]">
  <Autocomplete
    isRequired
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
  />
</div>`,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          isRequired
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />
      </div>
    ),
  },
  {
    id: "multiple",
    title: "Multiple selection",
    code: `${projectOptionsSource}

<div className="grid w-full max-w-[420px]">
  <Autocomplete
    defaultValue={["tokens", "inputs"]}
    helperText="Press Backspace to remove the last project."
    label="Projects"
    options={projectOptions}
    placeholder="Add projects"
    selectionMode="multiple"
  />
</div>`,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          defaultValue={["tokens", "inputs"]}
          helperText="Press Backspace to remove the last project."
          label="Projects"
          options={projectOptions}
          placeholder="Add projects"
          selectionMode="multiple"
        />
      </div>
    ),
  },
  {
    id: "keywords",
    title: "Search by keyword",
    code: `const peopleOptions = [
  { value: "ahmed", label: "Ahmed Galal", addonText: "Design system", itemType: "avatar", keywords: ["tokens", "foundations"] },
  { value: "nora", label: "Laila Mansour", addonText: "People & HR", itemType: "avatar", keywords: ["leave", "payroll"] },
  { value: "layla", label: "Farida Mostafa", addonText: "Support", itemType: "avatar", keywords: ["tickets", "customers"] },
]

<div className="grid w-full max-w-[420px]">
  <Autocomplete
    defaultInputValue="payroll"
    helperText="Try payroll, tickets or tokens."
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
  />
</div>`,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          defaultInputValue="payroll"
          helperText="Try payroll, tickets or tokens."
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />
      </div>
    ),
  },
  {
    id: "empty",
    title: "Empty state",
    code: `<div className="grid w-full max-w-[420px]">
  <Autocomplete
    defaultInputValue="Seif"
    emptyText="No teammates match that search"
    helperText="Search by name or team."
    label="Owner"
    options={peopleOptions}
    placeholder="Search people"
  />
</div>`,
    children: (
      <div className="grid w-full max-w-[420px]">
        <Autocomplete
          defaultInputValue="Seif"
          emptyText="No teammates match that search"
          helperText="Search by name or team."
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [owner, setOwner] = React.useState<string | string[] | undefined>("nora")

return (
  <div className="grid w-full max-w-[420px] gap-3">
    <Autocomplete
      label="Owner"
      onValueChange={(value) => setOwner(value)}
      options={peopleOptions}
      placeholder="Search people"
      value={owner}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Owner: {owner || "none"}
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `import { arabicAutocompleteMessages, Autocomplete } from "@/components/ui/autocomplete"

<div dir="rtl" lang="ar" className="grid w-full max-w-[420px] gap-4">
  <Autocomplete
    defaultValue="nora"
    dir="rtl"
    messages={arabicAutocompleteMessages}
    helperText="ابحث بالاسم أو الفريق."
    label="المالك"
    options={rtlPeopleOptions}
    placeholder="ابحث عن شخص"
  />
  <Autocomplete
    defaultValue={["tokens", "inputs"]}
    dir="rtl"
    messages={arabicAutocompleteMessages}
    helperText="ابحث باسم المشروع."
    label="المشاريع"
    options={rtlProjectOptions}
    placeholder="أضف مشاريع"
    selectionMode="multiple"
  />
</div>`,
    children: (
      <div dir="rtl" lang="ar" className="grid w-full max-w-[420px] gap-4">
        <Autocomplete
          defaultValue="nora"
          dir="rtl"
          messages={arabicAutocompleteMessages}
          helperText="ابحث بالاسم أو الفريق."
          label="المالك"
          options={rtlPeopleOptions}
          placeholder="ابحث عن شخص"
        />
        <Autocomplete
          defaultValue={["tokens", "inputs"]}
          dir="rtl"
          messages={arabicAutocompleteMessages}
          helperText="ابحث باسم المشروع."
          label="المشاريع"
          options={rtlProjectOptions}
          placeholder="أضف مشاريع"
          selectionMode="multiple"
        />
      </div>
    ),
  },
  {
    id: "state-matrix",
    title: "States and styles",
    code: `{["default", "soft"].map((variant) => (
  <div key={variant}>
    {["sm", "md"].map((size) => (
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
))}`,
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
]
