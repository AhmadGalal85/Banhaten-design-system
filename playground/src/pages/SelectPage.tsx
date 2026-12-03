import * as React from "react"
import {
  AccountBalanceWallet as AccountBalanceWalletIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
      value: "أتريب لابز",
    },
    rows: {
      default: { label: "ميزانية المشروع", addon: "متبقٍ 18,000 ج.م" },
      icon: { label: "إضافة بطاقة", addon: "خصم أو ائتمان" },
      avatar: { label: "أحمد جلال", addon: "شخصي" },
      company: { label: "أتريب لابز", addon: "حساب الشركة" },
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

/** Indents every line of a code fragment so it nests inside a parent snippet. */
function indent(code: string, spaces: number) {
  const pad = " ".repeat(spaces)
  return code
    .split("\n")
    .map((line) => (line ? pad + line : line))
    .join("\n")
}

/* ------------------------------------------------------------------ */
/* The payer menu most examples share                                  */
/* ------------------------------------------------------------------ */

const payerItemsCode = `<SelectMenuItem
  addonText="Personal"
  itemType="avatar"
  label="Ahmed Galal"
  media={<SelectItemAvatar src="/avatars/avatar-01.jpg" />}
/>
<SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" />
<SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />`

const payerItems = (
  <>
    <SelectMenuItem
      addonText="Personal"
      itemType="avatar"
      label="Ahmed Galal"
      media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
    />
    <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" />
    <SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />
  </>
)

/** A payer Select snippet with the shared items, for examples that vary one prop. */
function payerSelectCode(props: string, spaces = 0) {
  return indent(
    `<Select
${indent(props, 2)}
>
${indent(payerItemsCode, 2)}
</Select>`,
    spaces
  )
}

const baseCode = `import { Select, SelectItemAvatar, SelectMenuItem } from "@/components/ui/select"

export function SelectBase() {
  return (
${payerSelectCode(
  `helperText="EGP 2,400 due on Nov 30."
label="Charge to"
placeholder="Select a payer"`,
  4
)}
  )
}`

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [payer, setPayer] = React.useState("Atrib Labs")

  return (
    <div className="grid gap-3">
      <Select
        label="Charge to"
        onValueChange={setPayer}
        placeholder="Select a payer"
        selectValue={payer}
      >
        {payerItems}
      </Select>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        EGP 2,400 goes to {payer}.
      </p>
    </div>
  )
}

const rowsPerPageOptions = ["10", "25", "50"]

function WithoutLabelExample() {
  const [rows, setRows] = React.useState("25")

  return (
    <Select aria-label="Rows per page" onValueChange={setRows} selectValue={rows} value={rows}>
      {rowsPerPageOptions.map((option) => (
        <SelectMenuItem key={option} label={option} />
      ))}
    </Select>
  )
}

const reviewers = [
  { label: "Ahmed Galal", value: "ahmed" },
  { label: "Menna Hassan", value: "menna" },
  { label: "Naguib Fawzy", value: "naguib" },
  { label: "Laila Mansour", value: "laila" },
  { label: "Seif Mahmoud", value: "seif" },
]

const reviewersCode = `const reviewers = [
  { label: "Ahmed Galal", value: "ahmed", src: "/avatars/avatar-01.jpg" },
  { label: "Menna Hassan", value: "menna", src: "/avatars/avatar-02.jpg" },
  { label: "Naguib Fawzy", value: "naguib", src: "/avatars/avatar-07.jpg" },
  { label: "Laila Mansour", value: "laila", src: "/avatars/avatar-04.jpg" },
  { label: "Seif Mahmoud", value: "seif", src: "/avatars/avatar-09.jpg" },
]`

const reviewerItemsCode = `{reviewers.map((reviewer) => (
  <SelectMenuItem
    key={reviewer.value}
    itemType="avatar"
    label={reviewer.label}
    media={<SelectItemAvatar src={reviewer.src} />}
    value={reviewer.value}
  />
))}`

const reviewerItems = reviewers.map((reviewer) => (
  <SelectMenuItem
    key={reviewer.value}
    itemType="avatar"
    label={reviewer.label}
    media={<SelectItemAvatar src={castPortrait(reviewer.label)} />}
    value={reviewer.value}
  />
))

function TagsExample() {
  const [assignees, setAssignees] = React.useState(["ahmed", "menna"])

  return (
    <Select
      helperText={`${assignees.length} selected`}
      label="Assignees"
      onValuesChange={setAssignees}
      placeholder="Select people"
      triggerType="tags"
      values={assignees}
    >
      {reviewerItems}
    </Select>
  )
}

function OpenMenuExample() {
  const selectId = React.useId()
  const helperId = `${selectId}-helper`

  return (
    <div className="grid min-h-[380px] w-full items-start">
      <SelectRoot data-state="filled" data-variant="default">
        <SelectLabel htmlFor={selectId}>Charge to</SelectLabel>
        <div data-slot="select-control" className="relative w-full">
          <SelectTrigger
            aria-describedby={helperId}
            aria-expanded
            aria-haspopup="listbox"
            id={selectId}
            placeholder="Select a payer"
            state="filled"
            value="Atrib Labs"
          />
          <SelectMenu className="absolute start-0 top-[calc(100%+var(--bh-select-menu-offset))] z-[var(--bh-z-popover)]">
            <SelectMenuItem
              addonText="Personal"
              itemType="avatar"
              label="Ahmed Galal"
              media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
            />
            <SelectMenuItem
              addonText="Company account"
              itemType="company"
              label="Atrib Labs"
              selected
            />
            <SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />
          </SelectMenu>
        </div>
        <SelectHelperText id={helperId}>EGP 2,400 due on Nov 30.</SelectHelperText>
      </SelectRoot>
    </div>
  )
}

const rtlReviewers = [
  { label: "أحمد جلال", value: "ahmed" },
  { label: "منة حسن", value: "menna" },
  { label: "نجيب فوزي", value: "naguib" },
]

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
      description="A dropdown for picking one or more options from a list."
      tokens={tokens}
      base={{
        children: (
          <Select
            helperText="EGP 2,400 due on Nov 30."
            label="Charge to"
            placeholder="Select a payer"
          >
            {payerItems}
          </Select>
        ),
        code: baseCode,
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

/* ------------------------------------------------------------------ */
/* Matrix helpers                                                      */
/* ------------------------------------------------------------------ */

function SelectPreview({
  direction,
  itemType,
  selectionType,
  size,
  state,
  variant,
}: {
  direction: SelectDirection
  itemType: SelectItemType
  selectionType: SelectSelectionType
  size: SelectSize
  state: SelectState
  variant: SelectVariant
}) {
  const directionConfig = getSelectDirectionConfig(direction)
  const field = selectCopy[direction].field
  const isFilled = state === "filled"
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
    />
  ))

  return (
    <Select
      data-variant={variant}
      dir={direction}
      errorMessage={field.error}
      helperText={field.helper}
      label={field.label}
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

const triggerMatrixCode = `{["default", "soft"].map((variant) => (
  <div key={variant}>
    {["sm", "md"].map((size) => (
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

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const selectAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Variants",
    code: `<div className="grid w-full gap-4 md:grid-cols-2">
${payerSelectCode(
  `label="Charge to"
placeholder="Select a payer"
variant="default"`,
  2
)}
${payerSelectCode(
  `label="Charge to"
placeholder="Select a payer"
variant="soft"`,
  2
)}
</div>`,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        <Select label="Charge to" placeholder="Select a payer" variant="default">
          {payerItems}
        </Select>
        <Select label="Charge to" placeholder="Select a payer" variant="soft">
          {payerItems}
        </Select>
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full gap-4">
${(["sm", "md", "lg"] as const)
  .map((size) =>
    payerSelectCode(
      `label="Charge to"
size="${size}"
value="Atrib Labs"`,
      2
    )
  )
  .join("\n")}
</div>`,
    children: (
      <div className="grid w-full gap-4">
        {(["sm", "md", "lg"] as const).map((size) => (
          <Select key={size} label="Charge to" size={size} value="Atrib Labs">
            {payerItems}
          </Select>
        ))}
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [payer, setPayer] = React.useState("Atrib Labs")

return (
  <div className="grid gap-3">
${payerSelectCode(
  `label="Charge to"
onValueChange={setPayer}
placeholder="Select a payer"
selectValue={payer}`,
  4
)}
    <p className="text-sm text-[var(--bh-content-subtle)]">
      EGP 2,400 goes to {payer}.
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "states",
    title: "Invalid",
    code: payerSelectCode(`errorMessage="Pick who pays."
label="Charge to"
placeholder="Select a payer"
state="error"`),
    children: (
      <Select
        errorMessage="Pick who pays."
        label="Charge to"
        placeholder="Select a payer"
        state="error"
      >
        {payerItems}
      </Select>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: payerSelectCode(`label="Charge to"
state="disabled"
value="Atrib Labs"`),
    children: (
      <Select label="Charge to" state="disabled" value="Atrib Labs">
        {payerItems}
      </Select>
    ),
  },
  {
    id: "required",
    title: "Required",
    code: payerSelectCode(`isRequired
label="Charge to"
placeholder="Select a payer"`),
    children: (
      <Select isRequired label="Charge to" placeholder="Select a payer">
        {payerItems}
      </Select>
    ),
  },
  {
    id: "optional",
    title: "Optional",
    code: payerSelectCode(`isOptional
label="Charge to"
placeholder="Select a payer"`),
    children: (
      <Select isOptional label="Charge to" placeholder="Select a payer">
        {payerItems}
      </Select>
    ),
  },
  {
    id: "leading-icon",
    title: "With icon",
    code: payerSelectCode(`label="Charge to"
leadingIcon={<AccountBalanceWalletIcon />}
placeholder="Select a payer"`),
    children: (
      <Select label="Charge to" leadingIcon={<AccountBalanceWalletIcon />} placeholder="Select a payer">
        {payerItems}
      </Select>
    ),
  },
  {
    id: "label-less-names",
    title: "Without a visible label",
    code: `const [rows, setRows] = React.useState("25")

return (
  <Select aria-label="Rows per page" onValueChange={setRows} selectValue={rows} value={rows}>
    {["10", "25", "50"].map((option) => (
      <SelectMenuItem key={option} label={option} />
    ))}
  </Select>
)`,
    children: <WithoutLabelExample />,
  },
  {
    id: "multiple",
    title: "Multiple",
    code: `${reviewersCode}

<Select
  defaultValues={["ahmed", "naguib"]}
  helperText="Who reviews this design."
  label="Reviewers"
  multiple
  placeholder="Select people"
>
${indent(reviewerItemsCode, 2)}
</Select>`,
    children: (
      <Select
        defaultValues={["ahmed", "naguib"]}
        helperText="Who reviews this design."
        label="Reviewers"
        multiple
        placeholder="Select people"
      >
        {reviewerItems}
      </Select>
    ),
  },
  {
    id: "tags",
    title: "Tags",
    code: `${reviewersCode}

const [assignees, setAssignees] = React.useState(["ahmed", "menna"])

return (
  <Select
    helperText={\`\${assignees.length} selected\`}
    label="Assignees"
    onValuesChange={setAssignees}
    placeholder="Select people"
    triggerType="tags"
    values={assignees}
  >
${indent(reviewerItemsCode, 4)}
  </Select>
)`,
    children: <TagsExample />,
  },
  {
    id: "max-tags",
    title: "Max tags",
    code: `${reviewersCode}

<Select
  defaultValues={["ahmed", "menna", "naguib", "laila", "seif"]}
  label="Assignees"
  maxTags={2}
  triggerType="tags"
>
${indent(reviewerItemsCode, 2)}
</Select>`,
    children: (
      <Select
        defaultValues={["ahmed", "menna", "naguib", "laila", "seif"]}
        label="Assignees"
        maxTags={2}
        triggerType="tags"
      >
        {reviewerItems}
      </Select>
    ),
  },
  {
    id: "item-types",
    title: "Item media",
    code: `<SelectMenu className="w-full max-w-[400px]">
  <SelectMenuItem addonText="EGP 18,000 left" itemType="default" label="Project budget" />
  <SelectMenuItem addonText="Debit or credit" itemType="icon" label="Add a card" />
  <SelectMenuItem
    addonText="Personal"
    itemType="avatar"
    label="Ahmed Galal"
    media={<SelectItemAvatar src="/avatars/avatar-01.jpg" />}
  />
  <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" />
  <SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />
  <SelectMenuItem addonText="EGP 1,150 left" itemType="dot" label="Petty cash" />
</SelectMenu>`,
    children: (
      <SelectMenu className="w-full max-w-[400px]">
        <SelectMenuItem addonText="EGP 18,000 left" itemType="default" label="Project budget" />
        <SelectMenuItem addonText="Debit or credit" itemType="icon" label="Add a card" />
        <SelectMenuItem
          addonText="Personal"
          itemType="avatar"
          label="Ahmed Galal"
          media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
        />
        <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" />
        <SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />
        <SelectMenuItem addonText="EGP 1,150 left" itemType="dot" label="Petty cash" />
      </SelectMenu>
    ),
  },
  {
    id: "selection-types",
    title: "Selection types",
    code: `<div className="grid w-full gap-4 md:grid-cols-2">
  <SelectMenu className="w-full">
    <SelectMenuItem
      addonText="Personal"
      itemType="avatar"
      label="Ahmed Galal"
      media={<SelectItemAvatar src="/avatars/avatar-01.jpg" />}
      selected
      selectionType="default"
    />
    <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" selectionType="default" />
  </SelectMenu>
  <SelectMenu className="w-full">
    <SelectMenuItem
      addonText="Personal"
      itemType="avatar"
      label="Ahmed Galal"
      media={<SelectItemAvatar src="/avatars/avatar-01.jpg" />}
      selected
      selectionType="checkbox"
    />
    <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" selectionType="checkbox" />
  </SelectMenu>
</div>`,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        <SelectMenu className="w-full">
          <SelectMenuItem
            addonText="Personal"
            itemType="avatar"
            label="Ahmed Galal"
            media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
            selected
            selectionType="default"
          />
          <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" selectionType="default" />
        </SelectMenu>
        <SelectMenu className="w-full">
          <SelectMenuItem
            addonText="Personal"
            itemType="avatar"
            label="Ahmed Galal"
            media={<SelectItemAvatar src={castPortrait("Ahmed Galal")} />}
            selected
            selectionType="checkbox"
          />
          <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" selectionType="checkbox" />
        </SelectMenu>
      </div>
    ),
  },
  {
    id: "disabled-items",
    title: "Disabled items",
    code: `<SelectMenu className="w-full max-w-[400px]">
  <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" />
  <SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />
  <SelectMenuItem addonText="EGP 1,150 left" disabled itemType="dot" label="Petty cash" />
</SelectMenu>`,
    children: (
      <SelectMenu className="w-full max-w-[400px]">
        <SelectMenuItem addonText="Company account" itemType="company" label="Atrib Labs" />
        <SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />
        <SelectMenuItem addonText="EGP 1,150 left" disabled itemType="dot" label="Petty cash" />
      </SelectMenu>
    ),
  },
  {
    id: "open-menu",
    title: "Composition",
    code: `const selectId = React.useId()
const helperId = \`\${selectId}-helper\`

return (
  <div className="grid min-h-[380px] w-full items-start">
    <SelectRoot data-state="filled" data-variant="default">
      <SelectLabel htmlFor={selectId}>Charge to</SelectLabel>
      <div data-slot="select-control" className="relative w-full">
        <SelectTrigger
          aria-describedby={helperId}
          aria-expanded
          aria-haspopup="listbox"
          id={selectId}
          placeholder="Select a payer"
          state="filled"
          value="Atrib Labs"
        />
        <SelectMenu className="absolute start-0 top-[calc(100%+var(--bh-select-menu-offset))] z-[var(--bh-z-popover)]">
          <SelectMenuItem
            addonText="Personal"
            itemType="avatar"
            label="Ahmed Galal"
            media={<SelectItemAvatar src="/avatars/avatar-01.jpg" />}
          />
          <SelectMenuItem
            addonText="Company account"
            itemType="company"
            label="Atrib Labs"
            selected
          />
          <SelectMenuItem addonText="Exp 03/28" itemType="payment" label="Card •••• 4242" />
        </SelectMenu>
      </div>
      <SelectHelperText id={helperId}>EGP 2,400 due on Nov 30.</SelectHelperText>
    </SelectRoot>
  </div>
)`,
    children: <OpenMenuExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full gap-4">
  <Select
    dir="rtl"
    helperText="2,400 ج.م مستحقة في 30 نوفمبر."
    label="الخصم من"
    placeholder="اختر جهة الدفع"
    value="أتريب لابز"
  >
    <SelectMenuItem
      addonText="شخصي"
      dir="rtl"
      itemType="avatar"
      label="أحمد جلال"
      media={<SelectItemAvatar src="/avatars/avatar-01.jpg" />}
    />
    <SelectMenuItem addonText="حساب الشركة" dir="rtl" itemType="company" label="أتريب لابز" />
    <SelectMenuItem addonText="تنتهي 03/28" dir="rtl" itemType="payment" label="بطاقة •••• 4242" />
  </Select>
  <Select
    defaultValues={["ahmed", "menna"]}
    dir="rtl"
    label="المراجعون"
    placeholder="اختر أشخاصًا"
    tagRemoveLabel={(itemLabel) => \`إزالة \${itemLabel}\`}
    triggerType="tags"
  >
    {[
      { label: "أحمد جلال", value: "ahmed", src: "/avatars/avatar-01.jpg" },
      { label: "منة حسن", value: "menna", src: "/avatars/avatar-02.jpg" },
      { label: "نجيب فوزي", value: "naguib", src: "/avatars/avatar-07.jpg" },
    ].map((reviewer) => (
      <SelectMenuItem
        key={reviewer.value}
        dir="rtl"
        itemType="avatar"
        label={reviewer.label}
        media={<SelectItemAvatar src={reviewer.src} />}
        value={reviewer.value}
      />
    ))}
  </Select>
</div>`,
    children: (
      <div dir="rtl" className="grid w-full gap-4">
        <Select
          dir="rtl"
          helperText="2,400 ج.م مستحقة في 30 نوفمبر."
          label="الخصم من"
          placeholder="اختر جهة الدفع"
          value="أتريب لابز"
        >
          <SelectMenuItem
            addonText="شخصي"
            dir="rtl"
            itemType="avatar"
            label="أحمد جلال"
            media={<SelectItemAvatar src={castPortrait("أحمد جلال")} />}
          />
          <SelectMenuItem addonText="حساب الشركة" dir="rtl" itemType="company" label="أتريب لابز" />
          <SelectMenuItem addonText="تنتهي 03/28" dir="rtl" itemType="payment" label="بطاقة •••• 4242" />
        </Select>
        <Select
          defaultValues={["ahmed", "menna"]}
          dir="rtl"
          label="المراجعون"
          placeholder="اختر أشخاصًا"
          tagRemoveLabel={(itemLabel) => `إزالة ${itemLabel}`}
          triggerType="tags"
        >
          {rtlReviewers.map((reviewer) => (
            <SelectMenuItem
              key={reviewer.value}
              dir="rtl"
              itemType="avatar"
              label={reviewer.label}
              media={<SelectItemAvatar src={castPortrait(reviewer.label)} />}
              value={reviewer.value}
            />
          ))}
        </Select>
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
]
