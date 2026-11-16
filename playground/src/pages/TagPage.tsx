import * as React from "react"
import { PlusIcon } from "lucide-react"

import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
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

// One Banha filter per leading part, as on the Figma Tag page.
const tagTypeLabels: Record<TagType, string> = {
  simple: "Banha",
  dot: "Online",
  flag: "Egypt",
  avatar: "Menna Hassan",
  icon: "Add",
}

const baseCode = `import { Tag } from "@/components/ui/tag"

export function TagBase() {
  return <Tag>Banha</Tag>
}`

const typesCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag closeLabel="Remove tag" showCloseButton type="simple">
    Banha
  </Tag>
  <Tag closeLabel="Remove tag" showCloseButton type="dot">
    Online
  </Tag>
  <Tag closeLabel="Remove tag" showCloseButton type="flag">
    Egypt
  </Tag>
  <Tag
    avatar={<img alt="" className="size-full object-cover" src={mennaAvatar} />}
    closeLabel="Remove tag"
    showCloseButton
    type="avatar"
  >
    Menna Hassan
  </Tag>
  <Tag
    closeLabel="Remove tag"
    icon={<PlusIcon aria-hidden="true" />}
    showCloseButton
    type="icon"
  >
    Add
  </Tag>
</div>`

const statesCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag state="default">Default</Tag>
  <Tag state="active" type="dot">
    Active
  </Tag>
  <Tag state="disabled">Disabled</Tag>
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-2">
  <Tag size="xs">Extra small</Tag>
  <Tag closeLabel="Remove tag" showCloseButton size="xs">
    Extra small
  </Tag>
  <Tag closeLabel="Remove tag" icon={<PlusIcon />} showCloseButton size="xs" type="icon">
    Extra small
  </Tag>
  <Tag size="md">Medium</Tag>
  <Tag closeLabel="Remove tag" showCloseButton size="md">
    Medium
  </Tag>
  <Tag size="lg">Large</Tag>
  <Tag closeLabel="Remove tag" showCloseButton size="lg">
    Large
  </Tag>
</div>`

const rtlCode = `<div dir="rtl" className="flex flex-wrap items-center gap-2">
  <Tag closeLabel="إزالة وسم" dir="rtl" showCloseButton>
    بنها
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
    icon={<PlusIcon aria-hidden="true" />}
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
      description="Removable content chips: five leading-part types, default, active, and disabled states, three sizes, the optional close button, and mirrored RTL layout."
      tokens={tokens}
      base={{
        children: <Tag data-audit-tag>Banha</Tag>,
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
            icon={<PlusIcon aria-hidden="true" />}
            showCloseButton={selection.close === "on"}
            size={selection.size as TagSize}
            state={selection.state as TagState}
            type={selection.type as TagType}
          >
            Menna Hassan
          </Tag>
        ),
      }}
      alternatives={tagAlternatives}
    />
  )
}

const tagAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Types",
    description:
      "Simple, dot, flag, avatar, and icon leading parts. Every type keeps the same height and only changes the start slot and its gap.",
    code: typesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {tagTypes.map((type) => (
          <Tag
            key={type.id}
            data-audit-tag
            avatar={tagPortrait}
            closeLabel="Remove tag"
            dir="ltr"
            icon={<PlusIcon aria-hidden="true" />}
            showCloseButton
            type={type.id}
          >
            {tagTypeLabels[type.id]}
          </Tag>
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "Default, active, and disabled. Hover and focus-visible are native styles on top of these three resting states.",
    code: statesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {tagStates.map((state) => (
          <Tag
            key={state.id}
            data-audit-tag
            avatar={tagPortrait}
            closeLabel="Remove tag"
            dir="ltr"
            icon={<PlusIcon aria-hidden="true" />}
            state={state.id}
            type={state.id === "active" ? "dot" : "simple"}
          >
            {state.label}
          </Tag>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes and close button",
    description:
      "Extra small, medium, and large, each shown with and without the close button so the asymmetric end padding is visible. Leading media (dot, flag, avatar, icon) is 16px at extra small and 20px at medium and large.",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {tagSizes.map((size) => (
          <React.Fragment key={size.id}>
            <Tag
              data-audit-tag
              avatar={tagPortrait}
              closeLabel="Remove tag"
              dir="ltr"
              icon={<PlusIcon aria-hidden="true" />}
              size={size.id}
            >
              {size.label}
            </Tag>
            <Tag
              data-audit-tag
              avatar={tagPortrait}
              closeLabel="Remove tag"
              dir="ltr"
              icon={<PlusIcon aria-hidden="true" />}
              showCloseButton
              size={size.id}
            >
              {size.label}
            </Tag>
            <Tag
              data-audit-tag
              closeLabel="Remove tag"
              dir="ltr"
              icon={<PlusIcon aria-hidden="true" />}
              showCloseButton
              size={size.id}
              type="icon"
            >
              {size.label}
            </Tag>
          </React.Fragment>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the leading part, the close button, and the asymmetric padding without any per-locale overrides.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-2">
        <Tag
          data-audit-tag
          avatar={tagPortrait}
          closeLabel={rtlCloseLabel}
          dir="rtl"
          icon={<PlusIcon aria-hidden="true" />}
          showCloseButton
        >
          {"بنها"}
        </Tag>
        <Tag
          data-audit-tag
          avatar={tagPortrait}
          closeLabel={rtlCloseLabel}
          dir="rtl"
          icon={<PlusIcon aria-hidden="true" />}
          showCloseButton
          type="dot"
        >
          {"متصل"}
        </Tag>
        <Tag
          data-audit-tag
          avatar={tagPortrait}
          closeLabel={rtlCloseLabel}
          dir="rtl"
          icon={<PlusIcon aria-hidden="true" />}
          showCloseButton
          type="flag"
        >
          {"مصر"}
        </Tag>
        <Tag
          data-audit-tag
          avatar={tagPortrait}
          closeLabel={rtlCloseLabel}
          dir="rtl"
          icon={<PlusIcon aria-hidden="true" />}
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
