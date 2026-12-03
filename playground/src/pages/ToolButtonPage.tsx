import * as React from "react"
import {
  Language as LanguageIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu"
import { ToolButton } from "@/components/ui/tool-button"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const baseCode = `const [search, setSearch] = React.useState(true)

return (
  <div className="flex flex-wrap items-center gap-[var(--bh-space-xxs-2)]">
    <ToolButton icon={<TuneIcon />}>Tools</ToolButton>
    <ToolButton icon={<LanguageIcon />} onPressedChange={setSearch} pressed={search}>
      Search
    </ToolButton>
    <ToolButton chevron>Atlas 2</ToolButton>
  </div>
)`

function BaseExample() {
  const [search, setSearch] = React.useState(true)

  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-xxs-2)]">
      <ToolButton icon={<TuneIcon />}>Tools</ToolButton>
      <ToolButton icon={<LanguageIcon />} onPressedChange={setSearch} pressed={search}>
        Search
      </ToolButton>
      <ToolButton chevron>Atlas 2</ToolButton>
    </div>
  )
}

function ToggleExample() {
  const [search, setSearch] = React.useState(false)

  return (
    <ToolButton icon={<LanguageIcon />} onPressedChange={setSearch} pressed={search}>
      Search
    </ToolButton>
  )
}

export function ToolButtonPage() {
  return (
    <ComponentDocPage
      componentId="tool-button"
      title="Tool Button"
      description="A compact text button for dense toolbars, such as the one inside Agent Input."
      base={{ children: <BaseExample />, code: baseCode }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "toggle",
    title: "Toggle",
    code: `const [search, setSearch] = React.useState(false)

return (
  <ToolButton icon={<LanguageIcon />} onPressedChange={setSearch} pressed={search}>
    Search
  </ToolButton>
)`,
    children: <ToggleExample />,
  },
  {
    id: "menu",
    title: "Menu trigger",
    code: `<Menu>
  <MenuTrigger asChild>
    <ToolButton icon={<TuneIcon />}>Tools</ToolButton>
  </MenuTrigger>
  <MenuContent align="start">
    <MenuItem>Deep research</MenuItem>
    <MenuItem>Code review</MenuItem>
  </MenuContent>
</Menu>`,
    children: (
      <Menu>
        <MenuTrigger asChild>
          <ToolButton icon={<TuneIcon />}>Tools</ToolButton>
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem>Deep research</MenuItem>
          <MenuItem>Code review</MenuItem>
        </MenuContent>
      </Menu>
    ),
  },
  {
    id: "icon-only",
    title: "Icon only",
    code: `<div className="flex items-center gap-[var(--bh-space-xxs-2)]">
  <ToolButton icon={<TuneIcon />} iconOnly>
    Tools
  </ToolButton>
  <ToolButton icon={<LanguageIcon />} iconOnly pressed>
    Search
  </ToolButton>
</div>`,
    children: (
      <div className="flex items-center gap-[var(--bh-space-xxs-2)]">
        <ToolButton icon={<TuneIcon />} iconOnly>
          Tools
        </ToolButton>
        <ToolButton icon={<LanguageIcon />} iconOnly pressed>
          Search
        </ToolButton>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<div className="flex items-center gap-[var(--bh-space-xxs-2)]">
  <ToolButton disabled icon={<TuneIcon />}>
    Tools
  </ToolButton>
  <ToolButton chevron disabled>
    Atlas 2
  </ToolButton>
</div>`,
    children: (
      <div className="flex items-center gap-[var(--bh-space-xxs-2)]">
        <ToolButton disabled icon={<TuneIcon />}>
          Tools
        </ToolButton>
        <ToolButton chevron disabled>
          Atlas 2
        </ToolButton>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="flex items-center gap-[var(--bh-space-xxs-2)]">
  <ToolButton icon={<TuneIcon />}>الأدوات</ToolButton>
  <ToolButton icon={<LanguageIcon />} pressed>
    بحث
  </ToolButton>
  <ToolButton chevron>أطلس 2</ToolButton>
</div>`,
    children: (
      <div dir="rtl" className="flex items-center gap-[var(--bh-space-xxs-2)]">
        <ToolButton icon={<TuneIcon />}>الأدوات</ToolButton>
        <ToolButton icon={<LanguageIcon />} pressed>
          بحث
        </ToolButton>
        <ToolButton chevron>أطلس 2</ToolButton>
      </div>
    ),
  },
]
