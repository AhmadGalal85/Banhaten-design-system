import {
  ArrowUpward as ArrowUpwardIcon,
  KeyboardCommandKey as KeyboardCommandKeyIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup, KbdShortcut, Shortcut } from "@/components/ui/kbd"

const baseCode = `import { Kbd } from "@/components/ui/kbd"

export function KbdBase() {
  return <Kbd>⌘</Kbd>
}`

const rtlCode = `<div dir="rtl" className="grid gap-3">
  <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
    اضغط
    <Kbd aria-label="Command plus K">⌘K</Kbd>
    لفتح لوحة الأوامر
  </p>
  <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
    اضغط
    <Kbd aria-label="Shift plus Command plus P">⇧⌘P</Kbd>
    لفتح لوحة المشاريع
  </p>
  <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
    اضغط
    <Kbd>Esc</Kbd>
    للإغلاق
  </p>
</div>`

export function KbdPage() {
  return (
    <ComponentDocPage
      componentId="kbd"
      title="Kbd"
      description="Shows a keyboard key or shortcut."
      base={{
        children: <Kbd>⌘</Kbd>,
        code: baseCode,
        description:
          "A small keyboard hint with no options applied. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        options: [
          {
            id: "content",
            label: "Content",
            values: [
              { id: "text", label: "text" },
              { id: "icon", label: "icon" },
            ],
          },
        ],
        render: (selection) => (
          <Kbd>
            {selection.content === "icon" && (
              <KeyboardCommandKeyIcon aria-hidden="true" data-anatomy-label="icon" />
            )}
            K
          </Kbd>
        ),
      }}
      alternatives={kbdAlternatives}
    />
  )
}

const kbdAlternatives: DocAlternative[] = [
  {
    id: "keys",
    title: "Keys",
    code: `<div className="flex flex-wrap items-center gap-2">
  {["⌘", "⌥", "⇧", "⌃", "K", "Esc", "Enter", "Tab"].map((key) => (
    <Kbd key={key}>{key}</Kbd>
  ))}
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {["⌘", "⌥", "⇧", "⌃", "K", "Esc", "Enter", "Tab"].map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </div>
    ),
  },
  {
    id: "group",
    title: "Group",
    code: `<div className="flex flex-wrap items-center gap-4">
  <KbdGroup>
    <Kbd>⌘</Kbd>
    <Kbd>⇧</Kbd>
    <Kbd>⌥</Kbd>
    <Kbd>⌃</Kbd>
  </KbdGroup>
  <KbdGroup>
    <Kbd>Ctrl</Kbd>
    <span>+</span>
    <Kbd>B</Kbd>
  </KbdGroup>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>⌥</Kbd>
          <Kbd>⌃</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>B</Kbd>
        </KbdGroup>
      </div>
    ),
  },
  {
    id: "icons",
    title: "With icon",
    code: `import {
  ArrowUpward as ArrowUpwardIcon,
  KeyboardCommandKey as KeyboardCommandKeyIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

// An icon without its own size class is drawn at 12px.
<div className="flex flex-wrap items-center gap-2">
  <Kbd aria-label="Command">
    <KeyboardCommandKeyIcon aria-hidden="true" />
  </Kbd>
  <Kbd aria-label="Arrow up">
    <ArrowUpwardIcon aria-hidden="true" />
  </Kbd>
  <Kbd>
    <SearchIcon aria-hidden="true" />
    Search
  </Kbd>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Kbd aria-label="Command">
          <KeyboardCommandKeyIcon aria-hidden="true" />
        </Kbd>
        <Kbd aria-label="Arrow up">
          <ArrowUpwardIcon aria-hidden="true" />
        </Kbd>
        <Kbd>
          <SearchIcon aria-hidden="true" />
          Search
        </Kbd>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<div className="flex flex-wrap items-center gap-4">
  <Kbd disabled>Esc</Kbd>
  <Shortcut disabled keys={["Mod", "K"]} />
  <KbdShortcut disabled keys={["Mod", "Shift", "F"]} />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Kbd disabled>Esc</Kbd>
        <Shortcut disabled keys={["Mod", "K"]} />
        <KbdShortcut disabled keys={["Mod", "Shift", "F"]} />
      </div>
    ),
  },
  {
    id: "combos",
    title: "Shortcut",
    code: `<Shortcut keys={["Mod", "K"]} />`,
    children: <Shortcut keys={["Mod", "K"]} />,
  },
  {
    id: "separate-keys",
    title: "Separate keys",
    code: `<div className="flex flex-wrap items-center gap-4">
  <KbdShortcut keys={["Mod", "K"]} />
  <KbdShortcut keys={["Mod", "Shift", "F"]} />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <KbdShortcut keys={["Mod", "K"]} />
        <KbdShortcut keys={["Mod", "Shift", "F"]} />
      </div>
    ),
  },
  {
    id: "platform",
    title: "Platform",
    code: `<div className="flex flex-wrap items-center gap-4">
  <Shortcut keys={["Mod", "Shift", "P"]} platform="mac" />
  <Shortcut keys={["Mod", "Shift", "P"]} platform="windows" />
  <KbdShortcut keys={["Mod", "Shift", "P"]} platform="mac" />
  <KbdShortcut keys={["Mod", "Shift", "P"]} platform="windows" />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Shortcut keys={["Mod", "Shift", "P"]} platform="mac" />
        <Shortcut keys={["Mod", "Shift", "P"]} platform="windows" />
        <KbdShortcut keys={["Mod", "Shift", "P"]} platform="mac" />
        <KbdShortcut keys={["Mod", "Shift", "P"]} platform="windows" />
      </div>
    ),
  },
  {
    id: "sequence",
    title: "Key sequence",
    code: `<span className="inline-flex items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
  <Kbd>G</Kbd>
  <span>then</span>
  <Kbd>I</Kbd>
</span>`,
    children: (
      <span className="inline-flex items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
        <Kbd>G</Kbd>
        <span>then</span>
        <Kbd>I</Kbd>
      </span>
    ),
  },
  {
    id: "in-context",
    title: "In a button",
    code: `<Button variant="secondary">
  Search
  <Shortcut keys={["Mod", "K"]} />
</Button>`,
    children: (
      <Button variant="secondary">
        Search
        <Shortcut keys={["Mod", "K"]} />
      </Button>
    ),
  },
  {
    id: "in-text",
    title: "In text",
    code: `<p className="text-sm text-muted-foreground">
  Press <Kbd>Esc</Kbd> to close this panel.
</p>`,
    children: (
      <p className="text-sm text-muted-foreground">
        Press <Kbd>Esc</Kbd> to close this panel.
      </p>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid gap-3">
        <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
          اضغط
          <Kbd aria-label="Command plus K">⌘K</Kbd>
          لفتح لوحة الأوامر
        </p>
        <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
          اضغط
          <Kbd aria-label="Shift plus Command plus P">⇧⌘P</Kbd>
          لفتح لوحة المشاريع
        </p>
        <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
          اضغط
          <Kbd>Esc</Kbd>
          للإغلاق
        </p>
      </div>
    ),
  },
]
