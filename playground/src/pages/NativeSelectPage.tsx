import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  NativeSelect,
  type NativeSelectOption,
  type NativeSelectState,
} from "@/components/ui/native-select"

const workspaceOptions: NativeSelectOption[] = [
  { label: "Design", value: "design" },
  { label: "Engineering", value: "engineering" },
  { label: "Operations", value: "operations" },
]

const arabicWorkspaceOptions: NativeSelectOption[] = [
  { label: "التصميم", value: "design" },
  { label: "الهندسة", value: "engineering" },
  { label: "العمليات", value: "operations" },
]

const baseCode = `import { NativeSelect } from "@/components/ui/native-select"

export function NativeSelectBase() {
  return (
    <NativeSelect
      defaultValue="design"
      label="Department"
      options={[
        { label: "Design", value: "design" },
        { label: "Engineering", value: "engineering" },
        { label: "Operations", value: "operations" },
      ]}
    />
  )
}`

const sizesCode = `<div className="grid gap-5">
  <NativeSelect
    defaultValue="design"
    label="Medium"
    options={workspaceOptions}
    size="sm"
  />
  <NativeSelect
    defaultValue="design"
    label="Large"
    options={workspaceOptions}
    size="md"
  />
</div>`

const variantsCode = `<div className="grid gap-5">
  <NativeSelect
    defaultValue="design"
    label="Default"
    options={workspaceOptions}
    variant="default"
  />
  <NativeSelect
    defaultValue="design"
    label="Soft"
    options={workspaceOptions}
    variant="soft"
  />
</div>`

const statesCode = `<div className="grid gap-5">
  <NativeSelect
    label="Default"
    options={workspaceOptions}
    state="default"
  />
  <NativeSelect
    defaultValue="engineering"
    label="Filled"
    options={workspaceOptions}
    state="filled"
  />
  <NativeSelect
    errorMessage="Pick a department."
    label="Error"
    options={workspaceOptions}
    state="error"
  />
  <NativeSelect
    defaultValue="design"
    disabled
    label="Disabled"
    options={workspaceOptions}
  />
</div>`

const helperCode = `<div className="grid gap-5">
  <NativeSelect
    defaultValue="design"
    helperText="Your team at Atrib Labs."
    label="Department"
    options={workspaceOptions}
  />
  <NativeSelect
    errorMessage="Operations has no open seats."
    defaultValue="operations"
    label="Department"
    options={workspaceOptions}
    state="error"
  />
</div>`

const labelOptionsCode = `<div className="grid gap-5">
  <NativeSelect
    defaultValue="design"
    isRequired
    label="Department"
    options={workspaceOptions}
  />
  <NativeSelect
    defaultValue="design"
    isOptional
    label="Second department"
    optionalText="(Optional)"
    options={workspaceOptions}
  />
</div>`

const childrenCode = `<NativeSelect defaultValue="banha" label="Region">
  <optgroup label="Qalyubia">
    <option value="banha">Banha</option>
    <option value="qalyub">Qalyub</option>
  </optgroup>
  <optgroup label="Cairo">
    <option value="nasr-city">Nasr City</option>
    <option value="maadi">Maadi</option>
  </optgroup>
  <option disabled value="other">
    Other (coming soon)
  </option>
</NativeSelect>`

const rtlCode = `<div dir="rtl" className="grid gap-5">
  <NativeSelect
    defaultValue="design"
    dir="rtl"
    helperText="فريقك بأتريب لابس."
    isRequired
    label="القسم"
    options={arabicWorkspaceOptions}
  />
  <NativeSelect
    defaultValue="operations"
    dir="rtl"
    errorMessage="لا توجد مقاعد شاغرة في العمليات."
    label="القسم"
    options={arabicWorkspaceOptions}
    state="error"
  />
</div>`

export function NativeSelectPage() {
  return (
    <ComponentDocPage
      componentId="native-select"
      title="Native Select"
      description="Tokenized native select field for platform forms and mobile fallback: both sizes, default and soft variants, validation states, helper and error text, required and optional labels, native option groups, and RTL layout."
      base={{
        children: (
          <NativeSelect
            defaultValue="design"
            label="Department"
            options={workspaceOptions}
          />
        ),
        code: baseCode,
        description:
          "A large default-variant field with a label and no other options applied. Every alternative below adds one axis of variation to it.",
      }}
      anatomy={{
        measureSelector: "[data-slot=native-select-control]",
        options: [
          {
            id: "size",
            label: "Size",
            values: [
              { id: "sm", label: "sm" },
              { id: "md", label: "md" },
            ],
          },
          {
            id: "variant",
            label: "Variant",
            values: [
              { id: "default", label: "default" },
              { id: "soft", label: "soft" },
            ],
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "filled", label: "filled" },
              { id: "error", label: "error" },
              { id: "disabled", label: "disabled" },
            ],
          },
        ],
        render: (selection) => (
          <NativeSelect
            aria-label="Department"
            defaultValue="design"
            options={workspaceOptions}
            size={selection.size as "sm" | "md"}
            state={selection.state as NativeSelectState}
            variant={selection.variant as "default" | "soft"}
          />
        ),
      }}
      alternatives={nativeSelectAlternatives}
    />
  )
}

const nativeSelectAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Medium and large. Only the minimum control height changes; radius, inline padding, and chevron placement stay identical.",
    code: sizesCode,
    children: (
      <div className="grid gap-5">
        <NativeSelect
          defaultValue="design"
          label="Medium"
          options={workspaceOptions}
          size="sm"
        />
        <NativeSelect
          defaultValue="design"
          label="Large"
          options={workspaceOptions}
          size="md"
        />
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "Default draws a bordered raised surface; soft drops the border and shadow for dense forms on a raised background.",
    code: variantsCode,
    children: (
      <div className="grid gap-5">
        <NativeSelect
          defaultValue="design"
          label="Default"
          options={workspaceOptions}
          variant="default"
        />
        <NativeSelect
          defaultValue="design"
          label="Soft"
          options={workspaceOptions}
          variant="soft"
        />
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "Default, filled, error, and disabled. Error swaps the border token and sets `aria-invalid`; `disabled` wins over any explicit state.",
    code: statesCode,
    children: (
      <div className="grid gap-5">
        <NativeSelect label="Default" options={workspaceOptions} state="default" />
        <NativeSelect
          defaultValue="engineering"
          label="Filled"
          options={workspaceOptions}
          state="filled"
        />
        <NativeSelect
          errorMessage="Pick a department."
          label="Error"
          options={workspaceOptions}
          state="error"
        />
        <NativeSelect
          defaultValue="design"
          disabled
          label="Disabled"
          options={workspaceOptions}
        />
      </div>
    ),
  },
  {
    id: "helper-text",
    title: "Helper and error text",
    description:
      "Helper copy is wired through `aria-describedby`; in the error state the same slot renders `errorMessage` in the danger tone.",
    code: helperCode,
    children: (
      <div className="grid gap-5">
        <NativeSelect
          defaultValue="design"
          helperText="Your team at Atrib Labs."
          label="Department"
          options={workspaceOptions}
        />
        <NativeSelect
          defaultValue="operations"
          errorMessage="Operations has no open seats."
          label="Department"
          options={workspaceOptions}
          state="error"
        />
      </div>
    ),
  },
  {
    id: "label-options",
    title: "Required and optional labels",
    description:
      "`isRequired` renders the label asterisk and `optionalText` renders the optional hint, both through the shared Label primitive.",
    code: labelOptionsCode,
    children: (
      <div className="grid gap-5">
        <NativeSelect
          defaultValue="design"
          isRequired
          label="Department"
          options={workspaceOptions}
        />
        <NativeSelect
          defaultValue="design"
          isOptional
          label="Second department"
          optionalText="(Optional)"
          options={workspaceOptions}
        />
      </div>
    ),
  },
  {
    id: "native-children",
    title: "Native option groups",
    description:
      "Passing `<optgroup>` and `<option>` children instead of the `options` array keeps grouping and per-option disabling native.",
    code: childrenCode,
    children: (
      <NativeSelect defaultValue="banha" label="Region">
        <optgroup label="Qalyubia">
          <option value="banha">Banha</option>
          <option value="qalyub">Qalyub</option>
        </optgroup>
        <optgroup label="Cairo">
          <option value="nasr-city">Nasr City</option>
          <option value="maadi">Maadi</option>
        </optgroup>
        <option disabled value="other">
          Other (coming soon)
        </option>
      </NativeSelect>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic labels, options, and helper copy mirror the chevron to the inline start and the text padding to the inline end.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid gap-5">
        <NativeSelect
          defaultValue="design"
          dir="rtl"
          helperText="فريقك بأتريب لابس."
          isRequired
          label="القسم"
          options={arabicWorkspaceOptions}
        />
        <NativeSelect
          defaultValue="operations"
          dir="rtl"
          errorMessage="لا توجد مقاعد شاغرة في العمليات."
          label="القسم"
          options={arabicWorkspaceOptions}
          state="error"
        />
      </div>
    ),
  },
]
