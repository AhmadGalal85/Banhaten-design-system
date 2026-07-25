import { ArrowUpIcon, CommandIcon, SearchIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"

const baseCode = `import { Kbd } from "@/components/ui/kbd"

export function KbdBase() {
  return <Kbd>⌘</Kbd>
}`

const sizesCode = `<div className="flex flex-wrap items-center gap-2">
  <Kbd size="sm">⌘</Kbd>
  <Kbd size="sm">Shift</Kbd>
  <Kbd size="md">⌘</Kbd>
  <Kbd size="md">Shift</Kbd>
</div>`

const keysCode = `<div className="flex flex-wrap items-center gap-2">
  {["⌘", "⌥", "⇧", "⌃", "K", "Esc", "Enter", "Tab"].map((key) => (
    <Kbd key={key}>{key}</Kbd>
  ))}
</div>`

const combosCode = `<div className="flex flex-wrap items-center gap-6">
  <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
    <Kbd>⌘</Kbd>
    <Kbd>K</Kbd>
  </span>
  <span className="inline-flex items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
    <Kbd>⌘</Kbd>
    <span>then</span>
    <Kbd>P</Kbd>
  </span>
  <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
    <Kbd size="md">⌘</Kbd>
    <Kbd size="md">⇧</Kbd>
    <Kbd size="md">F</Kbd>
  </span>
</div>`

const iconsCode = `<div className="flex flex-wrap items-center gap-2">
  <Kbd>
    <CommandIcon aria-hidden="true" className="size-[var(--bh-space-xl-12)]" />
  </Kbd>
  <Kbd>
    <ArrowUpIcon aria-hidden="true" className="size-[var(--bh-space-xl-12)]" />
  </Kbd>
  <Kbd size="md">
    <SearchIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
    Search
  </Kbd>
</div>`

const inContextCode = `<div className="grid gap-4">
  <div className="grid w-full max-w-sm gap-2 rounded-md border border-border bg-background p-3">
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm">Open command palette</span>
      <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
    </div>
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm">Save changes</span>
      <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
        <Kbd>⌘</Kbd>
        <Kbd>S</Kbd>
      </span>
    </div>
  </div>
  <div className="flex flex-wrap items-center gap-4">
    <Button variant="secondary">
      Search
      <Kbd size="sm">⌘K</Kbd>
    </Button>
    <p className="text-sm text-muted-foreground">
      Press <Kbd>Esc</Kbd> to dismiss this panel.
    </p>
  </div>
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-3">
  <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
    اضغط
    <span dir="ltr" className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </span>
    لفتح لوحة الأوامر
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
      description="Keyboard hint primitive for shortcuts, command rows, and form help text: both sizes, single keys, multi-key combinations, icon glyphs, in-context composition, and RTL sentences."
      base={{
        children: <Kbd>⌘</Kbd>,
        code: baseCode,
        description:
          "A small keyboard hint with no options applied. Everything below adds one axis of variation to this component.",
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
            id: "content",
            label: "Content",
            values: [
              { id: "text", label: "text" },
              { id: "icon", label: "icon" },
            ],
          },
        ],
        render: (selection) => (
          <Kbd size={selection.size as "sm" | "md"}>
            {selection.content === "icon" && (
              <CommandIcon
                aria-hidden="true"
                data-anatomy-label="icon"
                className="size-[var(--bh-space-xl-12)]"
              />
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
    id: "sizes",
    title: "Sizes",
    description:
      "Small and medium. Both keep the same radius and border; only height, inline padding, and inner gap change.",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Kbd size="sm">⌘</Kbd>
        <Kbd size="sm">Shift</Kbd>
        <Kbd size="md">⌘</Kbd>
        <Kbd size="md">Shift</Kbd>
      </div>
    ),
  },
  {
    id: "keys",
    title: "Single keys",
    description:
      "A minimum inline size keeps one-character glyphs and word keys on the same optical rhythm in a row.",
    code: keysCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {["⌘", "⌥", "⇧", "⌃", "K", "Esc", "Enter", "Tab"].map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </div>
    ),
  },
  {
    id: "combos",
    title: "Combinations",
    description:
      "Chords and sequences are composed from separate keys so each glyph keeps its own surface and shadow.",
    code: combosCode,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </span>
        <span className="inline-flex items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
          <Kbd>⌘</Kbd>
          <span>then</span>
          <Kbd>P</Kbd>
        </span>
        <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
          <Kbd size="md">⌘</Kbd>
          <Kbd size="md">⇧</Kbd>
          <Kbd size="md">F</Kbd>
        </span>
      </div>
    ),
  },
  {
    id: "icons",
    title: "Icon glyphs",
    description:
      "Icons inherit the subtle content color; the medium size pairs an icon with a word using the larger inner gap.",
    code: iconsCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Kbd>
          <CommandIcon aria-hidden="true" className="size-[var(--bh-space-xl-12)]" />
        </Kbd>
        <Kbd>
          <ArrowUpIcon aria-hidden="true" className="size-[var(--bh-space-xl-12)]" />
        </Kbd>
        <Kbd size="md">
          <SearchIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
          Search
        </Kbd>
      </div>
    ),
  },
  {
    id: "in-context",
    title: "In context",
    description:
      "Shortcut rows, a trailing hint inside a button, and inline help text — the three places Kbd is meant to appear.",
    code: inContextCode,
    children: (
      <div className="grid gap-4">
        <div className="grid w-full max-w-sm gap-2 rounded-md border border-border bg-background p-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm">Open command palette</span>
            <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm">Save changes</span>
            <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
              <Kbd>⌘</Kbd>
              <Kbd>S</Kbd>
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="secondary">
            Search
            <Kbd size="sm">⌘K</Kbd>
          </Button>
          <p className="text-sm text-muted-foreground">
            Press <Kbd>Esc</Kbd> to dismiss this panel.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Kbd is direction-neutral, so Arabic help text flows right to left while a key chord stays in its canonical left-to-right order.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid gap-3">
        <p className="inline-flex flex-wrap items-center gap-[var(--bh-space-xs-4)] text-sm text-muted-foreground">
          اضغط
          <span
            dir="ltr"
            className="inline-flex items-center gap-[var(--bh-space-xs-4)]"
          >
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
          لفتح لوحة الأوامر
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
