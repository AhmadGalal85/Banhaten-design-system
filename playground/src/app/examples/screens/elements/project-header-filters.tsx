import * as React from "react"
import {
  Add as AddIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  Share as ShareIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Input } from "@/components/ui/input"
import { Tag } from "@/components/ui/tag"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A project header: breadcrumbs, the project name with its status, share and new-task actions, and a search with active filter tags.",
  components: ["Breadcrumbs", "Badge", "Button", "Input", "Tag"],
}

const initialFilters = ["Assigned to me", "Due this week"]

export function Screen() {
  const [filters, setFilters] = React.useState(initialFilters)

  return (
    <section
      aria-label="Website refresh"
      className={`${blockClass} flex w-full max-w-[768px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-01)]`}
    >
      <Breadcrumbs
        aria-label="Breadcrumb"
        items={[
          { label: "Projects" },
          { label: "Marketing" },
          { label: "Website refresh", current: true },
        ]}
        separator="chevron"
      />

      <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
            <h1 className="m-0 bh-text-heading-xl-medium text-[var(--bh-content-default)]">Website refresh</h1>
            <Badge badgeStyle="light" color="green" size="lg" type="dot">
              On track
            </Badge>
          </div>
          <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
            <Button size="md" variant="secondary">
              <ShareIcon aria-hidden="true" data-icon="inline-start" />
              Share
            </Button>
            <Button size="md">
              <AddIcon aria-hidden="true" data-icon="inline-start" />
              New task
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
          <Input
            aria-label="Search tasks"
            className="w-[224px] @max-lg/block:w-full"
            leadingIcon={<SearchIcon aria-hidden="true" />}
            placeholder="Search tasks"
            size="sm"
          />
          {filters.map((filter) => (
            <Tag
              key={filter}
              closeLabel={`Remove ${filter}`}
              onClose={() => setFilters((current) => current.filter((item) => item !== filter))}
              showCloseButton
              size="md"
            >
              {filter}
            </Tag>
          ))}
          <Button size="sm" variant="ghost">
            <FilterListIcon aria-hidden="true" data-icon="inline-start" />
            Filters
          </Button>
        </div>
      </div>
    </section>
  )
}
