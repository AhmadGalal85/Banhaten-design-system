import * as React from "react"
import {
  ChevronRight as ChevronRightIcon,
  Cloud as CloudIcon,
  ContentCopy as ContentCopyIcon,
  CreditCard as CreditCardIcon,
  Delete as DeleteIcon,
  Description as DescriptionIcon,
  Download as DownloadIcon,
  Group as GroupIcon,
  Language as LanguageIcon,
  Lock as LockIcon,
  Logout as LogoutIcon,
  Mail as MailIcon,
  MoreVert as MoreVertIcon,
  Person as PersonIcon,
  ReceiptLong as ReceiptLongIcon,
  RocketLaunch as RocketLaunchIcon,
  Settings as SettingsIcon,
  Shield as ShieldIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { castPortrait } from "../lib/portraits"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { Radio } from "@/components/ui/radio-group"
import { Toggle } from "@/components/ui/toggle"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).
// The examples follow the Figma Item page (Item · Examples board).

const portrait = {
  menna: castPortrait("Menna"),
  malek: castPortrait("Malek"),
  laila: castPortrait("Laila"),
  zeina: castPortrait("Zeina"),
  salma: castPortrait("Salma"),
  naguib: castPortrait("Naguib"),
  seif: castPortrait("Seif"),
}

const itemSurfaces = [
  { id: "default", label: "Default" },
  { id: "outline", label: "Outline" },
  { id: "muted", label: "Muted" },
] as const

const itemSizes = [
  { id: "sm", label: "sm" },
  { id: "md", label: "md" },
  { id: "lg", label: "lg" },
] as const

const wrap = "grid w-full max-w-[var(--bh-width-md-448)] gap-[var(--bh-space-md-8)]"
const chevronClass = "text-[var(--bh-content-muted)]"

const baseCode = `import { RocketLaunch as RocketLaunchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Toggle } from "@/components/ui/toggle"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"

export function ItemBase() {
  return (
    <Item variant="outline">
      <ItemMedia>
        <RocketLaunchIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Deploy notifications</ItemTitle>
        <ItemDescription>Tell me when a build reaches production.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Toggle aria-label="Deploy notifications" defaultChecked />
      </ItemActions>
    </Item>
  )
}`

export function ItemPage() {
  return (
    <ComponentDocPage
      componentId="item"
      title="Item"
      description="A row for lists, settings, people, files and choices."
      base={{
        children: (
          <div className={wrap}>
            <Item variant="outline">
              <ItemMedia>
                <RocketLaunchIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Deploy notifications</ItemTitle>
                <ItemDescription>Tell me when a build reaches production.</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Toggle aria-label="Deploy notifications" defaultChecked />
              </ItemActions>
            </Item>
          </div>
        ),
        code: baseCode,
        description:
          "An md row: a 20px icon on the title line, a 14/20 title and description, and a Toggle. With two lines of text it is 70px tall.",
      }}
      anatomy={{
        description:
          "sm, md and lg rows are 52, 70 and 80px tall with two lines of text. Padding, radius, text and icon size all change with the size; the media sits on the title line.",
        options: [
          { id: "size", label: "Size", values: itemSizes.map((size) => ({ id: size.id, label: size.label })) },
          { id: "variant", label: "Variant", values: itemSurfaces.map((surface) => ({ id: surface.id, label: surface.label })) },
          {
            id: "media",
            label: "Media",
            values: [
              { id: "icon", label: "icon" },
              { id: "tile", label: "tile" },
              { id: "none", label: "none" },
            ],
          },
        ],
        render: (selection) => (
          <Item
            size={selection.size as "sm" | "md" | "lg"}
            variant={selection.variant as "default" | "muted" | "outline"}
          >
            {selection.media !== "none" && (
              <ItemMedia data-anatomy-label="media" variant={selection.media as "icon" | "tile"}>
                <RocketLaunchIcon />
              </ItemMedia>
            )}
            <ItemContent>
              <ItemTitle>Deploy notifications</ItemTitle>
              <ItemDescription>Tell me when a build reaches production.</ItemDescription>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon className={chevronClass} data-rtl-flip="true" />
            </ItemActions>
          </Item>
        ),
      }}
      alternatives={itemAlternatives}
    />
  )
}

function SettingsExample() {
  return (
    <ItemGroup aria-label="Notifications" className="w-full max-w-[var(--bh-width-md-448)]">
      <Item role="listitem">
        <ItemMedia><RocketLaunchIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>Deploy notifications</ItemTitle>
          <ItemDescription>Tell me when a build reaches production.</ItemDescription>
        </ItemContent>
        <ItemActions><Toggle aria-label="Deploy notifications" defaultChecked /></ItemActions>
      </Item>
      <Item role="listitem">
        <ItemMedia><MailIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>Weekly digest</ItemTitle>
          <ItemDescription>A short summary every Sunday morning.</ItemDescription>
        </ItemContent>
        <ItemActions><Toggle aria-label="Weekly digest" /></ItemActions>
      </Item>
      <Item role="listitem">
        <ItemMedia><LockIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>Sign-in alerts</ItemTitle>
          <ItemDescription>Required by your workspace admin.</ItemDescription>
        </ItemContent>
        <ItemActions><Toggle aria-label="Sign-in alerts" defaultChecked disabled /></ItemActions>
      </Item>
    </ItemGroup>
  )
}

function ChooseOneExample() {
  const [plan, setPlan] = React.useState("pro")
  const plans = [
    { id: "free", title: "Free", description: "For one person, up to 3 projects.", price: "EGP 0" },
    { id: "pro", title: "Pro", description: "Unlimited projects and history.", price: "EGP 450 / month" },
    { id: "team", title: "Team", description: "Shared workspace and admin roles.", price: "EGP 1,200 / month" },
  ]

  return (
    <div aria-label="Plan" className={wrap} role="radiogroup">
      {plans.map((option) => (
        <Item asChild key={option.id} selected={plan === option.id} variant="outline">
          <label>
            <ItemMedia variant="default">
              <Radio checked={plan === option.id} name="item-plan" onChange={() => setPlan(option.id)} value={option.id} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{option.title}</ItemTitle>
              <ItemDescription>{option.description}</ItemDescription>
            </ItemContent>
            <ItemActions className="text-[var(--bh-content-default)]">{option.price}</ItemActions>
          </label>
        </Item>
      ))}
    </div>
  )
}

const itemAlternatives: DocAlternative[] = [
  {
    id: "settings",
    title: "Settings with switches",
    code: `<ItemGroup aria-label="Notifications">
  <Item role="listitem">
    <ItemMedia><RocketLaunchIcon /></ItemMedia>
    <ItemContent>
      <ItemTitle>Deploy notifications</ItemTitle>
      <ItemDescription>Tell me when a build reaches production.</ItemDescription>
    </ItemContent>
    <ItemActions><Toggle aria-label="Deploy notifications" defaultChecked /></ItemActions>
  </Item>
  <Item role="listitem">
    <ItemMedia><MailIcon /></ItemMedia>
    <ItemContent>
      <ItemTitle>Weekly digest</ItemTitle>
      <ItemDescription>A short summary every Sunday morning.</ItemDescription>
    </ItemContent>
    <ItemActions><Toggle aria-label="Weekly digest" /></ItemActions>
  </Item>
  <Item role="listitem">
    <ItemMedia><LockIcon /></ItemMedia>
    <ItemContent>
      <ItemTitle>Sign-in alerts</ItemTitle>
      <ItemDescription>Required by your workspace admin.</ItemDescription>
    </ItemContent>
    <ItemActions><Toggle aria-label="Sign-in alerts" defaultChecked disabled /></ItemActions>
  </Item>
</ItemGroup>`,
    children: <SettingsExample />,
  },
  {
    id: "navigation",
    title: "Navigation",
    code: `<ItemGroup role="group" aria-label="Settings">
  <Item asChild>
    <a href="#billing">
      <ItemMedia><CreditCardIcon /></ItemMedia>
      <ItemContent>
        <ItemTitle>Billing</ItemTitle>
        <ItemDescription>Pro plan, renews 12 March</ItemDescription>
      </ItemContent>
      <ItemActions><ChevronRightIcon data-rtl-flip="true" /></ItemActions>
    </a>
  </Item>
  <Item asChild>
    <a href="#security">
      <ItemMedia><ShieldIcon /></ItemMedia>
      <ItemContent>
        <ItemTitle>Security</ItemTitle>
        <ItemDescription>Password and two-step sign in</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Badge badgeStyle="light" color="danger">2FA off</Badge>
        <ChevronRightIcon data-rtl-flip="true" />
      </ItemActions>
    </a>
  </Item>
  <Item asChild>
    <a href="#team">
      <ItemMedia><GroupIcon /></ItemMedia>
      <ItemContent>
        <ItemTitle>Team</ItemTitle>
        <ItemDescription>Menna, Malek and 6 others</ItemDescription>
      </ItemContent>
      <ItemActions>8 members<ChevronRightIcon data-rtl-flip="true" /></ItemActions>
    </a>
  </Item>
</ItemGroup>`,
    children: (
      <ItemGroup role="group" aria-label="Settings" className="w-full max-w-[var(--bh-width-md-448)]">
        <Item asChild>
          <a href="#billing">
            <ItemMedia><CreditCardIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>Billing</ItemTitle>
              <ItemDescription>Pro plan, renews 12 March</ItemDescription>
            </ItemContent>
            <ItemActions><ChevronRightIcon className={chevronClass} data-rtl-flip="true" /></ItemActions>
          </a>
        </Item>
        <Item asChild>
          <a href="#security">
            <ItemMedia><ShieldIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>Security</ItemTitle>
              <ItemDescription>Password and two-step sign in</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge badgeStyle="light" color="danger">2FA off</Badge>
              <ChevronRightIcon className={chevronClass} data-rtl-flip="true" />
            </ItemActions>
          </a>
        </Item>
        <Item asChild>
          <a href="#team">
            <ItemMedia><GroupIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>Team</ItemTitle>
              <ItemDescription>Menna, Malek and 6 others</ItemDescription>
            </ItemContent>
            <ItemActions>8 members<ChevronRightIcon className={chevronClass} data-rtl-flip="true" /></ItemActions>
          </a>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "title-only",
    title: "Title only",
    code: `<ItemGroup role="group" aria-label="Account" size="sm">
  <Item asChild>
    <a href="#profile">
      <ItemMedia><PersonIcon /></ItemMedia>
      <ItemContent><ItemTitle>Profile</ItemTitle></ItemContent>
      <ItemActions><ChevronRightIcon data-rtl-flip="true" /></ItemActions>
    </a>
  </Item>
  <Item asChild>
    <a href="#language">
      <ItemMedia><LanguageIcon /></ItemMedia>
      <ItemContent><ItemTitle>Language</ItemTitle></ItemContent>
      <ItemActions>English<ChevronRightIcon data-rtl-flip="true" /></ItemActions>
    </a>
  </Item>
  <Item asChild>
    <button type="button">
      <ItemMedia className="text-[var(--bh-content-danger-default)]"><LogoutIcon /></ItemMedia>
      <ItemContent><ItemTitle className="text-[var(--bh-content-danger-default)]">Log out</ItemTitle></ItemContent>
    </button>
  </Item>
</ItemGroup>`,
    children: (
      <ItemGroup role="group" aria-label="Account" className="w-full max-w-[var(--bh-width-md-448)]" size="sm">
        <Item asChild>
          <a href="#profile">
            <ItemMedia><PersonIcon /></ItemMedia>
            <ItemContent><ItemTitle>Profile</ItemTitle></ItemContent>
            <ItemActions><ChevronRightIcon className={chevronClass} data-rtl-flip="true" /></ItemActions>
          </a>
        </Item>
        <Item asChild>
          <a href="#language">
            <ItemMedia><LanguageIcon /></ItemMedia>
            <ItemContent><ItemTitle>Language</ItemTitle></ItemContent>
            <ItemActions>English<ChevronRightIcon className={chevronClass} data-rtl-flip="true" /></ItemActions>
          </a>
        </Item>
        <Item asChild>
          <button type="button">
            <ItemMedia className="text-[var(--bh-content-danger-default)]"><LogoutIcon /></ItemMedia>
            <ItemContent><ItemTitle className="text-[var(--bh-content-danger-default)]">Log out</ItemTitle></ItemContent>
          </button>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "people",
    title: "People",
    code: `<Item variant="outline">
  <ItemMedia variant="default">
    <Avatar size="xl"><AvatarImage alt="" src="/avatars/avatar-02.jpg" /><AvatarFallback>MH</AvatarFallback></Avatar>
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Menna Hassan</ItemTitle>
    <ItemDescription>menna@atriblabs.com</ItemDescription>
  </ItemContent>
  <ItemActions><Badge badgeStyle="light" color="purple">Owner</Badge></ItemActions>
</Item>
<Item variant="outline">
  <ItemMedia variant="default">
    <Avatar size="xl"><AvatarImage alt="" src="/avatars/avatar-04.jpg" /><AvatarFallback>LM</AvatarFallback></Avatar>
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Laila Mansour</ItemTitle>
    <ItemDescription>Invited 2 days ago</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Badge badgeStyle="light" color="amber">Pending</Badge>
    <Button size="sm" variant="outline">Resend</Button>
  </ItemActions>
</Item>`,
    children: (
      <div className={wrap}>
        <Item variant="outline">
          <ItemMedia variant="default">
            <Avatar size="xl"><AvatarImage alt="" src={portrait.menna} /><AvatarFallback>MH</AvatarFallback></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Menna Hassan</ItemTitle>
            <ItemDescription>menna@atriblabs.com</ItemDescription>
          </ItemContent>
          <ItemActions><Badge badgeStyle="light" color="purple">Owner</Badge></ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="default">
            <Avatar size="xl"><AvatarImage alt="" src={portrait.malek} /><AvatarFallback>MA</AvatarFallback></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Malek Adel</ItemTitle>
            <ItemDescription>malek@atriblabs.com</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge badgeStyle="light">Member</Badge>
            <Button aria-label="More for Malek Adel" size="icon-sm" variant="ghost"><MoreVertIcon /></Button>
          </ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="default">
            <Avatar size="xl"><AvatarImage alt="" src={portrait.laila} /><AvatarFallback>LM</AvatarFallback></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Laila Mansour</ItemTitle>
            <ItemDescription>Invited 2 days ago</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge badgeStyle="light" color="amber">Pending</Badge>
            <Button size="sm" variant="outline">Resend</Button>
          </ItemActions>
        </Item>
      </div>
    ),
  },
  {
    id: "files",
    title: "Files",
    code: `<Item variant="outline">
  <ItemMedia variant="tile"><DescriptionIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>Q3 report.pdf</ItemTitle>
    <ItemDescription>2.4 MB · Today</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button aria-label="Download Q3 report.pdf" size="icon-sm" variant="ghost"><DownloadIcon /></Button>
    <Button aria-label="More for Q3 report.pdf" size="icon-sm" variant="ghost"><MoreVertIcon /></Button>
  </ItemActions>
</Item>
<Item variant="outline">
  <ItemMedia variant="tile"><DescriptionIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>Contract draft.docx</ItemTitle>
    <ItemDescription>Uploading · 1.2 of 2 MB</ItemDescription>
    <ItemFooter className="block"><Progress aria-label="Contract draft.docx upload" showIndicator={false} size="sm" value={60} /></ItemFooter>
  </ItemContent>
</Item>`,
    children: (
      <div className={wrap}>
        <Item variant="outline">
          <ItemMedia variant="tile"><DescriptionIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Q3 report.pdf</ItemTitle>
            <ItemDescription>2.4 MB · Today</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button aria-label="Download Q3 report.pdf" size="icon-sm" variant="ghost"><DownloadIcon /></Button>
            <Button aria-label="More for Q3 report.pdf" size="icon-sm" variant="ghost"><MoreVertIcon /></Button>
          </ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="tile"><DescriptionIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Contract draft.docx</ItemTitle>
            <ItemDescription>Uploading · 1.2 of 2 MB</ItemDescription>
            <ItemFooter className="block"><Progress aria-label="Contract draft.docx upload" showIndicator={false} size="sm" value={60} /></ItemFooter>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "choose-one",
    title: "Choose one",
    code: `const [plan, setPlan] = React.useState("pro")

<div aria-label="Plan" role="radiogroup">
  {plans.map((option) => (
    <Item asChild key={option.id} selected={plan === option.id} variant="outline">
      <label>
        <ItemMedia variant="default">
          <Radio checked={plan === option.id} name="plan" onChange={() => setPlan(option.id)} value={option.id} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{option.title}</ItemTitle>
          <ItemDescription>{option.description}</ItemDescription>
        </ItemContent>
        <ItemActions className="text-[var(--bh-content-default)]">{option.price}</ItemActions>
      </label>
    </Item>
  ))}
</div>`,
    children: <ChooseOneExample />,
  },
  {
    id: "checkbox-list",
    title: "Checkbox list",
    code: `<ItemGroup role="group" aria-label="Notify me by">
  <Item asChild>
    <label>
      <ItemMedia variant="default"><Checkbox defaultChecked /></ItemMedia>
      <ItemContent>
        <ItemTitle>Email</ItemTitle>
        <ItemDescription>Receipts and invoices</ItemDescription>
      </ItemContent>
    </label>
  </Item>
  <Item asChild>
    <label>
      <ItemMedia variant="default"><Checkbox /></ItemMedia>
      <ItemContent>
        <ItemTitle>SMS</ItemTitle>
        <ItemDescription>Only sign-in codes</ItemDescription>
      </ItemContent>
    </label>
  </Item>
</ItemGroup>`,
    children: (
      <ItemGroup role="group" aria-label="Notify me by" className="w-full max-w-[var(--bh-width-md-448)]">
        <Item asChild>
          <label>
            <ItemMedia variant="default"><Checkbox defaultChecked /></ItemMedia>
            <ItemContent>
              <ItemTitle>Email</ItemTitle>
              <ItemDescription>Receipts and invoices</ItemDescription>
            </ItemContent>
          </label>
        </Item>
        <Item asChild>
          <label>
            <ItemMedia variant="default"><Checkbox /></ItemMedia>
            <ItemContent>
              <ItemTitle>SMS</ItemTitle>
              <ItemDescription>Only sign-in codes</ItemDescription>
            </ItemContent>
          </label>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "actions",
    title: "Primary and secondary actions",
    code: `<Item variant="outline">
  <ItemMedia variant="default">
    <Avatar size="xl"><AvatarImage alt="" src="/avatars/avatar-08.jpg" /><AvatarFallback>ZF</AvatarFallback></Avatar>
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Marketing team invite</ItemTitle>
    <ItemDescription>From Zeina Farouk</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button size="sm" variant="outline">Decline</Button>
    <Button size="sm">Accept</Button>
  </ItemActions>
</Item>
<Item variant="outline">
  <ItemMedia variant="tile"><ReceiptLongIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>Invoice #1042</ItemTitle>
    <ItemDescription>EGP 2,400 · due 15 March</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button size="sm">Pay now</Button>
    <Button aria-label="More for invoice #1042" size="icon-sm" variant="ghost"><MoreVertIcon /></Button>
  </ItemActions>
</Item>
<Item variant="outline">
  <ItemMedia variant="tile"><ShieldIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>SSL certificate</ItemTitle>
    <ItemDescription>
      Expires in 9 days. <Button inline size="md" variant="link">Renew</Button>
    </ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button aria-label="Copy certificate ID" size="icon-sm" variant="ghost"><ContentCopyIcon /></Button>
    <Button aria-label="Delete certificate" size="icon-sm" variant="ghost"><DeleteIcon /></Button>
  </ItemActions>
</Item>`,
    description:
      "A link inside the description is one Link Button size smaller than the row: xs in sm rows, sm (size=\"md\") in md rows and md in lg rows, so the row keeps its height.",
    children: (
      <div className={wrap}>
        <Item variant="outline">
          <ItemMedia variant="default">
            <Avatar size="xl"><AvatarImage alt="" src={portrait.zeina} /><AvatarFallback>ZF</AvatarFallback></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Marketing team invite</ItemTitle>
            <ItemDescription>From Zeina Farouk</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline">Decline</Button>
            <Button size="sm">Accept</Button>
          </ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="tile"><ReceiptLongIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Invoice #1042</ItemTitle>
            <ItemDescription>EGP 2,400 · due 15 March</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm">Pay now</Button>
            <Button aria-label="More for invoice #1042" size="icon-sm" variant="ghost"><MoreVertIcon /></Button>
          </ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="tile"><ShieldIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>SSL certificate</ItemTitle>
            <ItemDescription>
              Expires in 9 days. <Button inline size="md" variant="link">Renew</Button>
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button aria-label="Copy certificate ID" size="icon-sm" variant="ghost"><ContentCopyIcon /></Button>
            <Button aria-label="Delete certificate" size="icon-sm" variant="ghost"><DeleteIcon /></Button>
          </ItemActions>
        </Item>
      </div>
    ),
  },
  {
    id: "activity",
    title: "Activity feed",
    code: `<ItemGroup aria-label="Activity" dividers={false}>
  <Item role="listitem">
    <ItemMedia variant="default">
      <Avatar size="xl"><AvatarImage alt="" src="/avatars/avatar-06.jpg" /><AvatarFallback>SN</AvatarFallback></Avatar>
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Salma commented on Q3 report</ItemTitle>
      <ItemDescription>Numbers look good, sending it today.</ItemDescription>
    </ItemContent>
    <ItemActions>2m<Badge badgeStyle="light" color="blue" type="dot">New</Badge></ItemActions>
  </Item>
  …
</ItemGroup>`,
    children: (
      <ItemGroup aria-label="Activity" className="w-full max-w-[var(--bh-width-md-448)]" dividers={false}>
        <Item role="listitem">
          <ItemMedia variant="default">
            <Avatar size="xl"><AvatarImage alt="" src={portrait.salma} /><AvatarFallback>SN</AvatarFallback></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Salma commented on Q3 report</ItemTitle>
            <ItemDescription>Numbers look good, sending it today.</ItemDescription>
          </ItemContent>
          <ItemActions>2m<Badge badgeStyle="light" color="blue" type="dot">New</Badge></ItemActions>
        </Item>
        <Item role="listitem">
          <ItemMedia variant="default">
            <Avatar size="xl"><AvatarImage alt="" src={portrait.naguib} /><AvatarFallback>NF</AvatarFallback></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Naguib approved your leave</ItemTitle>
            <ItemDescription>Thu 12 to Sun 15 March</ItemDescription>
          </ItemContent>
          <ItemActions>1h</ItemActions>
        </Item>
        <Item role="listitem">
          <ItemMedia variant="default">
            <Avatar size="xl"><AvatarImage alt="" src={portrait.seif} /><AvatarFallback>SM</AvatarFallback></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Seif deployed API server</ItemTitle>
            <ItemDescription>Production · v2.14</ItemDescription>
          </ItemContent>
          <ItemActions>Yesterday</ItemActions>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "header-footer",
    title: "Header and footer",
    code: `<Item variant="outline">
  <ItemMedia variant="tile"><CloudIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>Storage</ItemTitle>
    <ItemDescription>18.4 of 50 GB used</ItemDescription>
    <ItemFooter className="block"><Progress aria-label="Storage used" showIndicator={false} size="sm" value={37} /></ItemFooter>
  </ItemContent>
  <ItemActions><Button size="sm" variant="outline">Upgrade</Button></ItemActions>
</Item>
<Item variant="outline">
  <ItemMedia variant="tile"><DescriptionIcon /></ItemMedia>
  <ItemContent>
    <ItemHeader>Due Thursday</ItemHeader>
    <ItemTitle>Approve March payroll</ItemTitle>
    <ItemDescription>Laila sent it for review.</ItemDescription>
    <ItemFooter>
      <Button size="sm">Approve</Button>
      <Button size="sm" variant="ghost">View</Button>
    </ItemFooter>
  </ItemContent>
</Item>`,
    children: (
      <div className={wrap}>
        <Item variant="outline">
          <ItemMedia variant="tile"><CloudIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Storage</ItemTitle>
            <ItemDescription>18.4 of 50 GB used</ItemDescription>
            <ItemFooter className="block"><Progress aria-label="Storage used" showIndicator={false} size="sm" value={37} /></ItemFooter>
          </ItemContent>
          <ItemActions><Button size="sm" variant="outline">Upgrade</Button></ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="tile"><DescriptionIcon /></ItemMedia>
          <ItemContent>
            <ItemHeader>Due Thursday</ItemHeader>
            <ItemTitle>Approve March payroll</ItemTitle>
            <ItemDescription>Laila sent it for review.</ItemDescription>
            <ItemFooter>
              <Button size="sm">Approve</Button>
              <Button size="sm" variant="ghost">View</Button>
            </ItemFooter>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<Item size="sm" variant="outline">
  <ItemMedia><RocketLaunchIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>Deploy notifications</ItemTitle>
    <ItemDescription>Tell me when a build reaches production.</ItemDescription>
  </ItemContent>
  <ItemActions><Toggle aria-label="Deploy notifications" defaultChecked size="sm" /></ItemActions>
</Item>
<Item size="md" variant="outline">…<Toggle size="md" /></Item>
<Item size="lg" variant="outline">…<Toggle size="md" /></Item>`,
    description: "sm 52, md 70 and lg 80px with two lines. Use Toggle sm in sm rows and md in md and lg rows.",
    children: (
      <div className={wrap}>
        {itemSizes.map((size) => (
          <Item key={size.id} size={size.id} variant="outline">
            <ItemMedia><RocketLaunchIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>Deploy notifications</ItemTitle>
              <ItemDescription>Tell me when a build reaches production.</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Toggle aria-label={`Deploy notifications, ${size.label}`} defaultChecked size={size.id === "sm" ? "sm" : "md"} />
            </ItemActions>
          </Item>
        ))}
      </div>
    ),
  },
  {
    id: "variants",
    title: "Surfaces and states",
    code: `<Item>…</Item>
<Item variant="outline">…</Item>
<Item variant="muted">…</Item>
<Item selected variant="outline">…</Item>
<Item disabled variant="outline">…</Item>`,
    description:
      "Default has no fill, for rows inside a card or Item Group. Rows that are links, buttons or labels take a hover fill.",
    children: (
      <div className={wrap}>
        {[
          { title: "Default", description: "No fill", variant: "default" as const },
          { title: "Outline", description: "Raised surface with a subtle line", variant: "outline" as const },
          { title: "Muted", description: "Muted surface, no line", variant: "muted" as const },
          { title: "Selected", description: "Brand fill and line", variant: "outline" as const, selected: true },
          { title: "Disabled", description: "Disabled text and icon", variant: "outline" as const, disabled: true },
        ].map((row) => (
          <Item disabled={row.disabled} key={row.title} selected={row.selected} variant={row.variant}>
            <ItemMedia><SettingsIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>{row.title}</ItemTitle>
              <ItemDescription>{row.description}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl">
  <ItemGroup role="group" aria-label="الإعدادات" lang="ar">
    <Item>
      <ItemMedia><RocketLaunchIcon /></ItemMedia>
      <ItemContent>
        <ItemTitle>إشعارات النشر</ItemTitle>
        <ItemDescription>أخبرني عندما يصل الإصدار إلى الإنتاج.</ItemDescription>
      </ItemContent>
      <ItemActions><Toggle aria-label="إشعارات النشر" defaultChecked /></ItemActions>
    </Item>
    <Item asChild>
      <a href="#team">
        <ItemMedia><GroupIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>الفريق</ItemTitle>
          <ItemDescription>منة ومالك و6 آخرون</ItemDescription>
        </ItemContent>
        <ItemActions>8 أعضاء<ChevronRightIcon data-rtl-flip="true" /></ItemActions>
      </a>
    </Item>
  </ItemGroup>
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-width-md-448)]" dir="rtl">
        <ItemGroup role="group" aria-label="الإعدادات" lang="ar">
          <Item>
            <ItemMedia><RocketLaunchIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>إشعارات النشر</ItemTitle>
              <ItemDescription>أخبرني عندما يصل الإصدار إلى الإنتاج.</ItemDescription>
            </ItemContent>
            <ItemActions><Toggle aria-label="إشعارات النشر" defaultChecked /></ItemActions>
          </Item>
          <Item asChild>
            <a href="#team">
              <ItemMedia><GroupIcon /></ItemMedia>
              <ItemContent>
                <ItemTitle>الفريق</ItemTitle>
                <ItemDescription>منة ومالك و6 آخرون</ItemDescription>
              </ItemContent>
              <ItemActions>8 أعضاء<ChevronRightIcon className={chevronClass} data-rtl-flip="true" /></ItemActions>
            </a>
          </Item>
        </ItemGroup>
      </div>
    ),
  },
]
