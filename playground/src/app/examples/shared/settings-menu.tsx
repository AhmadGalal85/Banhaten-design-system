import * as React from "react"
import { Menu as SettingsMenuIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"

export function SettingsMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  return (
    <>
      <Button
        className="self-start @min-5xl/block:hidden"
        size="sm"
        variant="secondary"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <SettingsMenuIcon />
        Settings menu
      </Button>
      <div id={id} className={open ? "w-full @min-5xl/block:contents" : "hidden @min-5xl/block:contents"}>
        {children}
      </div>
    </>
  )
}
