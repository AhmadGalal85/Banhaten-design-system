import { lazy, useId, useState, type ComponentType } from "react"
import { Add, Folder, Search, Tune } from "@nine-thirty-five/material-symbols-react/rounded"
import type registry from "../../registry/index.json"
import { AgentInput } from "@/components/ui/agent-input"
import { ApprovalPlan } from "@/components/ui/approval-card"
import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { AttributeCard, AttributeHeader, AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Autocomplete } from "@/components/ui/autocomplete"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Label } from "@/components/ui/label"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputOTP } from "@/components/ui/input-otp"
import { ModalRoot, ModalHeader, ModalTitle, ModalBody, ModalContent, ModalTrigger, ModalCloseButton } from "@/components/ui/modal"
import { NavigationMenu, NavigationMenuList, NavigationMenuTrigger, NavigationMenuItem, NavigationMenuContent, NavigationMenuLink, NavigationMenuViewport } from "@/components/ui/navigation-menu"
import { Popover, PopoverTrigger, PopoverContent, PopoverBody } from "@/components/ui/popover"
import { RadioCard } from "@/components/ui/radio-card"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Sidebar, SidebarBody, SidebarProvider, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { SkeletonAvatar, SkeletonText } from "@/components/ui/skeleton"
import { SocialButton } from "@/components/ui/social-button"
import { Sparkline } from "@/components/ui/sparkline"
import { Spinner } from "@/components/ui/spinner"
import { Toaster, toast } from "@/components/ui/toast"
import { Toolbar, ToolbarButton } from "@/components/ui/toolbar"
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { ActivityFeed } from "@/banban-components/ActivityFeed"
import { ActivityHeatmap } from "@/banban-components/ActivityHeatmap"
import { Banner } from "@/banban-components/Banner"
import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import { EmptyState } from "@/banban-components/EmptyState"
import { FileUpload } from "@/banban-components/FileUpload"
import { PageHeader } from "@/banban-components/PageHeader"
import { Steps } from "@/banban-components/Steps"
import { Table } from "@/banban-components/Table"
import { Timeline } from "@/banban-components/Timeline"
import { CatalogComponentsDemo } from "../../registry/examples/expanded/catalog-components-demo"
import aya from "@/assets/avatars/avatar-08.jpg"
import ali from "@/assets/avatars/avatar-01.jpg"
import lake from "@/assets/images/art-20.jpg"
import desert from "@/assets/images/art-21.jpg"
import cairo from "@/assets/images/art-24.jpg"
import { CompanyLogoDemo } from "../../registry/examples/company-logo-demo"
import { PaymentIconDemo } from "../../registry/examples/payment-icon-demo"
import { StatusDotDemo } from "../../registry/examples/status-dot-demo"
import { FeaturedIconDemo } from "../../registry/examples/featured-icon-demo"
import { ModelSelectorDemo } from "../../registry/examples/model-selector-demo"
import { ToolButtonDemo } from "../../registry/examples/tool-button-demo"
import { ChatBubbleDemo } from "../../registry/examples/chat-bubble-demo"
import { TaskListDemo } from "../../registry/examples/task-list-demo"
import { ThinkingStateDemo } from "../../registry/examples/thinking-state-demo"
import { ThinkingReasoningDemo } from "../../registry/examples/thinking-reasoning-demo"
import { ShimmerTextDemo } from "../../registry/examples/shimmer-text-demo"
import { StreamingTextDemo } from "../../registry/examples/streaming-text-demo"
import { InlineCitationsDemo } from "../../registry/examples/inline-citations-demo"
import { ContextMeterDemo } from "../../registry/examples/context-meter-demo"
import { ContextWindowDemo } from "../../registry/examples/context-window-demo"
import { UsageCardDemo } from "../../registry/examples/usage-card-demo"
import { RollingCountDemo } from "../../registry/examples/rolling-count-demo"
import { CommandDemo } from "../../registry/examples/command-demo"
import { InputGroupDemo } from "../../registry/examples/input-group-demo"
import { NativeSelectDemo } from "../../registry/examples/native-select-demo"
import { MenubarDemo } from "../../registry/examples/menubar-demo"
import { ConfettiDemo } from "../../registry/examples/confetti-demo"
import { SoundsDemo } from "../../registry/examples/sounds-demo"
import { OnboardingStepDemo } from "../../registry/examples/expanded/onboarding-step-demo"
import { MenuDemo } from "../../registry/examples/menu-demo"
import { ContextMenuDemo } from "../../registry/examples/context-menu-demo"
import { HoverCardDemo } from "../../registry/examples/hover-card-demo"
import { ModalDemo } from "../../registry/examples/modal-demo"
import { AlertDialogDemo } from "../../registry/examples/alert-dialog-demo"
import { SlideoutDemo } from "../../registry/examples/slideout-demo"
import { AccordionDemo } from "../../registry/examples/accordion-demo"
import { ScrollAreaDemo } from "../../registry/examples/scroll-area-demo"
import { ResizableDemo } from "../../registry/examples/resizable-demo"
import { CollapsibleDemo } from "../../registry/examples/collapsible-demo"
import { ProgressSliderDemo } from "../../registry/examples/progress-slider-demo"
import { SheetDemo } from "../../registry/examples/sheet-demo"
import {
  AvatarsTile, BadgesTile, TagsTile, PersonTile, CheckboxTile, SwitchesTile, DeliveryTile, SlidersTile, CalendarTile, NoteTile, AlignTile, SegmentTile, TabsTile, PaginationTile, NoticeTile, UploadTile, ShortcutsTile
} from "@/landing/CompactTiles"

const Revenue = lazy(() => import("../../registry/examples/chart-demo").then(m => ({ default: m.ChartDemo })))

function AgentComposer() {
  const [sent, setSent] = useState(false)
  return <>
    <AgentInput defaultValue="Suggest a title for this collection" onSend={() => setSent(true)} />
    {sent && <p role="status">Title suggestion · Light on the Nile</p>}
  </>
}

function ReviewPlan() {
  const [done, setDone] = useState(false)
  return done ? <Button variant="soft" onClick={() => setDone(false)}>Plan approved · Reset</Button>
    : <ApprovalPlan planTitle="Studio launch" plan={[{ id: "1", title: "Check the cover" }, { id: "2", title: "Prepare exports" }]} onApprove={() => setDone(true)} />
}

function Feed() {
  return <ActivityFeed items={[
    { avatarSrc: aya, label: "Aya updated the cover", caption: "Autumn collection", timestamp: "10:40", actions: false, hasLink: false },
    { avatarSrc: ali, label: "Ali added a comment", caption: "Ready for review", timestamp: "10:52", actions: false, hasLink: false },
  ]} />
}

function Heatmap() {
  return <><strong>Studio activity</strong>
    <ActivityHeatmap ariaLabel="Last 12 weeks" items={Array.from({length: 84}, (_, i) => ({
      level: ([0, 1, 2, 3, 4] as const)[(i * 3 + Math.floor(i / 7) * i) % 5],
    }))} />
  </>
}

function OrderTimeline() {
  return <Timeline steps={[
    { label: "Proof approved", date: "Nov 14", state: "finished", caption: "Signed by Aya" },
    { label: "Printing", date: "Nov 15", state: "active", caption: "40 of 60 copies" },
    { label: "Delivery", date: "Nov 18", state: "inactive", caption: "Banha studio" },
  ]} />
}

function Projects() {
  return <Table minWidth={0} size="sm" rows={[
    {id:"1", project:"Posters", progress:85}, {id:"2", project:"Banners", progress:62}, {id:"3", project:"Stickers", progress:38},
  ]} columns={[
    {id:"project", header:"Project", width:"fill", item: row => ({type:"text", value:row.project})},
    {id:"progress", header:"Progress", width:"fill", item: row => ({type:"progress", value:row.progress})},
  ]} />
}

function Trend() {
  return <><span>Weekly visits</span><strong className="fw-number">12,486</strong>
    <Sparkline label="Traffic rising" data={[6, 12, 9, 11, 19, 18, 23, 22, 32, 27, 30, 38]} /></>
}

function Shipment() {
  return <AttributeCard>
    <AttributeHeader title="Shipment NS-2048" description="From Cairo to Banha" />
    <AttributeList>
      <AttributeItem label="Item">Prints</AttributeItem>
      <AttributeItem label="Service"><Badge>Express</Badge></AttributeItem>
    </AttributeList>
  </AttributeCard>
}

function GalleryCard() {
  return <Card imageSrc={cairo} title="Old Cairo" subtitle="12 illustrations" description="A walk through the city in watercolor." />
}

function Contact() {
  return <><Input label="Your name" defaultValue="Aya Hassan" /><Input label="Email" placeholder="aya@banhaten.com" /></>
}
function City() {
  return <Autocomplete label="Studio location" placeholder="Find a city" options={["Banha", "Cairo", "Aswan", "Giza"].map(label => ({label,value:label}))} />
}
function Quality() {
  const [value, setValue] = useState("Print")
  return <Select label="Delivery format" selectValue={value} onValueChange={setValue}>
    {["Print", "Web", "Archive"].map(label => <SelectMenuItem key={label} label={label} value={label} />)}
  </Select>
}
function Code() {
  return <InputOTP label="Verification code" defaultValue="249" size="sm" />
}
function Details() {
  return <Field><FieldLabel>Workspace</FieldLabel><FieldControl><Input defaultValue="Nile Studio" /></FieldControl>
    <FieldDescription>Visible to everyone on the team.</FieldDescription></Field>
}
function Terms() {
  const id = useId()
  return <div className="focus-actions">
    <Checkbox id={id} /><Label htmlFor={id}>Allow team comments</Label>
  </div>
}
function Receipt() {
  return <>
    <strong>Print order</strong><Divider />
    <div className="focus-pair"><span>Posters × 3</span><span>EGP 180</span></div>
    <div className="focus-pair"><span>Shipping</span><span>EGP 25</span></div>
    <Divider type="dotted" />
    <strong className="focus-pair"><span>Total</span><span>EGP 205</span></strong>
  </>
}
function Pass() {
  return <RadioCard label="Studio pass" description="All exhibitions and workshops" />
}
function Upload() {
  const [file, setFile] = useState("Poster.pdf")
  return <FileUpload size="sm" title="Print artwork" onDrop={files => setFile(files[0]?.name ?? "")}
    files={file ? [{id:"cover", name:file, status:"uploaded", sizeLabel:"Local preview"}] : []}
    onRemove={() => setFile("")} />
}

function Actions() {
  const [saved, setSaved] = useState(false)
  return <div className="focus-actions">
    <Button onClick={() => setSaved(true)}>{saved ? "Saved" : "Save changes"}</Button>
    <Button variant="secondary" onClick={() => setSaved(false)}>Reset</Button>
  </div>
}
function Path() {
  return <Breadcrumbs separator="chevron" items={[{label:"Studio"},{label:"Work"},{label:"Prints",current:true}]} />
}
function Explore() {
  const [section, setSection] = useState("Illustration")
  return <NavigationMenu><NavigationMenuList><NavigationMenuItem>
    <NavigationMenuTrigger>{section}</NavigationMenuTrigger>
    <NavigationMenuContent>{["Illustration","Photography","Film"].map(label =>
      <NavigationMenuLink key={label} asChild><button onClick={() => setSection(label)}>{label}</button></NavigationMenuLink>)}</NavigationMenuContent>
  </NavigationMenuItem></NavigationMenuList><NavigationMenuViewport /></NavigationMenu>
}
function Tools() {
  const [filter, setFilter] = useState(false)
  return <Toolbar aria-label="Collection tools" wrap>
    <ToolbarButton variant="soft" onClick={() => setFilter(!filter)}><Tune />{filter ? "All files" : "Images only"}</ToolbarButton>
    <ToolbarButton onClick={() => setFilter(false)}>Reset</ToolbarButton>
  </Toolbar>
}
function Header() {
  const [count, setCount] = useState(2)
  return <AppHeader><AppHeaderStart className="min-w-0">Boards · {count}</AppHeaderStart>
    <AppHeaderEnd><Button size="sm" onClick={() => setCount(count+1)}><Add />New board</Button></AppHeaderEnd></AppHeader>
}
function SideNav() {
  const [current, setCurrent] = useState("Team files")
  return <SidebarProvider className="focus-sidebar"><Sidebar className="min-h-0"><SidebarBody><SidebarMenu>
    {["Team files","Shared with me","Favorites","Archive"].map(name => <SidebarMenuItem key={name}>
      <SidebarMenuButton icon={<Folder />} aria-current={name === current ? "page" : undefined} onClick={() => setCurrent(name)}>{name}</SidebarMenuButton>
    </SidebarMenuItem>)}
  </SidebarMenu></SidebarBody></Sidebar></SidebarProvider>
}
function PageTitle() {
  return <PageHeader title="Studio archive" breadcrumbs={false} actions={false} description="Artwork and source files" tabs={{ariaLabel:"Archive",items:["All files","Shared","Drafts"]}} />
}

function Announcement() {
  const [visible, setVisible] = useState(true)
  return visible ? <Banner type="slim" color="brand" title="Your proofs are ready" showInlineAction={false} onClose={() => setVisible(false)} />
    : <Button variant="secondary" onClick={() => setVisible(true)}>Show banner</Button>
}
function ToastSample() {
  return <><Button onClick={() => toast.success("Collection saved")}>Show toast</Button><Toaster /></>
}
function Waiting() {
  return <div className="focus-actions"><Spinner />Processing images</div>
}
function Placeholder() {
  return <div className="focus-actions"><SkeletonAvatar /><SkeletonText lineCount={3} widths={["68%", "92%", "42%"]} /></div>
}
function Empty() {
  return <EmptyState icon={<Search />} title="No matching projects" description="Try a different keyword." />
}
function Flow() {
  return <Steps items={[{label:"Choose",number:1},{label:"Edit",number:2},{label:"Print",number:3}]} />
}
function Pickup() {
  return <Popover><PopoverTrigger asChild><Button variant="outline">Pickup hours</Button></PopoverTrigger>
    <PopoverContent size="sm"><PopoverBody>Open Sunday to Thursday, 9 am to 6 pm.</PopoverBody></PopoverContent></Popover>
}
function Hint() {
  return <TooltipProvider><Tooltip><TooltipTrigger asChild><Button variant="soft">Hover for details</Button></TooltipTrigger>
    <TooltipContent>Only your team can see this collection.</TooltipContent></Tooltip></TooltipProvider>
}
function Photos() {
  return <Carousel className="focus-carousel"><CarouselContent>
    {[lake, desert, cairo].map((src, i) => <CarouselItem key={src}><img alt={["Water lilies","Sandstone","Cairo"][i]} src={src} /></CarouselItem>)}
  </CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
}
function Frame() {
  return <AspectRatio ratio={16 / 9}><img className="focus-frame" alt="Desert illustration" src={desert} /></AspectRatio>
}
function Catalog() {
  return <ModalRoot><ModalTrigger asChild><Button variant="secondary">Browse catalog patterns</Button></ModalTrigger>
    <ModalContent className="focus-catalog" aria-describedby={undefined}>
      <ModalHeader><ModalTitle>Catalog patterns</ModalTitle><ModalCloseButton /></ModalHeader>
      <ModalBody><CatalogComponentsDemo /></ModalBody>
    </ModalContent>
  </ModalRoot>
}
function Social() {
  return <><SocialButton platform="google" /><SocialButton platform="apple" /></>
}

// Missing entries surface during the showcase typecheck when the registry grows.
export const library = {
  "People & identity": {
    "avatar": AvatarsTile,
    "company-logo": CompanyLogoDemo,
    "payment-icon": PaymentIconDemo,
    "status-dot": StatusDotDemo,
    "badge": BadgesTile,
    "featured-icon": FeaturedIconDemo,
    "tag": TagsTile,
    "item": PersonTile,
  },
  "AI & conversation": {
    "agent-input": AgentComposer,
    "model-selector": ModelSelectorDemo,
    "tool-button": ToolButtonDemo,
    "chat-bubble": ChatBubbleDemo,
    "task-list": TaskListDemo,
    "approval-card": ReviewPlan,
    "thinking-state": ThinkingStateDemo,
    "thinking-reasoning": ThinkingReasoningDemo,
    "shimmer-text": ShimmerTextDemo,
    "streaming-text": StreamingTextDemo,
    "inline-citations": InlineCitationsDemo,
    "context-meter": ContextMeterDemo,
    "context-window": ContextWindowDemo,
    "usage-card": UsageCardDemo,
    "rolling-count": RollingCountDemo,
    "command": CommandDemo,
  },
  "Data & activity": {
    "activity-feed": Feed,
    "activity-heatmap": Heatmap,
    "timeline": OrderTimeline,
    "table": Projects,
    "sparkline": Trend,
    "attribute": Shipment,
    "card": GalleryCard,
    "chart": Revenue,
  },
  "Inputs & selection": {
    "input": Contact,
    "input-group": InputGroupDemo,
    "autocomplete": City,
    "select": Quality,
    "input-otp": Code,
    "field": Details,
    "label": Terms,
    "native-select": NativeSelectDemo,
    "checkbox": CheckboxTile,
    "toggle": SwitchesTile,
    "radio-group": DeliveryTile,
    "radio-card": Pass,
    "slider": SlidersTile,
    "date-picker": CalendarTile,
    "textarea": NoteTile,
    "file-upload": Upload,
  },
  "Actions & navigation": {
    "button": Actions,
    "button-group": AlignTile,
    "segmented-control": SegmentTile,
    "tabs": TabsTile,
    "breadcrumbs": Path,
    "pagination": PaginationTile,
    "menubar": MenubarDemo,
    "navigation-menu": Explore,
    "toolbar": Tools,
    "app-header": Header,
    "sidebar": SideNav,
    "page-header": PageTitle,
  },
  "Messages & progress": {
    "alert": NoticeTile,
    "banner": Announcement,
    "toast": ToastSample,
    "confetti": ConfettiDemo,
    "progress": UploadTile,
    "spinner": Waiting,
    "skeleton": Placeholder,
    "sounds": SoundsDemo,
    "empty-state": Empty,
    "steps": Flow,
    "onboarding-step": OnboardingStepDemo,
    "kbd": ShortcutsTile,
  },
  "Menus & overlays": {
    "menu": MenuDemo,
    "context-menu": ContextMenuDemo,
    "popover": Pickup,
    "tooltip": Hint,
    "hover-card": HoverCardDemo,
    "modal": ModalDemo,
    "alert-dialog": AlertDialogDemo,
    "slideout": SlideoutDemo,
  },
  "Layout & media": {
    "carousel": Photos,
    "aspect-ratio": Frame,
    "accordion": AccordionDemo,
    "divider": Receipt,
    "scroll-area": ScrollAreaDemo,
    "resizable": ResizableDemo,
    "catalog-components": Catalog,
  },
  "Compatibility": {
    "collapsible": CollapsibleDemo,
    "progress-slider": ProgressSliderDemo,
    "social-button": Social,
    "sheet": SheetDemo,
  },
} satisfies Record<string, Partial<Record<keyof typeof registry.components, ComponentType>>>

type Group = typeof library[keyof typeof library]
type Keys<T> = T extends unknown ? keyof T : never
type RequireCoverage<T extends never> = T
export type MissingDemo = RequireCoverage<Exclude<keyof typeof registry.components, Keys<Group>>>

