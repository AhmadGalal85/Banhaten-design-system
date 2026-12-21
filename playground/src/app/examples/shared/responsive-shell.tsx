import * as React from "react"
import { Menu as MenuIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { SidebarProvider } from "@/components/ui/sidebar"
import { blockClass } from "./block"

/** Full navigation on the web, a collapsible rail on tablets and a menu on phones. */
export function ResponsiveShell({ children, sidebar, className = "" }: {
  children: React.ReactNode
  sidebar: React.ReactNode
  className?: string
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const navId = React.useId()
  const [layout, setLayout] = React.useState("wide")
  const [expanded, setExpanded] = React.useState(true)

  React.useLayoutEffect(() => {
    const node = root.current
    if (!node) return
    let previous = ""
    const measure = () => {
      const width = node.clientWidth
      if (!width) return
      const next = width < 640 ? "phone" : width < 1152 ? "rail" : "wide"
      if (next === previous) return
      previous = next
      setLayout(next)
      setExpanded(next === "wide")
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const phone = layout === "phone"
  return (
    <div ref={root} className={`${blockClass} flex w-full flex-1 flex-col`}>
      <SidebarProvider
        collapsed={!phone && !expanded}
        onCollapsedChange={(collapsed) => setExpanded(!collapsed)}
        className={`flex flex-1 items-stretch @max-[640px]/block:flex-col ${className}`}
      >
        {phone && (
          <div className="flex border-b border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-2">
            <Button
              aria-controls={navId}
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
              size="sm"
              variant="ghost"
            >
              <MenuIcon />
              {expanded ? "Close menu" : "Menu"}
            </Button>
          </div>
        )}
        <div
          id={navId}
          hidden={phone && !expanded}
          className="shrink-0 [--bh-sidebar-min-height:0px] [&>[data-slot=sidebar]]:h-full @max-[640px]/block:[&>[data-slot=sidebar]]:w-full"
        >
          {sidebar}
        </div>
        {children}
      </SidebarProvider>
    </div>
  )
}
