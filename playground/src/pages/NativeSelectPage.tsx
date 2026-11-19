import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  NativeSelect,
  type NativeSelectOption,
  type NativeSelectState,
} from "@/components/ui/native-select"

const departments: NativeSelectOption[] = [
  { label: "Design", value: "design" },
  { label: "Engineering", value: "engineering" },
  { label: "Operations", value: "operations" },
]

const arabicDepartments: NativeSelectOption[] = [
  { label: "التصميم", value: "design" },
  { label: "الهندسة", value: "engineering" },
  { label: "العمليات", value: "operations" },
]

const deliverySlots: NativeSelectOption[] = [
  { label: "Morning, 9:00 AM", value: "morning" },
  { label: "Afternoon, 1:00 PM", value: "afternoon" },
  { label: "Evening, 6:00 PM (full)", value: "evening", disabled: true },
]

const departmentsCode = `const departments = [
  { label: "Design", value: "design" },
  { label: "Engineering", value: "engineering" },
  { label: "Operations", value: "operations" },
]`

/** Prefixes an example's JSX with the options array it uses. */
const withDepartments = (jsx: string) => `${departmentsCode}

return (
${jsx}
)`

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

export function NativeSelectPage() {
  return (
    <ComponentDocPage
      componentId="native-select"
      title="Native Select"
      description="A dropdown that uses the browser's own select control."
      base={{
        children: (
          <NativeSelect
            defaultValue="design"
            label="Department"
            options={departments}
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
            options={departments}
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [department, setDepartment] = React.useState("engineering")

  return (
    <div className="grid gap-3">
      <NativeSelect
        label="Department"
        options={departments}
        value={department}
        onChange={(event) => setDepartment(event.target.value)}
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Selected: {department}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const nativeSelectAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    code: withDepartments(`  <div className="grid gap-5">
    <NativeSelect defaultValue="design" label="Small" options={departments} size="sm" />
    <NativeSelect defaultValue="design" label="Medium" options={departments} size="md" />
  </div>`),
    children: (
      <div className="grid gap-5">
        <NativeSelect defaultValue="design" label="Small" options={departments} size="sm" />
        <NativeSelect defaultValue="design" label="Medium" options={departments} size="md" />
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    code: withDepartments(`  <div className="grid gap-5">
    <NativeSelect defaultValue="design" label="Default" options={departments} variant="default" />
    <NativeSelect defaultValue="design" label="Soft" options={departments} variant="soft" />
  </div>`),
    children: (
      <div className="grid gap-5">
        <NativeSelect defaultValue="design" label="Default" options={departments} variant="default" />
        <NativeSelect defaultValue="design" label="Soft" options={departments} variant="soft" />
      </div>
    ),
  },
  {
    id: "helper-text",
    title: "With helper text",
    code: withDepartments(`  <NativeSelect
    defaultValue="design"
    helperText="The team you work with most."
    label="Department"
    options={departments}
  />`),
    children: (
      <NativeSelect
        defaultValue="design"
        helperText="The team you work with most."
        label="Department"
        options={departments}
      />
    ),
  },
  {
    id: "invalid",
    title: "Invalid",
    code: withDepartments(`  <NativeSelect
    defaultValue="operations"
    errorMessage="Operations has no open seats."
    label="Department"
    options={departments}
    state="error"
  />`),
    children: (
      <NativeSelect
        defaultValue="operations"
        errorMessage="Operations has no open seats."
        label="Department"
        options={departments}
        state="error"
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: withDepartments(`  <NativeSelect defaultValue="design" disabled label="Department" options={departments} />`),
    children: (
      <NativeSelect defaultValue="design" disabled label="Department" options={departments} />
    ),
  },
  {
    id: "required",
    title: "Required",
    code: withDepartments(`  <NativeSelect defaultValue="design" isRequired label="Department" options={departments} />`),
    children: (
      <NativeSelect defaultValue="design" isRequired label="Department" options={departments} />
    ),
  },
  {
    id: "optional",
    title: "Optional",
    code: withDepartments(`  <NativeSelect
    defaultValue="design"
    isOptional
    label="Second department"
    optionalText="(Optional)"
    options={departments}
  />`),
    children: (
      <NativeSelect
        defaultValue="design"
        isOptional
        label="Second department"
        optionalText="(Optional)"
        options={departments}
      />
    ),
  },
  {
    id: "disabled-options",
    title: "Disabled options",
    code: `const deliverySlots = [
  { label: "Morning, 9:00 AM", value: "morning" },
  { label: "Afternoon, 1:00 PM", value: "afternoon" },
  { label: "Evening, 6:00 PM (full)", value: "evening", disabled: true },
]

return (
  <NativeSelect defaultValue="morning" label="Delivery time" options={deliverySlots} />
)`,
    children: (
      <NativeSelect defaultValue="morning" label="Delivery time" options={deliverySlots} />
    ),
  },
  {
    id: "native-children",
    title: "Option groups",
    code: `<NativeSelect defaultValue="banha" label="City">
  <optgroup label="Delta">
    <option value="banha">Banha</option>
    <option value="tanta">Tanta</option>
  </optgroup>
  <optgroup label="Greater Cairo">
    <option value="cairo">Cairo</option>
    <option value="giza">Giza</option>
  </optgroup>
</NativeSelect>`,
    children: (
      <NativeSelect defaultValue="banha" label="City">
        <optgroup label="Delta">
          <option value="banha">Banha</option>
          <option value="tanta">Tanta</option>
        </optgroup>
        <optgroup label="Greater Cairo">
          <option value="cairo">Cairo</option>
          <option value="giza">Giza</option>
        </optgroup>
      </NativeSelect>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `${departmentsCode}

const [department, setDepartment] = React.useState("engineering")

return (
  <div className="grid gap-3">
    <NativeSelect
      label="Department"
      options={departments}
      value={department}
      onChange={(event) => setDepartment(event.target.value)}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Selected: {department}
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `const departments = [
  { label: "التصميم", value: "design" },
  { label: "الهندسة", value: "engineering" },
  { label: "العمليات", value: "operations" },
]

return (
  <div dir="rtl" className="grid gap-5">
    <NativeSelect
      defaultValue="design"
      dir="rtl"
      helperText="الفريق الذي تعمل معه أكثر."
      isRequired
      label="القسم"
      options={departments}
    />
    <NativeSelect
      defaultValue="operations"
      dir="rtl"
      errorMessage="لا توجد مقاعد شاغرة في العمليات."
      label="القسم"
      options={departments}
      state="error"
    />
  </div>
)`,
    children: (
      <div dir="rtl" className="grid gap-5">
        <NativeSelect
          defaultValue="design"
          dir="rtl"
          helperText="الفريق الذي تعمل معه أكثر."
          isRequired
          label="القسم"
          options={arabicDepartments}
        />
        <NativeSelect
          defaultValue="operations"
          dir="rtl"
          errorMessage="لا توجد مقاعد شاغرة في العمليات."
          label="القسم"
          options={arabicDepartments}
          state="error"
        />
      </div>
    ),
  },
]
