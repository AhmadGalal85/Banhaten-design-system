import * as React from "react"

import {
  arabicCommandBarMessages,
  CommandBar,
} from "@/banban-components/CommandBar"
import { AddToolPickerExample } from "../../../../registry/examples/expanded/command-bar-demo"

import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

function CommandFrame({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <div className="grid min-w-0 gap-2">
      <p className="text-xs uppercase tracking-normal text-muted-foreground">
        {label}
      </p>
      <div className="min-w-0 overflow-auto rounded-md bg-background p-4">
        {children}
      </div>
    </div>
  )
}

const baseCode = `import { CommandBar } from "@/components/ui/expanded/CommandBar"

export function CommandBarBase() {
  return <CommandBar />
}`

const typesCode = `<div className="grid gap-4">
  <CommandBar type="default" />
  <CommandBar type="recent" />
  <CommandBar defaultValue="Search text" type="results" />
  <CommandBar defaultValue="Search text" type="no-result" />
</div>`

const mobileCode = `<div className="grid gap-4">
  <CommandBar breakpoint="mobile" type="default" />
  <CommandBar breakpoint="mobile" defaultValue="Search text" type="results" />
  <CommandBar breakpoint="mobile" defaultValue="Search text" type="no-result" />
</div>`

const rtlCode = `<div className="grid gap-4">
  <CommandBar dir="rtl" type="recent" />
  <CommandBar breakpoint="mobile" defaultValue="نص البحث" dir="rtl" type="results" />
  <CommandBar breakpoint="mobile" defaultValue="نص البحث" dir="rtl" type="no-result" />
</div>`

const localizedCode = `import {
  arabicCommandBarMessages,
  CommandBar,
} from "@/components/ui/expanded/CommandBar"

<div className="grid gap-4">
  <CommandBar dir="rtl" messages={arabicCommandBarMessages} type="recent" />
  <CommandBar
    defaultValue="نص البحث"
    dir="rtl"
    messages={arabicCommandBarMessages}
    type="no-result"
  />
</div>`

const addToolCode = `// registry/examples/expanded/command-bar-demo.tsx
import { AddToolPickerExample } from "../../../../registry/examples/expanded/command-bar-demo"

export function AddToolPicker() {
  return (
    <div className="overflow-auto rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xl-12)]">
      <AddToolPickerExample />
    </div>
  )
}`

export default function CommandBarPage() {
  return (
    <ComponentDocPage
      componentId="command-bar"
      title="Command Bar"
      description="Command palette surface: default, recent, results, and empty states across desktop and mobile breakpoints, with localized messages and mirrored RTL layout."
      base={{
        children: <CommandBar />,
        code: baseCode,
        description:
          "The desktop bar in its closed default state: search field, placeholder, and the ⌘K shortcut hint. Every alternative below opens one panel on top of it.",
      }}
      anatomy={{
        description:
          "Measured on the desktop search row, the one surface that is present in every state. The panel below it is a fixed-height canvas, so its box is documented by the alternatives instead.",
        measureSelector: ".ds-command-bar__search",
        options: [
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "filled", label: "filled" },
            ],
          },
          {
            id: "direction",
            label: "Direction",
            values: [
              { id: "ltr", label: "ltr" },
              { id: "rtl", label: "rtl" },
            ],
          },
        ],
        render: (selection) => {
          const rtl = selection.direction === "rtl"

          return (
            <CommandBar
              breakpoint="desktop"
              dir={rtl ? "rtl" : "ltr"}
              messages={rtl ? arabicCommandBarMessages : undefined}
              type="default"
              value={
                selection.state === "filled"
                  ? rtl
                    ? "نص البحث"
                    : "Search text"
                  : ""
              }
            />
          )
        },
      }}
      alternatives={commandBarAlternatives}
    />
  )
}

const commandBarAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Panel types",
    description:
      "`type` swaps the panel under the search field: no panel, recent and command groups, filtered results, or the empty state.",
    code: typesCode,
    children: (
      <div className="grid min-w-0 gap-5 xl:grid-cols-2">
        <CommandFrame label="default / desktop">
          <CommandBar breakpoint="desktop" dir="ltr" type="default" />
        </CommandFrame>
        <CommandFrame label="recent / desktop">
          <CommandBar breakpoint="desktop" dir="ltr" type="recent" />
        </CommandFrame>
        <CommandFrame label="results / desktop">
          <CommandBar
            breakpoint="desktop"
            defaultValue="Search text"
            dir="ltr"
            type="results"
          />
        </CommandFrame>
        <CommandFrame label="no-result / desktop">
          <CommandBar
            breakpoint="desktop"
            defaultValue="Search text"
            dir="ltr"
            type="no-result"
          />
        </CommandFrame>
      </div>
    ),
  },
  {
    id: "mobile",
    title: "Mobile breakpoint",
    description:
      "`breakpoint=\"mobile\"` drops the surface radius and shortcut hint, boxes the input, and lets the panel fill the viewport height.",
    code: mobileCode,
    children: (
      <div className="grid min-w-0 gap-5 xl:grid-cols-2">
        <CommandFrame label="default / mobile">
          <CommandBar breakpoint="mobile" dir="ltr" type="default" />
        </CommandFrame>
        <CommandFrame label="results / mobile">
          <CommandBar
            breakpoint="mobile"
            defaultValue="Search text"
            dir="ltr"
            type="results"
          />
        </CommandFrame>
        <CommandFrame label="no-result / mobile">
          <CommandBar
            breakpoint="mobile"
            defaultValue="Search text"
            dir="ltr"
            type="no-result"
          />
        </CommandFrame>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "`dir=\"rtl\"` mirrors the search icon, shortcut, item rows, and footer hints on both breakpoints with no per-locale overrides.",
    code: rtlCode,
    children: (
      <div className="grid min-w-0 gap-5 xl:grid-cols-2">
        <CommandFrame label="recent / desktop / RTL">
          <CommandBar breakpoint="desktop" dir="rtl" type="recent" />
        </CommandFrame>
        <CommandFrame label="results / mobile / RTL">
          <CommandBar
            breakpoint="mobile"
            defaultValue="نص البحث"
            dir="rtl"
            type="results"
          />
        </CommandFrame>
        <CommandFrame label="no-result / mobile / RTL">
          <CommandBar
            breakpoint="mobile"
            defaultValue="نص البحث"
            dir="rtl"
            type="no-result"
          />
        </CommandFrame>
      </div>
    ),
  },
  {
    id: "localized",
    title: "Localized messages",
    description:
      "Direction only controls layout: `messages` carries the copy, and `arabicCommandBarMessages` ships as the Arabic message set.",
    code: localizedCode,
    children: (
      <div className="grid min-w-0 gap-5 xl:grid-cols-2">
        <CommandFrame label="recent / desktop / عربي">
          <CommandBar
            breakpoint="desktop"
            dir="rtl"
            messages={arabicCommandBarMessages}
            type="recent"
          />
        </CommandFrame>
        <CommandFrame label="no-result / desktop / عربي">
          <CommandBar
            breakpoint="desktop"
            defaultValue="نص البحث"
            dir="rtl"
            messages={arabicCommandBarMessages}
            type="no-result"
          />
        </CommandFrame>
      </div>
    ),
  },
  {
    id: "add-tool-picker",
    title: "Add tool picker",
    description:
      "A product command surface composed from Modal, Toolbar, Menu, Avatar, and Badge on the same semantic tokens.",
    code: addToolCode,
    children: (
      <div className="min-w-0 overflow-auto rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xl-12)]">
        <AddToolPickerExample />
      </div>
    ),
  },
]
