import * as React from "react"

import type { PlaygroundPage } from "./navigation"

type DocsTocItem = {
  depth: 2 | 3
  id: string
  label: string
}

function readTocItems(content: HTMLElement, page: PlaygroundPage): DocsTocItem[] {
  const pageRoot = document.getElementById(page)
  // Some foundation pages have section anchors without a canonical page root.
  const scope = pageRoot && content.contains(pageRoot) ? pageRoot : content
  const seen = new Set<string>()

  return Array.from(scope.querySelectorAll<HTMLElement>("section[id], h2[id], h3[id]"))
    .flatMap((node): DocsTocItem[] => {
      if (!node.id || node.id === page || seen.has(node.id)) return []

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
    .slice(0, 12)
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
  if (items.length === 0) return null

  return (
    <aside className="hidden border-s border-border px-6 py-10 xl:block">
      <div className="sticky top-24 grid gap-3 text-sm">
        <p className="font-medium">On This Page</p>
        <nav className="grid gap-2">
          {items.map(item => (
            <a
              key={item.id}
              className={item.depth === 3
                ? "ms-2.5 -me-0.5 block truncate rounded-sm px-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:shadow-[var(--elevation-component-focus-outline)]"
                : "-mx-0.5 block truncate rounded-sm px-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:shadow-[var(--elevation-component-focus-outline)]"}
              href={`#${item.id}`}
              title={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  )
}

function titleFromId(id: string) {
  return id.split("-").filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" ")
}
