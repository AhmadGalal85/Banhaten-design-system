import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import type { ReactElement } from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Checkbox, CheckboxCard } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import {
  Menu,
  MenuItem,
  MenuLabel,
  MenuProgress,
  MenuSeparator,
} from "@/components/ui/menu"
import { Pagination } from "@/components/ui/pagination"
import { ProgressSlider } from "@/components/ui/progress-slider"
import { RadioCard } from "@/components/ui/radio-card"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { SocialButton } from "@/components/ui/social-button"
import { Spinner } from "@/components/ui/spinner"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"

import { ActivityFeed } from "@/banban-components/ActivityFeed"
import { Banner } from "@/banban-components/Banner"
import { BannerBoard } from "@/banban-components/BannerBoard"
import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
} from "@/banban-components/Breadcrumbs"
import { CatalogComponentsShowcase } from "@/banban-components/CatalogComponentsShowcase"
import {
  CatalogContentDivider,
  CatalogDivider,
} from "@/banban-components/CatalogDivider"
import { CatalogTag } from "@/banban-components/CatalogTag"
import { CommandBar } from "@/banban-components/CommandBar"
import { FileUpload } from "@/banban-components/FileUpload"
import { IconExplorer } from "@/banban-components/IconExplorer"
import { OnboardingStepListItem } from "@/banban-components/OnboardingStepListItem"
import { PageHeader } from "@/banban-components/PageHeader"
import { Slideout } from "@/banban-components/Slideout"
import { Steps } from "@/banban-components/Steps"
import {
  Table as ExpandedTable,
  type TableColumn,
  type TableRowBase,
} from "@/banban-components/Table"
import { Tabs as ExpandedTabs } from "@/banban-components/Tabs"
import { Timeline } from "@/banban-components/Timeline"
import { TimelineShowcase } from "@/banban-components/TimelineShowcase"

const directions = ["ltr", "rtl"] as const

type Direction = (typeof directions)[number]
type SmokeCase = {
  name: string
  renderCase: (direction: Direction) => ReactElement
}

type TableSmokeRow = TableRowBase & {
  owner: string
  progress: number
  status: "Ready" | "Review"
}

const tableRows: TableSmokeRow[] = [
  { id: "tokens", owner: "Ahmed Galal", progress: 86, status: "Ready" },
  { id: "docs", owner: "Nora Ali", progress: 52, status: "Review" },
]

const tableColumns: TableColumn<TableSmokeRow>[] = [
  { id: "select", kind: "selection", width: 44 },
  {
    id: "owner",
    header: "Owner",
    item: (row) => ({ type: "avatarText", name: row.owner, caption: row.id }),
    minWidth: 180,
    width: "fill",
  },
  {
    id: "status",
    header: "Status",
    item: (row) => ({
      type: "badges",
      items: [
        {
          dot: true,
          label: row.status,
          tone: row.status === "Ready" ? "success" : "amber",
        },
      ],
    }),
    width: 120,
  },
  {
    id: "progress",
    header: "Progress",
    item: (row) => ({
      type: "progress",
      label: `${row.progress}%`,
      value: row.progress,
    }),
    width: 140,
  },
]

const coreCases: SmokeCase[] = [
  {
    name: "Accordion",
    renderCase: () => (
      <Accordion defaultValue="intro" type="single">
        <AccordionItem value="intro">
          <AccordionTrigger>Introduction</AccordionTrigger>
          <AccordionContent>Design system basics</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    name: "Avatar",
    renderCase: () => (
      <Avatar>
        <AvatarFallback>AG</AvatarFallback>
        <AvatarBadge />
      </Avatar>
    ),
  },
  {
    name: "Badge",
    renderCase: () => <Badge type="dot">Ready</Badge>,
  },
  {
    name: "Alert",
    renderCase: (direction) => (
      <Alert dir={direction} isExpandable status="warning" />
    ),
  },
  {
    name: "Button",
    renderCase: () => <Button>Save changes</Button>,
  },
  {
    name: "ButtonGroup",
    renderCase: () => (
      <ButtonGroup>
        <ButtonGroupItem aria-pressed={true}>Day</ButtonGroupItem>
        <ButtonGroupItem>Week</ButtonGroupItem>
      </ButtonGroup>
    ),
  },
  {
    name: "Checkbox",
    renderCase: () => (
      <div>
        <Checkbox aria-label="Accept" defaultChecked />
        <CheckboxCard defaultChecked label="Email updates" />
      </div>
    ),
  },
  {
    name: "Divider",
    renderCase: () => <Divider decorative type="dotted" />,
  },
  {
    name: "Input",
    renderCase: (direction) => (
      <Input dir={direction} label="Project" state="filled" valueText="Banhaten" />
    ),
  },
  {
    name: "Menu",
    renderCase: () => (
      <Menu>
        <MenuLabel label="Workspace" />
        <MenuItem>Dashboard</MenuItem>
        <MenuSeparator />
        <MenuItem kind="progress">
          <MenuProgress indicator="65%" label="Syncing" value={65} />
        </MenuItem>
      </Menu>
    ),
  },
  {
    name: "Pagination",
    renderCase: (direction) => <Pagination dir={direction} />,
  },
  {
    name: "ProgressSlider",
    renderCase: () => (
      <ProgressSlider aria-label="Upload progress" defaultValue={45} showTicks />
    ),
  },
  {
    name: "RadioCard",
    renderCase: (direction) => (
      <RadioCard checked direction={direction} label="Enterprise plan" />
    ),
  },
  {
    name: "Select",
    renderCase: (direction) => (
      <Select dir={direction} label="Owner" open value="Ahmed Galal">
        <SelectMenuItem label="Ahmed Galal" selected />
        <SelectMenuItem label="Nora Ali" />
      </Select>
    ),
  },
  {
    name: "Slider",
    renderCase: () => (
      <Slider aria-label="Volume" defaultValue={[20, 80]} showTicks />
    ),
  },
  {
    name: "SocialButton",
    renderCase: (direction) => <SocialButton dir={direction} platform="google" />,
  },
  {
    name: "Spinner",
    renderCase: () => <Spinner />,
  },
  {
    name: "Tag",
    renderCase: (direction) => (
      <Tag dir={direction} showCloseButton type="avatar">
        Design ops
      </Tag>
    ),
  },
  {
    name: "Textarea",
    renderCase: (direction) => (
      <Textarea dir={direction} state="filled" type="tags" />
    ),
  },
]

const expandedCases: SmokeCase[] = [
  {
    name: "ActivityFeed",
    renderCase: (direction) => (
      <ActivityFeed
        dir={direction}
        items={[
          {
            caption: "Updated tokens",
            label: "Ahmed",
            supportText: "published",
            type: "caption",
          },
        ]}
      />
    ),
  },
  {
    name: "Banner",
    renderCase: (direction) => (
      <Banner content="title-description" dir={direction} type="single-action" />
    ),
  },
  {
    name: "BannerBoard",
    renderCase: () => <BannerBoard />,
  },
  {
    name: "Breadcrumbs",
    renderCase: (direction) => (
      <Breadcrumbs
        dir={direction}
        items={[
          { href: "#", icon: <BreadcrumbHomeIcon />, label: "Home" },
          { href: "#", icon: <BreadcrumbFolderIcon />, label: "System" },
          { current: true, label: "Components" },
        ]}
        separator="chevron"
      />
    ),
  },
  {
    name: "CatalogComponentsShowcase",
    renderCase: () => <CatalogComponentsShowcase />,
  },
  {
    name: "CommandBar",
    renderCase: (direction) => (
      <CommandBar dir={direction} type="results" />
    ),
  },
  {
    name: "Expanded Divider",
    renderCase: (direction) => (
      <div>
        <CatalogDivider borderStyle="dotted" />
        <CatalogContentDivider dir={direction} label="Between sections" />
      </div>
    ),
  },
  {
    name: "FileUpload",
    renderCase: (direction) => <FileUpload dir={direction} />,
  },
  {
    name: "IconExplorer",
    renderCase: () => <IconExplorer />,
  },
  {
    name: "OnboardingStepListItem",
    renderCase: (direction) => (
      <OnboardingStepListItem dir={direction} label="Step" state="active" />
    ),
  },
  {
    name: "PageHeader",
    renderCase: (direction) => (
      <PageHeader
        dir={direction}
        tabs={{
          items: ["Overview", "Tokens", "Components"],
        }}
      />
    ),
  },
  {
    name: "Slideout",
    renderCase: (direction) => <Slideout dir={direction} />,
  },
  {
    name: "Steps",
    renderCase: (direction) => (
      <Steps dir={direction} direction="vertical" />
    ),
  },
  {
    name: "Table",
    renderCase: (direction) => (
      <ExpandedTable
        columns={tableColumns}
        dir={direction}
        rows={tableRows}
        selectedRowIds={["tokens"]}
      />
    ),
  },
  {
    name: "Tabs",
    renderCase: (direction) => (
      <ExpandedTabs dir={direction} items={["Overview", "Tokens", "Components"]} />
    ),
  },
  {
    name: "Expanded Tag",
    renderCase: (direction) => (
      <CatalogTag dir={direction} showCloseButton type="dot">
        Beta
      </CatalogTag>
    ),
  },
  {
    name: "Timeline",
    renderCase: (direction) => (
      <Timeline dir={direction} orientation="horizontal" />
    ),
  },
  {
    name: "TimelineShowcase",
    renderCase: () => <TimelineShowcase />,
  },
]

const smokeCases = [...coreCases, ...expandedCases]

describe.each(directions)("component smoke render in %s", (direction) => {
  it.each(smokeCases)("$name renders without runtime errors", (smokeCase) => {
    const { container } = render(
      <div data-smoke-case={smokeCase.name} dir={direction}>
        {smokeCase.renderCase(direction)}
      </div>
    )

    const root = container.querySelector("[data-smoke-case]")
    expect(root?.childElementCount).toBeGreaterThan(0)
  })
})
