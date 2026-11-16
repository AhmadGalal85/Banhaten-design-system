import { DownloadIcon, PlusIcon } from "lucide-react"

import {
  Toolbar,
  ToolbarBadge,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarMoreButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
  ToolbarText,
} from "@/components/ui/toolbar"

export function ToolbarDemo() {
  return (
    <div className="grid w-full max-w-5xl gap-[var(--bh-space-3xl-16)]">
      <Toolbar layout="split" wrap>
        <ToolbarSection grow wrap>
          <ToolbarSearch aria-label="Search books" placeholder="Title or author..." width="default" />
          <ToolbarSelect value="Textbooks" />
          <ToolbarSelect value="Low stock" />
          <ToolbarFilterButton />
        </ToolbarSection>
        <ToolbarSection wrap align="end">
          <ToolbarMoreButton />
          <ToolbarButton variant="soft">
            <DownloadIcon data-icon="inline-start" />
            Export
          </ToolbarButton>
          <ToolbarButton>
            <PlusIcon data-icon="inline-start" />
            Add book
          </ToolbarButton>
        </ToolbarSection>
      </Toolbar>

      <Toolbar layout="split" wrap>
        <ToolbarSection grow wrap>
          <ToolbarSearch aria-label="Find a patient" placeholder="Name or phone..." width="default" />
          <ToolbarBadge>8 selected</ToolbarBadge>
          <ToolbarButton variant="link">Clear filters</ToolbarButton>
        </ToolbarSection>
        <ToolbarSection wrap align="end">
          <ToolbarMoreButton />
          <ToolbarButton variant="soft">Export selected</ToolbarButton>
          <ToolbarButton>Send SMS</ToolbarButton>
        </ToolbarSection>
      </Toolbar>

      <Toolbar wrap>
        <ToolbarSection wrap>
          <ToolbarButton>Koshary</ToolbarButton>
          <ToolbarButton variant="soft">Fiteer</ToolbarButton>
          <ToolbarButton variant="soft">Open now</ToolbarButton>
          <ToolbarButton variant="soft">Free delivery</ToolbarButton>
          <ToolbarButton variant="soft">
            <span aria-hidden="true" data-icon="inline-start">
              1
            </span>
            Filters - 1
          </ToolbarButton>
          <ToolbarButton variant="link">Clear</ToolbarButton>
        </ToolbarSection>
      </Toolbar>

      <Toolbar layout="split" wrap>
        <ToolbarSection wrap>
          <ToolbarText>Filter by</ToolbarText>
          <ToolbarSelect value="Kafr El-Gazzar" />
          <ToolbarButton variant="soft">More filters</ToolbarButton>
          <ToolbarButton variant="ghost">Save segment</ToolbarButton>
        </ToolbarSection>
        <ToolbarSection align="end" grow>
          <ToolbarSearch aria-label="Search clients" placeholder="Business name..." width="default" />
        </ToolbarSection>
      </Toolbar>
    </div>
  )
}
