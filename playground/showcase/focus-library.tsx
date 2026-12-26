import { useState, type ComponentType } from "react"
import { AddIcon, FormatAlignCenterIcon, FormatAlignLeftIcon, FormatAlignRightIcon, RocketLaunchIcon } from "@/components/ui/icons"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { CheckboxField } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Input } from "@/components/ui/input"
import { InputOTP } from "@/components/ui/input-otp"
import { KbdShortcut } from "@/components/ui/kbd"
import { Pagination } from "@/components/ui/pagination"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { SkeletonText } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { StatusDot } from "@/components/ui/status-dot"
import { Tabs } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import aya from "@/assets/avatars/avatar-08.jpg"

function Choice() {
  const [city, setCity] = useState("Banha")
  return <Select label="City" selectValue={city} onValueChange={setCity}>
    {["Banha", "Cairo", "Aswan"].map(name => <SelectMenuItem key={name} label={name} value={name} />)}
  </Select>
}

function View() {
  const [view, setView] = useState("Week")
  return <SegmentedControl aria-label="Calendar view" value={view} onValueChange={next => { if (typeof next === "string" && next) setView(next) }}>
    {["Day", "Week", "Month"].map(name => <SegmentedControlItem key={name} value={name}>{name}</SegmentedControlItem>)}
  </SegmentedControl>
}

function Pages() {
  const [page, setPage] = useState(2)
  return <Pagination page={page} pageCount={3} onPageChange={setPage} type="numeric" showCaption={false} />
}

/** The basic components only, one plain example each. No composed cards. */
export const library: Record<string, ComponentType> = {
  "Button": () => <Button>Button</Button>,
  "Link button": () => <Button variant="link">Learn more</Button>,
  "Badge": () => <Badge color="green">Paid</Badge>,
  "Tag": () => <Tag showCloseButton={false}>Design</Tag>,
  "Avatar": () => <Avatar size="lg"><AvatarImage src={aya} alt="Aya Hassan" /><AvatarFallback>A</AvatarFallback></Avatar>,
  "Status dot": () => <span className="focus-status"><StatusDot color="success" size="md" />Online</span>,
  "Featured icon": () => <FeaturedIcon color="brand" size="lg" variant="circle-light"><RocketLaunchIcon /></FeaturedIcon>,
  "Keyboard shortcut": () => <KbdShortcut keys={["Mod", "K"]} />,
  "Input": () => <Input label="Email" placeholder="name@banhaten.com" />,
  "Textarea": () => <Textarea label="Note" placeholder="Write a short note" />,
  "Select": Choice,
  "Input OTP": () => <InputOTP label="Verification code" defaultValue="249" size="sm" />,
  "Checkbox": () => <CheckboxField defaultChecked label="Remember me" />,
  "Radio group": () => <RadioGroup aria-label="Delivery" defaultValue="standard">
    <RadioGroupItem value="standard" label="Standard" /><RadioGroupItem value="express" label="Express" />
  </RadioGroup>,
  "Toggle": () => <ToggleField defaultChecked label="Wi-Fi" />,
  "Slider": () => <Slider ariaLabels={["Volume"]} defaultValue={[60]} />,
  "Segmented control": View,
  "Button group": () => <ButtonGroup aria-label="Text alignment">
    <ButtonGroupItem mode="iconOnly" aria-label="Align left"><FormatAlignLeftIcon aria-hidden /></ButtonGroupItem>
    <ButtonGroupItem mode="iconOnly" aria-label="Align center"><FormatAlignCenterIcon aria-hidden /></ButtonGroupItem>
    <ButtonGroupItem mode="iconOnly" aria-label="Align right"><FormatAlignRightIcon aria-hidden /></ButtonGroupItem>
  </ButtonGroup>,
  "Tabs": () => <Tabs ariaLabel="Station" items={["Departures", "Arrivals", "Tickets"]} variant="underline" />,
  "Breadcrumbs": () => <Breadcrumbs separator="chevron" items={[{ label: "Home" }, { label: "Orders" }, { label: "Details", current: true }]} />,
  "Pagination": Pages,
  "Accordion": () => <Accordion type="single" collapsible variant="bordered">
    <AccordionItem value="hours"><AccordionTrigger>When are you open?</AccordionTrigger><AccordionContent>Sunday to Thursday, 9 am to 6 pm.</AccordionContent></AccordionItem>
  </Accordion>,
  "Tooltip": () => <TooltipProvider delayDuration={0}><Tooltip>
    <TooltipTrigger asChild><Button size="icon-md" variant="outline" aria-label="Add"><AddIcon aria-hidden /></Button></TooltipTrigger>
    <TooltipContent showShortcut={false}>Add a file</TooltipContent>
  </Tooltip></TooltipProvider>,
  "Divider": () => <Divider />,
  "Alert": () => <Alert status="success" title="Your changes are saved" />,
  "Progress": () => <Progress value={64} aria-label="Upload" />,
  "Spinner": () => <Spinner />,
  "Skeleton": () => <SkeletonText lineCount={3} widths={["100%", "100%", "60%"]} />,
}
