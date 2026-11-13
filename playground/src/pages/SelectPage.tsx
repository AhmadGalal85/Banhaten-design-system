import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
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
  selectItemTypes,
  selectSelectionTypes,
  selectSizes,
  selectStates,
  selectVariants,
  type SelectDirection,
  type SelectItemState,
  type SelectItemType,
  type SelectSelectionType,
  type SelectSize,
  type SelectState,
  type SelectVariant,
} from "./shared/specs"

const baseCode = `import { Select, SelectMenuItem } from "@/components/ui/select"

export function SelectBase() {
  return (
    <Select
      helperText="This is a hint text"
      label="Label"
      placeholder="Select User"
    >
      <SelectMenuItem itemType="avatar" label="Select user" addonText="Add on Text" />
      <SelectMenuItem itemType="company" label="Company" addonText="Add on Text" />
      <SelectMenuItem itemType="payment" label="Payment method" addonText="Add on Text" />
    </Select>
  )
}`

const variantsCode = `<div className="grid gap-4 md:grid-cols-2">
  <Select
    helperText="This is a hint text"
    label="Label"
    placeholder="Select User"
    variant="default"
  >
    {items}
  </Select>
  <Select
    helperText="This is a hint text"
    label="Label"
    placeholder="Select User"
    variant="soft"
  >
    {items}
  </Select>
</div>`

const sizesCode = `<div className="grid gap-4 md:grid-cols-2">
  <Select label="Label" placeholder="Select User" size="lg" value="Username">
    {items}
  </Select>
  <Select label="Label" placeholder="Select User" size="md" value="Username">
    {items}
  </Select>
</div>`

const statesCode = `<div className="grid gap-4 md:grid-cols-2">
  <Select label="Label" placeholder="Select User" state="default">{items}</Select>
  <Select label="Label" placeholder="Select User" state="filled" value="Username">
    {items}
  </Select>
  <Select
    errorMessage="Error message"
    label="Label"
    placeholder="Select User"
    state="error"
  >
    {items}
  </Select>
  <Select
    label="Label"
    placeholder="Select User"
    state="disabled"
    triggerProps={{ disabled: true }}
  >
    {items}
  </Select>
</div>`

const triggerMatrixCode = `{["default", "soft"].map((variant) => (
  <div key={variant}>
    {["lg", "md"].map((size) => (
      <div key={size} className="grid gap-3 md:grid-cols-2">
        {["default", "filled", "error", "disabled"].map((state) => (
          <Select
            key={state}
            dir="ltr"
            errorMessage="Error message"
            helperText="This is a hint text"
            label="Label"
            placeholder="Select User"
            size={size}
            state={state}
            triggerProps={{ disabled: state === "disabled" }}
            value={state === "filled" ? "Username" : undefined}
            variant={variant}
          >
            {items}
          </Select>
        ))}
      </div>
    ))}
  </div>
))}`

const itemTypesCode = `<SelectMenu className="w-full">
  <SelectMenuItem itemType="default" label="Select item" addonText="Add on Text" />
  <SelectMenuItem itemType="icon" label="Add item" addonText="Add on Text" />
  <SelectMenuItem itemType="avatar" label="Select user" addonText="Add on Text" />
  <SelectMenuItem itemType="company" label="Company" addonText="Add on Text" selected />
  <SelectMenuItem itemType="payment" label="Payment method" addonText="Add on Text" />
  <SelectMenuItem itemType="dot" label="Status" addonText="Add on Text" disabled />
</SelectMenu>`

const selectionTypesCode = `<SelectMenu className="w-full">
  <SelectMenuItem
    itemType="avatar"
    label="Select user"
    selected
    selectionType="default"
  />
  <SelectMenuItem itemType="avatar" label="Select user" selectionType="default" />
</SelectMenu>

<SelectMenu className="w-full">
  <SelectMenuItem
    itemType="avatar"
    label="Select user"
    selected
    selectionType="checkbox"
  />
  <SelectMenuItem itemType="avatar" label="Select user" selectionType="checkbox" />
</SelectMenu>`

const menuItemMatrixCode = `{["ltr", "rtl"].map((dir) => (
  <div key={dir} dir={dir}>
    {["default", "checkbox"].map((selectionType) => (
      <SelectMenu key={selectionType} className="w-full">
        {["default", "icon", "avatar", "company", "payment", "dot"].map(
          (itemType, index) => (
            <SelectMenuItem
              key={itemType}
              addonText="Add on Text"
              dir={dir}
              disabled={index === 6}
              itemType={itemType}
              label={labelFor(itemType, dir)}
              selected={index === 3}
              selectionType={selectionType}
            />
          )
        )}
      </SelectMenu>
    ))}
  </div>
))}`

const openMenuCode = `<SelectRoot data-state="filled" data-variant="default" dir="ltr">
  <SelectLabel htmlFor={selectId}>Label</SelectLabel>

  <div data-slot="select-control" className="relative w-full">
    <SelectTrigger
      aria-describedby={helperId}
      aria-expanded
      aria-haspopup="listbox"
      id={selectId}
      placeholder="Select User"
      size="lg"
      state="filled"
      value="Username"
      variant="default"
    />
    <SelectMenu className="absolute start-0 top-[calc(100%+var(--bh-select-menu-offset))] z-[var(--bh-z-popover)]">
      {items}
    </SelectMenu>
  </div>

  <SelectHelperText id={helperId} type="default">
    This is a hint text
  </SelectHelperText>
</SelectRoot>`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  <Select
    dir="rtl"
    helperText="نص توضيحي"
    label="ملصق"
    placeholder="اختر مستخدم"
    state="filled"
    value="اسم المستخدم"
  >
    <SelectMenuItem dir="rtl" itemType="avatar" label="مستخدم" addonText="إضافة نص" />
    <SelectMenuItem dir="rtl" itemType="company" label="شركة" addonText="إضافة نص" />
  </Select>

  <SelectMenu className="w-full">
    <SelectMenuItem dir="rtl" itemType="default" label="حدد" addonText="إضافة نص" />
    <SelectMenuItem dir="rtl" itemType="icon" label="إضافة" addonText="إضافة نص" />
    <SelectMenuItem
      dir="rtl"
      itemType="avatar"
      label="مستخدم"
      addonText="إضافة نص"
      selected
    />
    <SelectMenuItem dir="rtl" itemType="payment" label="دفع" addonText="إضافة نص" />
  </SelectMenu>
</div>`

const labelLessNamesCode = `function LabelLessFieldSelect() {
  const [field, setField] = React.useState("stock")
  const options = [
    { label: "Stock", value: "stock" },
    { label: "Price", value: "price" },
  ]
  const selected = options.find((option) => option.value === field) ?? options[0]

  return (
    <Select
      aria-label="Filter field"
      onValueChange={setField}
      selectValue={field}
      value={selected.label}
    >
      {options.map((option) => (
        <SelectMenuItem key={option.value} {...option} />
      ))}
    </Select>
  )
}`

export function SelectPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  void direction

  return (
    <ComponentDocPage
      componentId="select"
      title="Select"
      description="Select trigger styles, lg and md sizes, filled, error and disabled states, multi-select and tags triggers, the menu surface, check and checkbox selection, every menu-item media type, open-menu composition, and RTL layout."
      tokens={tokens}
      base={{
        children: (
          <Select
            helperText="This is a hint text"
            label="Label"
            placeholder="Select User"
          >
            <SelectMenuItem
              addonText="Add on Text"
              itemType="avatar"
              label="Select user"
            />
            <SelectMenuItem
              addonText="Add on Text"
              itemType="company"
              label="Company"
            />
            <SelectMenuItem
              addonText="Add on Text"
              itemType="payment"
              label="Payment method"
            />
          </Select>
        ),
        code: baseCode,
        description:
          "A default large select with a label, placeholder, and helper text. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Measured from the trigger button, the only inline root of the select. Optional leading and trailing icon slots are absent by default so the expand icon and value run can be read separately.",
        measureSelector: "[data-slot=select-trigger]",
        options: [
          {
            id: "size",
            label: "Size",
            values: selectSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: selectVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: selectStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
        ],
        render: (selection) => (
          <Select
            aria-label="Select preview"
            hasLeadingIcon={false}
            hasTrailingIcon={false}
            placeholder="Select User"
            size={selection.size as SelectSize}
            state={selection.state as SelectState}
            triggerProps={{ disabled: selection.state === "disabled" }}
            value={selection.state === "filled" ? "Username" : undefined}
            variant={selection.variant as SelectVariant}
          />
        ),
      }}
      alternatives={selectAlternatives}
    />
  )
}

function StableNameSelect({
  accessibleName,
  options,
  purpose,
}: {
  accessibleName: string
  options: Array<{ label: string; value: string }>
  purpose: string
}) {
  const [selectedValue, setSelectedValue] = React.useState(options[0].value)
  const selectedOption =
    options.find((option) => option.value === selectedValue) ?? options[0]

  return (
    <Select
      aria-label={accessibleName}
      className="[--bh-select-width:100%]"
      data-select-purpose={purpose}
      onValueChange={setSelectedValue}
      selectValue={selectedValue}
      value={selectedOption.label}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option.value}
          label={option.label}
          value={option.value}
        />
      ))}
    </Select>
  )
}

function SelectAccessibleNameFixture() {
  return (
    <div
      data-select-accessible-name-fixture
      className="grid w-full gap-3 md:grid-cols-2 xl:grid-cols-4"
    >
      <StableNameSelect
        accessibleName="Filter field"
        purpose="field"
        options={[
          { label: "Stock", value: "stock" },
          { label: "Price", value: "price" },
        ]}
      />
      <StableNameSelect
        accessibleName="Filter operator"
        purpose="operator"
        options={[
          { label: "Greater than or equal", value: "gte" },
          { label: "Less than", value: "lt" },
        ]}
      />
      <StableNameSelect
        accessibleName="Rows per page"
        purpose="rows"
        options={[
          { label: "50", value: "50" },
          { label: "100", value: "100" },
        ]}
      />
      <StableNameSelect
        accessibleName="Offset"
        purpose="offset"
        options={[
          { label: "0", value: "0" },
          { label: "50", value: "50" },
        ]}
      />
    </div>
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
  const label = direction === "rtl" ? "ملصق" : "Label"
  const helperText =
    direction === "rtl"
      ? "نص توضيحي"
      : "This is a hint text"
  const errorMessage =
    direction === "rtl" ? "رسالة خطأ" : "Error message"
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
      default: "حدد",
      icon: "إضافة",
      avatar: "مستخدم",
      company: "شركة",
      payment: "دفع",
      dot: "حالة",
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

const ltrDirectionConfig = getSelectDirectionConfig("ltr")

const multipleCode = `const users = [
  { label: "Ahmad Galal", value: "ahmad" },
  { label: "Sara Ali", value: "sara" },
  { label: "Omar Hassan", value: "omar" },
  { label: "Lina Saeed", value: "lina" },
]

export function SelectMultiple() {
  const [assignees, setAssignees] = React.useState(["ahmad", "sara"])

  return (
    <>
      {/* Multi-select: picked labels as one comma-separated line */}
      <Select
        defaultValues={["ahmad", "omar"]}
        helperText="This is a hint text"
        label="Reviewers"
        multiple
        placeholder="Select users"
      >
        {users.map((user) => (
          <SelectMenuItem key={user.value} label={user.label} value={user.value} />
        ))}
      </Select>

      {/* Tags: each value is an xs Tag with a remove button */}
      <Select
        label="Assignees"
        onValuesChange={setAssignees}
        placeholder="Select users"
        triggerType="tags"
        values={assignees}
      >
        {users.map((user) => (
          <SelectMenuItem key={user.value} label={user.label} value={user.value} />
        ))}
      </Select>
    </>
  )
}`

const multipleUsers = [
  { label: "Ahmad Galal", value: "ahmad" },
  { label: "Sara Ali", value: "sara" },
  { label: "Omar Hassan", value: "omar" },
  { label: "Lina Saeed", value: "lina" },
  { label: "Yousef Adel", value: "yousef" },
]

const multipleUsersRtl = [
  { label: "أحمد", value: "ahmad" },
  { label: "سارة", value: "sara" },
  { label: "عمر", value: "omar" },
  { label: "لينا", value: "lina" },
]

function MultipleSelectItems({
  dir,
  users = multipleUsers,
}: {
  dir?: "ltr" | "rtl"
  users?: Array<{ label: string; value: string }>
}) {
  return (
    <>
      {users.map((user) => (
        <SelectMenuItem
          key={user.value}
          dir={dir}
          itemType="avatar"
          label={user.label}
          value={user.value}
        />
      ))}
    </>
  )
}

function ControlledTagsSelect() {
  const [assignees, setAssignees] = React.useState(["ahmad", "sara"])

  return (
    <Select
      data-select-multiple-demo="tags"
      helperText={`${assignees.length} selected`}
      label="Assignees"
      onValuesChange={setAssignees}
      placeholder="Select users"
      triggerType="tags"
      values={assignees}
    >
      <MultipleSelectItems />
    </Select>
  )
}

function SelectMultipleShowcase() {
  return (
    <div className="grid w-full gap-6">
      <div className="grid w-full gap-4 md:grid-cols-2">
        <Select
          data-select-multiple-demo="multi-select"
          defaultValues={["ahmad", "sara", "omar"]}
          hasLeadingIcon
          helperText="This is a hint text"
          label="Reviewers"
          multiple
          placeholder="Select users"
        >
          <MultipleSelectItems />
        </Select>
        <ControlledTagsSelect />
      </div>

      {(["lg", "md"] as const).map((size) => (
        <div key={size} className="grid w-full gap-4 md:grid-cols-2">
          {(["multi-select", "tags"] as const).map((triggerType) => (
            <div key={triggerType} className="grid gap-4">
              <Select
                data-select-multiple-state="filled"
                defaultValues={["ahmad", "sara"]}
                helperText={`${size} / ${triggerType} / filled`}
                label="Label"
                placeholder="Select users"
                size={size}
                triggerType={triggerType}
              >
                <MultipleSelectItems />
              </Select>
              <Select
                defaultValues={["ahmad"]}
                errorMessage="Error message"
                label="Label"
                placeholder="Select users"
                size={size}
                state="error"
                triggerType={triggerType}
              >
                <MultipleSelectItems />
              </Select>
              <Select
                defaultValues={["ahmad"]}
                helperText={`${size} / ${triggerType} / disabled`}
                label="Label"
                placeholder="Select users"
                size={size}
                state="disabled"
                triggerType={triggerType}
              >
                <MultipleSelectItems />
              </Select>
            </div>
          ))}
        </div>
      ))}

      <div className="grid w-full gap-4 md:grid-cols-2">
        <Select
          defaultValues={["ahmad", "sara", "omar", "lina", "yousef"]}
          helperText="Tags wrap onto new lines inside the field"
          label="Wrapping tags"
          triggerType="tags"
        >
          <MultipleSelectItems />
        </Select>
        <Select
          defaultValues={["ahmad", "sara", "omar", "lina", "yousef"]}
          helperText="maxTags={2} folds the rest into +3"
          label="Capped tags"
          maxTags={2}
          triggerType="tags"
        >
          <MultipleSelectItems />
        </Select>
      </div>

      <div dir="rtl" className="grid w-full gap-4 md:grid-cols-2">
        <Select
          defaultValues={["ahmad", "sara"]}
          dir="rtl"
          helperText="نص توضيحي"
          label="ملصق"
          multiple
          placeholder="اختر مستخدمين"
        >
          <MultipleSelectItems dir="rtl" users={multipleUsersRtl} />
        </Select>
        <Select
          defaultValues={["ahmad", "sara"]}
          dir="rtl"
          helperText="نص توضيحي"
          label="ملصق"
          placeholder="اختر مستخدمين"
          tagRemoveLabel={(itemLabel) => `إزالة ${itemLabel}`}
          triggerType="tags"
        >
          <MultipleSelectItems dir="rtl" users={multipleUsersRtl} />
        </Select>
      </div>
    </div>
  )
}

const selectAlternatives: DocAlternative[] = [
  {
    id: "label-less-names",
    title: "Label-less accessible names",
    description:
      "Compact selects use stable purpose-based names on their triggers. Changing a selected value never changes the control name.",
    code: labelLessNamesCode,
    children: <SelectAccessibleNameFixture />,
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "Default draws the tokenized trigger border and component shadow; soft drops both for a filled surface only.",
    code: variantsCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {selectVariants.map((variant) => (
          <SelectPreview
            key={variant.id}
            direction="ltr"
            itemType="avatar"
            selectionType="default"
            size="lg"
            state="default"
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
      "Large and medium. Only the trigger's vertical padding changes; the icon slots, radius, and type scale stay identical.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {selectSizes.map((size) => (
          <SelectPreview
            key={size.id}
            direction="ltr"
            itemType="avatar"
            selectionType="default"
            size={size.id}
            state="filled"
            variant="default"
          />
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "Default, filled, error, and disabled. Error swaps the border token and helper text for the error message; disabled removes pointer events.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {selectStates.map((state) => (
          <SelectPreview
            key={state.id}
            direction="ltr"
            itemType="avatar"
            selectionType="default"
            size="lg"
            state={state.id}
            variant="default"
          />
        ))}
      </div>
    ),
  },
  {
    id: "trigger-matrix",
    title: "Trigger matrix",
    description:
      "Default and soft trigger styles across lg/md sizes and the supported visual states.",
    code: triggerMatrixCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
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
    ),
  },
  {
    id: "multiple",
    title: "Multi-select and tags",
    description:
      "The Figma Multi-select and Tags trigger types. multiple (or triggerType=\"multi-select\") lists the picked labels on one truncated line; triggerType=\"tags\" shows each value as an xs Tag with a remove button and wraps when they don't fit. The menu stays open while you pick, items show checkboxes, and the listbox is aria-multiselectable. Backspace on a tags field removes the last tag.",
    code: multipleCode,
    children: <SelectMultipleShowcase />,
  },
  {
    id: "item-types",
    title: "Menu item media types",
    description:
      "Every supported row media: plain text, icon, avatar, company mark, payment card, and status dot, plus the selected and disabled row treatments.",
    code: itemTypesCode,
    children: (
      <SelectMenu className="w-full max-w-[400px]">
        {selectItemTypes.map((itemType, index) => (
          <SelectMenuItem
            key={itemType.id}
            addonText={ltrDirectionConfig.itemAddon}
            dir="ltr"
            disabled={index === 5}
            itemType={itemType.id}
            label={getSelectItemLabel(itemType.id, ltrDirectionConfig)}
            selected={index === 3}
            selectionType="default"
          />
        ))}
      </SelectMenu>
    ),
  },
  {
    id: "selection-types",
    title: "Selection types",
    description:
      "Check at the inline-end for single selection, or a leading checkbox for multi-selection menus.",
    code: selectionTypesCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {selectSelectionTypes.map((selectionType) => (
          <div key={selectionType.id} className="grid min-w-0 gap-2">
            <p className="text-xs font-medium">{selectionType.label}</p>
            <SelectMenu className="w-full">
              <SelectMenuItem
                addonText={ltrDirectionConfig.itemAddon}
                dir="ltr"
                itemType="avatar"
                label="Select user"
                selected
                selectionType={selectionType.id}
              />
              <SelectMenuItem
                addonText={ltrDirectionConfig.itemAddon}
                dir="ltr"
                itemType="company"
                label="Company"
                selectionType={selectionType.id}
              />
              <SelectMenuItem
                addonText={ltrDirectionConfig.itemAddon}
                dir="ltr"
                disabled
                itemType="dot"
                label="Status"
                selectionType={selectionType.id}
              />
            </SelectMenu>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "menu-item-matrix",
    title: "Menu item use cases",
    description:
      "Every supported row type from the Figma menu-item matrix, shown with default check selection and checkbox selection in both directions.",
    code: menuItemMatrixCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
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
    ),
  },
  {
    id: "open-menu",
    title: "Open menu composition",
    description:
      "The unbundled parts: SelectRoot, SelectLabel, SelectTrigger, an inline SelectMenu anchored under the control, and SelectHelperText.",
    code: openMenuCode,
    children: (
      <div className="grid min-h-[380px] w-full items-start">
        <SelectPreview
          direction="ltr"
          itemType="avatar"
          openMenu
          selectionType="default"
          size="lg"
          state="filled"
          variant="default"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the trigger padding, the expand icon side, and the selected check, which moves to the inline-start edge.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-4">
        <SelectPreview
          direction="rtl"
          itemType="avatar"
          selectionType="default"
          size="lg"
          state="filled"
          variant="default"
        />
        <SelectMenu className="w-full">
          {selectItemTypes.slice(0, 4).map((itemType, index) => (
            <SelectMenuItem
              key={itemType.id}
              addonText={selectDirections[1].itemAddon}
              dir="rtl"
              itemType={itemType.id}
              label={getSelectItemLabel(itemType.id, selectDirections[1])}
              selected={index === 2}
              selectionType="default"
            />
          ))}
        </SelectMenu>
      </div>
    ),
  },
]
