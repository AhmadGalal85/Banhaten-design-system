import * as React from "react"
import {
  ActivityIcon,
  BadgeCheckIcon,
  BarChart3Icon,
  BriefcaseIcon,
  CameraIcon,
  CalendarIcon,
  ChartLineIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  Code2Icon,
  ClockIcon,
  CreditCardIcon,
  DatabaseIcon,
  DollarSignIcon,
  EyeIcon,
  FilterIcon,
  FolderIcon,
  Grid2X2Icon,
  HomeIcon,
  PointerIcon as HandPointerIcon,
  ImageIcon,
  InfoIcon,
  LayersIcon,
  LayoutDashboardIcon,
  LinkIcon,
  ListIcon,
  LogOutIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  MicIcon,
  MoreHorizontalIcon,
  PackageIcon,
  PanelLeftIcon,
  PencilLineIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
  SendIcon,
  SparklesIcon,
  SquareIcon,
  StarIcon,
  TagIcon,
  TargetIcon,
  ToggleLeftIcon,
  TruckIcon,
  UserCheckIcon,
  UserIcon,
  UserPlusIcon,
  UsersIcon,
  VideoIcon,
  XIcon,
  ZapIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Menu,
  MenuItem,
  MenuItemBadge,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuPreview,
  MenuSeparator,
} from "@/components/ui/menu"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Sidebar } from "@/components/ui/sidebar"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { Tag } from "@/components/ui/tag"
import {
  DataTableSurface,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ProgressSteps, Steps } from "@/banban-components/Steps"
import { Timeline } from "@/banban-components/Timeline"
import { cn } from "@/lib/utils"
import {
  Table,
  type TableColumn,
  type TableRowBase,
} from "@/banban-components/Table"

export { React }
export {
  ActivityIcon,
  Badge,
  BadgeCheckIcon,
  BarChart3Icon,
  BriefcaseIcon,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  CardSurface,
  CameraIcon,
  CalendarIcon,
  ChartLineIcon,
  CheckIcon,
  Checkbox,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  Code2Icon,
  ClockIcon,
  CreditCardIcon,
  DatabaseIcon,
  DataTableSurface,
  DollarSignIcon,
  EyeIcon,
  FilterIcon,
  FolderIcon,
  Grid2X2Icon,
  HandPointerIcon,
  HomeIcon,
  ImageIcon,
  InfoIcon,
  Input,
  LayersIcon,
  LayoutDashboardIcon,
  LinkIcon,
  ListIcon,
  LogOutIcon,
  MailIcon,
  MapPinIcon,
  Menu,
  MenuItem,
  MenuItemBadge,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuPreview,
  MenuSeparator,
  MessageCircleIcon,
  MicIcon,
  MoreHorizontalIcon,
  PackageIcon,
  PanelLeftIcon,
  PencilLineIcon,
  PlusIcon,
  ProgressSteps,
  RefreshCwIcon,
  SearchIcon,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectMenuItem,
  SendIcon,
  Sidebar,
  SparklesIcon,
  Steps,
  SquareIcon,
  StarIcon,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
  Tag,
  TagIcon,
  TargetIcon,
  Textarea,
  ToggleLeftIcon,
  Toggle,
  Timeline,
  TruckIcon,
  UserCheckIcon,
  UserIcon,
  UserPlusIcon,
  UsersIcon,
  VideoIcon,
  XIcon,
  ZapIcon,
  Avatar,
  AvatarFallback,
  cn,
}
export type { TableColumn, TableRowBase }

export type DealRow = {
  icon: React.ElementType
  label: string
  value?: React.ReactNode
  ai?: boolean
}

export type DealCardProps = {
  className?: string
  compact?: boolean
  contact: string
  dealSize: string
  email: string
  intent: "High" | "Medium"
  lastContacted: string
  title: string
}

export type DashboardTableRow = TableRowBase & {
  client: string
  date: string
}

export type AuditLogSidebarItem = {
  active?: boolean
  icon: React.ElementType
  label: string
}

export type AuditLogSidebarSection = {
  items: AuditLogSidebarItem[]
  title: string
}

export type AuditLogRow = {
  activity: string
  author?: {
    initials: string
    name: string
    tone: "green" | "rose"
  }
  id: string
  status?: string
  timestamp: string
}

export type SchoolAssignmentStatus = "Assessed" | "Draft" | "Processing" | "Warning"
export type SchoolAssignmentType = "Short Response" | "Research" | "Essay"

export type SchoolAssignmentRow = {
  created: string
  grade: number
  name: string
  status: SchoolAssignmentStatus
  submissions: number
  type: SchoolAssignmentType
}

export type OrderLineRow = TableRowBase & {
  discount: string
  item: string
  lineTotal: string
  qty: string
  unitPrice: string
}

export type BackgroundReviewMode =
  | "reference"
  | "implementation"
  | "rtl"
  | "inspection"
  | "split"
export type GapKind =
  | "component"
  | "icon asset"
  | "image asset"
  | "layout/composition pattern"
  | "token"

export type BackgroundGap = {
  id: string
  kind: GapKind
  label: string
  promotionKey?: string
  severity?: "missing" | "approximation"
  targetId?: string
  detail: string
}

export type BackgroundImplementationMapItem = {
  element: string
  mapsTo: string
  tokenFamilies: string
  status: "implemented" | "approximated" | "missing"
}

export type BackgroundFrame = {
  artboard?: {
    height: number
    width: number
  }
  compactScale?: number
  height: number
  source: {
    height: number
    width: number
  }
  width: number
}

export type BackgroundImplementationProps = {
  rtl?: boolean
}

export type BackgroundImplementationComponent =
  | React.ComponentType<BackgroundImplementationProps>
  | React.ExoticComponent<BackgroundImplementationProps>

export type BackgroundTestMetadata = {
  id: string
  href: string
  title: string
  aliases?: readonly string[]
  description: string
  frame: BackgroundFrame
  gapPanelTitle?: string
  implementationMap?: readonly BackgroundImplementationMapItem[]
  referenceImage: string
  gaps: readonly BackgroundGap[]
}

export type BackgroundTest = BackgroundTestMetadata & {
  Implementation: BackgroundImplementationComponent
  RtlImplementation?: BackgroundImplementationComponent
}

export type MissingInventoryEntry = {
  gap: BackgroundGap
  gapIndex: number
  id: string
  kindIndex: number
  reviewedDate: string
  source: string
  test: BackgroundTest
  testIndex: number
}

export type MissingPreviewCrop = {
  scale: number
  x: number
  y: number
}

const missingInventoryReviewDate = "June 13, 2026"
