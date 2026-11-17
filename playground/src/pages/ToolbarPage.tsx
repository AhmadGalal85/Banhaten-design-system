/// <reference types="vite/client" />

import * as React from "react"
import {
  DownloadIcon,
  FilterIcon,
  MoreVerticalIcon,
  PlusIcon,
} from "lucide-react"

import {
  Toolbar,
  ToolbarBadge,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarIconButton,
  ToolbarMoreButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
  ToolbarSpacer,
  ToolbarText,
} from "@/components/ui/toolbar"
import { cn } from "@/lib/utils"
import { CollectionFilterBarDemo } from "../../../registry/examples/collection-filter-bar-demo"
import collectionFilterBarSource from "../../../registry/examples/collection-filter-bar-demo.tsx?raw"
import { ControlDensityContractDemo } from "../../../registry/examples/control-density-contract-demo"
import controlDensityContractSource from "../../../registry/examples/control-density-contract-demo.tsx?raw"
import { ResultsToolbarDemo } from "../../../registry/examples/results-toolbar-demo"
import resultsToolbarSource from "../../../registry/examples/results-toolbar-demo.tsx?raw"
import {
  ComponentDocPage,
  type DocAlternative,
} from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import {
  toolbarControlWidths,
  toolbarStyles,
  type ToolbarBreakpoint,
  type ToolbarDirection,
  type ToolbarStyleId,
} from "./shared/specs"

const baseCode = `import { DownloadIcon, PlusIcon } from "lucide-react"

import {
  Toolbar,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarMoreButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
} from "@/components/ui/toolbar"

export function ToolbarBase() {
  return (
    <Toolbar aria-label="Style 02 toolbar" layout="split" wrap className="w-full">
      <ToolbarSection grow wrap>
        <ToolbarSearch aria-label="Search books" placeholder="Title or author..." width="default" />
        <ToolbarSection wrap>
          <ToolbarSelect value="Textbooks" width="compact" />
          <ToolbarSelect value="Low stock" width="compact" />
          <ToolbarFilterButton />
        </ToolbarSection>
      </ToolbarSection>
      <ToolbarSection align="end" wrap>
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
  )
}`

const filterFieldsCode = `<Toolbar aria-label="Style 01 toolbar" layout="split" wrap className="w-full">
  <ToolbarSection grow wrap>
    <ToolbarSearch aria-label="Find an order" placeholder="Search orders..." width="default" />
    <ToolbarSection wrap>
      <ToolbarSelect value="Atrib" width="compact" />
      <ToolbarSelect value="On the way" width="compact" />
      <ToolbarFilterButton />
    </ToolbarSection>
  </ToolbarSection>
  <ToolbarSection align="end">
    <ToolbarSelect value="Cash" width="compact" />
  </ToolbarSection>
</Toolbar>`

const selectionActionsCode = `<Toolbar aria-label="Style 03 toolbar" layout="split" wrap className="w-full">
  <ToolbarSection grow wrap>
    <ToolbarSearch aria-label="Find a patient" placeholder="Name or phone..." width="default" />
    <ToolbarSection wrap>
      <ToolbarButton variant="link">Clear filters</ToolbarButton>
      <ToolbarBadge>8 selected</ToolbarBadge>
    </ToolbarSection>
  </ToolbarSection>
  <ToolbarSection align="end" wrap>
    <ToolbarMoreButton />
    <ToolbarButton variant="soft">Export selected</ToolbarButton>
    <ToolbarButton>Send SMS</ToolbarButton>
  </ToolbarSection>
</Toolbar>`

const groupedFieldsCode = `<Toolbar aria-label="Style 04 toolbar" layout="split" wrap className="w-full">
  <ToolbarSection grow wrap>
    <ToolbarSelect value="Banha to Cairo" width="compact" />
    <ToolbarSelect value="In transit" width="compact" />
    <ToolbarFilterButton />
  </ToolbarSection>
  <ToolbarSection align="end" wrap>
    <ToolbarSearch aria-label="Track a shipment" placeholder="Tracking number..." width="default" />
    <ToolbarSelect value="Group by truck" width="default" />
  </ToolbarSection>
</Toolbar>`

const fieldGridCode = `<Toolbar aria-label="Style 05 toolbar" layout="stack" className="w-full">
  <ToolbarSection wrap>
    {["Engineering", "Third year", "Sunday", "Hall 4", "Lecture"].map((value) => (
      <ToolbarSelect key={value} className="flex-1" value={value} width="compact" />
    ))}
  </ToolbarSection>
  <ToolbarSection>
    <ToolbarButton variant="link">Show all filters</ToolbarButton>
  </ToolbarSection>
</Toolbar>`

const inlineSearchCode = `<Toolbar aria-label="Style 06 toolbar" layout="wrap" wrap className="w-full">
  <ToolbarSection grow wrap>
    <ToolbarSelect value="Vitamins" width="compact" />
    <ToolbarSelect value="Farid Nada St." width="compact" />
    <ToolbarSelect value="Within 3 months" width="compact" />
    <ToolbarFilterButton />
    <ToolbarSearch
      aria-label="Find a medicine"
      className="ms-auto"
      placeholder="Name or barcode..."
      width="default"
    />
  </ToolbarSection>
</Toolbar>`

const filterChipsCode = `<Toolbar aria-label="Style 07 toolbar" layout="wrap" wrap className="w-full">
  <ToolbarSection wrap>
    <ToolbarButton>Koshary</ToolbarButton>
    <ToolbarButton variant="soft">Fiteer</ToolbarButton>
    <ToolbarButton variant="soft">Open now</ToolbarButton>
    <ToolbarButton variant="soft">Free delivery</ToolbarButton>
    <ToolbarButton variant="soft">
      <FilterIcon data-icon="inline-start" />
      Filters - 1
    </ToolbarButton>
    <ToolbarButton variant="link">Clear</ToolbarButton>
  </ToolbarSection>
</Toolbar>`

const savedSegmentCode = `<Toolbar aria-label="Style 08 toolbar" layout="split" wrap className="w-full">
  <ToolbarSection grow wrap>
    <ToolbarText>Filter by</ToolbarText>
    <ToolbarSelect value="Kafr El-Gazzar" width="compact" />
    <ToolbarButton variant="soft">More filters</ToolbarButton>
    <ToolbarButton variant="ghost">Save segment</ToolbarButton>
  </ToolbarSection>
  <ToolbarSection align="end">
    <ToolbarSearch aria-label="Search clients" placeholder="Business name..." width="default" />
  </ToolbarSection>
</Toolbar>`

const layoutsCode = `{["inline", "split", "stack", "wrap"].map((layout) => (
  <Toolbar
    key={layout}
    aria-label={\`\${layout} layout toolbar\`}
    layout={layout}
    wrap={layout === "wrap"}
  >
    <ToolbarSection grow>
      <ToolbarSearch aria-label="Search books" width="default" />
    </ToolbarSection>
    <ToolbarSection align="end">
      <ToolbarSelect value="Status" width="compact" />
      <ToolbarButton>Add book</ToolbarButton>
    </ToolbarSection>
  </Toolbar>
))}`

const buttonVariantsCode = `<Toolbar aria-label="Toolbar button variants" wrap>
  <ToolbarSection wrap>
    <ToolbarButton variant="default">Primary</ToolbarButton>
    <ToolbarButton variant="soft">Soft</ToolbarButton>
    <ToolbarButton variant="outline">Outline</ToolbarButton>
    <ToolbarButton variant="ghost">Ghost</ToolbarButton>
    <ToolbarButton variant="link">Link</ToolbarButton>
  </ToolbarSection>
</Toolbar>

<Toolbar aria-label="Toolbar button sizes" wrap>
  <ToolbarSection wrap>
    <ToolbarButton size="md">Small</ToolbarButton>
    <ToolbarButton size="default">Default</ToolbarButton>
    <ToolbarIconButton aria-label="Filters" size="icon-md">
      <FilterIcon />
    </ToolbarIconButton>
    <ToolbarIconButton aria-label="More actions" size="icon">
      <MoreVerticalIcon />
    </ToolbarIconButton>
  </ToolbarSection>
</Toolbar>`

const controlWidthsCode = `{["compact", "default", "full", "auto"].map((width) => (
  <Toolbar key={width} aria-label={\`\${width} control width\`} wrap>
    <ToolbarSection grow wrap>
      <ToolbarSearch aria-label={\`Search (\${width})\`} width={width} />
      <ToolbarSelect value="Status" width={width} />
    </ToolbarSection>
  </Toolbar>
))}`

const partsCode = `<Toolbar aria-label="Toolbar parts" wrap>
  <ToolbarSection wrap>
    <ToolbarText>Filter by</ToolbarText>
    <ToolbarSelect value="Textbooks" width="compact" />
    <ToolbarBadge>24 selected</ToolbarBadge>
    <ToolbarBadge variant="brand">3 filters</ToolbarBadge>
  </ToolbarSection>
  <ToolbarSpacer />
  <ToolbarSection align="end">
    <ToolbarFilterButton />
    <ToolbarMoreButton />
  </ToolbarSection>
</Toolbar>`

const statesCode = `<Toolbar aria-label="Toolbar disabled and invalid states" layout="split" wrap>
  <ToolbarSection grow wrap>
    <ToolbarSearch aria-label="Search books" disabled width="default" />
    <ToolbarSelect disabled value="Status" width="compact" />
    <ToolbarFilterButton disabled />
  </ToolbarSection>
  <ToolbarSection align="end" wrap>
    <ToolbarButton disabled variant="soft">Export</ToolbarButton>
    <ToolbarButton disabled>Add book</ToolbarButton>
    <ToolbarButton aria-invalid variant="outline">Invalid filter</ToolbarButton>
  </ToolbarSection>
</Toolbar>`

const mobileCode = `<Toolbar
  aria-label="Style 02 toolbar"
  layout="stack"
  className="w-[390px] max-w-full"
>
  <ToolbarSection grow stack className="w-full">
    <ToolbarSearch aria-label="Search books" placeholder="Title or author..." width="full" />
    <ToolbarSection wrap className="w-full">
      <ToolbarSelect className="flex-1" value="Textbooks" width="full" />
      <ToolbarSelect className="flex-1" value="Low stock" width="full" />
      <ToolbarFilterButton />
    </ToolbarSection>
  </ToolbarSection>
  <ToolbarSection align="end" wrap className="w-full justify-start">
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
</Toolbar>`

const rtlCode = `<div dir="rtl" className="grid w-full gap-4">
  <Toolbar aria-label="شريط أدوات التصفية" dir="rtl" layout="split" wrap>
    <ToolbarSection grow wrap>
      <ToolbarSearch aria-label="ابحث عن طلب" placeholder="ابحث في الطلبات..." width="default" />
      <ToolbarSelect value="أتريب" width="compact" />
      <ToolbarSelect value="في الطريق" width="compact" />
      <ToolbarFilterButton label="الفلاتر" />
    </ToolbarSection>
    <ToolbarSection align="end" wrap>
      <ToolbarMoreButton label="إجراءات أخرى" />
      <ToolbarButton variant="soft">
        <DownloadIcon data-icon="inline-start" />
        تصدير
      </ToolbarButton>
      <ToolbarButton>
        <PlusIcon data-icon="inline-start" />
        طلب جديد
      </ToolbarButton>
    </ToolbarSection>
  </Toolbar>

  <Toolbar aria-label="شريط التحديد" dir="rtl" layout="split" wrap>
    <ToolbarSection grow wrap>
      <ToolbarText>تصفية حسب</ToolbarText>
      <ToolbarSelect value="نقدًا" width="compact" />
      <ToolbarBadge>24 محدد</ToolbarBadge>
      <ToolbarButton variant="link">مسح الفلاتر</ToolbarButton>
    </ToolbarSection>
    <ToolbarSection align="end" wrap>
      <ToolbarButton variant="soft">Export selected</ToolbarButton>
      <ToolbarButton>تعديل جماعي</ToolbarButton>
    </ToolbarSection>
  </Toolbar>
</div>`

export function ToolbarPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="toolbar"
      title="Toolbar"
      description="Filter Toolbar from the Figma component set, built as a token-only layout primitive: native Tab-order group semantics, all eight filter and action styles, four root layouts, search and select field widths, button variants, chips, summaries, desktop and mobile breakpoints, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: (
          <div className="w-full">
            <ToolbarPattern
              breakpoint="desktop"
              direction={direction}
              styleId="style-02"
            />
          </div>
        ),
        code: baseCode,
        description:
          "The Style 02 desktop layout group: search and field filters at the start, overflow, export, and primary create actions at the end. Each enabled control remains in the native Tab sequence.",
      }}
      anatomy={{
        description:
          "Toolbar is a compound primitive, so each measurable inline part is inspected on its own: the search field, the select trigger, the action button, and the summary badge.",
        options: [
          {
            id: "part",
            label: "Part",
            values: [
              { id: "search", label: "Search" },
              { id: "select", label: "Select" },
              { id: "button", label: "Button" },
              { id: "badge", label: "Badge" },
            ],
          },
          {
            id: "width",
            label: "Width",
            values: [
              { id: "compact", label: "compact" },
              { id: "default", label: "default" },
              { id: "auto", label: "auto" },
            ],
          },
          {
            id: "variant",
            label: "Variant",
            values: [
              { id: "default", label: "primary" },
              { id: "soft", label: "soft" },
              { id: "outline", label: "outline" },
              { id: "ghost", label: "ghost" },
              { id: "link", label: "link" },
            ],
          },
        ],
        render: (selection) => {
          const width = selection.width as "compact" | "default" | "auto"

          if (selection.part === "search") {
            return <ToolbarSearch aria-label="Search books" width={width} />
          }

          if (selection.part === "select") {
            return <ToolbarSelect value="Status" width={width} />
          }

          if (selection.part === "badge") {
            return <ToolbarBadge>24 selected</ToolbarBadge>
          }

          return (
            <ToolbarButton
              variant={
                selection.variant as
                  | "default"
                  | "soft"
                  | "outline"
                  | "ghost"
                  | "link"
              }
            >
              <PlusIcon data-anatomy-label="icon" data-icon="inline-start" />
              Add book
            </ToolbarButton>
          )
        },
      }}
      alternatives={getToolbarAlternatives(direction)}
    />
  )
}

function getToolbarAlternatives(direction: Direction): DocAlternative[] {
  return [
    {
      id: "collection-filter-bar",
      title: "Golden recipe: collection filters",
      description:
        "A full-width search with a platform-aware shortcut, two real date pickers, two functional selects, and one reset action. Every control uses the default 36px density contract; width utilities only control responsive layout.",
      code: collectionFilterBarSource,
      children: (
        <div dir={direction} className="w-full">
          <CollectionFilterBarDemo />
        </div>
      ),
    },
    {
      id: "results-toolbar",
      title: "Golden recipe: results toolbar",
      description:
        "Result context, a content-width cards-per-row segmented control, and a selection action share one semantic density without hand-built numeric buttons.",
      code: resultsToolbarSource,
      children: (
        <div dir={direction} className="w-full">
          <ResultsToolbarDemo />
        </div>
      ),
    },
    {
      id: "control-density-contract",
      title: "Control density contract",
      description:
        "Input, Select, Date Picker, Button, Segmented Control, and Toolbar Search align to the same measured 32px, 36px, and 40px rows without local geometry overrides.",
      code: controlDensityContractSource,
      children: <ControlDensityContractDemo />,
    },
    {
      id: "filter-fields",
      title: "Filter fields",
      description:
        "Style 01: a native Tab-order group with a leading search, two field filters, the filter icon, and one trailing value select.",
      code: filterFieldsCode,
      children: (
        <div className="w-full">
          <ToolbarPattern
            breakpoint="desktop"
            direction={direction}
            styleId="style-01"
          />
        </div>
      ),
    },
    {
      id: "selection-actions",
      title: "Selection actions",
      description:
        "Style 03: clear link, selected-count badge, overflow, export selected, and a text message to the selected patients.",
      code: selectionActionsCode,
      children: (
        <div className="w-full">
          <ToolbarPattern
            breakpoint="desktop"
            direction={direction}
            styleId="style-03"
          />
        </div>
      ),
    },
    {
      id: "grouped-fields",
      title: "Grouped fields",
      description:
        "Style 04: compact filter fields on the start side balanced by search and a group-by field at the end.",
      code: groupedFieldsCode,
      children: (
        <div className="w-full">
          <ToolbarPattern
            breakpoint="desktop"
            direction={direction}
            styleId="style-04"
          />
        </div>
      ),
    },
    {
      id: "field-grid",
      title: "Field grid",
      description:
        "Style 05: a dense five-field filter row stacked above a show-all-filters link, for dashboards where density beats actions.",
      code: fieldGridCode,
      children: (
        <div className="w-full">
          <ToolbarPattern
            breakpoint="desktop"
            direction={direction}
            styleId="style-05"
          />
        </div>
      ),
    },
    {
      id: "inline-search",
      title: "Inline search",
      description:
        "Style 06: three filters and the filter icon read before a trailing search pushed to the end with a logical margin.",
      code: inlineSearchCode,
      children: (
        <div className="w-full">
          <ToolbarPattern
            breakpoint="desktop"
            direction={direction}
            styleId="style-06"
          />
        </div>
      ),
    },
    {
      id: "filter-chips",
      title: "Filter chips",
      description:
        "Style 07: an active quick filter, soft filter buttons, an applied-filter count, and a clear link behaving as a button group.",
      code: filterChipsCode,
      children: (
        <div className="w-full">
          <ToolbarPattern
            breakpoint="desktop"
            direction={direction}
            styleId="style-07"
          />
        </div>
      ),
    },
    {
      id: "saved-segment",
      title: "Saved segment",
      description:
        "Style 08: a filter-by label, the active field, more filters, save segment, and a trailing search.",
      code: savedSegmentCode,
      children: (
        <div className="w-full">
          <ToolbarPattern
            breakpoint="desktop"
            direction={direction}
            styleId="style-08"
          />
        </div>
      ),
    },
    {
      id: "layouts",
      title: "Layouts",
      description:
        "The four root layouts: inline packs children from the start, split pushes groups apart, stack becomes rows, and wrap centers a single wrapped line.",
      code: layoutsCode,
      children: (
        <div className="grid w-full gap-6">
          {(["inline", "split", "stack", "wrap"] as const).map((layout) => (
            <div key={layout} className="grid min-w-0 gap-2">
              <p className="font-mono text-[11px] uppercase tracking-normal text-muted-foreground">
                {layout}
              </p>
              <Toolbar
                aria-label={`${layout} layout toolbar`}
                dir={direction}
                layout={layout}
                wrap={layout === "wrap"}
              >
                <ToolbarSection grow>
                  <ToolbarSearch aria-label="Search books" width="default" />
                </ToolbarSection>
                <ToolbarSection align="end">
                  <ToolbarSelect value="Status" width="compact" />
                  <ToolbarButton>Add book</ToolbarButton>
                </ToolbarSection>
              </Toolbar>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "button-variants",
      title: "Button variants and sizes",
      description:
        "ToolbarButton follows Button construction: five emphasis levels and four sizes, including the two square icon sizes used by the filter and overflow buttons.",
      code: buttonVariantsCode,
      children: (
        <div className="grid w-full gap-4">
          <Toolbar aria-label="Toolbar button variants" dir={direction} wrap>
            <ToolbarSection wrap>
              <ToolbarButton variant="default">Primary</ToolbarButton>
              <ToolbarButton variant="soft">Soft</ToolbarButton>
              <ToolbarButton variant="outline">Outline</ToolbarButton>
              <ToolbarButton variant="ghost">Ghost</ToolbarButton>
              <ToolbarButton variant="link">Link</ToolbarButton>
            </ToolbarSection>
          </Toolbar>
          <Toolbar aria-label="Toolbar button sizes" dir={direction} wrap>
            <ToolbarSection wrap>
              <ToolbarButton size="md">Small</ToolbarButton>
              <ToolbarButton size="default">Default</ToolbarButton>
              <ToolbarIconButton aria-label="Filters" size="icon-md">
                <FilterIcon />
              </ToolbarIconButton>
              <ToolbarIconButton aria-label="More actions" size="icon">
                <MoreVerticalIcon />
              </ToolbarIconButton>
            </ToolbarSection>
          </Toolbar>
        </div>
      ),
    },
    {
      id: "control-widths",
      title: "Control widths",
      description:
        "Search and select triggers share one width scale: compact is half the field token, default is the full field token, full fills the row, and auto hugs its content.",
      code: controlWidthsCode,
      children: (
        <div className="grid w-full gap-5">
          {toolbarControlWidths.map((width) => (
            <div key={width.id} className="grid min-w-0 gap-2">
              <p className="font-mono text-[11px] uppercase tracking-normal text-muted-foreground">
                {width.label} · {width.token}
              </p>
              <Toolbar
                aria-label={`${width.label} control width toolbar`}
                dir={direction}
                wrap
              >
                <ToolbarSection grow wrap>
                  <ToolbarSearch
                    aria-label={`Search books (${width.label})`}
                    width={width.id}
                  />
                  <ToolbarSelect value="Status" width={width.id} />
                </ToolbarSection>
              </Toolbar>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "parts",
      title: "Text, badges, and spacer",
      description:
        "ToolbarText labels a field group, ToolbarBadge carries neutral or brand summaries, and ToolbarSpacer pushes the trailing icon actions to the end edge.",
      code: partsCode,
      children: (
        <div className="w-full">
          <Toolbar aria-label="Toolbar parts" dir={direction} wrap>
            <ToolbarSection wrap>
              <ToolbarText>Filter by</ToolbarText>
              <ToolbarSelect value="Textbooks" width="compact" />
              <ToolbarBadge>24 selected</ToolbarBadge>
              <ToolbarBadge variant="brand">3 filters</ToolbarBadge>
            </ToolbarSection>
            <ToolbarSpacer />
            <ToolbarSection align="end">
              <ToolbarFilterButton />
              <ToolbarMoreButton />
            </ToolbarSection>
          </Toolbar>
        </div>
      ),
    },
    {
      id: "states",
      title: "Disabled and invalid",
      description:
        "Disabled search, select, and action buttons drop to the disabled interactive tokens, and aria-invalid switches a button to the danger border and focus shadow.",
      code: statesCode,
      children: (
        <div className="w-full">
          <Toolbar
            aria-label="Toolbar disabled and invalid states"
            dir={direction}
            layout="split"
            wrap
          >
            <ToolbarSection grow wrap>
              <ToolbarSearch
                aria-label="Search books"
                disabled
                width="default"
              />
              <ToolbarSelect disabled value="Status" width="compact" />
              <ToolbarFilterButton disabled />
            </ToolbarSection>
            <ToolbarSection align="end" wrap>
              <ToolbarButton disabled variant="soft">
                Export
              </ToolbarButton>
              <ToolbarButton disabled>Add book</ToolbarButton>
              <ToolbarButton aria-invalid variant="outline">
                Invalid filter
              </ToolbarButton>
            </ToolbarSection>
          </Toolbar>
        </div>
      ),
    },
    {
      id: "mobile",
      title: "Mobile breakpoint",
      description:
        "All eight Figma styles at 390px: the root switches to the stack layout, sections stack, and fields take the full row width without any alternate component API.",
      code: mobileCode,
      children: (
        <div className="grid w-full gap-4 xl:grid-cols-2">
          {toolbarStyles.map((style) => (
            <article
              key={style.id}
              className="min-w-0 overflow-hidden rounded-lg border border-border bg-background"
            >
              <div className="border-b border-border px-4 py-3">
                <h4 className="text-sm font-semibold">{style.label}</h4>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {style.summary}
                </p>
              </div>
              <div className="min-w-0 overflow-auto bg-muted/20 p-4">
                <ToolbarPattern
                  breakpoint="mobile"
                  direction={direction}
                  styleId={style.id}
                />
              </div>
            </article>
          ))}
        </div>
      ),
    },
    {
      id: "rtl",
      title: "RTL",
      description:
        "Arabic content mirrors section order, search and select icon sides, and button icon offsets. Mixed English labels still resolve their own direction through dir=\"auto\".",
      code: rtlCode,
      children: (
        <div dir="rtl" className="grid w-full gap-4">
          <Toolbar
            aria-label="شريط أدوات التصفية"
            dir="rtl"
            layout="split"
            wrap
          >
            <ToolbarSection grow wrap>
              <ToolbarSearch
                aria-label="ابحث عن طلب"
                placeholder="ابحث في الطلبات..."
                width="default"
              />
              <ToolbarSelect value="أتريب" width="compact" />
              <ToolbarSelect value="في الطريق" width="compact" />
              <ToolbarFilterButton label="الفلاتر" />
            </ToolbarSection>
            <ToolbarSection align="end" wrap>
              <ToolbarMoreButton label="إجراءات أخرى" />
              <ToolbarButton variant="soft">
                <DownloadIcon data-icon="inline-start" />
                تصدير
              </ToolbarButton>
              <ToolbarButton>
                <PlusIcon data-icon="inline-start" />
                طلب جديد
              </ToolbarButton>
            </ToolbarSection>
          </Toolbar>

          <Toolbar aria-label="شريط التحديد" dir="rtl" layout="split" wrap>
            <ToolbarSection grow wrap>
              <ToolbarText>تصفية حسب</ToolbarText>
              <ToolbarSelect value="نقدًا" width="compact" />
              <ToolbarBadge>24 محدد</ToolbarBadge>
              <ToolbarButton variant="link">مسح الفلاتر</ToolbarButton>
            </ToolbarSection>
            <ToolbarSection align="end" wrap>
              <ToolbarButton variant="soft">Export selected</ToolbarButton>
              <ToolbarButton>تعديل جماعي</ToolbarButton>
            </ToolbarSection>
          </Toolbar>
        </div>
      ),
    },
  ]
}

function ToolbarPattern({
  breakpoint,
  direction,
  styleId,
}: {
  breakpoint: ToolbarBreakpoint
  direction: ToolbarDirection
  styleId: ToolbarStyleId
}) {
  const isMobile = breakpoint === "mobile"
  const fieldWidth = isMobile ? "full" : "compact"
  const searchWidth = isMobile ? "full" : "default"
  const rootClassName = isMobile ? "w-[390px] max-w-full" : "w-full"
  const stackClassName = isMobile ? "w-full" : undefined
  const nestedRowClassName = isMobile ? "w-full" : undefined
  const flexFieldClassName = isMobile ? "flex-1" : undefined

  if (styleId === "style-01") {
    return (
      <Toolbar
        aria-label="Style 01 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Find an order" placeholder="Search orders..." width={searchWidth} />
          <ToolbarSection wrap className={nestedRowClassName}>
            <ToolbarSelect className={flexFieldClassName} value="Atrib" width={fieldWidth} />
            <ToolbarSelect className={flexFieldClassName} value="On the way" width={fieldWidth} />
            <ToolbarFilterButton />
          </ToolbarSection>
        </ToolbarSection>
        <ToolbarSection align="end" className={stackClassName}>
          <ToolbarSelect value="Cash" width={isMobile ? "full" : "compact"} />
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-02") {
    return (
      <Toolbar
        aria-label="Style 02 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Search books" placeholder="Title or author..." width={searchWidth} />
          <ToolbarSection wrap className={nestedRowClassName}>
            <ToolbarSelect className={flexFieldClassName} value="Textbooks" width={fieldWidth} />
            <ToolbarSelect className={flexFieldClassName} value="Low stock" width={fieldWidth} />
            <ToolbarFilterButton />
          </ToolbarSection>
        </ToolbarSection>
        <ToolbarSection align="end" wrap className={cn(stackClassName, isMobile && "justify-start")}>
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
    )
  }

  if (styleId === "style-03") {
    return (
      <Toolbar
        aria-label="Style 03 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Find a patient" placeholder="Name or phone..." width={searchWidth} />
          <ToolbarSection wrap className={nestedRowClassName}>
            <ToolbarButton variant="link">Clear filters</ToolbarButton>
            <ToolbarBadge>8 selected</ToolbarBadge>
          </ToolbarSection>
        </ToolbarSection>
        <ToolbarSection align="end" wrap className={cn(stackClassName, isMobile && "justify-start")}>
          <ToolbarMoreButton />
          <ToolbarButton variant="soft">Export selected</ToolbarButton>
          <ToolbarButton>Send SMS</ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-04") {
    return (
      <Toolbar
        aria-label="Style 04 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow wrap className={nestedRowClassName}>
          <ToolbarSelect className={flexFieldClassName} value="Banha to Cairo" width={fieldWidth} />
          <ToolbarSelect className={flexFieldClassName} value="In transit" width={fieldWidth} />
          <ToolbarFilterButton />
        </ToolbarSection>
        <ToolbarSection align="end" stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Track a shipment" placeholder="Tracking number..." width={searchWidth} />
          <ToolbarSelect value="Group by truck" width={isMobile ? "full" : "default"} />
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-05") {
    return (
      <Toolbar
        aria-label="Style 05 toolbar"
        dir={direction}
        layout="stack"
        className={rootClassName}
      >
        <ToolbarSection wrap className={nestedRowClassName}>
          {["Engineering", "Third year", "Sunday", "Hall 4", "Lecture"].map((value) => (
            <ToolbarSelect
              key={value}
              className={cn(isMobile ? "flex-[1_1_10rem]" : "flex-1")}
              value={value}
              width={isMobile ? "full" : "compact"}
            />
          ))}
        </ToolbarSection>
        <ToolbarSection>
          <ToolbarButton variant="link">Show all filters</ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-06") {
    return (
      <Toolbar
        aria-label="Style 06 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "wrap"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow wrap className={nestedRowClassName}>
          <ToolbarSelect className={flexFieldClassName} value="Vitamins" width={fieldWidth} />
          <ToolbarSelect className={flexFieldClassName} value="Farid Nada St." width={fieldWidth} />
          <ToolbarSelect className={flexFieldClassName} value="Within 3 months" width={fieldWidth} />
          <ToolbarFilterButton />
          <ToolbarSearch
            aria-label="Find a medicine"
            className={isMobile ? undefined : "ms-auto"}
            placeholder="Name or barcode..."
            width={searchWidth}
          />
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-07") {
    return (
      <Toolbar
        aria-label="Style 07 toolbar"
        dir={direction}
        layout="wrap"
        wrap
        className={rootClassName}
      >
        <ToolbarSection wrap>
          <ToolbarButton>Koshary</ToolbarButton>
          <ToolbarButton variant="soft">Fiteer</ToolbarButton>
          <ToolbarButton variant="soft">Open now</ToolbarButton>
          <ToolbarButton variant="soft">Free delivery</ToolbarButton>
          <ToolbarButton variant="soft">
            <FilterIcon data-icon="inline-start" />
            Filters - 1
          </ToolbarButton>
          <ToolbarButton variant="link">Clear</ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    )
  }

  return (
    <Toolbar
      aria-label="Style 08 toolbar"
      dir={direction}
      layout={isMobile ? "stack" : "split"}
      wrap={!isMobile}
      className={rootClassName}
    >
      <ToolbarSection grow wrap className={nestedRowClassName}>
        <ToolbarText>Filter by</ToolbarText>
        <ToolbarSelect className={flexFieldClassName} value="Kafr El-Gazzar" width={fieldWidth} />
        <ToolbarButton variant="soft">More filters</ToolbarButton>
        <ToolbarButton variant="ghost">Save segment</ToolbarButton>
      </ToolbarSection>
      <ToolbarSection align="end" className={stackClassName}>
        <ToolbarSearch aria-label="Search clients" placeholder="Business name..." width={searchWidth} />
      </ToolbarSection>
    </Toolbar>
  )
}
