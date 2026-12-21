import * as React from "react"
import { Search } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Input } from "@/components/ui/input"
import { ComponentPageHeader } from "../playground/shared"
import { getFilteredNavGroups, pageIcons } from "./navigation"

export function ComponentsPage() {
  const [query, setQuery] = React.useState("")
  const groups = getFilteredNavGroups(query).filter((group) => group.title !== "Foundation")

  return (
    <div className="mx-auto max-w-7xl [--bh-input-icon-size:18px]">
      <ComponentPageHeader
        title="Components"
        actions={
          <Input
            type="search"
            aria-label="Search components"
            placeholder="Search components"
            leadingIcon={<Search aria-hidden="true" />}
            hasLabel={false}
            hasHelperText={false}
            state={query ? "filled" : "default"}
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        }
      />
      {groups.length === 0 && (
        <p role="status" className="text-sm text-muted-foreground">No components found for “<bdi>{query}</bdi>”.</p>
      )}
      {groups.map((group) => (
        <section key={group.title} className="mb-10" aria-label={group.title}>
          {group.title !== "Components" && <h2 className="mb-4 text-xl font-semibold">{group.title}</h2>}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {group.pages.map((item) => {
              const Icon = pageIcons[item.id]
              return (
                <a
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-[var(--bh-border-focus)]"
                  href={item.href}
                >
                  <Icon className="size-[18px] shrink-0 text-[var(--bh-content-muted)]" aria-hidden="true" />
                  {item.label}
                </a>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
