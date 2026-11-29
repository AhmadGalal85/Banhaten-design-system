import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import type { ReactElement } from "react"
import { Line, LineChart, XAxis } from "recharts"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Autocomplete } from "@/components/ui/autocomplete"
import {
  AttributeCard,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupItem,
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/button-group"
import {
  arabicCarouselMessages,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Checkbox, CheckboxCard } from "@/components/ui/checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Calendar, DatePicker, DateRangePicker, RangeCalendar } from "@/components/ui/date-picker"
import { Divider } from "@/components/ui/divider"
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { InputOTP } from "@/components/ui/input-otp"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  MenuPreview,
  MenuItem,
  MenuItemSwitch,
  MenuLabel,
  MenuProgress,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from "@/components/ui/menu"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  ConfirmModal,
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalHeaderIcon,
  ModalSurface,
} from "@/components/ui/modal"
import { NativeSelect } from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import { Pagination } from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { ProgressSlider } from "@/components/ui/progress-slider"
import { RadioCard } from "@/components/ui/radio-card"
import { RadioField, RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectMenu, SelectMenuItem, SelectTrigger } from "@/components/ui/select"
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarToggle,
} from "@/components/ui/sidebar"
import {
  Skeleton,
  SkeletonAvatar,
  SkeletonButton,
  SkeletonCard,
  SkeletonForm,
  SkeletonInput,
  SkeletonList,
  SkeletonTable,
  SkeletonText,
} from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { SocialButton } from "@/components/ui/social-button"
import { DynamicSpinner, Spinner } from "@/components/ui/spinner"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { Toggle, ToggleField } from "@/components/ui/toggle"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Toolbar,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
} from "@/components/ui/toolbar"

import { ActivityFeed } from "@/banban-components/ActivityFeed"
import { ActivityHeatmap } from "@/banban-components/ActivityHeatmap"
import { Banner } from "@/banban-components/Banner"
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
import { FileUpload, FileUploadPresentation } from "@/banban-components/FileUpload"
import { OnboardingStepListItem } from "@/banban-components/OnboardingStepListItem"
import { PageHeader } from "@/banban-components/PageHeader"
import {
  Slideout,
  SlideoutBody,
  SlideoutClose,
  SlideoutContent,
  SlideoutFooter,
  SlideoutHeader,
  SlideoutTitle,
  SlideoutTrigger,
} from "@/components/ui/slideout"
import { HorizontalStepItem, Steps, VerticalStepItem } from "@/banban-components/Steps"
import {
  DataTable as ExpandedDataTable,
  Table as ExpandedTable,
  type TableColumn,
  type TableRowBase,
} from "@/banban-components/Table"
import { Tabs } from "@/components/ui/tabs"
import { DirectionProvider } from "@/hooks/use-direction"
import { Timeline, TimelineItem } from "@/banban-components/Timeline"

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
  { id: "docs", owner: "Laila Mansour", progress: 52, status: "Review" },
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

const autocompleteOptions = [
  { value: "ahmed", label: "Ahmed Galal", addonText: "Design system", itemType: "avatar" as const },
  { value: "nora", label: "Laila Mansour", addonText: "Product", itemType: "avatar" as const },
  { value: "layla", label: "Farida Mostafa", addonText: "Engineering", itemType: "avatar" as const },
]

const chartData = [
  { month: "Jan", visitors: 186 },
  { month: "Feb", visitors: 305 },
  { month: "Mar", visitors: 237 },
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
      <Alert
        actions={[{ label: "Review", onClick: () => undefined }]}
        dir={direction}
        isExpandable
        status="warning"
      />
    ),
  },
  {
    name: "AlertDialog",
    renderCase: (direction) => (
      <AlertDialog defaultOpen>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="danger">
            Delete project
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent dir={direction}>
          <AlertDialogHeader>
            <AlertDialogIcon intent="danger" />
            <AlertDialogTitle>Delete project?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    name: "AspectRatio",
    renderCase: () => (
      <AspectRatio ratio={4 / 3}>
        <div>Preview</div>
      </AspectRatio>
    ),
  },
  {
    name: "Autocomplete",
    renderCase: (direction) => (
      <Autocomplete
        defaultOpen
        defaultValue="ahmed"
        dir={direction}
        label="Owner"
        options={autocompleteOptions}
        placeholder="Search people"
      />
    ),
  },
  {
    name: "Button",
    renderCase: () => <Button>Save changes</Button>,
  },
  {
    name: "Attribute",
    renderCase: (direction) => (
      <AttributeCard dir={direction}>
        <AttributeList layout={direction === "rtl" ? "stacked" : "inline"}>
          <AttributeItem label="Name">Atrib Labs</AttributeItem>
          <AttributeItem label="Status">
            <Badge color="green" type="dot">
              Active
            </Badge>
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    name: "Card",
    renderCase: (direction) => (
      <Card
        dir={direction}
        orientation={direction === "rtl" ? "horizontal" : "vertical"}
        title="Card Title"
      />
    ),
  },
  {
    name: "Chart",
    renderCase: () => (
      <ChartContainer
        config={{
          visitors: {
            color: "var(--bh-chart-1)",
            label: "Visitors",
          },
        }}
      >
        <LineChart data={chartData}>
          <XAxis dataKey="month" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Line
            dataKey="visitors"
            stroke="var(--color-visitors)"
            type="monotone"
          />
        </LineChart>
      </ChartContainer>
    ),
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
    name: "Carousel",
    renderCase: (direction) => (
      <Carousel dir={direction}>
        <CarouselContent>
          <CarouselItem>Revenue</CarouselItem>
          <CarouselItem>Activation</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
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
    name: "Collapsible",
    renderCase: () => (
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Workspace details</CollapsibleTrigger>
        <CollapsibleContent>Billing and team settings.</CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    name: "Command",
    renderCase: () => (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="overview">
              Overview
              <CommandShortcut>⌘O</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    name: "ContextMenu",
    renderCase: (direction) => (
      <ContextMenu>
        <ContextMenuTrigger dir={direction}>Open actions</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Workspace</ContextMenuLabel>
          <ContextMenuItem>Open</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>Duplicate</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    name: "Toggle",
    renderCase: (direction) => (
      <div>
        <Toggle aria-label="Enable updates" defaultChecked />
        <ToggleField
          defaultChecked
          dir={direction}
          label="Email updates"
          description="Send activity notifications"
        />
      </div>
    ),
  },
  {
    name: "Divider",
    renderCase: () => <Divider decorative type="dotted" />,
  },
  {
    name: "DatePicker",
    renderCase: (direction) => (
      <div>
        <Calendar dir={direction} />
        <DatePicker
          defaultOpen
          defaultValue={new Date(2050, 6, 18)}
          dir={direction}
        />
        <RangeCalendar dir={direction} type="double-with-presets" />
        <DateRangePicker
          defaultOpen
          defaultValue={{
            from: new Date(2050, 6, 15),
            to: new Date(2050, 7, 23),
          }}
          dir={direction}
          type="double"
        />
      </div>
    ),
  },
  {
    name: "Field",
    renderCase: () => (
      <Field invalid>
        <FieldLabel>Email</FieldLabel>
        <FieldControl>
          <Input state="error" valueText="invalid-email" />
        </FieldControl>
        <FieldDescription>Use your work email address.</FieldDescription>
        <FieldError>Enter a valid email address.</FieldError>
      </Field>
    ),
  },
  {
    name: "HoverCard",
    renderCase: (direction) => (
      <HoverCard defaultOpen>
        <HoverCardTrigger dir={direction}>Ahmed Galal</HoverCardTrigger>
        <HoverCardContent dir={direction}>
          Product design systems and component libraries.
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    name: "Input",
    renderCase: (direction) => (
      <Input dir={direction} label="Project" state="filled" valueText="Banhaten" />
    ),
  },
  {
    name: "InputGroup",
    renderCase: () => (
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <InputGroupInput aria-label="Workspace URL" defaultValue="banhaten.design" />
        <InputGroupButton>Save</InputGroupButton>
      </InputGroup>
    ),
  },
  {
    name: "Label",
    renderCase: (direction) => (
      <div dir={direction} className="flex items-center gap-2">
        <Checkbox id={`smoke-label-${direction}`} />
        <Label htmlFor={`smoke-label-${direction}`} required>
          Accept terms
        </Label>
      </div>
    ),
  },
  {
    name: "Kbd",
    renderCase: () => (
      <div>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </div>
    ),
  },
  {
    name: "InputOTP",
    renderCase: (direction) => (
      <InputOTP
        defaultValue="482159"
        dir={direction}
        label="Verification code"
        name={`smoke-input-otp-${direction}`}
        state="filled"
      />
    ),
  },
  {
    name: "Menu",
    renderCase: () => (
      <MenuPreview>
        <MenuLabel label="Workspace" />
        <MenuItem>Dashboard</MenuItem>
        <MenuSeparator />
        <MenuItem kind="progress">
          <MenuProgress indicator="65%" label="Syncing" value={65} />
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    name: "Menubar",
    renderCase: (direction) => (
      <Menubar dir={direction}>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              New
              <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Export</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
  },
  {
    name: "Modal",
    renderCase: (direction) => (
      <ModalSurface dir={direction} size="sm">
        <ModalHeader>
          <ModalHeaderIcon />
          <h2>Modal title</h2>
        </ModalHeader>
        <ModalBody>Modal body</ModalBody>
        <ModalFooter>
          <ModalActions>
            <ModalActionButton variant="soft">Cancel</ModalActionButton>
            <ModalActionButton>Confirm</ModalActionButton>
          </ModalActions>
        </ModalFooter>
      </ModalSurface>
    ),
  },
  {
    name: "NativeSelect",
    renderCase: (direction) => (
      <NativeSelect
        defaultValue="design"
        dir={direction}
        label="Workspace"
        options={[
          { label: "Design", value: "design" },
          { label: "Engineering", value: "engineering" },
        ]}
      />
    ),
  },
  {
    name: "NavigationMenu",
    renderCase: (direction) => (
      <NavigationMenu dir={direction}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Platform</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#overview">Overview</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
    ),
  },
  {
    name: "Pagination",
    renderCase: (direction) => <Pagination dir={direction} />,
  },
  {
    name: "Popover",
    renderCase: (direction) => (
      <Popover defaultOpen>
        <PopoverTrigger asChild>
          <Button size="md" variant="outline">
            Open popover
          </Button>
        </PopoverTrigger>
        <PopoverContent align="center" dir={direction} size="sm">
          <PopoverTitle>Popover title</PopoverTitle>
          <PopoverDescription>Popover support text</PopoverDescription>
        </PopoverContent>
      </Popover>
    ),
  },
  {
    name: "Toolbar",
    renderCase: (direction) => (
      <Toolbar dir={direction} layout="split" wrap>
        <ToolbarSection grow wrap>
          <ToolbarSearch aria-label="Search records" />
          <ToolbarSelect value="Status" />
          <ToolbarFilterButton />
        </ToolbarSection>
        <ToolbarSection align="end" wrap>
          <ToolbarButton variant="soft">Export</ToolbarButton>
          <ToolbarButton>Create Object</ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    ),
  },
  {
    name: "Progress",
    renderCase: (direction) => (
      <Progress
        dir={direction}
        helperText="Helper text"
        label="Progress"
        showInfo
        showSpinner
        value={40}
      />
    ),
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
    name: "RadioGroup",
    renderCase: (direction) => (
      <div>
        <RadioGroup
          defaultValue="team"
          dir={direction}
          label="Workspace plan"
          name={`smoke-radio-group-${direction}`}
        >
          <RadioGroupItem value="starter" label="Starter" />
          <RadioGroupItem
            value="team"
            label="Team"
            description="Shared settings and approvals"
          />
          <RadioGroupItem disabled value="enterprise" label="Enterprise" />
        </RadioGroup>
        <RadioField
          defaultChecked
          label="Standalone radio field"
          name={`smoke-radio-field-${direction}`}
          value="standalone"
        />
      </div>
    ),
  },
  {
    name: "Select",
    renderCase: (direction) => (
      <Select dir={direction} label="Owner" open value="Ahmed Galal">
        <SelectMenuItem label="Ahmed Galal" selected />
        <SelectMenuItem label="Laila Mansour" />
      </Select>
    ),
  },
  {
    name: "Resizable",
    renderCase: () => (
      <ResizablePanelGroup className="h-24" direction="horizontal">
        <ResizablePanel defaultSize={60}>Preview</ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={40}>Details</ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    name: "ScrollArea",
    renderCase: () => (
      <ScrollArea className="h-24 w-48">
        <div>
          {Array.from({ length: 6 }, (_, index) => (
            <p key={index}>Row {index + 1}</p>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    name: "Sheet",
    renderCase: (direction) => (
      <Sheet defaultOpen>
        <SheetTrigger asChild>
          <Button size="md" variant="outline">
            Open sheet
          </Button>
        </SheetTrigger>
        <SheetContent dir={direction} side="end">
          <SheetHeader>
            <SheetTitle>Workspace settings</SheetTitle>
            <SheetDescription>Configure billing and team access.</SheetDescription>
          </SheetHeader>
          <SheetBody>Sheet body</SheetBody>
        </SheetContent>
      </Sheet>
    ),
  },
  {
    name: "Sidebar",
    renderCase: (direction) => (
      <SidebarProvider dir={direction}>
        <Sidebar>
          <SidebarHeader>
            Workspace
            <SidebarToggle />
            <SidebarTrigger aria-label="Sidebar trigger" />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active>Overview</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
        <SidebarInset>Content</SidebarInset>
      </SidebarProvider>
    ),
  },
  {
    name: "Skeleton",
    renderCase: () => (
      <div>
        <Skeleton />
        <SkeletonText lineCount={2} />
        <SkeletonAvatar />
        <SkeletonButton />
        <SkeletonInput />
        <SkeletonCard />
        <SkeletonList rows={2} />
        <SkeletonTable columns={3} rows={2} />
        <SkeletonForm fields={2} />
      </div>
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
    renderCase: () => (
      <div>
        <Spinner />
        <DynamicSpinner />
      </div>
    ),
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
  {
    name: "Toast",
    renderCase: (direction) => <Toaster dir={direction} />,
  },
  {
    name: "Tooltip",
    renderCase: (direction) => (
      <TooltipProvider delayDuration={0}>
        <Tooltip defaultOpen>
          <TooltipTrigger asChild>
            <Button size="icon" variant="secondary" aria-label="Tooltip trigger">
              i
            </Button>
          </TooltipTrigger>
          <TooltipContent
            dir={direction}
            pointerPosition="top-left"
            size="lg"
            supportText="Tooltip support text"
          >
            Tooltip title
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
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
    name: "ActivityHeatmap",
    renderCase: (direction) => (
      <ActivityHeatmap
        ariaLabel="Activity over two weeks"
        dir={direction}
        items={Array.from({ length: 14 }, (_, index) => ({
          id: String(index),
          label: `Activity level ${index % 5} of 4`,
          level: (index % 5) as 0 | 1 | 2 | 3 | 4,
        }))}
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
    name: "FileUploadPresentation",
    renderCase: (direction) => (
      <FileUploadPresentation
        dir={direction}
        files={[
          { id: "a", name: "Clinic brief.pdf" },
          { id: "b", name: "Floor plan.pdf" },
        ]}
      />
    ),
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
    renderCase: (direction) => (
      <Slideout defaultOpen>
        <SlideoutTrigger asChild>
          <Button size="md" variant="outline">
            Open filters
          </Button>
        </SlideoutTrigger>
        <SlideoutContent aria-describedby={undefined} dir={direction} variant="full">
          <SlideoutHeader>
            <SlideoutTitle>Filters</SlideoutTitle>
          </SlideoutHeader>
          <SlideoutBody>Slideout body</SlideoutBody>
        </SlideoutContent>
      </Slideout>
    ),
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
    name: "DataTable",
    renderCase: (direction) => (
      <ExpandedDataTable
        columns={tableColumns}
        dir={direction}
        pagination={{ pageSize: 1 }}
        rows={tableRows}
        search={{ label: "Search owners", placeholder: "Search owners..." }}
        selectedRowIds={["tokens"]}
      />
    ),
  },
  {
    name: "Tabs",
    renderCase: (direction) => (
      <Tabs dir={direction} items={["Overview", "Tokens", "Components"]} />
    ),
  },
  {
    name: "Timeline",
    renderCase: (direction) => (
      <Timeline dir={direction} orientation="horizontal" />
    ),
  },
]

const smokeCases = [...coreCases, ...expandedCases]

it("DataTable paginates and searches rows", () => {
  render(
    <ExpandedDataTable
      columns={tableColumns}
      pagination={{ pageSize: 1 }}
      rows={tableRows}
      search={{ label: "Search owners", placeholder: "Search owners..." }}
    />
  )

  expect(screen.getByText("Ahmed Galal")).toBeInTheDocument()

  fireEvent.click(screen.getByLabelText("Next page"))
  expect(screen.getByText("Laila Mansour")).toBeInTheDocument()

  fireEvent.change(screen.getByRole("searchbox", { name: "Search owners" }), {
    target: { value: "ahmed" },
  })

  expect(screen.getByText("Ahmed Galal")).toBeInTheDocument()
  expect(screen.queryByText("Laila Mansour")).not.toBeInTheDocument()
})

it("RadioGroup updates the selected native radio", () => {
  const changes: string[] = []

  render(
    <RadioGroup
      defaultValue="starter"
      label="Workspace plan"
      name="radio-group-interaction"
      onValueChange={(value) => changes.push(value)}
    >
      <RadioGroupItem value="starter" label="Starter" />
      <RadioGroupItem value="team" label="Team" />
    </RadioGroup>
  )

  expect(screen.getByLabelText("Starter")).toBeChecked()

  fireEvent.click(screen.getByLabelText("Team"))

  expect(screen.getByLabelText("Team")).toBeChecked()
  expect(changes).toContain("team")
})

it("FieldLabel does not mark optional invalid fields as required", () => {
  const { container } = render(
    <Field invalid>
      <FieldLabel>Email</FieldLabel>
      <FieldControl>
        <Input state="error" valueText="invalid-email" />
      </FieldControl>
      <FieldError>Enter a valid email address.</FieldError>
    </Field>
  )

  expect(container.querySelector('[data-slot="label-required"]')).toBeNull()
})

it("Sidebar composition parts require SidebarProvider", () => {
  const consoleError = vi
    .spyOn(console, "error")
    .mockImplementation(() => undefined)

  try {
    expect(() => render(<SidebarMenuButton>Overview</SidebarMenuButton>)).toThrow(
      "Sidebar components must be used within SidebarProvider"
    )
  } finally {
    consoleError.mockRestore()
  }
})

it("Autocomplete filters and selects an option", () => {
  render(
    <Autocomplete
      label="Owner"
      options={autocompleteOptions}
      placeholder="Search people"
    />
  )

  const input = screen.getByRole("combobox", { name: "Owner" })

  fireEvent.change(input, { target: { value: "nor" } })
  fireEvent.click(screen.getByRole("option", { name: /Laila Mansour/ }))

  expect(input).toHaveValue("Laila Mansour")
})

it("Toast renders semantic intents and action callbacks", async () => {
  const onUndo = vi.fn()

  render(<Toaster />)

  toast.success("Project saved")
  toast.warning("Review required")
  toast.danger("Unable to publish")
  toast.info("Invite sent", {
    action: {
      label: "Undo",
      onClick: onUndo,
    },
  })

  await waitFor(() => {
    expect(screen.getByText("Project saved")).toBeInTheDocument()
    expect(screen.getByText("Review required")).toBeInTheDocument()
    expect(screen.getByText("Unable to publish")).toBeInTheDocument()
    expect(screen.getByText("Invite sent")).toBeInTheDocument()
  })

  // Each toast is the Banhaten card on elevation/05, with its intent icon drawn in the intent color.
  for (const [text, type, intent, color] of [
    ["Project saved", "success", "success", "--bh-content-success-default"],
    ["Review required", "warning", "warning", "--bh-content-warning-default"],
    ["Unable to publish", "error", "danger", "--bh-content-danger-default"],
    ["Invite sent", "info", "info", "--bh-content-information-default"],
  ] as const) {
    const toastElement = screen.getByText(text).closest("[data-sonner-toast]")
    const card = screen.getByText(text).closest("[data-slot=toast]")
    expect(toastElement?.getAttribute("data-type")).toBe(type)
    expect(card?.getAttribute("data-intent")).toBe(intent)
    expect(card?.getAttribute("class")).toContain("shadow-[var(--elevation-05-shadow)]")
    expect(card?.getAttribute("class")).toContain("[--bh-surface-ring:var(--elevation-05-ring)]")
    const icon = card?.querySelector("[data-slot=toast-icon]")
    expect(icon?.querySelector("svg")).not.toBeNull()
    expect(icon?.getAttribute("class")).toContain(color)
    // The close button is the library CloseButton inside the card, not sonner's corner badge.
    expect(card?.querySelector("[data-slot=toast-close][data-variant=ghost][data-size=sm]")).not.toBeNull()
  }

  fireEvent.click(screen.getByRole("button", { name: "Undo" }))
  expect(onUndo).toHaveBeenCalledTimes(1)

  // Default has no icon and no empty icon slot, so its text starts at the padding.
  toast("Leave request sent")
  await waitFor(() => expect(screen.getByText("Leave request sent")).toBeInTheDocument())
  const defaultCard = screen.getByText("Leave request sent").closest("[data-slot=toast]")
  expect(defaultCard?.getAttribute("data-intent")).toBe("default")
  expect(defaultCard?.querySelector("[data-slot=toast-icon]")).toBeNull()
  toast.dismiss()
})

it("Spinner renders steady motion and DynamicSpinner renders dynamic motion", () => {
  const { container } = render(
    <div>
      <Spinner />
      <DynamicSpinner />
    </div>
  )

  const steadySpinner = container.querySelector(
    '[data-slot="spinner"][data-motion="steady"]'
  )
  const dynamicSpinner = container.querySelector(
    '[data-slot="spinner"][data-motion="dynamic"]'
  )

  const steadyArc = steadySpinner?.querySelector('[data-slot="spinner-arc"]')
  const dynamicArc = dynamicSpinner?.querySelector('[data-slot="spinner-arc"]')

  expect(dynamicArc).toHaveStyle({
    animationDuration: "var(--bh-spinner-duration-dynamic)",
    animationName: "bh-spinner-dynamic",
  })
  expect(steadyArc).toHaveStyle({
    animationDuration: "var(--bh-spinner-duration-steady)",
    animationName: "bh-spinner-steady",
  })
  expect(dynamicSpinner?.querySelector("animate, animateTransform")).toBeNull()
})

it("ToggleGroup supports single and multiple selection without hiding button semantics", () => {
  const onSingleChange = vi.fn()
  const { rerender } = render(
    <ToggleGroup defaultValue="day" onValueChange={onSingleChange}>
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>
  )

  const day = screen.getByRole("button", { name: "Day" })
  const week = screen.getByRole("button", { name: "Week" })
  expect(day).toHaveAttribute("aria-pressed", "true")
  expect(week).toHaveAttribute("aria-pressed", "false")

  fireEvent.click(week)
  expect(onSingleChange).toHaveBeenLastCalledWith("week")
  expect(day).toHaveAttribute("aria-pressed", "false")
  expect(week).toHaveAttribute("aria-pressed", "true")

  rerender(
    <ToggleGroup defaultValue={["bold"]} key="multiple" type="multiple">
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
    </ToggleGroup>
  )

  fireEvent.click(screen.getByRole("button", { name: "Italic" }))
  expect(screen.getByRole("button", { name: "Bold" })).toHaveAttribute(
    "aria-pressed",
    "true"
  )
  expect(screen.getByRole("button", { name: "Italic" })).toHaveAttribute(
    "aria-pressed",
    "true"
  )
})

it("ToggleGroup keyboard navigation follows RTL direction and skips disabled items", () => {
  render(
    <ToggleGroup dir="rtl">
      <ToggleGroupItem value="one">One</ToggleGroupItem>
      <ToggleGroupItem disabled value="two">Two</ToggleGroupItem>
      <ToggleGroupItem value="three">Three</ToggleGroupItem>
    </ToggleGroup>
  )

  const one = screen.getByRole("button", { name: "One" })
  const three = screen.getByRole("button", { name: "Three" })
  one.focus()
  fireEvent.keyDown(one, { key: "ArrowLeft" })
  expect(three).toHaveFocus()
  fireEvent.keyDown(three, { key: "Home" })
  expect(one).toHaveFocus()
})

it("Item composes list semantics and keeps media decorative by default", () => {
  const { container } = render(
    <ItemGroup aria-label="Workspace members">
      <Item role="listitem" variant="outline">
        <ItemMedia>AG</ItemMedia>
        <ItemContent>
          <ItemTitle>Ahmed Galal</ItemTitle>
          <ItemDescription>Design systems</ItemDescription>
        </ItemContent>
        <ItemActions><Button size="md">Open</Button></ItemActions>
      </Item>
      <ItemSeparator />
    </ItemGroup>
  )

  expect(screen.getByRole("list", { name: "Workspace members" })).toBeInTheDocument()
  expect(screen.getByRole("listitem")).toHaveAttribute("data-variant", "outline")
  expect(container.querySelector('[data-slot="item-media"]')).toHaveAttribute(
    "aria-hidden",
    "true"
  )
  expect(screen.getByRole("button", { name: "Open" })).toBeInTheDocument()
})

it("DirectionProvider supplies inherited RTL behavior to navigation components", async () => {
  render(
    <DirectionProvider dir="rtl">
      <Pagination type="simple" />
      <InputOTP defaultValue="12" length={3} label="رمز التحقق" />
    </DirectionProvider>
  )

  expect(screen.getByRole("navigation")).toHaveAttribute("dir", "rtl")
  expect(screen.getByRole("button", { name: "Previous page" })).toBeInTheDocument()

  const slots = screen.getAllByRole("textbox")
  slots[0]?.focus()
  fireEvent.keyDown(slots[0]!, { key: "ArrowLeft" })
  await waitFor(() => expect(slots[1]).toHaveFocus())
})

it("Card and Alert production defaults do not invent product content or actions", () => {
  const { container } = render(
    <div>
      <Card />
      <Alert />
    </div>
  )

  const card = container.querySelector('[data-slot="card"]')
  const alert = container.querySelector('[data-slot="alert"]')
  expect(card).toBeInTheDocument()
  expect(card?.querySelector("img, button")).toBeNull()
  expect(card).toHaveTextContent("")
  expect(alert).toHaveAttribute("data-status", "neutral")
  expect(alert).toHaveAttribute("role", "status")
  expect(alert?.querySelector('[data-slot="alert-title"]')).toBeNull()
  expect(alert?.querySelector("button")).toBeNull()
})

it("Invalid fields fall back to message when no errorMessage is given", () => {
  const { rerender } = render(<Input state="error" label="Amount" message="Enter a valid amount" />)
  expect(screen.getByText("Enter a valid amount")).toBeInTheDocument()

  rerender(<Input state="error" label="Amount" message="Enter a valid amount" errorMessage="Amount is required" />)
  expect(screen.getByText("Amount is required")).toBeInTheDocument()
  expect(screen.queryByText("Enter a valid amount")).toBeNull()

  rerender(<Textarea hasError label="Notes" message="Add a short note" />)
  expect(screen.getByText("Add a short note")).toBeInTheDocument()
})

it("Input optional icon slots default off, infer custom nodes, and preserve false", () => {
  const { container, rerender } = render(<Input aria-label="Project name" />)

  expect(container.querySelector('[data-slot="input-leading-icon"]')).toBeNull()
  expect(container.querySelector('[data-slot="input-info-icon"]')).toBeNull()

  rerender(
    <Input
      aria-label="Project name"
      leadingIcon={<span data-testid="custom-input-leading" />}
      trailingIcon={<span data-testid="custom-input-trailing" />}
    />
  )

  expect(container.querySelector('[data-slot="input-leading-icon"]')).toContainElement(
    screen.getByTestId("custom-input-leading")
  )
  expect(container.querySelector('[data-slot="input-info-icon"]')).toContainElement(
    screen.getByTestId("custom-input-trailing")
  )

  rerender(
    <Input
      aria-label="Project name"
      hasInformationIcon
      hasLeadingIcon
    />
  )

  expect(container.querySelector('[data-slot="input-leading-icon"]')).toBeInTheDocument()
  expect(container.querySelector('[data-slot="input-info-icon"]')).toBeInTheDocument()

  rerender(
    <Input
      aria-label="Project name"
      hasInformationIcon
      hasLeadingIcon
      leadingIcon={false}
      trailingIcon={false}
    />
  )

  expect(container.querySelector('[data-slot="input-leading-icon"]')).toBeNull()
  expect(container.querySelector('[data-slot="input-info-icon"]')).toBeNull()

  rerender(<Input aria-label="Project name" showAtSign showInfo />)

  expect(
    container.querySelector('[data-slot="input-leading-icon"] svg')
  ).toBeInTheDocument()
  expect(container.querySelector('[data-slot="input-info-icon"]')).toBeInTheDocument()
})

it("Input defaults to the md (36px) control and uses the compact shortcut contract", () => {
  const { container } = render(
    <Input
      aria-label="Search"
      kind="shortcut"
      leadingIcon={<svg data-testid="search-icon" />}
      shortcutKeys={["Mod", "K"]}
    />
  )

  expect(container.querySelector('[data-slot="input-root"]')).toHaveAttribute(
    "data-size",
    "md"
  )
  expect(container.querySelector('[data-slot="input-content"]')).toHaveClass(
    "px-[var(--bh-input-sm-padding-x)]"
  )
  expect(container.querySelector('[data-slot="input-leading-icon"]')).toHaveClass(
    "size-[var(--bh-input-icon-slot-size)]"
  )
  expect(screen.getByTestId("search-icon")).toBeInTheDocument()
  expect(container.querySelectorAll('[data-slot="shortcut"]')).toHaveLength(1)
  expect(container.querySelector('[data-slot="kbd-shortcut"]')).toBeNull()
})

it("Select keeps only its expand affordance by default and preserves false", () => {
  const { container, rerender } = render(<Select value="Ahmed Galal" />)

  expect(container.querySelector('[data-slot="select-leading-icon"]')).toBeNull()
  expect(container.querySelector('[data-slot="select-trailing-icon"]')).toBeNull()
  expect(container.querySelector('[data-slot="select-expand-icon"]')).toBeInTheDocument()

  rerender(
    <Select
      leadingIcon={<span data-testid="custom-select-leading" />}
      trailingIcon={<span data-testid="custom-select-trailing" />}
      value="Ahmed Galal"
    />
  )

  expect(container.querySelector('[data-slot="select-leading-icon"]')).toContainElement(
    screen.getByTestId("custom-select-leading")
  )
  expect(container.querySelector('[data-slot="select-trailing-icon"]')).toContainElement(
    screen.getByTestId("custom-select-trailing")
  )

  rerender(
    <Select hasLeadingIcon hasTrailingIcon value="Ahmed Galal" />
  )

  expect(container.querySelector('[data-slot="select-leading-icon"]')).toBeInTheDocument()
  expect(container.querySelector('[data-slot="select-trailing-icon"]')).toBeInTheDocument()

  rerender(
    <Select
      hasLeadingIcon
      hasTrailingIcon
      leadingIcon={false}
      trailingIcon={false}
      value="Ahmed Galal"
    />
  )

  expect(container.querySelector('[data-slot="select-leading-icon"]')).toBeNull()
  expect(container.querySelector('[data-slot="select-trailing-icon"]')).toBeNull()

  rerender(<SelectTrigger value="Ahmed Galal" />)

  expect(container.querySelector('[data-slot="select-leading-icon"]')).toBeNull()
  expect(container.querySelector('[data-slot="select-trailing-icon"]')).toBeNull()
  expect(container.querySelector('[data-slot="select-expand-icon"]')).toBeInTheDocument()
})

it("Alert expands when it has a description or a visible action", () => {
  const action = { label: "Review details", onClick: vi.fn() }
  const { container, rerender } = render(
    <Alert isExpandable title="Payment failed" />
  )

  let alert = container.querySelector('[data-slot="alert"]')
  expect(alert).toHaveAttribute("data-expandable", "false")

  rerender(
    <Alert
      description="Review the payment details."
      isExpandable
      title="Payment failed"
    />
  )

  alert = container.querySelector('[data-slot="alert"]')
  expect(alert).toHaveAttribute("data-expandable", "true")
  expect(alert?.querySelector('[data-slot="alert-description"]')).toHaveTextContent(
    "Review the payment details."
  )
  expect(alert?.querySelector('[data-slot="alert-actions"]')).toBeNull()

  rerender(
    <Alert
      actions={[action]}
      description="Review the payment details."
      isExpandable
      title="Payment failed"
    />
  )

  alert = container.querySelector('[data-slot="alert"]')
  expect(alert).toHaveAttribute("data-expandable", "true")
  expect(alert).toHaveClass("items-start")
  expect(alert).not.toHaveClass("h-[var(--bh-alert-expanded-height)]")
  expect(alert?.querySelector('[data-slot="alert-main"]')).toHaveClass(
    "items-start"
  )
  expect(alert?.querySelector('[data-slot="alert-copy"]')).not.toHaveClass(
    "justify-center"
  )
  expect(alert?.querySelector('[data-slot="alert-info"]')).toHaveClass("flex-none")
  expect(alert?.querySelector('[data-slot="alert-actions"]')).not.toHaveClass(
    "mt-auto"
  )
  expect(alert?.querySelector('[data-slot="alert-description"]')).toHaveTextContent(
    "Review the payment details."
  )
  expect(screen.getByRole("button", { name: "Review details" })).toBeInTheDocument()

  rerender(
    <Alert
      actions={[action]}
      isExpandable
      showActions={false}
      title="Payment failed"
    />
  )

  expect(container.querySelector('[data-slot="alert"]')).toHaveAttribute(
    "data-expandable",
    "false"
  )
})

it("Alert takes a custom icon and a default-coloured description", () => {
  const { container } = render(
    <Alert
      description="Existing jobs retain their saved stages."
      descriptionColor="default"
      icon={<svg data-testid="custom-icon" />}
      isExpandable
      status="info"
      title="Existing jobs keep their workflow"
    />
  )

  expect(screen.getByTestId("custom-icon")).toBeInTheDocument()
  expect(container.querySelector('[data-slot="alert"]')?.className).toContain(
    "[--alert-description:var(--bh-content-brand-strong)]"
  )
  expect(container.querySelector('[data-slot="alert-description"]')).toHaveClass(
    "text-[var(--bh-content-default)]"
  )
})

it.each([
  ["danger", "danger"],
  ["success", "success"],
  ["warning", "warning"],
  ["info", "brand"],
] as const)(
  "sets %s Alert descriptions in the strong status color for AA contrast",
  (status, role) => {
    const { container } = render(
      <Alert description="Details" isExpandable status={status} title="Title" />
    )

    expect(container.querySelector('[data-slot="alert"]')?.className).toContain(
      `[--alert-description:var(--bh-content-${role}-strong)]`
    )
  }
)

it("ConfirmModal renders alert-dialog semantics and safe actions", async () => {
  const onConfirm = vi.fn()

  render(
    <ConfirmModal
      closeOnConfirm={false}
      confirmLabel="Delete project"
      defaultOpen
      description="This cannot be undone."
      onConfirm={onConfirm}
      title="Delete project"
    />
  )

  expect(
    screen.getByRole("alertdialog", { name: "Delete project" })
  ).toBeInTheDocument()

  await waitFor(() => {
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus()
  })

  fireEvent.click(screen.getByRole("button", { name: "Delete project" }))
  expect(onConfirm).toHaveBeenCalledTimes(1)
  expect(
    screen.getByRole("alertdialog", { name: "Delete project" })
  ).toBeInTheDocument()
})

it("keeps RTL leading horizontal step connectors on the logical trailing side", () => {
  const { container } = render(
    <HorizontalStepItem
      caption="تسمية"
      dir="rtl"
      label="ملصق"
      number={1}
      showLeadingLine={false}
      showTrailingLine
    />
  )

  const track = container.querySelector(".ds-horizontal-step-item__track")
  const children = Array.from(track?.children ?? [])

  expect(children).toHaveLength(2)
  expect(children[0]).toHaveClass("ds-step-marker")
  expect(children[1]).toHaveClass("ds-step-line")
})

it("keeps RTL leading vertical step markers on the visual right side", () => {
  const { container } = render(
    <VerticalStepItem
      caption="تسمية"
      dir="rtl"
      label="ملصق"
      number={1}
      slotContent={<div>محتوى</div>}
      supportText="دعم"
    />
  )

  const item = container.querySelector(".ds-vertical-step-item")
  expect(item?.firstElementChild).toHaveClass("ds-vertical-step-item__rail")
})

it("right-aligns RTL vertical step actions", () => {
  const { container } = render(
    <VerticalStepItem
      actions={
        <>
          <button type="button">انقر هنا</button>
          <button type="button">انقر هنا</button>
        </>
      }
      caption="تسمية"
      dir="rtl"
      label="ملصق"
      number={1}
      slotContent={<div>محتوى</div>}
      supportText="دعم"
    />
  )

  const actions = container.querySelector(".ds-vertical-step-item__actions")
  expect(getComputedStyle(actions as Element).alignSelf).toBe("flex-start")
})

it("keeps RTL vertical timeline items in logical leading order", () => {
  const { container } = render(
    <TimelineItem
      caption="تسمية"
      date="Mar 15. 2050"
      dir="rtl"
      label="ملصق"
      orientation="vertical"
      showBottomDate
      showTopDate
      variant="icon"
    />
  )

  const item = container.querySelector(".ds-timeline-item")
  const children = Array.from(item?.children ?? [])

  expect(children).toHaveLength(3)
  expect(children[0]).toHaveClass("ds-timeline__date--leading")
  expect(children[1]).toHaveClass("ds-timeline__indicator")
  expect(children[2]).toHaveClass("ds-timeline__body")
})

it("keeps timeline connector lines centered on markers across variants and states", () => {
  const cases = directions.flatMap((direction) =>
    (["vertical", "horizontal"] as const).flatMap((orientation) =>
      (["default", "icon"] as const).flatMap((variant) =>
        (["finished", "active", "inactive"] as const).map((state) => ({
          direction,
          orientation,
          state,
          variant,
        }))
      )
    )
  )

  for (const itemCase of cases) {
    const { container, unmount } = render(
      <TimelineItem
        caption={itemCase.direction === "rtl" ? "تسمية" : "Caption"}
        date="Mar 15. 2050"
        dir={itemCase.direction}
        label={itemCase.direction === "rtl" ? "ملصق" : "Label"}
        orientation={itemCase.orientation}
        state={itemCase.state}
        variant={itemCase.variant}
      />
    )

    const indicator = container.querySelector(".ds-timeline__indicator")
    const marker = container.querySelector(".ds-timeline__marker")
    const line = container.querySelector(".ds-timeline__line")

    expect(marker?.parentElement).toBe(indicator)
    expect(line?.parentElement).toBe(indicator)
    expect(getComputedStyle(indicator as Element).display).toBe("flex")
    expect(getComputedStyle(indicator as Element).alignItems).toBe("center")
    expect(getComputedStyle(indicator as Element).flexDirection).toBe(
      itemCase.orientation === "vertical" ? "column" : "row"
    )
    if (itemCase.orientation === "vertical") {
      expect(getComputedStyle(indicator as Element).width).toBe("var(--timeline-marker-slot)")
    } else {
      expect(getComputedStyle(indicator as Element).height).toBe("var(--timeline-marker-slot)")
    }

    unmount()
  }
})

it("inherits and reacts to the nearest direction boundary in RadioCard", async () => {
  const { container, rerender } = render(
    <div dir="rtl">
      <RadioCard label="خطة المؤسسة" />
    </div>
  )
  const card = container.querySelector('[data-slot="radio-card"]')

  expect(card).toHaveAttribute("dir", "rtl")
  expect(card).toHaveAttribute("data-direction", "rtl")

  rerender(
    <div dir="ltr">
      <RadioCard label="Enterprise plan" />
    </div>
  )

  await waitFor(() => {
    expect(card).toHaveAttribute("dir", "ltr")
    expect(card).toHaveAttribute("data-direction", "ltr")
  })
})

it("preserves required Select combobox state while closed and open", async () => {
  render(
    <Select label="Owner" value="Ahmed Galal">
      <SelectMenuItem label="Ahmed Galal" value="ahmed" />
      <SelectMenuItem label="Laila Mansour" value="nora" />
    </Select>
  )

  const trigger = screen.getByRole("combobox", { name: "Owner" })
  expect(trigger).toHaveAttribute("aria-expanded", "false")

  fireEvent.click(trigger)
  await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"))
  expect(document.getElementById(trigger.getAttribute("aria-controls") ?? "")).toBeTruthy()
})

it("renders a matching panel for the selected shorthand Tabs trigger", () => {
  render(<Tabs ariaLabel="Workspace views" items={["Overview", "Tokens", "Components"]} />)

  const tab = screen.getByRole("tab", { name: "Overview", selected: true })
  const panelId = tab.getAttribute("aria-controls")
  expect(panelId).toBeTruthy()
  expect(document.getElementById(panelId ?? "")).toHaveAttribute(
    "aria-labelledby",
    tab.id
  )
})

it("keeps Command separators presentational inside its listbox", () => {
  const { container } = render(
    <Command>
      <CommandList>
        <CommandGroup>
          <CommandItem>First</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup>
          <CommandItem>Second</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )

  expect(container.querySelector('[data-slot="command-separator"]')).toHaveAttribute(
    "role",
    "presentation"
  )
})

it("keeps Command listbox internals valid when no results are available", async () => {
  const { container } = render(
    <Command>
      <CommandList>
        <CommandEmpty>No results</CommandEmpty>
      </CommandList>
    </Command>
  )

  await waitFor(() => {
    expect(container.querySelector("[cmdk-list-sizer]")).toHaveAttribute(
      "role",
      "presentation"
    )
    expect(screen.getByRole("option", { name: "No results" })).toHaveAttribute(
      "aria-disabled",
      "true"
    )
  })
  expect(screen.getByRole("option", { name: "No results" })).toHaveAttribute(
    "aria-selected",
    "false"
  )
})

it("gives standalone Select menus a name and listbox-compatible selection semantics", () => {
  const { container } = render(
    <SelectMenu>
      <SelectMenuItem label="Ahmed Galal" selected selectionType="checkbox" />
    </SelectMenu>
  )

  expect(screen.getByRole("listbox", { name: "Options" })).toBeInTheDocument()
  expect(screen.getByRole("option", { name: "Ahmed Galal" })).toHaveAttribute(
    "aria-selected",
    "true"
  )
  expect(screen.getByRole("option", { name: "Ahmed Galal" })).not.toHaveAttribute(
    "aria-checked"
  )
  expect(container.querySelector('[data-slot="select-menu-list"]')).toHaveAttribute(
    "role",
    "presentation"
  )
})

it("exposes switch menu items and progress through their owning semantics", () => {
  render(
    <MenuPreview aria-label="Preferences">
      <MenuItem>
        Email updates
        <MenuItemSwitch active />
      </MenuItem>
      <MenuItem kind="progress">
        <MenuProgress label="Syncing" showSpinner={false} value={65} />
      </MenuItem>
    </MenuPreview>
  )

  expect(
    screen.getByRole("menuitemcheckbox", { name: "Email updates" })
  ).toHaveAttribute("aria-checked", "true")
  expect(screen.getByRole("progressbar", { name: "Syncing" })).toHaveAttribute(
    "aria-valuenow",
    "65"
  )
  expect(document.querySelector('[data-slot="menu-item-switch"]')).toHaveAttribute(
    "aria-hidden",
    "true"
  )
})

it("marks the chosen radio menu item in a static preview", () => {
  const { container } = render(
    <MenuPreview aria-label="Time zone">
      <MenuRadioGroup value="Asia/Riyadh">
        <MenuRadioItem value="Asia/Riyadh">Riyadh · UTC+3</MenuRadioItem>
        <MenuRadioItem value="Asia/Dubai">Dubai · UTC+4</MenuRadioItem>
      </MenuRadioGroup>
    </MenuPreview>
  )

  expect(screen.getByRole("group")).toHaveAttribute("data-slot", "menu-radio-group")
  expect(screen.getByRole("menuitemradio", { name: "Riyadh · UTC+3" })).toHaveAttribute("aria-checked", "true")
  expect(screen.getByRole("menuitemradio", { name: "Dubai · UTC+4" })).toHaveAttribute("aria-checked", "false")
  expect(container.querySelectorAll('[data-slot="menu-radio-item-indicator"]')).toHaveLength(1)
  expect(
    screen.getByRole("menuitemradio", { name: "Riyadh · UTC+3" }).querySelector('[data-slot="menu-radio-item-indicator"]')
  ).toHaveAttribute("aria-hidden", "true")
})

it("gives Carousel a localized named landmark and role description", () => {
  const { rerender } = render(
    <Carousel>
      <CarouselContent>
        <CarouselItem>Featured story</CarouselItem>
      </CarouselContent>
    </Carousel>
  )

  expect(screen.getByRole("region", { name: "Carousel" })).toHaveAttribute(
    "aria-roledescription",
    "carousel"
  )

  rerender(
    <Carousel messages={arabicCarouselMessages}>
      <CarouselContent>
        <CarouselItem>قصة مميزة</CarouselItem>
      </CarouselContent>
    </Carousel>
  )
  expect(screen.getByRole("region", { name: "عارض الشرائح" })).toHaveAttribute(
    "aria-roledescription",
    "عارض شرائح"
  )
})

it("keeps locally scrollable component surfaces keyboard reachable", () => {
  const { container } = render(
    <>
      <ButtonGroup>
        <ButtonGroupItem>Day</ButtonGroupItem>
      </ButtonGroup>
      <ActivityHeatmap ariaLabel="Contribution activity" items={[]} />
      <ExpandedTable columns={tableColumns} rows={tableRows} />
    </>
  )

  expect(container.querySelector('[data-slot="button-group"]')).toHaveAttribute(
    "tabindex",
    "0"
  )
  expect(screen.getByRole("img", { name: "Contribution activity" })).toHaveAttribute(
    "tabindex",
    "0"
  )
  expect(screen.getByLabelText("Scrollable table")).toHaveAttribute("tabindex", "0")
})

it("uses list semantics only when Timeline owns its items", () => {
  const { container, rerender } = render(<TimelineItem label="Standalone event" />)

  expect(container.querySelector(".ds-timeline-item")).not.toHaveAttribute("role")

  rerender(<Timeline steps={[{ label: "Owned event" }]} />)
  expect(screen.getByRole("listitem")).toHaveTextContent("Owned event")
})

it("uses an explicit heading level and opt-in main landmark for PageHeader and SidebarInset", () => {
  const { rerender } = render(<PageHeader title="Projects" tabs={false} />)

  expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument()

  rerender(<PageHeader headingLevel={4} title="Projects" tabs={false} />)
  expect(screen.getByRole("heading", { level: 4, name: "Projects" })).toBeInTheDocument()

  rerender(<SidebarInset>Workspace</SidebarInset>)
  expect(screen.queryByRole("main")).not.toBeInTheDocument()
  expect(document.querySelector('[data-slot="sidebar-inset"]')?.tagName).toBe("DIV")

  rerender(
    <SidebarInset asChild>
      <main>Workspace</main>
    </SidebarInset>
  )
  expect(screen.getByRole("main")).toHaveTextContent("Workspace")
})

it("makes resizable panel overflow content focusable by default", () => {
  const { container } = render(
    <ResizablePanelGroup className="h-24" direction="horizontal">
      <ResizablePanel defaultSize={60}>Preview</ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={40}>Details</ResizablePanel>
    </ResizablePanelGroup>
  )

  const panelContents = container.querySelectorAll(
    '[data-slot="resizable-panel-content"]'
  )
  expect(panelContents).toHaveLength(2)
  for (const content of panelContents) {
    expect(content).toHaveAttribute("tabindex", "0")
  }
})

it("only describes Field controls with mounted description and error nodes", async () => {
  function FieldFixture({ description, error }: { description?: boolean; error?: boolean }) {
    return (
      <Field invalid={error}>
        <FieldLabel>Email</FieldLabel>
        <FieldControl>
          <Input />
        </FieldControl>
        {description ? <FieldDescription>We never share your email.</FieldDescription> : null}
        {error ? <FieldError>Enter a valid email.</FieldError> : null}
      </Field>
    )
  }

  const { rerender } = render(<FieldFixture />)
  const control = screen.getByRole("textbox", { name: "Email" })
  expect(control).not.toHaveAttribute("aria-describedby")

  rerender(<FieldFixture description />)
  await waitFor(() => {
    const description = screen.getByText("We never share your email.")
    expect(control).toHaveAttribute("aria-describedby", description.id)
  })

  rerender(<FieldFixture description error />)
  await waitFor(() => {
    const description = screen.getByText("We never share your email.")
    const error = screen.getByText("Enter a valid email.")
    expect(control.getAttribute("aria-describedby")?.split(" ")).toEqual([
      description.id,
      error.id,
    ])
  })

  rerender(<FieldFixture />)
  await waitFor(() => expect(control).not.toHaveAttribute("aria-describedby"))
})

it("lets a ScrollArea with only a max height shrink its viewport and scroll", () => {
  // jsdom has no layout, so this guards the flex contract that makes max-height
  // work: without it the viewport keeps its full content height and clips.
  const { container } = render(
    <ScrollArea className="max-h-48">
      <div className="h-96">Scrollable content</div>
    </ScrollArea>
  )

  const root = container.querySelector('[data-slot="scroll-area"]')
  const viewport = container.querySelector('[data-slot="scroll-area-viewport"]')
  expect(root).toHaveClass("flex", "flex-col", "overflow-hidden", "max-h-48")
  expect(viewport).toHaveClass("min-h-0", "flex-1")
})

it("makes ScrollArea viewports keyboard reachable and configurable", () => {
  const { container, rerender } = render(
    <ScrollArea className="h-16 w-16">
      <div className="h-64">Scrollable content</div>
    </ScrollArea>
  )

  expect(container.querySelector('[data-slot="scroll-area-viewport"]')).toHaveAttribute(
    "tabindex",
    "0"
  )

  rerender(
    <ScrollArea viewportProps={{ "aria-label": "Release notes", tabIndex: -1 }}>
      Content
    </ScrollArea>
  )
  expect(
    screen.getByLabelText("Release notes")
  ).toHaveAttribute("tabindex", "-1")
})

it("uses valid image semantics when Avatar receives an accessible label", () => {
  render(
    <Avatar aria-label="Ahmed Galal" size="sm">
      <AvatarFallback>AG</AvatarFallback>
    </Avatar>
  )

  expect(screen.getByRole("img", { name: "Ahmed Galal" })).toBeInTheDocument()
})

it("joins attached files in one list with a decorative divider and named downloads", () => {
  const onDownload = vi.fn()
  render(
    <FileUploadPresentation
      ariaLabel="Attachments"
      files={[
        { id: "a", name: "Clinic brief.pdf", onDownload },
        { id: "b", name: "Floor plan.pdf", href: "/files/floor-plan.pdf" },
      ]}
    />
  )

  const list = screen.getByRole("list", { name: "Attachments" })
  expect(within(list).getAllByRole("listitem")).toHaveLength(2)
  expect(list.querySelectorAll("[data-slot='divider']")).toHaveLength(1)
  expect(within(list).queryByRole("separator")).toBeNull()

  fireEvent.click(screen.getByRole("button", { name: "Download Clinic brief.pdf" }))
  expect(onDownload).toHaveBeenCalledWith("a")
  expect(screen.getByRole("link", { name: "Download Floor plan.pdf" })).toHaveAttribute("href", "/files/floor-plan.pdf")
})

it("names expanded Table progress meters", () => {
  render(<ExpandedTable columns={tableColumns} rows={tableRows.slice(0, 1)} />)

  expect(screen.getByRole("progressbar", { name: "86%" })).toBeInTheDocument()
})

it("opens Slideout as a named dialog whose header and footer actions are owned Buttons", () => {
  render(
    <Slideout defaultOpen>
      <SlideoutContent aria-describedby={undefined} closeLabel="Close filters" size="sm">
        <SlideoutHeader
          action={
            <button data-slot="button" type="button">
              Reset
            </button>
          }
        >
          <SlideoutTitle>Filters</SlideoutTitle>
        </SlideoutHeader>
        <SlideoutBody>Filter content</SlideoutBody>
        <SlideoutFooter>
          <SlideoutClose asChild>
            <button data-slot="button" type="button">
              Apply
            </button>
          </SlideoutClose>
        </SlideoutFooter>
      </SlideoutContent>
    </Slideout>
  )

  const dialog = screen.getByRole("dialog", { name: "Filters" })
  expect(dialog).toHaveAttribute("data-variant", "floating")
  expect(dialog).toHaveAttribute("data-size", "sm")
  const close = screen.getByRole("button", { name: "Close filters" })
  expect(close).toHaveAttribute("data-slot", "button")
  expect(close.closest("[data-slot='slideout-header']")).not.toBeNull()
  expect(screen.getAllByRole("button")).toHaveLength(3)
})

it("keeps deprecated Sheet as an alias of Slideout with size default as md", () => {
  render(
    <Sheet defaultOpen>
      <SheetContent aria-describedby={undefined} size="default">
        <SheetHeader>
          <SheetTitle>Workspace settings</SheetTitle>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )

  const dialog = screen.getByRole("dialog", { name: "Workspace settings" })
  expect(dialog).toHaveAttribute("data-slot", "slideout-content")
  expect(dialog).toHaveAttribute("data-size", "md")
})

it("keeps expanded components inside an inherited RTL boundary", () => {
  const { container } = render(
    <div dir="rtl">
      <ActivityFeed ariaLabel="النشاط" items={[]} />
      <Banner ariaLabel="إعلان" title="عنوان" />
      <Breadcrumbs aria-label="المسار" items={[{ label: "الرئيسية", current: true }]} />
      <FileUpload files={[]} />
      <OnboardingStepListItem label="الخطوة" />
      <PageHeader title="العنوان" tabs={false} />
      <Steps items={[]} />
      <Timeline ariaLabel="الجدول الزمني" />
    </div>
  )

  for (const selector of [
    ".ds-activity-feed",
    ".ds-banner",
    ".ds-breadcrumbs",
    ".ds-file-upload",
    ".ds-onboarding-step",
    ".ds-page-header",
    ".ds-steps",
    ".ds-timeline",
  ]) {
    const element = container.querySelector(selector)
    expect(element).not.toHaveAttribute("dir")
    expect(element?.closest("[dir]")).toHaveAttribute("dir", "rtl")
  }
})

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
