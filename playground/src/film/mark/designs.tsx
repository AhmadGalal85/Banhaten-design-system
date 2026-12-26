import {
  AddIcon,
  ArrowSelectorToolIcon,
  ArrowUpwardIcon,
  BackHandIcon,
  BatteryFullAltIcon,
  BoltIcon,
  BookmarkIcon,
  BrushIcon,
  CategoryIcon,
  ChatIcon,
  CheckBoxOutlineBlankIcon,
  CheckCircleIcon,
  CheckIcon,
  CloudIcon,
  CodeIcon,
  ContrastIcon,
  DashboardIcon,
  DescriptionIcon,
  DesktopWindowsIcon,
  DiamondIcon,
  DownloadIcon,
  DrawIcon,
  FavoriteIcon,
  FolderIcon,
  FullscreenIcon,
  GraphicEqIcon,
  GridDotsIcon,
  GridViewIcon,
  GroupIcon,
  GroupsIcon,
  HistoryIcon,
  HubIcon,
  ImageIcon,
  Inventory2Icon,
  KeyboardIcon,
  LandscapeIcon,
  LanguageIcon,
  LayersIcon,
  MailIcon,
  MenuBookIcon,
  MicIcon,
  MusicNoteIcon,
  NotificationsIcon,
  PaletteIcon,
  PluginIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  ShareIcon,
  ShieldIcon,
  ShoppingBagIcon,
  SignalCellularAltIcon,
  StickyNote2Icon,
  StraightenIcon,
  TextFieldsIcon,
  VerifiedIcon,
  ViewInArIcon,
  WaterDropIcon,
  WidgetsIcon,
  WifiIcon,
} from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChatBubble, ChatMessage, ChatReactions } from "@/components/ui/chat-bubble"
import { CompanyLogo } from "@/components/ui/company-logo"
import { RadioCard } from "@/components/ui/radio-card"
import { Tag } from "@/components/ui/tag"
import { Table, type TableColumn } from "@/components/ui/expanded/Table"
import { Kbd } from "@/components/ui/kbd"
import { MenuPreview, MenuItem, MenuLabel, MenuSeparator } from "@/components/ui/menu"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { portraits } from "../../lib/portraits"
import type { Shot } from "./cut"
import type { Aspect } from "./formats"
import { Align, Slot } from "./layout"

type Caption = Pick<Shot, "label"> & { aspect: Aspect }
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const sky = new URL("../../assets/images/art-12.jpg", import.meta.url).href
const flowers = new URL("../../assets/images/nature-10.jpg", import.meta.url).href
const hills = new URL("../../assets/images/art-13.jpg", import.meta.url).href
const cloud = new URL("../../assets/images/nature-09.jpg", import.meta.url).href

function Cursor({ x, y, label }: { x: number; y: number; label?: string }) {
  return <div className="mr-cursor" style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}>
    <svg width="14" height="16" viewBox="0 0 14 16">
      <path d="M1 1.4Q.9.5 1.8 1L13 10Q14 11 12.6 11H7.7L4.6 15Q4 16 3.7 14.7Z" fill="currentColor" stroke="white" />
    </svg>
    {label && <span>{label}</span>}
  </div>
}

function Drawing({ label }: Caption) {
  return <>
    <div className="mr-grid" />
    <div className="mr-bounds">
      <span><DiamondIcon size={7} /> Mark</span>
      {range(4).map(i => <i key={i} />)}
      <b>24 × 24</b>
    </div>
    <Cursor x={37} y={22} label={label} />
  </>
}

function Avatars({ label, aspect }: Caption) {
  const members = aspect === "vertical" ? [1, 0, -1, 5, -2] : [2, 1, 0, -1, 5, 8, -2]
  return <div className="mr-avatars">
    {members.map(i => i >= 0
      ? <img key={i} src={portraits[i]} alt="" />
      : i === -1 ? <div key={i}><Slot size={54} tile="round" /><i /></div> : <b key={i}>{label}</b>)}
  </div>
}

function Tabs({ label, aspect }: Caption) {
  const wide = aspect === "landscape"
  const zoom = aspect === "vertical" ? 1 : 1.2
  return <Align zoom={zoom}>
    <TabsRoot value="mark">
      <TabsList size="lg" variant="underline">
        <TabsTrigger value="home">Overview</TabsTrigger>
        {wide && <TabsTrigger value="team">Team</TabsTrigger>}
        <TabsTrigger value="mark"><Slot size={42 / zoom} />{label}</TabsTrigger>
        <TabsTrigger value="files">Files</TabsTrigger>
        {wide && <TabsTrigger value="settings">More</TabsTrigger>}
      </TabsList>
    </TabsRoot>
  </Align>
}

function Swatches({ label }: Caption) {
  return <div className="mr-swatches">
    {range(9).map(i => <div key={i} style={{
      background: `color-mix(in srgb, var(--ink) ${100 - Math.abs(4 - i) * 19}%, ${i < 4 ? "white" : "#030a18"})`,
    }}><span>{i === 4 ? label : (i + 1) * 100}</span></div>)}
  </div>
}

function Dock({ label }: Caption) {
  return <>
    <img className="mr-backdrop" src={sky} alt="" />
    <div className="mr-dock">
      <div><MailIcon size={32} /><b>3</b></div>
      <div><small>MON</small>14</div>
      <div><Slot size={50} /><span>{label}</span></div>
      <div><MusicNoteIcon size={34} /></div>
      <div><img alt="" src={hills} /></div>
    </div>
  </>
}

function Tools({ label }: Caption) {
  return <>
    <div className="mr-grid" />
    <div className="mr-tools">
      <ArrowSelectorToolIcon /><CheckBoxOutlineBlankIcon /><DrawIcon /><TextFieldsIcon />
      <div><Slot size={46} /><span>{label} <Kbd>C</Kbd></span></div>
      <ImageIcon /><StickyNote2Icon /><BackHandIcon /><ChatIcon />
    </div>
    <Cursor x={15} y={16} />
  </>
}

function Tags({ label, aspect }: Caption) {
  const rows = [
    ["Forms", "Buttons", "Tags", "Tables", "Tabs"],
    ["Labels", "Icons", "Avatars", "Badges", "Cards"],
    ["Menus", "Inputs", null, "Colors", "Type"],
    ["Dialog", "Tooltips", "Sliders", "Lists", "Chips"],
    ["Alerts", "Toasts", "Toggles", "Charts", "Tabs"],
  ]
  return <Align zoom={aspect === "vertical" ? 1.7 : 1.9}>
    <div className="mr-tags">
      {rows.map((row, i) => <div key={i}>
        {row.map(word => word
          ? <Tag key={word} size="lg">{word}</Tag>
          : <Tag key="mark" size="lg" type="icon" icon={<Slot size={20} />} state="active">{label}</Tag>)}
      </div>)}
    </div>
  </Align>
}

function Command({ label, aspect }: Caption) {
  return <>
    <img className="mr-backdrop" src={flowers} alt="" />
    <Align zoom={aspect === "vertical" ? 1.08 : 1.18}>
      <div className="mr-command">
        <div><SearchIcon size={18} /> Find a command… <Kbd>esc</Kbd></div>
        <div><HistoryIcon /> Recent files</div>
        <div><Slot size={36} />{label}<Kbd>⌘ K</Kbd></div>
        <div><LayersIcon /> Browse components</div>
        <div><CodeIcon /> Copy as code</div>
      </div>
    </Align>
  </>
}

function Arabic({ label, aspect }: Caption) {
  const zoom = { landscape: 2, square: 1.34, vertical: 1.08 }[aspect]
  return <>
    <Align zoom={zoom}>
      <Button size="xl" shape="pill" dir="rtl"><Slot size={42 / zoom} />{label}</Button>
    </Align>
    <Cursor x={-37} y={zoom * 16.5} />
  </>
}

function Toast({ label }: Caption) {
  return <>
    <img className="mr-backdrop" src={cloud} alt="" />
    <Align>
      <div className="mr-toast">
        <Slot size={48} tile="square" />
        <div><strong>{label}</strong><span>12 new components</span></div>
        <Button variant="secondary" size="sm">View</Button>
      </div>
    </Align>
  </>
}

function Libraries({ label, aspect }: Caption) {
  const wide = aspect === "landscape"
  const rows = [
    { id: "1", name: "Website", library: "Studio", icon: LandscapeIcon },
    { id: "2", name: "Mobile app", library: label, icon: null },
    { id: "3", name: "Dashboard", library: "Charts", icon: GraphicEqIcon },
  ]
  const columns: TableColumn<typeof rows[number]>[] = [
    { id: "project", header: "Project", width: aspect === "vertical" ? 100 : 126, item: row => ({ type: "text", value: row.name, weight: "medium" }) },
    { id: "owner", header: "Owner", width: wide ? 72 : 64, item: row => ({ type: "onlyAvatar", alt: "Owner", src: portraits[Number(row.id)] }) },
    { id: "lib", header: "Library", width: 139, renderCell: row =>
      <div className="mr-cell">{row.icon ? <row.icon size={26} /> : <Slot size={42} tile="square" />}{row.library}</div> },
    { id: "state", header: "Status", width: 90, item: row => ({ type: "badges", items: [
      row.id === "3" ? { label: "Draft", tone: "neutral" } : { label: "Live", dot: true, tone: "success" },
    ] }) },
  ]
  const [project, owner, library] = columns
  const visible = wide ? columns : aspect === "square" ? [project, library, owner] : [project, library]
  return <Align>
    <div style={{ width: { landscape: 427, square: 329, vertical: 239 }[aspect] }}>
      <Table minWidth={0} rows={rows} size="lg" columns={visible} />
    </div>
  </Align>
}

function Choice({ label, aspect }: Caption) {
  const { zoom, width } = {
    landscape: { zoom: 1.02, width: 236 },
    square: { zoom: 1, width: 198 },
    vertical: { zoom: .86, width: 182 },
  }[aspect]
  return <Align zoom={zoom}>
    <div className="mr-choices" style={{ width }}>
      <RadioCard type="company-icon" label="Banha Labs" media={<CompanyLogo size="xl" logo="logo02" />} />
      <RadioCard type="company-icon" label={label} media={<Slot size={42 / zoom} tile="square" />} checked />
      <RadioCard type="company-icon" label="Delta Studio" media={<CompanyLogo size="xl" logo="logo04" />} />
    </div>
  </Align>
}

function Conversation({ label, aspect }: Caption) {
  const zoom = aspect === "vertical" ? 1 : 1.26
  return <Align zoom={zoom}>
    <div className="mr-chat" dir="rtl" lang="ar">
      <ChatMessage avatar={<img src={portraits[1]} width={36} className="rounded-full" alt="" />}>
        <ChatBubble>بالعربي؟</ChatBubble>
      </ChatMessage>
      <ChatMessage from="sent" avatar={<Slot size={44 / zoom} tile="round" />}>
        <ChatBubble reactions={<ChatReactions reactions={[{ emoji: "💙", count: 2 }]} />}>{label}</ChatBubble>
      </ChatMessage>
    </div>
  </Align>
}

const collection = [
  new URL("../../assets/images/art-14.jpg", import.meta.url).href,
  new URL("../../assets/images/art-24.jpg", import.meta.url).href,
  new URL("../../assets/images/art-04.jpg", import.meta.url).href,
]

function Gallery({ label }: Caption) {
  return <div className="mr-gallery">
    {collection.map((src, i) =>
      <Card key={src} type="full-image" imageSrc={src} breakpoint="mobile"
        title={i === 1 ? label : undefined} subtitle={i === 1 ? "Design system" : undefined} />
    )}
  </div>
}

function Phone({ label, aspect }: Caption) {
  return <Align zoom={aspect === "square" ? .92 : .82}>
    <div className="mr-phone">
      <img src={hills} alt="" />
      <div className="mr-status"><b>9:41</b><span /><i><SignalCellularAltIcon /><WifiIcon /><BatteryFullAltIcon /></i></div>
      <div className="mr-profile">
        <div><Slot size={62} tile="square" /><Button size="sm" shape="pill">Follow</Button></div>
        <strong>{label} <VerifiedIcon /></strong>
        <p>Design system <span>·</span> نظام تصميم</p>
        <div className="mr-followers"><GroupIcon /> 2,048 followers</div>
      </div>
    </div>
  </Align>
}

function Dial({ label }: Caption) {
  return <div className="mr-dial">
    <svg viewBox="-135 -135 270 270" height="270" width="270">
      {range(120).map(i => <path key={i} d={`M0 -${i % 5 === 0 ? 83 : 91}V-99`}
        transform={`rotate(${i * 3})`} stroke={i < 90 ? "var(--bright)" : "currentColor"}
        opacity={i < 90 ? 1 : .13} strokeWidth="2.1" strokeLinecap="round" />)}
      <circle r="70" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth=".5" />
    </svg>
    <span>{label} · 75%</span>
  </div>
}

function Workspace({ label, aspect }: Caption) {
  const compact = aspect !== "landscape"
  return <Align zoom={compact ? 1.12 : 1.25}>
    <MenuPreview className="w-[204px]" dir="rtl" aria-label="مساحات العمل">
      <MenuLabel>مساحات العمل</MenuLabel>
      <MenuItem><img src={portraits[0]} alt="" width={34} className="rounded-full" />حسابي الشخصي</MenuItem>
      {compact ? <MenuItem className="mr-selected"><div className="mr-selection"><Slot size={44} tile="square" />{label}<CheckIcon size={16} /></div></MenuItem>
        : <MenuItem className="mr-selected"><Slot size={34} tile="square" />{label}<CheckIcon size={18} /></MenuItem>}
      <MenuItem><span className="mr-team"><GroupIcon /></span>فريق التصميم</MenuItem>
      <MenuSeparator />
      <MenuItem><AddIcon size={18} />مساحة عمل جديدة</MenuItem>
    </MenuPreview>
  </Align>
}

function Composer({ label, aspect }: Caption) {
  const compact = aspect !== "landscape"
  return <Align zoom={compact ? 1 : 1.5}>
    {compact && <Slot />}
    <div className="mr-message">
      <span><AddIcon /></span>{!compact && <Slot size={28} />}
      <b>{label}</b><MicIcon /><Button size="icon-sm" shape="pill"><ArrowUpwardIcon /></Button>
    </div>
  </Align>
}

function Type({ label }: Caption) {
  return <div className="mr-type"><span>{label}</span><span lang="ar">تصميم</span></div>
}

const glyphs = [
  CloudIcon, FullscreenIcon, LandscapeIcon, PaletteIcon, LayersIcon, WaterDropIcon, ShoppingBagIcon, ContrastIcon, PluginIcon,
  HubIcon, WidgetsIcon, FavoriteIcon, Inventory2Icon, ViewInArIcon, NotificationsIcon, CodeIcon, StraightenIcon, GridDotsIcon,
  MailIcon, CategoryIcon, TextFieldsIcon, LanguageIcon, null, GridViewIcon, DrawIcon, ChatIcon, DashboardIcon,
  SettingsIcon, HistoryIcon, ShareIcon, KeyboardIcon, MenuBookIcon, ShieldIcon, DescriptionIcon, FolderIcon, CheckCircleIcon,
  SearchIcon, GroupsIcon, SendIcon, BoltIcon, DesktopWindowsIcon, DiamondIcon, BrushIcon, AddIcon, DownloadIcon,
]

function Icons({ aspect }: Caption) {
  const icons = aspect === "square" ? [MusicNoteIcon, BackHandIcon, ...glyphs, SignalCellularAltIcon, WifiIcon] : glyphs
  return <div className="mr-icons">{icons.map((Icon, i) => Icon
    ? <Icon key={i} /> : <div key={i} />)}</div>
}

function Signature({ label }: Caption) {
  return <div className="mr-signature">{label}</div>
}

export const designs = {
  drawing: Drawing, avatars: Avatars, tabs: Tabs, swatches: Swatches, dock: Dock, tools: Tools,
  tags: Tags, command: Command, arabic: Arabic, toast: Toast, table: Libraries, choice: Choice,
  phone: Phone, chat: Conversation, dial: Dial, menu: Workspace, message: Composer, gallery: Gallery, type: Type, icons: Icons,
  signature: Signature, solo: () => null,
} satisfies Record<Shot["id"], React.ComponentType<Caption>>
