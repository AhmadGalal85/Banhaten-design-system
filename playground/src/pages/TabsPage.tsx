import * as React from "react"
import {
  ActivityIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  SettingsIcon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
  type TabsSize,
  type TabsVariant,
} from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"

const tabItems = ["Departures", "Arrivals", "Tickets", "Delays", "Saved"]

const tabsVariants: Array<{ id: TabsVariant; label: string }> = [
  { id: "underline", label: "Underline" },
  { id: "segment", label: "Segment" },
  { id: "rounded", label: "Rounded" },
  { id: "pill", label: "Pill" },
  { id: "brand-pill", label: "Brand pill" },
]

const tabsSizes: Array<{ id: TabsSize; label: string }> = [
  { id: "lg", label: "lg" },
  { id: "md", label: "md" },
  { id: "sm", label: "sm" },
]

const baseCode = `import { Tabs } from "@/components/ui/tabs"

const tabItems = ["Departures", "Arrivals", "Tickets", "Delays", "Saved"]

export function TabsBase() {
  return <Tabs ariaLabel="Sections" items={tabItems} />
}`

const variantsCode = `<div className="grid gap-6">
  <Tabs ariaLabel="Sections" items={tabItems} variant="underline" />
  <Tabs ariaLabel="Sections" items={tabItems} variant="segment" />
  <Tabs ariaLabel="Sections" items={tabItems} variant="rounded" />
  <Tabs ariaLabel="Sections" items={tabItems} variant="pill" />
  <Tabs ariaLabel="Sections" items={tabItems} variant="brand-pill" />
</div>`

const sizesCode = `<div className="grid gap-6">
  {(["underline", "segment", "rounded"] as const).map((variant) => (
    <div key={variant} className="grid gap-3">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {variant}
      </p>
      {(["lg", "md", "sm"] as const).map((size) => (
        <Tabs
          key={size}
          ariaLabel={\`\${variant} \${size}\`}
          data-size={size}
          items={["Departures", "Arrivals", "Tickets"]}
          size={size}
          variant={variant}
        />
      ))}
    </div>
  ))}
</div>`

const comfortableCode = `<Tabs
  ariaLabel="Leave request views"
  items={["All requests · 32", "Needs my approval · 2", "Drafts · 5"]}
  size="comfortable"
/>`

const fullWidthCode = `<div className="grid gap-6">
  <Tabs ariaLabel="Sections" fullWidth items={["Departures", "Arrivals", "Tickets"]} />
  <Tabs
    ariaLabel="Sections"
    fullWidth
    items={["Departures", "Arrivals", "Tickets"]}
    variant="segment"
  />
  <Tabs
    ariaLabel="Sections"
    fullWidth
    items={["Departures", "Arrivals", "Tickets"]}
    variant="rounded"
  />
</div>`

const panelsCode = `<Tabs
  ariaLabel="Banha station"
  items={[
    { label: "Departures", content: <p>Next train to Ramses leaves at 07:40.</p> },
    { label: "Arrivals", content: <p>The 09:10 from Alexandria is on time.</p> },
    { label: "Tickets", content: <p>Coach 3, seat 42 on the 07:40 to Ramses.</p> },
  ]}
/>`

const disabledCode = `<Tabs
  ariaLabel="Payroll sections"
  items={[
    "Overview",
    "Payslips",
    { label: "Bonuses", disabled: true },
    { label: "Exports", disabled: true },
  ]}
  variant="segment"
/>`

const controlledCode = `import * as React from "react"

import { Button } from "@/components/ui/button"
import { Tabs } from "@/components/ui/tabs"

const controlledItems = ["Departures", "Arrivals", "Tickets"]

export function ControlledTabs() {
  const [value, setValue] = React.useState("arrivals")
  const [activeIndex, setActiveIndex] = React.useState(1)

  return (
    <div className="grid gap-4">
      <Tabs
        ariaLabel="Controlled sections"
        items={controlledItems}
        onActiveIndexChange={setActiveIndex}
        onValueChange={setValue}
        value={value}
        variant="segment"
      />
      <div className="flex flex-wrap items-center gap-2">
        {controlledItems.map((item, index) => (
          <Button
            key={item}
            onClick={() => setValue(item.toLowerCase())}
            size="sm"
            type="button"
            variant={index === activeIndex ? "default" : "outline"}
          >
            {item}
          </Button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        value: <code>{value}</code> · activeIndex: <code>{activeIndex}</code>
      </p>
    </div>
  )
}`

const compositionCode = `import {
  ActivityIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  SettingsIcon,
} from "lucide-react"

import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@/components/ui/tabs"

<TabsRoot className="w-full" defaultValue="overview">
  <TabsList aria-label="Workspace" variant="rounded">
    <TabsTrigger value="overview">
      <span className="inline-flex items-center gap-2">
        <LayoutDashboardIcon className="size-4" />
        Overview
      </span>
    </TabsTrigger>
    <TabsTrigger value="activity">
      <span className="inline-flex items-center gap-2">
        <ActivityIcon className="size-4" />
        Activity
      </span>
    </TabsTrigger>
    <TabsTrigger value="files">
      <span className="inline-flex items-center gap-2">
        <FileTextIcon className="size-4" />
        Files
      </span>
    </TabsTrigger>
    <TabsTrigger disabled value="settings">
      <span className="inline-flex items-center gap-2">
        <SettingsIcon className="size-4" />
        Settings
      </span>
    </TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Atrib Clinics app, due 30 Nov.</TabsContent>
  <TabsContent value="activity">Malek left 3 comments today.</TabsContent>
  <TabsContent value="files">12 screens and 2 logo files.</TabsContent>
</TabsRoot>`

const rtlCode = `<div dir="rtl" className="grid gap-6">
  <Tabs
    ariaLabel="الأقسام"
    dir="rtl"
    items={["المغادرة", "الوصول", "التذاكر", "التأخيرات", "المحفوظة"]}
  />
  <Tabs
    ariaLabel="الأقسام"
    dir="rtl"
    items={["المغادرة", "الوصول", "التذاكر"]}
    variant="segment"
  />
  <Tabs
    ariaLabel="الأقسام"
    dir="rtl"
    fullWidth
    items={[
      { label: "المغادرة", content: <p>قطار رمسيس التالي يغادر 07:40.</p> },
      { label: "الوصول", content: <p>قطار 09:10 من الإسكندرية في موعده.</p> },
      { label: "التذاكر", disabled: true },
    ]}
    variant="rounded"
  />
</div>`

export function TabsPage() {
  return (
    <ComponentDocPage
      componentId="tabs"
      title="Tabs"
      description="Radix Tabs-backed local navigation with underline, segmented, and rounded treatments across size, full-width, disabled, panelled, controlled, composed, LTR, and RTL states."
      base={{
        children: <Tabs ariaLabel="Sections" items={tabItems} />,
        code: baseCode,
        description:
          "The default underline treatment at size md, hugging its content. Every alternative below varies one axis of this same component.",
      }}
      anatomy={{
        description:
          "Measured from the live tab list. The row axis is size, so each treatment's height, inline padding, and gap are read back from the rendered component instead of hand-written.",
        measureSelector: "[data-slot=tabs-list]",
        options: [
          {
            id: "size",
            label: "Size",
            values: tabsSizes.map((size) => ({
              id: size.id,
              label: size.label,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: tabsVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
        ],
        render: (selection) => (
          <Tabs
            ariaLabel="Tabs anatomy"
            items={["Departures", "Arrivals"]}
            size={selection.size as TabsSize}
            variant={selection.variant as TabsVariant}
          />
        ),
      }}
      alternatives={tabsAlternatives}
    />
  )
}

const tabsAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Variants",
    description:
      "Underline, segment, rounded, pill, and brand pill. Underline sits on a bottom rule, segment and rounded share a neutral track and differ only in radius, and the two pill styles drop the track: the active tab is a radius-8 chip with a 1px inside outline (grey, or brand-tinted for brand-pill).",
    code: variantsCode,
    children: (
      <div className="grid w-full gap-6">
        {tabsVariants.map((variant) => (
          <Tabs
            key={variant.id}
            ariaLabel={`${variant.label} sections`}
            items={tabItems}
            variant={variant.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Three sizes per treatment. Only trigger height and inline padding change; the label type scale stays on the body md token.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-6">
        {tabsVariants.map((variant) => (
          <div key={variant.id} className="grid gap-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {variant.label}
            </p>
            {tabsSizes.map((size) => (
              <Tabs
                key={`${variant.id}-${size.id}`}
                ariaLabel={`${variant.label} ${size.label}`}
                data-size={size.id}
                items={["Departures", "Arrivals", "Tickets"]}
                size={size.id}
                variant={variant.id}
              />
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "comfortable",
    title: "Comfortable",
    description:
      "`size=\"comfortable\"` is the view navigation in an app page: underline tabs 48px tall and 8px apart, the active indicator drawn inside the tab, and no divider under the row.",
    code: comfortableCode,
    children: (
      <Tabs
        ariaLabel="Leave request views"
        items={["All requests · 32", "Needs my approval · 2", "Drafts · 5"]}
        size="comfortable"
      />
    ),
  },
  {
    id: "full-width",
    title: "Full width",
    description:
      "`fullWidth` stretches the list and gives triggers equal shares while labels fit. Intrinsic label width wins under pressure, so the list scrolls instead of letting labels overlap.",
    code: fullWidthCode,
    children: (
      <div className="grid w-full gap-6">
        {tabsVariants.map((variant) => (
          <Tabs
            key={variant.id}
            ariaLabel={`${variant.label} full width`}
            fullWidth
            items={["Departures", "Arrivals", "Tickets"]}
            variant={variant.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "panels",
    title: "With panels",
    description:
      "Give an item `content` and Tabs renders the matching Radix panel underneath, wired to the trigger through `aria-controls`.",
    code: panelsCode,
    children: (
      <Tabs
        ariaLabel="Banha station"
        items={[
          {
            label: "Departures",
            content: (
              <p className="text-sm text-muted-foreground">
                Next train to Ramses leaves at 07:40.
              </p>
            ),
          },
          {
            label: "Arrivals",
            content: (
              <p className="text-sm text-muted-foreground">
                The 09:10 from Alexandria is on time.
              </p>
            ),
          },
          {
            label: "Tickets",
            content: (
              <p className="text-sm text-muted-foreground">
                Coach 3, seat 42 on the 07:40 to Ramses.
              </p>
            ),
          },
        ]}
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled items",
    description:
      "A disabled item keeps its slot in the list, drops to the 60% opacity token, and is skipped by Radix roving focus.",
    code: disabledCode,
    children: (
      <Tabs
        ariaLabel="Payroll sections"
        items={[
          "Overview",
          "Payslips",
          { label: "Bonuses", disabled: true },
          { label: "Exports", disabled: true },
        ]}
        variant="segment"
      />
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    description:
      "`value` plus `onValueChange` drives selection from outside; `onActiveIndexChange` reports the same change as an index for list-driven state.",
    code: controlledCode,
    children: <ControlledTabsExample />,
  },
  {
    id: "composition",
    title: "Composed primitives",
    description:
      "`TabsRoot`, `TabsList`, `TabsTrigger`, and `TabsContent` compose directly when a trigger needs an icon or any markup the `items` shorthand cannot express.",
    code: compositionCode,
    children: (
      <TabsRoot className="w-full" defaultValue="overview">
        <TabsList aria-label="Workspace" variant="rounded">
          <TabsTrigger value="overview">
            <span className="inline-flex items-center gap-2">
              <LayoutDashboardIcon className="size-4" />
              Overview
            </span>
          </TabsTrigger>
          <TabsTrigger value="activity">
            <span className="inline-flex items-center gap-2">
              <ActivityIcon className="size-4" />
              Activity
            </span>
          </TabsTrigger>
          <TabsTrigger value="files">
            <span className="inline-flex items-center gap-2">
              <FileTextIcon className="size-4" />
              Files
            </span>
          </TabsTrigger>
          <TabsTrigger disabled value="settings">
            <span className="inline-flex items-center gap-2">
              <SettingsIcon className="size-4" />
              Settings
            </span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="text-sm text-muted-foreground">Atrib Clinics app, due 30 Nov.</p>
        </TabsContent>
        <TabsContent value="activity">
          <p className="text-sm text-muted-foreground">Malek left 3 comments today.</p>
        </TabsContent>
        <TabsContent value="files">
          <p className="text-sm text-muted-foreground">12 screens and 2 logo files.</p>
        </TabsContent>
      </TabsRoot>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic labels with `dir=\"rtl\"`: the list order, underline offset, segment track, and Radix arrow-key navigation all mirror from inherited direction alone.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-6">
        <Tabs
          ariaLabel="الأقسام"
          dir="rtl"
          items={["المغادرة", "الوصول", "التذاكر", "التأخيرات", "المحفوظة"]}
        />
        <Tabs
          ariaLabel="الأقسام"
          dir="rtl"
          items={["المغادرة", "الوصول", "التذاكر"]}
          variant="segment"
        />
        <Tabs
          ariaLabel="الأقسام"
          dir="rtl"
          fullWidth
          items={[
            {
              label: "المغادرة",
              content: (
                <p className="text-sm text-muted-foreground">
                  قطار رمسيس التالي يغادر 07:40.
                </p>
              ),
            },
            {
              label: "الوصول",
              content: (
                <p className="text-sm text-muted-foreground">
                  قطار 09:10 من الإسكندرية في موعده.
                </p>
              ),
            },
            { label: "التذاكر", disabled: true },
          ]}
          variant="rounded"
        />
      </div>
    ),
  },
]

const controlledItems = ["Departures", "Arrivals", "Tickets"]

function ControlledTabsExample() {
  const [value, setValue] = React.useState("arrivals")
  const [activeIndex, setActiveIndex] = React.useState(1)

  return (
    <div className="grid w-full gap-4">
      <Tabs
        ariaLabel="Controlled sections"
        items={controlledItems}
        onActiveIndexChange={setActiveIndex}
        onValueChange={setValue}
        value={value}
        variant="segment"
      />
      <div className="flex flex-wrap items-center gap-2">
        {controlledItems.map((item, index) => (
          <Button
            key={item}
            onClick={() => setValue(item.toLowerCase())}
            size="sm"
            type="button"
            variant={index === activeIndex ? "default" : "outline"}
          >
            {item}
          </Button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        value: <code>{value}</code> · activeIndex: <code>{activeIndex}</code>
      </p>
    </div>
  )
}
