import {
  ContentCopy as ContentCopyIcon,
  Search as SearchIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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

export function InputGroupPage() {
  return (
    <ComponentDocPage
      componentId="input-group"
      title="Input Group"
      description="A text field with buttons, icons or text joined to its sides."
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
              { id: "error", label: "error" },
            ],
          },
        ],
        render: (selection) => (
          <InputGroup
            size={selection.size as "sm" | "md"}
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
    code: `<div className="grid gap-4">
  <InputGroup size="sm">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Workspace URL, small" defaultValue="banhaten.design" />
  </InputGroup>
  <InputGroup size="md">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Workspace URL, medium" defaultValue="banhaten.design" />
  </InputGroup>
</div>`,
    children: (
      <div className="grid gap-4">
        <InputGroup size="sm">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput aria-label="Workspace URL, small" defaultValue="banhaten.design" />
        </InputGroup>
        <InputGroup size="md">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput aria-label="Workspace URL, medium" defaultValue="banhaten.design" />
        </InputGroup>
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    code: `<div className="grid gap-4">
  <InputGroup variant="default">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Workspace URL, default" defaultValue="banhaten.design" />
  </InputGroup>
  <InputGroup variant="soft">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput aria-label="Workspace URL, soft" defaultValue="banhaten.design" />
  </InputGroup>
</div>`,
    children: (
      <div className="grid gap-4">
        <InputGroup variant="default">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput aria-label="Workspace URL, default" defaultValue="banhaten.design" />
        </InputGroup>
        <InputGroup variant="soft">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput aria-label="Workspace URL, soft" defaultValue="banhaten.design" />
        </InputGroup>
      </div>
    ),
  },
  {
    id: "states",
    title: "Invalid",
    code: `<div className="grid gap-4">
  <InputGroup state="error">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput
      aria-invalid="true"
      aria-label="Workspace URL with an error"
      defaultValue="banhaten design"
    />
  </InputGroup>
  <InputGroup state="error" variant="soft">
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput
      aria-invalid="true"
      aria-label="Soft workspace URL with an error"
      defaultValue="banhaten design"
    />
  </InputGroup>
</div>`,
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
        <InputGroup state="error" variant="soft">
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            aria-invalid="true"
            aria-label="Soft workspace URL with an error"
            defaultValue="banhaten design"
          />
        </InputGroup>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<InputGroup disabled>
  <InputGroupAddon>https://</InputGroupAddon>
  <InputGroupInput
    aria-label="Workspace URL, disabled"
    defaultValue="banhaten.design"
    disabled
  />
  <InputGroupButton disabled>Save</InputGroupButton>
</InputGroup>`,
    children: (
      <InputGroup disabled>
        <InputGroupAddon>https://</InputGroupAddon>
        <InputGroupInput
          aria-label="Workspace URL, disabled"
          defaultValue="banhaten.design"
          disabled
        />
        <InputGroupButton disabled>Save</InputGroupButton>
      </InputGroup>
    ),
  },
  {
    id: "addons",
    title: "Leading and trailing add-ons",
    code: `<InputGroup>
  <InputGroupAddon>EGP</InputGroupAddon>
  <InputGroupInput aria-label="Seat price" defaultValue="240.00" inputMode="decimal" />
  <InputGroupAddon className="border-e-0 border-s">per seat</InputGroupAddon>
</InputGroup>`,
    children: (
      <InputGroup>
        <InputGroupAddon>EGP</InputGroupAddon>
        <InputGroupInput aria-label="Seat price" defaultValue="240.00" inputMode="decimal" />
        <InputGroupAddon className="border-e-0 border-s">per seat</InputGroupAddon>
      </InputGroup>
    ),
  },
  {
    id: "label-addon",
    title: "Add-on as label",
    code: `<InputGroup>
  <InputGroupAddon asChild>
    <label htmlFor="input-group-domain">Domain</label>
  </InputGroupAddon>
  <InputGroupInput defaultValue="banhaten" id="input-group-domain" />
  <InputGroupAddon className="border-e-0 border-s">.design</InputGroupAddon>
</InputGroup>`,
    children: (
      <InputGroup>
        <InputGroupAddon asChild>
          <label htmlFor="input-group-domain">Domain</label>
        </InputGroupAddon>
        <InputGroupInput defaultValue="banhaten" id="input-group-domain" />
        <InputGroupAddon className="border-e-0 border-s">.design</InputGroupAddon>
      </InputGroup>
    ),
  },
  {
    id: "icons",
    title: "With icon",
    code: `import { Search as SearchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<InputGroup>
  <InputGroupAddon>
    <SearchIcon aria-hidden="true" className="size-4" />
  </InputGroupAddon>
  <InputGroupInput aria-label="Search members" placeholder="Search members" type="search" />
</InputGroup>`,
    children: (
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" className="size-4" />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search members" placeholder="Search members" type="search" />
      </InputGroup>
    ),
  },
  {
    id: "actions",
    title: "With button",
    code: `<InputGroup variant="soft">
  <InputGroupInput aria-label="Promo code" placeholder="BANHA26" />
  <InputGroupButton variant="secondary">Apply</InputGroupButton>
</InputGroup>`,
    children: (
      <InputGroup variant="soft">
        <InputGroupInput aria-label="Promo code" placeholder="BANHA26" />
        <InputGroupButton variant="secondary">Apply</InputGroupButton>
      </InputGroup>
    ),
  },
  {
    id: "icon-button",
    title: "Icon button",
    code: `import {
  ContentCopy as ContentCopyIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

<div className="grid gap-4">
  <InputGroup>
    <InputGroupInput aria-label="Invite by email" placeholder="name@banhaten.com" type="email" />
    <InputGroupButton aria-label="Send invite" size="icon-md" variant="ghost">
      <SendIcon aria-hidden="true" />
    </InputGroupButton>
  </InputGroup>
  <InputGroup>
    <InputGroupInput aria-label="Invite link" defaultValue="banhaten.design/join/9f2a" readOnly />
    <InputGroupButton aria-label="Copy invite link" size="icon-md">
      <ContentCopyIcon aria-hidden="true" />
    </InputGroupButton>
  </InputGroup>
</div>`,
    children: (
      <div className="grid gap-4">
        <InputGroup>
          <InputGroupInput aria-label="Invite by email" placeholder="name@banhaten.com" type="email" />
          <InputGroupButton aria-label="Send invite" size="icon-md" variant="ghost">
            <SendIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroup>
        <InputGroup>
          <InputGroupInput aria-label="Invite link" defaultValue="banhaten.design/join/9f2a" readOnly />
          <InputGroupButton aria-label="Copy invite link" size="icon-md">
            <ContentCopyIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroup>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `import { Search as SearchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<div dir="rtl" className="grid gap-4">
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
</div>`,
    children: (
      <div dir="rtl" className="grid gap-4">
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
      </div>
    ),
  },
]
