import * as React from "react"
import {
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  VitalSigns as VitalSignsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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

const variantsCode = `const tabItems = ["Departures", "Arrivals", "Tickets", "Delays", "Saved"]

return (
  <div className="grid w-full gap-6">
    <Tabs ariaLabel="Underline sections" items={tabItems} variant="underline" />
    <Tabs ariaLabel="Segment sections" items={tabItems} variant="segment" />
    <Tabs ariaLabel="Rounded sections" items={tabItems} variant="rounded" />
    <Tabs ariaLabel="Pill sections" items={tabItems} variant="pill" />
  </div>
)`

const sizesCode = `<div className="grid w-full gap-6">
  {(["sm", "md", "lg"] as const).map((size) => (
    <div key={size} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{size}</p>
      <Tabs
        ariaLabel={\`Sections \${size}\`}
        items={["Departures", "Arrivals", "Tickets"]}
        size={size}
        variant="segment"
      />
    </div>
  ))}
</div>`

const comfortableCode = `<Tabs
  ariaLabel="Leave request views"
  items={["All requests · 32", "Needs my approval · 2", "Drafts · 5"]}
  size="comfortable"
/>`

const fullWidthCode = `<Tabs
  ariaLabel="Sections full width"
  fullWidth
  items={["Departures", "Arrivals", "Tickets"]}
  variant="segment"
/>`

const defaultSelectedCode = `<Tabs
  ariaLabel="Sections"
  defaultActiveIndex={1}
  items={["Departures", "Arrivals", "Tickets"]}
/>`

const panelsCode = `<Tabs
  ariaLabel="Banha station"
  items={[
    {
      label: "Departures",
      content: (
        <p className="text-sm text-muted-foreground">
          Next train to Cairo leaves at 07:40.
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
          Coach 3, seat 42 on the 07:40 to Cairo.
        </p>
      ),
    },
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

const controlledCode = `const controlledItems = ["Departures", "Arrivals", "Tickets"]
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
)`

const iconsCode = `import {
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  VitalSigns as VitalSignsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"

<TabsRoot className="w-full" defaultValue="overview">
  <TabsList aria-label="Workspace" variant="rounded">
    <TabsTrigger value="overview">
      <span className="inline-flex items-center gap-2">
        <DashboardIcon className="size-4" />
        Overview
      </span>
    </TabsTrigger>
    <TabsTrigger value="activity">
      <span className="inline-flex items-center gap-2">
        <VitalSignsIcon className="size-4" />
        Activity
      </span>
    </TabsTrigger>
    <TabsTrigger value="files">
      <span className="inline-flex items-center gap-2">
        <DescriptionIcon className="size-4" />
        Files
      </span>
    </TabsTrigger>
  </TabsList>
  <TabsContent value="overview">
    <p className="text-sm text-muted-foreground">Clinic booking app, due 30 Nov.</p>
  </TabsContent>
  <TabsContent value="activity">
    <p className="text-sm text-muted-foreground">Malek left 3 comments today.</p>
  </TabsContent>
  <TabsContent value="files">
    <p className="text-sm text-muted-foreground">12 screens and 2 logo files.</p>
  </TabsContent>
</TabsRoot>`

const rtlCode = `<div dir="rtl" className="grid w-full gap-6">
  <Tabs
    ariaLabel="الأقسام"
    dir="rtl"
    items={["المغادرة", "الوصول", "التذاكر", "التأخيرات", "المحفوظة"]}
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
            قطار القاهرة التالي يغادر 07:40.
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
    variant="segment"
  />
</div>`

export function TabsPage() {
  return (
    <ComponentDocPage
      componentId="tabs"
      title="Tabs"
      description="Switches between related views on the same page."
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
    code: sizesCode,
    children: (
      <div className="grid w-full gap-6">
        {tabsSizes.map((size) => (
          <div key={size.id} className="grid gap-2">
            <p className="text-sm text-[var(--bh-content-subtle)]">{size.label}</p>
            <Tabs
              ariaLabel={`Sections ${size.label}`}
              items={["Departures", "Arrivals", "Tickets"]}
              size={size.id}
              variant="segment"
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "comfortable",
    title: "Comfortable",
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
    code: fullWidthCode,
    children: (
      <Tabs
        ariaLabel="Sections full width"
        fullWidth
        items={["Departures", "Arrivals", "Tickets"]}
        variant="segment"
      />
    ),
  },
  {
    id: "default-selected",
    title: "Default selected",
    code: defaultSelectedCode,
    children: (
      <Tabs
        ariaLabel="Sections"
        defaultActiveIndex={1}
        items={["Departures", "Arrivals", "Tickets"]}
      />
    ),
  },
  {
    id: "panels",
    title: "With panels",
    code: panelsCode,
    children: (
      <Tabs
        ariaLabel="Banha station"
        items={[
          {
            label: "Departures",
            content: (
              <p className="text-sm text-muted-foreground">
                Next train to Cairo leaves at 07:40.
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
                Coach 3, seat 42 on the 07:40 to Cairo.
              </p>
            ),
          },
        ]}
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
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
    code: controlledCode,
    children: <ControlledTabsExample />,
  },
  {
    id: "composition",
    title: "With icons",
    code: iconsCode,
    children: (
      <TabsRoot className="w-full" defaultValue="overview">
        <TabsList aria-label="Workspace" variant="rounded">
          <TabsTrigger value="overview">
            <span className="inline-flex items-center gap-2">
              <DashboardIcon className="size-4" />
              Overview
            </span>
          </TabsTrigger>
          <TabsTrigger value="activity">
            <span className="inline-flex items-center gap-2">
              <VitalSignsIcon className="size-4" />
              Activity
            </span>
          </TabsTrigger>
          <TabsTrigger value="files">
            <span className="inline-flex items-center gap-2">
              <DescriptionIcon className="size-4" />
              Files
            </span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="text-sm text-muted-foreground">Clinic booking app, due 30 Nov.</p>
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
    title: "Right to left",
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
          fullWidth
          items={[
            {
              label: "المغادرة",
              content: (
                <p className="text-sm text-muted-foreground">
                  قطار القاهرة التالي يغادر 07:40.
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
          variant="segment"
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
