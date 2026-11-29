import * as React from "react"

import type { PlaygroundPage } from "./navigation"

type DocsTocItem = {
  depth: 2 | 3
  id: string
  label: string
}

/** Enough for a page's sections plus one entry per example. */
const maxTocItems = 48

function readTocItems(content: HTMLElement, page: PlaygroundPage): DocsTocItem[] {
  const pageRoot = document.getElementById(page)
  // Some foundation pages have section anchors without a canonical page root.
  const scope = pageRoot && content.contains(pageRoot) ? pageRoot : content
  const seen = new Set<string>()

  return Array.from(scope.querySelectorAll<HTMLElement>("section[id], h2[id], h3[id]"))
    .flatMap((node): DocsTocItem[] => {
      if (!node.id || node.id === page || seen.has(node.id)) return []
      // Headings inside a live preview belong to the component shown (a
      // panel or dialog title), not to the docs page.
      if (node.closest("[data-docs-example-preview], [data-demo-mode]")) return []

      const heading = node.matches("h2,h3")
        ? node
        : node.querySelector<HTMLElement>("h2,h3")
      // A wrapping section must not borrow a nested section's heading.
      if (heading && node.matches("section") && heading.closest("section[id]") !== node) return []

      const label = heading?.textContent?.trim() || titleFromId(node.id)
      if (!label) return []
      seen.add(node.id)

      return [{ depth: heading?.tagName === "H3" ? 3 : 2, id: node.id, label }]
    })
    .slice(0, maxTocItems)
}

/** The id of the last entry whose target has scrolled past the top third of the viewport. */
function useActiveTocId(items: DocsTocItem[]) {
  const [activeId, setActiveId] = React.useState<string | undefined>()

  React.useEffect(() => {
    if (items.length === 0) return
    let frame: number | undefined

    function update() {
      frame = undefined
      const line = window.innerHeight / 3
      let current = items[0]?.id
      for (const item of items) {
        const target = document.getElementById(item.id)
        if (!target) continue
        if (target.getBoundingClientRect().top <= line) current = item.id
        else break
      }
      setActiveId(current)
    }

    function schedule() {
      if (frame !== undefined) return
      // A hidden pane never fires animation frames; a timeout still runs.
      frame = window.setTimeout(update, 50)
    }

    update()
    // Capture scrolls from the docs scroll container as well as the window.
    window.addEventListener("scroll", schedule, { capture: true, passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule, { capture: true })
      window.removeEventListener("resize", schedule)
      if (frame !== undefined) window.clearTimeout(frame)
    }
  }, [items])

  return activeId
}

export function DocsOnThisPage({ page }: { page: PlaygroundPage }) {
  const [snapshot, setSnapshot] = React.useState<{ page: PlaygroundPage; items: DocsTocItem[] }>({ page, items: [] })

  React.useEffect(() => {
    const content = document.querySelector<HTMLElement>("[data-docs-content]")
    if (!content) return
    let frame: number | undefined

    function scheduleUpdate() {
      if (frame !== undefined) return
      frame = window.requestAnimationFrame(() => {
        frame = undefined
        const items = readTocItems(content!, page)
        setSnapshot(previous => previous.page === page &&
          previous.items.length === items.length &&
          previous.items.every((item, index) => item.id === items[index].id && item.label === items[index].label && item.depth === items[index].depth)
          ? previous : { page, items })
      })
    }

    // Lazy routes and asynchronously loaded sections can arrive after the first frame.
    const observer = new MutationObserver(scheduleUpdate)
    observer.observe(content, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["id"],
    })
    scheduleUpdate()

    return () => {
      observer.disconnect()
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [page])

  const items = snapshot.page === page ? snapshot.items : []
  const activeId = useActiveTocId(items)
  if (items.length === 0) return null

  return (
    <aside className="hidden border-s border-border px-6 py-10 xl:block">
      {/* Opaque and painted last (z-10): this sticky scroller gets its own GPU
          layer, and Chrome keeps ClearType only on an opaque layer. */}
      <div className="docs-code-scroll sticky top-24 z-10 grid max-h-[calc(100vh-8rem)] gap-3 overflow-x-hidden overflow-y-auto bg-background px-0.5 text-sm">
        <p className="font-medium">On This Page</p>
        <nav className="grid gap-2">
          {items.map(item => {
            const active = item.id === activeId
            return (
              <a
                key={item.id}
                aria-current={active ? "location" : undefined}
                className={[
                  "block truncate rounded-sm px-0.5 text-xs transition-colors outline-none hover:text-foreground focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]",
                  item.depth === 3 ? "ms-2.5 -me-0.5" : "-mx-0.5",
                  active ? "font-medium text-foreground" : "text-muted-foreground",
                ].join(" ")}
                href={`#${item.id}`}
                title={item.label}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

function titleFromId(id: string) {
  return id.split("-").filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" ")
}
