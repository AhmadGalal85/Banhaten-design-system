import * as React from "react"
import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Button } from "@/components/ui/button"
import { Tag } from "@/components/ui/tag"

// Avatar tags show a library portrait, the way Figma's Tag avatar type does.
const tagPortrait = (
  <img
    alt=""
    className="size-full object-cover"
    src={castPortrait("Menna Hassan")}
  />
)
import {
  tagSizes,
  tagStates,
  tagTypes,
  type TagSize,
  type TagState,
  type TagType,
} from "./shared/specs"

const baseCode = `import { Tag } from "@/components/ui/tag"

export function TagBase() {
  return <Tag>Design</Tag>
}`

const typesCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag type="simple">Design</Tag>
  <Tag type="dot">Online</Tag>
  <Tag type="flag">Egypt</Tag>
  <Tag
    avatar={
      <img
        alt=""
        className="size-full object-cover"
        src="/avatars/avatar-02.jpg"
      />
    }
    type="avatar"
  >
    Menna
  </Tag>
  <Tag icon={<AddIcon aria-hidden="true" />} type="icon">
    Add
  </Tag>
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag size="xs">Extra small</Tag>
  <Tag size="md">Medium</Tag>
  <Tag size="lg">Large</Tag>
</div>`

const closeButtonCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag closeLabel="Remove Design" showCloseButton>
    Design
  </Tag>
  <Tag closeLabel="Remove Online" showCloseButton type="dot">
    Online
  </Tag>
  <Tag
    closeLabel="Remove Add"
    icon={<AddIcon aria-hidden="true" />}
    showCloseButton
    type="icon"
  >
    Add
  </Tag>
</div>`

const activeCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag state="active">Design</Tag>
  <Tag state="active" type="dot">
    Online
  </Tag>
</div>`

const disabledCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag state="disabled">Design</Tag>
  <Tag closeLabel="Remove Research" showCloseButton state="disabled">
    Research
  </Tag>
</div>`

const removableCode = `const initialTags = ["Design", "Research", "Marketing", "Sales"]
const [tags, setTags] = React.useState(initialTags)

return (
  <div className="flex flex-wrap items-center gap-2">
    {tags.map((tag) => (
      <Tag
        key={tag}
        closeLabel={\`Remove \${tag}\`}
        onClose={() => setTags((current) => current.filter((item) => item !== tag))}
        showCloseButton
      >
        {tag}
      </Tag>
    ))}
    {tags.length < initialTags.length && (
      <Button onClick={() => setTags(initialTags)} size="sm" variant="ghost">
        Reset
      </Button>
    )}
  </div>
)`

const rtlCode = `<div dir="rtl" className="flex flex-wrap items-center gap-2">
  <Tag closeLabel="إزالة وسم" dir="rtl" showCloseButton>
    تصميم
  </Tag>
  <Tag closeLabel="إزالة وسم" dir="rtl" showCloseButton type="dot">
    متصل
  </Tag>
  <Tag closeLabel="إزالة وسم" dir="rtl" showCloseButton type="flag">
    مصر
  </Tag>
  <Tag
    closeLabel="إزالة وسم"
    dir="rtl"
    icon={<AddIcon aria-hidden="true" />}
    showCloseButton
    state="active"
    type="icon"
  >
    إضافة
  </Tag>
</div>`

const rtlCloseLabel = "إزالة وسم"

export function TagPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="tag"
      title="Tag"
      description="A small chip for a keyword, a filter or a selected value, often removable."
      tokens={tokens}
      base={{
        children: <Tag data-audit-tag>Design</Tag>,
        code: baseCode,
        description:
          "A medium, simple tag in its default state with no close button. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        options: [
          {
            id: "size",
            label: "Size",
            values: tagSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "type",
            label: "Type",
            values: tagTypes.map((type) => ({
              id: type.id,
              label: type.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: tagStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
          {
            id: "close",
            label: "Close",
            values: [
              { id: "off", label: "None" },
              { id: "on", label: "Close" },
            ],
          },
        ],
        render: (selection) => (
          <Tag
            avatar={tagPortrait}
            closeLabel="Remove tag"
            icon={<AddIcon aria-hidden="true" />}
            showCloseButton={selection.close === "on"}
            size={selection.size as TagSize}
            state={selection.state as TagState}
            type={selection.type as TagType}
          >
            Menna
          </Tag>
        ),
      }}
      alternatives={tagAlternatives}
    />
  )
}

const initialTags = ["Design", "Research", "Marketing", "Sales"]

function RemovableExample() {
  const [tags, setTags] = React.useState(initialTags)

  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <Tag
          data-audit-tag
          key={tag}
          closeLabel={`Remove ${tag}`}
          onClose={() => setTags((current) => current.filter((item) => item !== tag))}
          showCloseButton
        >
          {tag}
        </Tag>
      ))}
      {tags.length < initialTags.length && (
        <Button onClick={() => setTags(initialTags)} size="sm" variant="ghost">
          Reset
        </Button>
      )}
    </div>
  )
}

const tagAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Types",
    code: typesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Tag data-audit-tag type="simple">Design</Tag>
        <Tag data-audit-tag type="dot">Online</Tag>
        <Tag data-audit-tag type="flag">Egypt</Tag>
        <Tag data-audit-tag avatar={tagPortrait} type="avatar">
          Menna
        </Tag>
        <Tag data-audit-tag icon={<AddIcon aria-hidden="true" />} type="icon">
          Add
        </Tag>
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Tag data-audit-tag size="xs">Extra small</Tag>
        <Tag data-audit-tag size="md">Medium</Tag>
        <Tag data-audit-tag size="lg">Large</Tag>
      </div>
    ),
  },
  {
    id: "close-button",
    title: "With close button",
    code: closeButtonCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Tag data-audit-tag closeLabel="Remove Design" showCloseButton>
          Design
        </Tag>
        <Tag data-audit-tag closeLabel="Remove Online" showCloseButton type="dot">
          Online
        </Tag>
        <Tag
          data-audit-tag
          closeLabel="Remove Add"
          icon={<AddIcon aria-hidden="true" />}
          showCloseButton
          type="icon"
        >
          Add
        </Tag>
      </div>
    ),
  },
  {
    id: "active",
    title: "Active",
    code: activeCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Tag data-audit-tag state="active">Design</Tag>
        <Tag data-audit-tag state="active" type="dot">
          Online
        </Tag>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Tag data-audit-tag state="disabled">Design</Tag>
        <Tag data-audit-tag closeLabel="Remove Research" showCloseButton state="disabled">
          Research
        </Tag>
      </div>
    ),
  },
  {
    id: "removable",
    title: "Removable",
    code: removableCode,
    children: <RemovableExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-2">
        <Tag data-audit-tag closeLabel={rtlCloseLabel} dir="rtl" showCloseButton>
          {"تصميم"}
        </Tag>
        <Tag data-audit-tag closeLabel={rtlCloseLabel} dir="rtl" showCloseButton type="dot">
          {"متصل"}
        </Tag>
        <Tag data-audit-tag closeLabel={rtlCloseLabel} dir="rtl" showCloseButton type="flag">
          {"مصر"}
        </Tag>
        <Tag
          data-audit-tag
          closeLabel={rtlCloseLabel}
          dir="rtl"
          icon={<AddIcon aria-hidden="true" />}
          showCloseButton
          state="active"
          type="icon"
        >
          {"إضافة"}
        </Tag>
      </div>
    ),
  },
]
