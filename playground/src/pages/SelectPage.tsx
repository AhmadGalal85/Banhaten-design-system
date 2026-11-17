import * as React from "react"

import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  Select,
  SelectHelperText,
  SelectItemAvatar,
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

// Every menu here tells one billing story: who pays Atrib Labs' EGP 2,400
// Banhaten bill. Each row fits its media, as in the Figma Select menus:
// people beside their portraits, the studio beside its logo, a saved card
// beside the Mastercard mark, and cash that's ready beside a green dot.
type SelectRowCopy = { label: string; addon: string }

const selectCopy: Record<
  SelectDirection,
  {
    field: {
      error: string
      helper: string
      label: string
      placeholder: string
      value: string
    }
    rows: Record<SelectItemType, SelectRowCopy>
    teammate: SelectRowCopy
  }
> = {
  ltr: {
    field: {
      error: "Pick who pays.",
      helper: "EGP 2,400 due on Nov 30.",
      label: "Charge to",
      placeholder: "Select a payer",
      value: "Atrib Labs",
    },
    rows: {
      default: { label: "Project budget", addon: "EGP 18,000 left" },
      icon: { label: "Add a card", addon: "Debit or credit" },
      avatar: { label: "Ahmed Galal", addon: "Personal" },
      company: { label: "Atrib Labs", addon: "Company account" },
      payment: { label: "Card •••• 4242", addon: "Exp 03/28" },
      dot: { label: "Petty cash", addon: "EGP 1,150 left" },
    },
    teammate: { label: "Menna Hassan", addon: "Engineering" },
  },
  rtl: {
    field: {
      error: "اختر من يدفع.",
      helper: "2,400 ج.م مستحقة في 30 نوفمبر.",
      label: "الخصم من",
      placeholder: "اختر جهة الدفع",
      value: "أتريب لابس",
    },
    rows: {
      default: { label: "ميزانية المشروع", addon: "متبقٍ 18,000 ج.م" },
      icon: { label: "إضافة بطاقة", addon: "خصم أو ائتمان" },
      avatar: { label: "أحمد جلال", addon: "شخصي" },
      company: { label: "أتريب لابس", addon: "حساب الشركة" },
      payment: { label: "بطاقة •••• 4242", addon: "تنتهي 03/28" },
      dot: { label: "العهدة النقدية", addon: "متبقٍ 1,150 ج.م" },
    },
    teammate: { label: "منة حسن", addon: "الهندسة" },
  },
}

// An avatar row at the top of a menu is Ahmed and a lower one is Menna, so a
// menu never lists the same person twice.
function getSelectRow(
  itemType: SelectItemType,
  direction: SelectDirection,
  index = 0
) {
  const copy = selectCopy[direction]
  return itemType === "avatar" && index > 0 ? copy.teammate : copy.rows[itemType]
}

// Avatar rows show the person's own library portrait, the way Figma's Select items do.
function avatarMedia(
  itemType: SelectItemType,
  direction: SelectDirection = "ltr",
  index = 0
) {
  return itemType === "avatar" ? (
    <SelectItemAvatar
      src={castPortrait(getSelectRow(itemType, direction, index).label)}
    />
  ) : undefined
}

const baseCode = `import { Select, SelectItemAvatar, SelectMenuItem } from "@/components/ui/select"

export function SelectBase() {
  return (
    <Select
      helperText="EGP 2,400 due on Nov 30."
      label="Charge to"
      placeholder="Select a payer"
    >
      <SelectMenuItem
        itemType="avatar"
        label="Ahmed Galal"
        addonText="Personal"
        media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
      />
      <SelectMenuItem itemType="company" label="Atrib Labs" addonText="Company account" />
      <SelectMenuItem itemType="payment" label="Card •••• 4242" addonText="Exp 03/28" />
    </Select>
  )
}`

const variantsCode = `<div className="grid gap-4 md:grid-cols-2">
  <Select
    helperText="EGP 2,400 due on Nov 30."
    label="Charge to"
    placeholder="Select a payer"
    variant="default"
  >
    {items}
  </Select>
  <Select
    helperText="EGP 2,400 due on Nov 30."
    label="Charge to"
    placeholder="Select a payer"
    variant="soft"
  >
    {items}
  </Select>
</div>`

const sizesCode = `<div className="grid gap-4 md:grid-cols-2">
  <Select label="Charge to" placeholder="Select a payer" size="md" value="Atrib Labs">
    {items}
  </Select>
  <Select label="Charge to" placeholder="Select a payer" size="sm" value="Atrib Labs">
    {items}
  </Select>
</div>`

const statesCode = `<div className="grid gap-4 md:grid-cols-2">
  <Select label="Charge to" placeholder="Select a payer" state="default">{items}</Select>
  <Select label="Charge to" placeholder="Select a payer" state="filled" value="Atrib Labs">
    {items}
  </Select>
  <Select
    errorMessage="Pick who pays."
    label="Charge to"
    placeholder="Select a payer"
    state="error"
  >
    {items}
  </Select>
  <Select
    label="Charge to"
    placeholder="Select a payer"
    state="disabled"
    triggerProps={{ disabled: true }}
  >
    {items}
  </Select>
</div>`

const triggerMatrixCode = `{["default", "soft"].map((variant) => (
  <div key={variant}>
    {["md", "sm"].map((size) => (
      <div key={size} className="grid gap-3 md:grid-cols-2">
        {["default", "filled", "error", "disabled"].map((state) => (
          <Select
            key={state}
            dir="ltr"
            errorMessage="Pick who pays."
            helperText="EGP 2,400 due on Nov 30."
            label="Charge to"
            placeholder="Select a payer"
            size={size}
            state={state}
            triggerProps={{ disabled: state === "disabled" }}
            value={state === "filled" ? "Atrib Labs" : undefined}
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
  <SelectMenuItem itemType="default" label="Project budget" addonText="EGP 18,000 left" />
  <SelectMenuItem itemType="icon" label="Add a card" addonText="Debit or credit" />
  <SelectMenuItem
    itemType="avatar"
    label="Menna Hassan"
    addonText="Engineering"
    media={<SelectItemAvatar src={castPortrait("Menna Hassan")} />}
  />
  <SelectMenuItem itemType="company" label="Atrib Labs" addonText="Company account" selected />
  <SelectMenuItem itemType="payment" label="Card •••• 4242" addonText="Exp 03/28" />
  <SelectMenuItem itemType="dot" label="Petty cash" addonText="EGP 1,150 left" disabled />
</SelectMenu>`

const selectionTypesCode = `<SelectMenu className="w-full">
  <SelectMenuItem
    itemType="avatar"
    label="Ahmed Galal"
    addonText="Personal"
    media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
    selected
    selectionType="default"
  />
  <SelectMenuItem itemType="company" label="Atrib Labs" addonText="Company account" selectionType="default" />
  <SelectMenuItem disabled itemType="dot" label="Petty cash" addonText="EGP 1,150 left" selectionType="default" />
</SelectMenu>

<SelectMenu className="w-full">
  <SelectMenuItem
    itemType="avatar"
    label="Ahmed Galal"
    addonText="Personal"
    media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
    selected
    selectionType="checkbox"
  />
  <SelectMenuItem itemType="company" label="Atrib Labs" addonText="Company account" selectionType="checkbox" />
  <SelectMenuItem disabled itemType="dot" label="Petty cash" addonText="EGP 1,150 left" selectionType="checkbox" />
</SelectMenu>`

const menuItemMatrixCode = `{["ltr", "rtl"].map((dir) => (
  <div key={dir} dir={dir}>
    {["default", "checkbox"].map((selectionType) => (
      <SelectMenu key={selectionType} className="w-full">
        {["default", "icon", "avatar", "company", "payment", "dot"].map(
          (itemType, index) => (
            <SelectMenuItem
              key={itemType}
              addonText={addonFor(itemType, dir, index)}
              dir={dir}
              disabled={index === 6}
              itemType={itemType}
              label={labelFor(itemType, dir, index)}
              media={avatarFor(itemType, dir, index)}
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
  <SelectLabel htmlFor={selectId}>Charge to</SelectLabel>

  <div data-slot="select-control" className="relative w-full">
    <SelectTrigger
      aria-describedby={helperId}
      aria-expanded
      aria-haspopup="listbox"
      id={selectId}
      placeholder="Select a payer"
      size="md"
      state="filled"
      value="Atrib Labs"
      variant="default"
    />
    <SelectMenu className="absolute start-0 top-[calc(100%+var(--bh-select-menu-offset))] z-[var(--bh-z-popover)]">
      {items}
    </SelectMenu>
  </div>

  <SelectHelperText id={helperId} type="default">
    EGP 2,400 due on Nov 30.
  </SelectHelperText>
</SelectRoot>`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  <Select
    dir="rtl"
    helperText="2,400 ج.م مستحقة في 30 نوفمبر."
    label="الخصم من"
    placeholder="اختر جهة الدفع"
    state="filled"
    value="أتريب لابس"
  >
    <SelectMenuItem dir="rtl" itemType="avatar" label="أحمد جلال" addonText="شخصي" />
    <SelectMenuItem dir="rtl" itemType="company" label="أتريب لابس" addonText="حساب الشركة" />
  </Select>

  <SelectMenu className="w-full">
    <SelectMenuItem dir="rtl" itemType="default" label="ميزانية المشروع" addonText="متبقٍ 18,000 ج.م" />
    <SelectMenuItem dir="rtl" itemType="icon" label="إضافة بطاقة" addonText="خصم أو ائتمان" />
    <SelectMenuItem
      dir="rtl"
      itemType="avatar"
      label="منة حسن"
      addonText="الهندسة"
      selected
    />
    <SelectMenuItem dir="rtl" itemType="company" label="أتريب لابس" addonText="حساب الشركة" />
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
            helperText="EGP 2,400 due on Nov 30."
            label="Charge to"
            placeholder="Select a payer"
          >
            <SelectMenuItem
              addonText="Personal"
              itemType="avatar"
              label="Ahmed Galal"
              media={avatarMedia("avatar")}
            />
            <SelectMenuItem
              addonText="Company account"
              itemType="company"
              label="Atrib Labs"
            />
            <SelectMenuItem
              addonText="Exp 03/28"
              itemType="payment"
              label="Card •••• 4242"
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
            placeholder="Select a payer"
            size={selection.size as SelectSize}
            state={selection.state as SelectState}
            triggerProps={{ disabled: selection.state === "disabled" }}
            value={selection.state === "filled" ? "Atrib Labs" : undefined}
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
  const field = selectCopy[direction].field
  const isFilled = state === "filled"
  const selectId = React.useId()
  const helperId = `${selectId}-helper`
  const label = field.label
  const helperText = field.helper
  const errorMessage = field.error
  const helperContent = state === "error" ? errorMessage : helperText
  const menuItems = selectItemTypes.slice(0, 6).map((type, index) => (
    <SelectMenuItem
      key={`${direction}-${type.id}-${index}`}
      addonText={getSelectItemAddon(
        index === 0 ? itemType : type.id,
        directionConfig,
        index
      )}
      dir={direction}
      itemType={index === 0 ? itemType : type.id}
      label={getSelectItemLabel(
        index === 0 ? itemType : type.id,
        directionConfig,
        index
      )}
      media={avatarMedia(index === 0 ? itemType : type.id, direction, index)}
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
            placeholder={field.placeholder}
            size={size}
            state={state}
            value={isFilled ? field.value : undefined}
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
      placeholder={field.placeholder}
      size={size}
      state={state}
      triggerProps={{
        disabled: state === "disabled",
      }}
      value={isFilled ? field.value : undefined}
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
  directionConfig: (typeof selectDirections)[number],
  index = 0
) {
  return getSelectRow(itemType, directionConfig.id, index).label
}

function getSelectItemAddon(
  itemType: SelectItemType,
  directionConfig: (typeof selectDirections)[number],
  index = 0
) {
  return getSelectRow(itemType, directionConfig.id, index).addon
}

const ltrDirectionConfig = getSelectDirectionConfig("ltr")

const multipleCode = `const users = [
  { label: "Ahmed Galal", value: "ahmad" },
  { label: "Menna Hassan", value: "sara" },
  { label: "Naguib Fawzy", value: "omar" },
  { label: "Laila Mansour", value: "lina" },
]

export function SelectMultiple() {
  const [assignees, setAssignees] = React.useState(["ahmad", "sara"])

  return (
    <>
      {/* Multi-select: picked labels as one comma-separated line */}
      <Select
        defaultValues={["ahmad", "omar"]}
        helperText="Who reviews this design."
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
  { label: "Ahmed Galal", value: "ahmad" },
  { label: "Menna Hassan", value: "sara" },
  { label: "Naguib Fawzy", value: "omar" },
  { label: "Laila Mansour", value: "lina" },
  { label: "Seif Mahmoud", value: "yousef" },
]

const multipleUsersRtl = [
  { label: "أحمد", value: "ahmad" },
  { label: "منة", value: "sara" },
  { label: "نجيب", value: "omar" },
  { label: "ليلى", value: "lina" },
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
      {users.map((user, index) => (
        <SelectMenuItem
          key={user.value}
          dir={dir}
          itemType="avatar"
          label={user.label}
          media={<SelectItemAvatar src={castPortrait(user.label, index)} />}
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
          helperText="Who reviews this design."
          label="Reviewers"
          multiple
          placeholder="Select users"
        >
          <MultipleSelectItems />
        </Select>
        <ControlledTagsSelect />
      </div>

      {(["md", "sm"] as const).map((size) => (
        <div key={size} className="grid w-full gap-4 md:grid-cols-2">
          {(["multi-select", "tags"] as const).map((triggerType) => (
            <div key={triggerType} className="grid gap-4">
              <Select
                data-select-multiple-state="filled"
                defaultValues={["ahmad", "sara"]}
                helperText={`${size} / ${triggerType} / filled`}
                label="Reviewers"
                placeholder="Select users"
                size={size}
                triggerType={triggerType}
              >
                <MultipleSelectItems />
              </Select>
              <Select
                defaultValues={["ahmad"]}
                errorMessage="Pick a reviewer."
                label="Reviewers"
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
                label="Reviewers"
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
          helperText="من يراجع هذا التصميم."
          label="المراجعون"
          multiple
          placeholder="اختر مستخدمين"
        >
          <MultipleSelectItems dir="rtl" users={multipleUsersRtl} />
        </Select>
        <Select
          defaultValues={["ahmad", "sara"]}
          dir="rtl"
          helperText="من يراجع هذا التصميم."
          label="المراجعون"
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
            size="md"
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
            size="md"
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
            addonText={getSelectItemAddon(itemType.id, ltrDirectionConfig, index)}
            dir="ltr"
            disabled={index === 5}
            itemType={itemType.id}
            label={getSelectItemLabel(itemType.id, ltrDirectionConfig, index)}
            media={avatarMedia(itemType.id, "ltr", index)}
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
                addonText="Personal"
                dir="ltr"
                itemType="avatar"
                label="Ahmed Galal"
                media={avatarMedia("avatar")}
                selected
                selectionType={selectionType.id}
              />
              <SelectMenuItem
                addonText="Company account"
                dir="ltr"
                itemType="company"
                label="Atrib Labs"
                selectionType={selectionType.id}
              />
              <SelectMenuItem
                addonText="EGP 1,150 left"
                dir="ltr"
                disabled
                itemType="dot"
                label="Petty cash"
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
                        addonText={getSelectItemAddon(itemType.id, itemDirection, index)}
                        dir={itemDirection.id}
                        itemType={itemType.id}
                        label={getSelectItemLabel(itemType.id, itemDirection, index)}
                        media={avatarMedia(itemType.id, itemDirection.id, index)}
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
          size="md"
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
          size="md"
          state="filled"
          variant="default"
        />
        <SelectMenu className="w-full">
          {selectItemTypes.slice(0, 4).map((itemType, index) => (
            <SelectMenuItem
              key={itemType.id}
              addonText={getSelectItemAddon(itemType.id, selectDirections[1], index)}
              dir="rtl"
              itemType={itemType.id}
              label={getSelectItemLabel(itemType.id, selectDirections[1], index)}
              media={avatarMedia(itemType.id, "rtl", index)}
              selected={index === 2}
              selectionType="default"
            />
          ))}
        </SelectMenu>
      </div>
    ),
  },
]
