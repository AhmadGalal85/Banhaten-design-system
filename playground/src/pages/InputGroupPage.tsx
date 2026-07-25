import { CopyIcon, SearchIcon, SendIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

const baseCode = `import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

export function InputGroupBase() {
  return (
    <InputGroup>
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput aria-label="Workspace URL" defaultValue="banhaten.design" />
      <InputGroupButton>Save</InputGroupButton>
    </InputGroup>
  )
}`

const sizesCode = `<div className="grid gap-4">
  <InputGroup size="md">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Workspace URL, medium" defaultValue="banhaten.design" />
  </InputGroup>
  <InputGroup size="lg">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Workspace URL, large" defaultValue="banhaten.design" />
  </InputGroup>
</div>`

const variantsCode = `<div className="grid gap-4">
  <InputGroup variant="default">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Default variant" defaultValue="banhaten.design" />
  </InputGroup>
  <InputGroup variant="soft">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Soft variant" defaultValue="banhaten.design" />
  </InputGroup>
</div>`

const statesCode = `<div className="grid gap-4">
  <InputGroup state="error">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput
      aria-invalid="true"
      aria-label="Workspace URL with an error"
      defaultValue="banhaten design"
    />
  </InputGroup>
  <InputGroup disabled>
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput
      aria-label="Workspace URL, disabled"
      defaultValue="banhaten.design"
      disabled
    />
    <InputGroupButton disabled>Save</InputGroupButton>
  </InputGroup>
</div>`

const addonsCode = `<div className="grid gap-4">
  <InputGroup>
    <InputGroupAddon asChild>
      <label htmlFor="input-group-domain">Domain</label>
    </InputGroupAddon>
    <InputGroupInput defaultValue="banhaten" id="input-group-domain" />
    <InputGroupAddon className="border-e-0 border-s">.design</InputGroupAddon>
  </InputGroup>
  <InputGroup>
    <InputGroupAddon>USD</InputGroupAddon>
    <InputGroupInput aria-label="Seat price" defaultValue="24.00" inputMode="decimal" />
    <InputGroupAddon className="border-e-0 border-s">per seat</InputGroupAddon>
  </InputGroup>
</div>`

const iconsCode = `import { SearchIcon, SendIcon } from "lucide-react"

<div className="grid gap-4">
  <InputGroup>
    <InputGroupAddon>
      <SearchIcon aria-hidden="true" className="size-4" />
    </InputGroupAddon>
    <InputGroupInput aria-label="Search members" placeholder="Search members" type="search" />
  </InputGroup>
  <InputGroup>
    <InputGroupInput aria-label="Invite by email" placeholder="name@example.com" type="email" />
    <InputGroupButton aria-label="Send invite" size="icon-sm" variant="ghost">
      <SendIcon aria-hidden="true" />
    </InputGroupButton>
  </InputGroup>
</div>`

const actionsCode = `import { CopyIcon } from "lucide-react"

<div className="grid gap-4">
  <InputGroup>
    <InputGroupInput aria-label="Invite link" defaultValue="banhaten.design/join/9f2a" readOnly />
    <InputGroupButton aria-label="Copy invite link" size="icon-sm">
      <CopyIcon aria-hidden="true" />
    </InputGroupButton>
  </InputGroup>
  <InputGroup variant="soft">
    <InputGroupInput aria-label="Coupon code" placeholder="Coupon code" />
    <InputGroupButton variant="secondary">Apply</InputGroupButton>
  </InputGroup>
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  <InputGroup dir="rtl">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="رابط مساحة العمل" defaultValue="banhaten.design" />
    <InputGroupButton>حفظ</InputGroupButton>
  </InputGroup>
  <InputGroup dir="rtl">
    <InputGroupAddon>
      <SearchIcon aria-hidden="true" className="size-4" />
    </InputGroupAddon>
    <InputGroupInput aria-label="ابحث عن عضو" placeholder="ابحث عن عضو" />
  </InputGroup>
</div>`

export function InputGroupPage() {
  return (
    <ComponentDocPage
      componentId="input-group"
      title="Input Group"
      description="Grouped input shell: two sizes, default and soft surfaces, error and disabled states, leading and trailing add-ons, icon composition, inline actions, and RTL-safe segment order."
      base={{
        children: (
          <InputGroup>
            <InputGroupAddon>https://</InputGroupAddon>
            <InputGroupInput
              aria-label="Workspace URL"
              defaultValue="banhaten.design"
            />
            <InputGroupButton>Save</InputGroupButton>
          </InputGroup>
        ),
        code: baseCode,
        description:
          "A protocol add-on, the native input, and an inline action inside one focus ring. The group owns the surface; the input itself is borderless.",
      }}
      anatomy={{
        options: [
          {
            id: "size",
            label: "Size",
            values: [
              { id: "md", label: "md" },
              { id: "lg", label: "lg" },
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
              { id: "error", label: "error" },
            ],
          },
        ],
        render: (selection) => (
          <InputGroup
            size={selection.size as "md" | "lg"}
            state={selection.state as "default" | "error"}
            variant={selection.variant as "default" | "soft"}
          >
            <InputGroupAddon>https://</InputGroupAddon>
            <InputGroupInput aria-label="Workspace URL" defaultValue="banhaten" />
          </InputGroup>
        ),
      }}
      alternatives={inputGroupAlternatives}
    />
  )
}

const inputGroupAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    description:
      "`md` and `lg` set the minimum height from the shared input height tokens; radius, add-on padding, and type scale stay the same.",
    code: sizesCode,
    children: (
      <div className="grid gap-4">
        <InputGroup size="md">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-label="Workspace URL, medium"
            defaultValue="banhaten.design"
          />
        </InputGroup>
        <InputGroup size="lg">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-label="Workspace URL, large"
            defaultValue="banhaten.design"
          />
        </InputGroup>
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "`default` keeps the inset border and raised surface; `soft` drops the shadow for a filled field that sits flat inside dense forms.",
    code: variantsCode,
    children: (
      <div className="grid gap-4">
        <InputGroup variant="default">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-label="Default variant"
            defaultValue="banhaten.design"
          />
        </InputGroup>
        <InputGroup variant="soft">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-label="Soft variant"
            defaultValue="banhaten.design"
          />
        </InputGroup>
      </div>
    ),
  },
  {
    id: "states",
    title: "Error and disabled",
    description:
      "`state=\"error\"` swaps the inset border for the danger token and holds it through focus; `disabled` on the group repaints the surface and mutes every segment.",
    code: statesCode,
    children: (
      <div className="grid gap-4">
        <InputGroup state="error">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-invalid="true"
            aria-label="Workspace URL with an error"
            defaultValue="banhaten design"
          />
        </InputGroup>
        <InputGroup disabled>
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-label="Workspace URL, disabled"
            defaultValue="banhaten.design"
            disabled
          />
          <InputGroupButton disabled>Save</InputGroupButton>
        </InputGroup>
      </div>
    ),
  },
  {
    id: "addons",
    title: "Leading and trailing add-ons",
    description:
      "Add-ons divide with a logical inline-end border, so a trailing add-on flips its divider with `border-e-0 border-s`. `asChild` turns an add-on into a real label element.",
    code: addonsCode,
    children: (
      <div className="grid gap-4">
        <InputGroup>
          <InputGroupAddon asChild>
            <label htmlFor="input-group-domain">Domain</label>
          </InputGroupAddon>
          <InputGroupInput defaultValue="banhaten" id="input-group-domain" />
          <InputGroupAddon className="border-e-0 border-s">.design</InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>USD</InputGroupAddon>
          <InputGroupInput
            aria-label="Seat price"
            defaultValue="24.00"
            inputMode="decimal"
          />
          <InputGroupAddon className="border-e-0 border-s">per seat</InputGroupAddon>
        </InputGroup>
      </div>
    ),
  },
  {
    id: "icons",
    title: "Icons",
    description:
      "An add-on can hold an icon instead of text, and an icon-only button closes the row without breaking the shared focus ring.",
    code: iconsCode,
    children: (
      <div className="grid gap-4">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" className="size-4" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search members"
            placeholder="Search members"
            type="search"
          />
        </InputGroup>
        <InputGroup>
          <InputGroupInput
            aria-label="Invite by email"
            placeholder="name@example.com"
            type="email"
          />
          <InputGroupButton aria-label="Send invite" size="icon-sm" variant="ghost">
            <SendIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroup>
      </div>
    ),
  },
  {
    id: "actions",
    title: "Inline actions",
    description:
      "InputGroupButton defaults to a small ghost button inset by one spacing token; any Button variant can be passed through for a stronger action.",
    code: actionsCode,
    children: (
      <div className="grid gap-4">
        <InputGroup>
          <InputGroupInput
            aria-label="Invite link"
            defaultValue="banhaten.design/join/9f2a"
            readOnly
          />
          <InputGroupButton aria-label="Copy invite link" size="icon-sm">
            <CopyIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroup>
        <InputGroup variant="soft">
          <InputGroupInput aria-label="Coupon code" placeholder="Coupon code" />
          <InputGroupButton variant="secondary">Apply</InputGroupButton>
        </InputGroup>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the segment order and the add-on divider without overrides, while the value itself stays left to right because the input uses `text-start`.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid gap-4">
        <InputGroup dir="rtl">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-label="رابط مساحة العمل"
            defaultValue="banhaten.design"
          />
          <InputGroupButton>حفظ</InputGroupButton>
        </InputGroup>
        <InputGroup dir="rtl">
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" className="size-4" />
          </InputGroupAddon>
          <InputGroupInput aria-label="ابحث عن عضو" placeholder="ابحث عن عضو" />
        </InputGroup>
      </div>
    ),
  },
]
