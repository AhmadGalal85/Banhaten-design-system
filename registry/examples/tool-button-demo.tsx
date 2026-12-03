import * as React from "react"
import {
  Language as LanguageIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ToolButton } from "@/components/ui/tool-button"

export function ToolButtonDemo() {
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
