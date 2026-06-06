import * as React from "react"
import {
  ActivityIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
  BadgeCheckIcon,
  BlocksIcon,
  BookmarkIcon,
  ChevronRightIcon,
  CircleDotIcon,
  Code2Icon,
  CommandIcon,
  ComponentIcon,
  DatabaseIcon,
  EyeIcon,
  FileCheckIcon,
  GaugeIcon,
  Grid2X2Icon,
  LayersIcon,
  MailIcon,
  MinusIcon,
  MoonIcon,
  PlusIcon,
  RotateCcwIcon,
  SearchIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SunIcon,
  Trash2Icon,
} from "lucide-react"

import tokenCatalogJson from "../../tokens/banhaten.tokens.json"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Checkbox, CheckboxCard } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import {
  Menu,
  MenuCaption,
  MenuItem,
  MenuItemAction,
  MenuItemAvatar,
  MenuItemBadge,
  MenuItemDescription,
  MenuItemIcon,
  MenuItemMeta,
  MenuItemSwitch,
  MenuItemText,
  MenuItemTitle,
  MenuLabel,
  MenuProgress,
  MenuSeparator,
} from "@/components/ui/menu"
import { Pagination } from "@/components/ui/pagination"
import { RadioCard } from "@/components/ui/radio-card"
import {
  Select,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemFlag,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
  SelectMenu,
  SelectMenuItem,
} from "@/components/ui/select"
import { SocialButton } from "@/components/ui/social-button"
import { Spinner } from "@/components/ui/spinner"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import {
  NewComponentsPage,
  type NewComponentPageId,
} from "./new-components-page"
import {
  accordionSizes,
  accordionTokenNames,
  accordionVariants,
  type AccordionSize,
  type AccordionVariant,
} from "./accordion-spec"
import { avatarSizes, avatarTokenNames } from "./avatar-spec"
import {
  badgeColors,
  badgeSizes,
  badgeStyles,
  badgeTypes,
  badgeTokenNames,
  type BadgeColor,
  type BadgeSize,
  type BadgeStyle,
  type BadgeType,
} from "./badge-spec"
import {
  buttonSizes,
  buttonStates,
  buttonVariants,
  shadowSpecs,
  tokenNames,
  type ButtonSize,
  type ButtonState,
  type ButtonVariant,
} from "./button-spec"
import {
  buttonGroupDirections,
  buttonGroupModes,
  buttonGroupShadowSpecs,
  buttonGroupSizes,
  buttonGroupTokenNames,
  type ButtonGroupDirection,
  type ButtonGroupMode,
  type ButtonGroupSize,
  type ButtonGroupSizeSpec,
} from "./button-group-spec"
import {
  checkboxCardStates,
  checkboxTokenNames,
  type CheckboxCardState,
} from "./checkbox-spec"
import {
  dividerTokenNames,
  dividerVariants,
  type DividerVariantSpec,
} from "./divider-spec"
import {
  inputDirections,
  inputKinds,
  inputShadowSpecs,
  inputSizes,
  inputStates,
  inputTokenNames,
  inputVariants,
  type InputDirection,
  type InputKind,
  type InputSize,
  type InputState,
  type InputVariant,
} from "./input-spec"
import {
  menuDirections,
  menuItemKinds,
  menuItemStates,
  menuShadowSpecs,
  menuTokenNames,
  type MenuDirection,
  type MenuItemKind,
  type MenuItemState,
} from "./menu-spec"
import {
  paginationTokenNames,
  paginationTypes,
  paginationVariants,
  type PaginationTypeSpec,
  type PaginationVariantSpec,
} from "./pagination-spec"
import {
  radioCardDirections,
  radioCardStates,
  radioCardTokenNames,
  radioCardTypes,
  type RadioCardDirection,
  type RadioCardState,
  type RadioCardType,
} from "./radio-card-spec"
import {
  selectDirections,
  selectItemStates,
  selectItemTypes,
  selectSelectionTypes,
  selectShadowSpecs,
  selectSizes,
  selectStates,
  selectTokenNames,
  selectVariants,
  type SelectDirection,
  type SelectItemState,
  type SelectItemType,
  type SelectSelectionType,
  type SelectSize,
  type SelectState,
  type SelectVariant,
} from "./select-spec"
import {
  socialButtonPlatforms,
  socialButtonShadowSpecs,
  socialButtonSizes,
  socialButtonStates,
  socialButtonTokenNames,
  socialButtonVariants,
  type SocialButtonPlatform,
  type SocialButtonPlatformSpec,
  type SocialButtonSize,
  type SocialButtonState,
  type SocialButtonVariant,
} from "./social-button-spec"
import {
  textareaDirections,
  textareaModes,
  textareaShadowSpecs,
  textareaStates,
  textareaTokenNames,
  type TextareaDirection,
  type TextareaMode,
  type TextareaState,
} from "./textarea-spec"
import {
  tagSizes,
  tagStates,
  tagTokenNames,
  tagTypes,
  type TagSize,
  type TagState,
  type TagType,
} from "./tag-spec"
import {
  typographyGroups,
  typographyStyles,
  typographyTokenNames,
  type TypographyStyle,
} from "./typography-spec"

type Direction = "ltr" | "rtl"
type Theme = "light" | "dark"
type BrandTheme = "blue"
type RadiusMode = "default" | "rounded" | "sharp"
type TokenPrimitive = {
  type: "color" | "number"
  value: string | number
  alias?: string | null
}
type TokenGroup = Record<string, TokenPrimitive>
type BanhatenTokenCatalog = {
  name: string
  sourceFiles: string[]
  modes: {
    color: string[]
    theme: string[]
    radius: string[]
    numbers: string[]
  }
  tokens: {
    colorMode: Record<string, TokenGroup>
    theme: Record<string, TokenGroup>
    numbers: TokenGroup
    radius: Record<string, TokenGroup>
  }
}
type CatalogToken = {
  path: string
  type: TokenPrimitive["type"]
  value: string | number
  alias?: string | null
  cssVar: string
}
type PlaygroundPage =
  | "overview"
  | "colors"
  | "spacing"
  | "opacity"
  | "radius"
  | "themes"
  | "typography"
  | "button"
  | "button-group"
  | "checkbox"
  | "radio-card"
  | "divider"
  | "menu"
  | "pagination"
  | "social-button"
  | "input"
  | "select"
  | "textarea"
  | "badge"
  | "tag"
  | "accordion"
  | "avatar"
  | "catalog-components"
  | "icons"
  | "tabs"
  | "slideout"
  | "steps"
  | "onboarding-step"
  | "timeline"
  | "activity-feed"
  | "page-header"
  | "banner"
  | "command-bar"
  | "audit"

const tokenCatalog = tokenCatalogJson as unknown as BanhatenTokenCatalog
const catalogCssTokenNames = Array.from(
  new Set(collectCatalogTokenPaths().map(toCssCustomProperty))
)

const brandThemes: { id: BrandTheme; label: string }[] = [
  { id: "blue", label: "Blue" },
]

const radiusModes: { id: RadiusMode; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "rounded", label: "Rounded" },
  { id: "sharp", label: "Sharp" },
]

const pageAliases: Record<string, PlaygroundPage> = {
  overview: "overview",
  colors: "colors",
  color: "colors",
  "color-mode": "colors",
  spacing: "spacing",
  space: "spacing",
  numbers: "spacing",
  opacity: "opacity",
  radius: "radius",
  radii: "radius",
  themes: "themes",
  theme: "themes",
  typography: "typography",
  type: "typography",
  matrix: "button",
  sizes: "button",
  states: "button",
  rtl: "button",
  button: "button",
  group: "button-group",
  "button-group": "button-group",
  buttongroup: "button-group",
  checkbox: "checkbox",
  "checkbox-card": "checkbox",
  checkboxcard: "checkbox",
  radio: "radio-card",
  "radio-card": "radio-card",
  radiocard: "radio-card",
  divider: "divider",
  menu: "menu",
  dropdown: "menu",
  pagination: "pagination",
  pager: "pagination",
  social: "social-button",
  "social-button": "social-button",
  socialbutton: "social-button",
  input: "input",
  inputs: "input",
  field: "input",
  select: "select",
  "select-menu": "select",
  selectmenu: "select",
  textarea: "textarea",
  "text-area": "textarea",
  form: "textarea",
  badge: "badge",
  tag: "tag",
  tags: "tag",
  accordion: "accordion",
  avatar: "avatar",
  catalog: "catalog-components",
  "catalog-components": "catalog-components",
  catalogcomponents: "catalog-components",
  breadcrumbs: "catalog-components",
  breadcrumb: "catalog-components",
  "file-upload": "catalog-components",
  fileupload: "catalog-components",
  upload: "catalog-components",
  table: "catalog-components",
  icon: "icons",
  icons: "icons",
  "icon-system": "icons",
  tabs: "tabs",
  tab: "tabs",
  slideout: "slideout",
  "slide-out": "slideout",
  drawer: "slideout",
  steps: "steps",
  step: "steps",
  onboarding: "onboarding-step",
  "onboarding-step": "onboarding-step",
  onboardingstep: "onboarding-step",
  timeline: "timeline",
  "activity-feed": "activity-feed",
  activity: "activity-feed",
  feed: "activity-feed",
  "page-header": "page-header",
  pageheader: "page-header",
  header: "page-header",
  banner: "banner",
  command: "command-bar",
  "command-bar": "command-bar",
  commandbar: "command-bar",
  audit: "audit",
}

const navItems: { id: PlaygroundPage; label: string; href: string }[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "colors", label: "Colors", href: "#colors" },
  { id: "spacing", label: "Spacing", href: "#spacing" },
  { id: "opacity", label: "Opacity", href: "#opacity" },
  { id: "radius", label: "Radius", href: "#radius" },
  { id: "themes", label: "Themes", href: "#themes" },
  { id: "typography", label: "Typography", href: "#typography" },
  { id: "button", label: "Button", href: "#button" },
  { id: "button-group", label: "Button Group", href: "#button-group" },
  { id: "checkbox", label: "Checkbox", href: "#checkbox" },
  { id: "radio-card", label: "Radio Card", href: "#radio-card" },
  { id: "divider", label: "Divider", href: "#divider" },
  { id: "menu", label: "Menu", href: "#menu" },
  { id: "pagination", label: "Pagination", href: "#pagination" },
  { id: "social-button", label: "Social Button", href: "#social-button" },
  { id: "input", label: "Input", href: "#input" },
  { id: "select", label: "Select", href: "#select" },
  { id: "textarea", label: "Textarea", href: "#textarea" },
  { id: "badge", label: "Badge", href: "#badge" },
  { id: "tag", label: "Tag", href: "#tag" },
  { id: "accordion", label: "Accordion", href: "#accordion" },
  { id: "avatar", label: "Avatar", href: "#avatar" },
  { id: "catalog-components", label: "Catalog Components", href: "#catalog-components" },
  { id: "icons", label: "Icons", href: "#icons" },
  { id: "tabs", label: "Tabs", href: "#tabs" },
  { id: "slideout", label: "Slideout", href: "#slideout" },
  { id: "steps", label: "Steps", href: "#steps" },
  { id: "onboarding-step", label: "Onboarding Step", href: "#onboarding-step" },
  { id: "timeline", label: "Timeline", href: "#timeline" },
  { id: "activity-feed", label: "Activity Feed", href: "#activity-feed" },
  { id: "page-header", label: "Page Header", href: "#page-header" },
  { id: "banner", label: "Banner", href: "#banner" },
  { id: "command-bar", label: "Command Bar", href: "#command-bar" },
  { id: "audit", label: "Audit", href: "#audit" },
]

const newComponentPageIds = new Set<PlaygroundPage>([
  "catalog-components",
  "icons",
  "tabs",
  "slideout",
  "steps",
  "onboarding-step",
  "timeline",
  "activity-feed",
  "page-header",
  "banner",
  "command-bar",
])

const tokenPageIds = new Set<PlaygroundPage>([
  "colors",
  "spacing",
  "opacity",
  "radius",
  "themes",
])

type PlaygroundNavGroup = {
  title: string
  pages: PlaygroundPage[]
  icon: React.ElementType
}
type PlaygroundNavItem = { id: PlaygroundPage; label: string; href: string }
type FilteredNavGroup = Omit<PlaygroundNavGroup, "pages"> & {
  pages: PlaygroundNavItem[]
}

const navGroups: PlaygroundNavGroup[] = [
  {
    title: "Foundation",
    icon: LayersIcon,
    pages: [
      "overview",
      "colors",
      "spacing",
      "opacity",
      "radius",
      "themes",
      "typography",
      "icons",
    ],
  },
  {
    title: "Components",
    icon: ComponentIcon,
    pages: [
      "button",
      "button-group",
      "checkbox",
      "radio-card",
      "divider",
      "menu",
      "pagination",
      "social-button",
      "input",
      "select",
      "textarea",
      "badge",
      "tag",
      "accordion",
      "avatar",
      "catalog-components",
      "tabs",
      "slideout",
      "steps",
      "onboarding-step",
      "timeline",
      "activity-feed",
      "page-header",
      "banner",
      "command-bar",
    ],
  },
  {
    title: "Quality",
    icon: ShieldCheckIcon,
    pages: ["audit"],
  },
]

const pageIcons: Record<PlaygroundPage, React.ElementType> = {
  overview: GaugeIcon,
  colors: CircleDotIcon,
  spacing: Grid2X2Icon,
  opacity: SunIcon,
  radius: CircleDotIcon,
  themes: BlocksIcon,
  typography: LayersIcon,
  button: CircleDotIcon,
  "button-group": SlidersHorizontalIcon,
  checkbox: FileCheckIcon,
  "radio-card": CircleDotIcon,
  divider: MinusIcon,
  menu: DatabaseIcon,
  pagination: ActivityIcon,
  "social-button": BlocksIcon,
  input: FileCheckIcon,
  select: SlidersHorizontalIcon,
  textarea: FileCheckIcon,
  badge: BadgeCheckIcon,
  tag: PlusIcon,
  accordion: LayersIcon,
  avatar: CircleDotIcon,
  "catalog-components": ComponentIcon,
  icons: Code2Icon,
  tabs: SlidersHorizontalIcon,
  slideout: LayersIcon,
  steps: ActivityIcon,
  "onboarding-step": FileCheckIcon,
  timeline: ActivityIcon,
  "activity-feed": ActivityIcon,
  "page-header": LayersIcon,
  banner: BadgeCheckIcon,
  "command-bar": CommandIcon,
  audit: ShieldCheckIcon,
}

type AuditMetric = {
  key: string
  variant: string
  size: string
  height: string
  paddingInline: string
  radius: string
  gap: string
  fontFamily: string
  fontSize: string
  fontWeight: string
  lineHeight: string
  letterSpacing: string
  shadow: string
}

type AvatarMetric = {
  key: string
  size: string
  width: string
  height: string
  radius: string
  fallbackFont: string
  fallbackWeight: string
  badgeSize: string
  badgeShadow: string
}

type AccordionMetric = {
  key: string
  variant: string
  size: string
  itemGap: string
  triggerHeight: string
  triggerPaddingInline: string
  triggerPaddingBlock: string
  triggerRadius: string
  triggerFont: string
  contentPaddingBlock: string
  contentLineHeight: string
  itemShadow: string
}

type BadgeMetric = {
  key: string
  style: string
  color: string
  type: string
  size: string
  number: string
  height: string
  paddingInline: string
  radius: string
  gap: string
  font: string
  border: string
  shadow: string
  direction: string
}

type TagMetric = {
  key: string
  type: string
  state: string
  size: string
  close: string
  height: string
  paddingInline: string
  radius: string
  gap: string
  font: string
  border: string
  background: string
  color: string
  direction: string
}

type SocialButtonMetric = {
  key: string
  platform: string
  variant: string
  size: string
  state: string
  width: string
  height: string
  paddingInline: string
  radius: string
  gap: string
  font: string
  border: string
  background: string
  shadow: string
  direction: string
}

type ButtonGroupMetric = {
  key: string
  mode: string
  size: string
  direction: string
  width: string
  height: string
  itemWidth: string
  itemPaddingInline: string
  itemGap: string
  radius: string
  border: string
  background: string
  shadow: string
  divider: string
}

type DividerMetric = {
  key: string
  direction: string
  type: string
  width: string
  height: string
  color: string
  image: string
  role: string
  orientation: string
}

type MenuMetric = {
  key: string
  kind: string
  state: string
  direction: string
  width: string
  height: string
  contentHeight: string
  contentPadding: string
  contentRadius: string
  contentGap: string
  titleFont: string
  metaFont: string
  shadow: string
}

type CheckboxMetric = {
  key: string
  slot: string
  state: string
  checked: string
  width: string
  height: string
  controlSize: string
  controlRadius: string
  controlBackground: string
  controlBorder: string
  surfaceBackground: string
  shadow: string
  font: string
  direction: string
}

type RadioCardMetric = {
  key: string
  type: string
  state: string
  direction: string
  width: string
  height: string
  padding: string
  radius: string
  background: string
  shadow: string
  layoutGap: string
  indicator: string
  labelFont: string
  descriptionFont: string
}

type TextareaMetric = {
  key: string
  mode: string
  state: string
  direction: string
  width: string
  surfaceHeight: string
  padding: string
  radius: string
  border: string
  background: string
  shadow: string
  font: string
  helperColor: string
}

type SelectMetric = {
  key: string
  variant: string
  state: string
  size: string
  direction: string
  triggerHeight: string
  triggerPadding: string
  triggerRadius: string
  triggerBorder: string
  triggerBackground: string
  triggerShadow: string
  valueFont: string
  menuRadius: string
  menuShadow: string
  itemHeight: string
  itemPadding: string
  itemGap: string
}

function useDocumentMode(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  React.useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.setAttribute("data-theme", brandTheme)
    document.documentElement.setAttribute("data-radius", radiusMode)
    document.documentElement.setAttribute("dir", direction)
    document.documentElement.setAttribute(
      "lang",
      direction === "rtl" ? "ar" : "en"
    )
  }, [theme, direction, brandTheme, radiusMode])
}

function useTokenValues(
  theme: Theme,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [tokens, setTokens] = React.useState<Record<string, string>>({})

  React.useLayoutEffect(() => {
    const styles = getComputedStyle(document.documentElement)
    const allTokenNames = Array.from(
      new Set([
        ...tokenNames,
        ...avatarTokenNames,
        ...accordionTokenNames,
        ...badgeTokenNames,
        ...tagTokenNames,
        ...buttonGroupTokenNames,
        ...checkboxTokenNames,
        ...dividerTokenNames,
        ...inputTokenNames,
        ...menuTokenNames,
        ...paginationTokenNames,
        ...radioCardTokenNames,
        ...selectTokenNames,
        ...socialButtonTokenNames,
        ...textareaTokenNames,
        ...typographyTokenNames,
        ...catalogCssTokenNames,
      ])
    )

    setTokens(
      Object.fromEntries(
        allTokenNames.map((token) => [
          token,
          styles.getPropertyValue(token).trim(),
        ])
      )
    )
  }, [theme, brandTheme, radiusMode])

  return tokens
}

function usePlaygroundPage() {
  const [page, setPage] = React.useState<PlaygroundPage>(() =>
    getPageFromHash(window.location.hash)
  )

  React.useEffect(() => {
    const syncPage = () => setPage(getPageFromHash(window.location.hash))

    window.addEventListener("hashchange", syncPage)
    return () => window.removeEventListener("hashchange", syncPage)
  }, [])

  return page
}

function useButtonAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<AuditMetric[]>([])

  React.useLayoutEffect(() => {
    const buttons = Array.from(
      document.querySelectorAll<HTMLButtonElement>("[data-audit-button]")
    )

    setMetrics(
      buttons.map((button, index) => {
        const styles = getComputedStyle(button)
        const variant = button.dataset.variant || "default"
        const size = button.dataset.size || "default"

        return {
          key: `${index}-${variant}-${size}`,
          variant,
          size,
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          fontFamily: styles.fontFamily,
          fontSize: styles.fontSize,
          fontWeight: styles.fontWeight,
          lineHeight: styles.lineHeight,
          letterSpacing:
            styles.letterSpacing === "normal" ? "0px" : styles.letterSpacing,
          shadow: styles.boxShadow === "none" ? "none" : styles.boxShadow,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useBadgeAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<BadgeMetric[]>([])

  React.useLayoutEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement)
    const badgeShadow = rootStyles.getPropertyValue("--shadow-badge").trim()
    const badges = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-badge]")
    )

    setMetrics(
      badges.map((badge, index) => {
        const styles = getComputedStyle(badge)
        const shadow = styles.boxShadow

        return {
          key: `${index}-${badge.dataset.style || "light"}-${badge.dataset.color || "neutral"}-${badge.dataset.type || "default"}-${badge.dataset.size || "sm"}`,
          style: badge.dataset.style || "light",
          color: badge.dataset.color || "neutral",
          type: badge.dataset.type || "default",
          size: badge.dataset.size || "default",
          number: badge.dataset.showNumber || "false",
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          font: `${styles.fontSize} / ${styles.fontWeight}`,
          border: styles.outlineColor,
          shadow: shadow && shadow !== "none" ? badgeShadow || shadow : "-",
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useTagAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<TagMetric[]>([])

  React.useLayoutEffect(() => {
    const tags = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-tag]")
    )

    setMetrics(
      tags.map((tag, index) => {
        const styles = getComputedStyle(tag)

        return {
          key: `${index}-${tag.dataset.type || "simple"}-${tag.dataset.state || "default"}-${tag.dataset.size || "md"}`,
          type: tag.dataset.type || "simple",
          state: tag.dataset.state || "default",
          size: tag.dataset.size || "md",
          close: tag.querySelector("[data-slot='tag-close']") ? "true" : "false",
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          font: `${styles.fontSize} / ${styles.fontWeight}`,
          border: `${styles.borderTopWidth} ${styles.borderTopColor}`,
          background: styles.backgroundColor,
          color: styles.color,
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useSocialButtonAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<SocialButtonMetric[]>([])

  React.useLayoutEffect(() => {
    const buttons = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-social-button]")
    )

    setMetrics(
      buttons.map((button, index) => {
        const styles = getComputedStyle(button)
        const shadow = styles.boxShadow

        return {
          key: `${index}-${button.dataset.platform || "platform"}-${button.dataset.variant || "solid"}-${button.dataset.size || "default"}-${button.dataset.state || "default"}`,
          platform: button.dataset.platform || "-",
          variant: button.dataset.variant || "solid",
          size: button.dataset.size || "default",
          state: button.dataset.state || "default",
          width: styles.width,
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          font: `${styles.fontSize} / ${styles.fontWeight} / ${styles.lineHeight}`,
          border: styles.borderColor,
          background: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useButtonGroupAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<ButtonGroupMetric[]>([])

  React.useLayoutEffect(() => {
    const groups = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-button-group]")
    )

    setMetrics(
      groups.map((group, index) => {
        const styles = getComputedStyle(group)
        const item = group.querySelector<HTMLElement>(
          "[data-slot='button-group-item']"
        )
        const itemStyles = item ? getComputedStyle(item) : undefined
        const rootStyles = getComputedStyle(document.documentElement)
        const shadow = styles.boxShadow

        return {
          key: `${index}-${group.dataset.mode || "default"}-${group.dataset.size || "md"}-${group.dataset.direction || styles.direction}`,
          mode: group.dataset.mode || "default",
          size: group.dataset.size || "md",
          direction: group.dataset.direction || styles.direction,
          width: styles.width,
          height: styles.height,
          itemWidth: itemStyles?.width || "-",
          itemPaddingInline: itemStyles
            ? `${itemStyles.paddingInlineStart} / ${itemStyles.paddingInlineEnd}`
            : "-",
          itemGap: itemStyles?.gap || "-",
          radius: styles.borderRadius,
          border: styles.borderColor,
          background: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          divider:
            rootStyles.getPropertyValue("--bh-button-group-divider").trim() ||
            "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useDividerAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<DividerMetric[]>([])

  React.useLayoutEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement)
    const dividerColor = rootStyles.getPropertyValue("--bh-border-subtle").trim()
    const dividers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-divider]")
    )

    setMetrics(
      dividers.map((divider, index) => {
        const styles = getComputedStyle(divider)
        const image =
          styles.backgroundImage && styles.backgroundImage !== "none"
            ? styles.backgroundImage
            : "-"

        return {
          key: `${index}-${divider.dataset.direction || "horizontal"}-${divider.dataset.type || "solid"}`,
          direction: divider.dataset.direction || "horizontal",
          type: divider.dataset.type || "solid",
          width: styles.width,
          height: styles.height,
          color:
            styles.backgroundColor === "rgba(0, 0, 0, 0)"
              ? dividerColor
              : styles.backgroundColor,
          image,
          role: divider.getAttribute("role") || "-",
          orientation: divider.getAttribute("aria-orientation") || "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useMenuAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<MenuMetric[]>([])

  React.useLayoutEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-menu-item]")
    )

    setMetrics(
      items.map((item, index) => {
        const itemStyles = getComputedStyle(item)
        const content = item.querySelector<HTMLElement>(
          "[data-slot='menu-item-content']"
        )
        const title = item.querySelector<HTMLElement>(
          "[data-slot='menu-item-title']"
        )
        const meta = item.querySelector<HTMLElement>(
          "[data-slot='menu-item-meta'], [data-slot='menu-item-description']"
        )
        const menu = item.closest<HTMLElement>("[data-slot='menu']")
        const contentStyles = content ? getComputedStyle(content) : null
        const titleStyles = title ? getComputedStyle(title) : null
        const metaStyles = meta ? getComputedStyle(meta) : null
        const menuStyles = menu ? getComputedStyle(menu) : null
        const shadow = menuStyles?.boxShadow || ""

        return {
          key: `${index}-${item.dataset.kind || "default"}-${item.dataset.state || "default"}`,
          kind: item.dataset.kind || "default",
          state: item.dataset.state || "default",
          direction: item.dir || itemStyles.direction,
          width: itemStyles.width,
          height: itemStyles.height,
          contentHeight: contentStyles?.height || "-",
          contentPadding: contentStyles
            ? `${contentStyles.paddingBlockStart} / ${contentStyles.paddingInlineStart}`
            : "-",
          contentRadius: contentStyles?.borderRadius || "-",
          contentGap: contentStyles?.gap || "-",
          titleFont: titleStyles
            ? `${titleStyles.fontSize} / ${titleStyles.fontWeight} / ${titleStyles.lineHeight}`
            : "-",
          metaFont: metaStyles
            ? `${metaStyles.fontSize} / ${metaStyles.fontWeight} / ${metaStyles.lineHeight}`
            : "-",
          shadow: shadow && shadow !== "none" ? shadow : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useTextareaAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<TextareaMetric[]>([])

  React.useLayoutEffect(() => {
    const roots = Array.from(
      document.querySelectorAll<HTMLElement>("[data-slot='textarea-root']")
    )

    setMetrics(
      roots.map((root, index) => {
        const rootStyles = getComputedStyle(root)
        const surface = root.querySelector<HTMLElement>(
          "[data-slot='textarea-surface']"
        )
        const control = root.querySelector<HTMLTextAreaElement>(
          "[data-slot='textarea-control']"
        )
        const helper = root.querySelector<HTMLElement>(
          "[data-slot='textarea-helper-text']"
        )
        const surfaceStyles = surface ? getComputedStyle(surface) : null
        const controlStyles = control ? getComputedStyle(control) : null
        const helperStyles = helper ? getComputedStyle(helper) : null
        const shadow = surfaceStyles?.boxShadow || ""

        return {
          key: `${index}-${root.dataset.type || "default"}-${root.dataset.state || "placeholder"}-${root.dir || rootStyles.direction}`,
          mode: root.dataset.type || "default",
          state: root.dataset.state || "placeholder",
          direction: root.dir || rootStyles.direction,
          width: rootStyles.width,
          surfaceHeight: surfaceStyles?.height || "-",
          padding: surfaceStyles
            ? `${surfaceStyles.paddingBlockStart} / ${surfaceStyles.paddingInlineStart}`
            : "-",
          radius: surfaceStyles?.borderRadius || "-",
          border: surfaceStyles?.borderColor || "-",
          background: surfaceStyles?.backgroundColor || "-",
          shadow: shadow && shadow !== "none" ? shadow : "-",
          font: controlStyles
            ? `${controlStyles.fontSize} / ${controlStyles.fontWeight} / ${controlStyles.lineHeight}`
            : "-",
          helperColor: helperStyles?.color || "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useSelectAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<SelectMetric[]>([])

  React.useLayoutEffect(() => {
    const roots = Array.from(
      document.querySelectorAll<HTMLElement>("[data-slot='select-root']")
    )

    setMetrics(
      roots.map((root, index) => {
        const trigger = root.querySelector<HTMLButtonElement>(
          "[data-slot='select-trigger']"
        )
        const value = root.querySelector<HTMLElement>("[data-slot='select-value']")
        const menu = root.querySelector<HTMLElement>("[data-slot='select-menu']")
        const item = root.querySelector<HTMLElement>(
          "[data-slot='select-menu-item']"
        )
        const itemContent = root.querySelector<HTMLElement>(
          "[data-slot='select-menu-item-content']"
        )
        const rootStyles = getComputedStyle(root)
        const triggerStyles = trigger ? getComputedStyle(trigger) : null
        const valueStyles = value ? getComputedStyle(value) : null
        const menuStyles = menu ? getComputedStyle(menu) : null
        const itemStyles = item ? getComputedStyle(item) : null
        const itemContentStyles = itemContent
          ? getComputedStyle(itemContent)
          : null
        const triggerShadow = triggerStyles?.boxShadow || ""
        const menuShadow = menuStyles?.boxShadow || ""

        return {
          key: `${index}-${root.dataset.variant || "default"}-${root.dataset.state || "default"}-${root.dir || rootStyles.direction}`,
          variant: root.dataset.variant || "default",
          state: root.dataset.state || "default",
          size: trigger?.dataset.size || "lg",
          direction: root.dir || rootStyles.direction,
          triggerHeight: triggerStyles?.height || "-",
          triggerPadding: triggerStyles
            ? `${triggerStyles.paddingBlockStart} / ${triggerStyles.paddingInlineStart}`
            : "-",
          triggerRadius: triggerStyles?.borderRadius || "-",
          triggerBorder: triggerStyles?.borderColor || "-",
          triggerBackground: triggerStyles?.backgroundColor || "-",
          triggerShadow:
            triggerShadow && triggerShadow !== "none" ? triggerShadow : "-",
          valueFont: valueStyles
            ? `${valueStyles.fontSize} / ${valueStyles.fontWeight} / ${valueStyles.lineHeight}`
            : "-",
          menuRadius: menuStyles?.borderRadius || "-",
          menuShadow: menuShadow && menuShadow !== "none" ? menuShadow : "-",
          itemHeight: itemStyles?.height || "-",
          itemPadding: itemContentStyles
            ? `${itemContentStyles.paddingBlockStart} / ${itemContentStyles.paddingInlineStart}`
            : "-",
          itemGap: itemContentStyles?.gap || "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useCheckboxAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<CheckboxMetric[]>([])

  React.useLayoutEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-checkbox]")
    )

    setMetrics(
      targets.map((target, index) => {
        const styles = getComputedStyle(target)
        const control = target.querySelector<HTMLElement>(
          "[data-slot='checkbox-control']"
        )
        const label = target.querySelector<HTMLElement>(
          "[data-slot='checkbox-card-label']"
        )
        const controlStyles = control ? getComputedStyle(control) : null
        const labelStyles = label ? getComputedStyle(label) : null
        const shadow = styles.boxShadow

        return {
          key: `${index}-${target.dataset.slot || "checkbox"}-${target.dataset.state || "default"}`,
          slot: target.dataset.slot || "-",
          state: target.dataset.state || "-",
          checked: target.dataset.checked || (target.getAttribute("aria-checked") || "-"),
          width: styles.width,
          height: styles.height,
          controlSize: controlStyles
            ? `${controlStyles.width} / ${controlStyles.height}`
            : "-",
          controlRadius: controlStyles?.borderRadius || "-",
          controlBackground: controlStyles?.backgroundColor || "-",
          controlBorder: controlStyles?.borderColor || "-",
          surfaceBackground: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          font: labelStyles
            ? `${labelStyles.fontSize} / ${labelStyles.fontWeight} / ${labelStyles.lineHeight}`
            : "-",
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useRadioCardAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<RadioCardMetric[]>([])

  React.useLayoutEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-radio-card]")
    )

    setMetrics(
      cards.map((card, index) => {
        const styles = getComputedStyle(card)
        const layout = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-layout']"
        )
        const indicator = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-indicator'] > span"
        )
        const label = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-label']"
        )
        const description = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-description']"
        )
        const layoutStyles = layout ? getComputedStyle(layout) : null
        const indicatorStyles = indicator ? getComputedStyle(indicator) : null
        const labelStyles = label ? getComputedStyle(label) : null
        const descriptionStyles = description
          ? getComputedStyle(description)
          : null
        const shadow = styles.boxShadow

        return {
          key: `${index}-${card.dataset.type || "with-icon"}-${card.dataset.state || "default"}-${card.dataset.direction || "ltr"}`,
          type: card.dataset.type || "with-icon",
          state: card.dataset.state || "default",
          direction: card.dataset.direction || "ltr",
          width: styles.width,
          height: styles.height,
          padding: `${styles.paddingBlockStart} / ${styles.paddingInlineStart}`,
          radius: styles.borderRadius,
          background: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          layoutGap: layoutStyles?.gap || "-",
          indicator: indicatorStyles
            ? `${indicatorStyles.width} / ${indicatorStyles.height}`
            : "-",
          labelFont: labelStyles
            ? `${labelStyles.fontSize} / ${labelStyles.fontWeight} / ${labelStyles.lineHeight}`
            : "-",
          descriptionFont: descriptionStyles
            ? `${descriptionStyles.fontSize} / ${descriptionStyles.fontWeight} / ${descriptionStyles.lineHeight}`
            : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useAccordionAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<AccordionMetric[]>([])

  React.useLayoutEffect(() => {
    const rootTokenStyles = getComputedStyle(document.documentElement)
    const accordionItemShadow = rootTokenStyles
      .getPropertyValue("--shadow-accordion-item")
      .trim()
    const accordions = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-accordion]")
    )

    setMetrics(
      accordions.map((accordion, index) => {
        const rootStyles = getComputedStyle(accordion)
        const trigger = accordion.querySelector<HTMLElement>(
          "[data-slot='accordion-trigger']"
        )
        const contentInner = accordion.querySelector<HTMLElement>(
          "[data-slot='accordion-content'] > div"
        )
        const item = accordion.querySelector<HTMLElement>(
          "[data-slot='accordion-item']"
        )
        const triggerStyles = trigger ? getComputedStyle(trigger) : null
        const contentStyles = contentInner ? getComputedStyle(contentInner) : null
        const itemStyles = item ? getComputedStyle(item) : null
        const itemShadow = itemStyles?.boxShadow

        return {
          key: `${index}-${accordion.dataset.variant || "default"}-${accordion.dataset.size || "default"}`,
          variant: accordion.dataset.variant || "default",
          size: accordion.dataset.size || "default",
          itemGap: rootStyles.gap === "normal" ? "-" : rootStyles.gap || "-",
          triggerHeight: triggerStyles?.height || "-",
          triggerPaddingInline: triggerStyles
            ? `${triggerStyles.paddingInlineStart} / ${triggerStyles.paddingInlineEnd}`
            : "-",
          triggerPaddingBlock: triggerStyles
            ? `${triggerStyles.paddingBlockStart} / ${triggerStyles.paddingBlockEnd}`
            : "-",
          triggerRadius: triggerStyles?.borderRadius || "-",
          triggerFont: triggerStyles
            ? `${triggerStyles.fontSize} / ${triggerStyles.fontWeight}`
            : "-",
          contentPaddingBlock: contentStyles
            ? `${contentStyles.paddingBlockStart} / ${contentStyles.paddingBlockEnd}`
            : "-",
          contentLineHeight: contentStyles?.lineHeight || "-",
          itemShadow:
            itemShadow && itemShadow !== "none"
              ? accordionItemShadow || itemShadow
              : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function useAvatarAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<AvatarMetric[]>([])

  React.useLayoutEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement)
    const avatarBadgeShadow = rootStyles
      .getPropertyValue("--shadow-avatar-badge")
      .trim()
    const avatars = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-avatar]")
    )

    setMetrics(
      avatars.map((avatar, index) => {
        const styles = getComputedStyle(avatar)
        const fallback = avatar.querySelector<HTMLElement>(
          "[data-slot='avatar-fallback']"
        )
        const badge = avatar.querySelector<HTMLElement>("[data-slot='avatar-badge']")
        const fallbackStyles = fallback ? getComputedStyle(fallback) : null
        const badgeStyles = badge ? getComputedStyle(badge) : null

        return {
          key: `${index}-${avatar.dataset.size || "default"}`,
          size: avatar.dataset.size || "default",
          width: styles.width,
          height: styles.height,
          radius: formatRadius(styles.borderRadius),
          fallbackFont: fallbackStyles?.fontSize || "-",
          fallbackWeight: fallbackStyles?.fontWeight || "-",
          badgeSize: badgeStyles ? `${badgeStyles.width} / ${badgeStyles.height}` : "-",
          badgeShadow: badgeStyles ? avatarBadgeShadow || badgeStyles.boxShadow : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function formatRadius(radius: string) {
  const numericRadius = Number.parseFloat(radius)

  if (Number.isFinite(numericRadius) && numericRadius > 1000) {
    return "full"
  }

  return radius
}

export function App() {
  const [theme, setTheme] = React.useState<Theme>(() => getInitialTheme())
  const [brandTheme, setBrandTheme] = React.useState<BrandTheme>(() =>
    getInitialBrandTheme()
  )
  const [radiusMode, setRadiusMode] = React.useState<RadiusMode>(() =>
    getInitialRadiusMode()
  )
  const [direction, setDirection] = React.useState<Direction>(() =>
    getInitialDirection()
  )
  const [navQuery, setNavQuery] = React.useState("")
  const page = usePlaygroundPage()
  const filteredNavGroups = React.useMemo(
    () => getFilteredNavGroups(navQuery),
    [navQuery]
  )
  const searchResults = filteredNavGroups.flatMap((group) => group.pages)

  useDocumentMode(theme, direction, brandTheme, radiusMode)

  const tokens = useTokenValues(theme, brandTheme, radiusMode)
  const metrics = useButtonAudit(theme, direction, brandTheme, radiusMode)
  const badgeMetrics = useBadgeAudit(theme, direction, brandTheme, radiusMode)
  const tagMetrics = useTagAudit(theme, direction, brandTheme, radiusMode)
  const accordionMetrics = useAccordionAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const avatarMetrics = useAvatarAudit(theme, direction, brandTheme, radiusMode)
  const socialButtonMetrics = useSocialButtonAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const buttonGroupMetrics = useButtonGroupAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const dividerMetrics = useDividerAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const menuMetrics = useMenuAudit(theme, direction, brandTheme, radiusMode)
  const textareaMetrics = useTextareaAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const selectMetrics = useSelectAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const checkboxMetrics = useCheckboxAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const radioCardMetrics = useRadioCardAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const navigateToSearchResult = (query: string) => {
    const firstResult = getFilteredNavGroups(query).flatMap(
      (group) => group.pages
    )[0]

    if (firstResult) {
      window.location.hash = firstResult.href
      setNavQuery("")
    }
  }
  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const submittedQuery = String(formData.get("playground-search") || navQuery)

    navigateToSearchResult(submittedQuery)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center gap-5 px-5 py-3 lg:px-8">
          <a
            className="flex min-w-0 items-center gap-3 text-foreground"
            href="#overview"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground shadow-[var(--shadow-button-soft)]">
              <BlocksIcon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <h1 className="block truncate text-base font-semibold tracking-normal">
                Banhaten design system
              </h1>
              <span className="block truncate text-xs text-muted-foreground">
                Design-system inspector
              </span>
            </span>
          </a>

          <form
            className="ms-auto hidden min-w-[18rem] max-w-xl flex-1 sm:block"
            onSubmit={handleSearchSubmit}
          >
            <label className="relative block">
              <span className="sr-only">Search playground</span>
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                className="h-10 w-full rounded-md border border-input bg-background px-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-4 focus:ring-ring/20"
                onChange={(event) => setNavQuery(event.currentTarget.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault()
                    navigateToSearchResult(event.currentTarget.value)
                  }
                }}
                name="playground-search"
                placeholder="Search components, tokens, pages..."
                type="search"
                value={navQuery}
              />
              <span className="pointer-events-none absolute end-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-sm border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground md:inline-flex">
                <CommandIcon className="size-3" aria-hidden="true" />
                K
              </span>
            </label>
          </form>

          <div className="hidden">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("light")}
            >
              <SunIcon data-icon="inline-start" />
              Light
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("dark")}
            >
              <MoonIcon data-icon="inline-start" />
              Dark
            </Button>
            <Button
              variant={direction === "ltr" ? "default" : "outline"}
              size="sm"
              onClick={() => setDirection("ltr")}
            >
              EN
            </Button>
            <Button
              variant={direction === "rtl" ? "default" : "outline"}
              size="sm"
              onClick={() => setDirection("rtl")}
            >
              عربي
            </Button>
            {brandThemes.map((item) => (
              <Button
                key={item.id}
                variant={brandTheme === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setBrandTheme(item.id)}
              >
                {item.label}
              </Button>
            ))}
            {radiusModes.map((item) => (
              <Button
                key={item.id}
                variant={radiusMode === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setRadiusMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <div className="playground-grid mx-auto grid max-w-[1600px] gap-0">
        <aside className="border-b border-border bg-muted/20 px-5 py-5 lg:sticky lg:top-[65px] lg:h-[calc(100vh-65px)] lg:overflow-y-auto lg:border-b-0 lg:border-e lg:px-6">
          <nav className="grid gap-5 text-sm">
            {filteredNavGroups.map((group) => (
              <NavGroupSection
                activePage={page}
                group={group}
                key={group.title}
              />
            ))}
          </nav>

          <nav className="hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                aria-current={page === item.id ? "page" : undefined}
                className={
                  page === item.id
                    ? "rounded-md bg-secondary px-3 py-2 font-medium"
                    : "rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 hidden rounded-md border border-border bg-card p-4 text-xs lg:block">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium">Token source</p>
              <span className="inline-flex items-center gap-1 rounded-sm bg-success/10 px-2 py-0.5 font-medium text-success">
                <CircleDotIcon className="size-3 fill-current" aria-hidden="true" />
                Healthy
              </span>
            </div>
            <dl className="mt-3 grid gap-2 text-muted-foreground">
              <div className="flex items-center justify-between gap-3">
                <dt>Sources</dt>
                <dd className="font-medium text-foreground">4 / 4</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt>Brand</dt>
                <dd className="font-medium text-foreground">
                  {brandThemes.find((item) => item.id === brandTheme)?.label}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt>Radius</dt>
                <dd className="font-medium text-foreground">
                  {radiusModes.find((item) => item.id === radiusMode)?.label}
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        <main className="min-w-0 px-5 py-6 lg:px-8 lg:py-8">
          {page === "overview" && <OverviewPage />}

          {page === "colors" && (
            <ColorsPage activeMode={theme} tokens={tokens} />
          )}

          {page === "spacing" && <SpacingPage tokens={tokens} />}

          {page === "opacity" && <OpacityPage tokens={tokens} />}

          {page === "radius" && (
            <RadiusTokensPage activeMode={radiusMode} tokens={tokens} />
          )}

          {page === "themes" && (
            <ThemesPage activeTheme={brandTheme} tokens={tokens} />
          )}

          {page === "typography" && <TypographyPage tokens={tokens} />}

          {page === "button" && (
            <ButtonPage direction={direction} tokens={tokens} />
          )}

          {false && page === "button" && (
            <>
              <ComponentPageHeader
                title="Button"
                description="Focused inspection page for Banhaten button variants, sizes, interaction states, shadows, and RTL behavior."
              />
              <ButtonZoomInspector direction={direction} tokens={tokens} />

          <section id="matrix" className="border-b border-border pb-8">
            <SectionHeader
              title="Button Matrix"
              description="Every semantic variant in the default size, with the installed component as the source of truth."
            />
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {buttonVariants.map((variant) => (
                <VariantPreview key={variant.id} variant={variant} />
              ))}
            </div>
          </section>

          <section id="sizes" className="border-b border-border py-8">
            <SectionHeader
              title="Size Scale"
              description="Text buttons and icon-only buttons use the same vertical rhythm: 32, 36, 40, 48, and 52 pixels."
            />
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {buttonSizes
                .filter((size) => !size.id.startsWith("icon"))
                .map((size) => (
                  <Button
                    key={size.id}
                    data-audit-button
                    data-variant="default"
                    data-size={size.id}
                    size={size.id}
                  >
                    {size.label}
                  </Button>
                ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {buttonSizes
                .filter((size) => size.id.startsWith("icon"))
                .map((size) => (
                  <Button
                    key={size.id}
                    data-audit-button
                    data-variant="default"
                    data-size={size.id}
                    size={size.id}
                    aria-label={size.label}
                  >
                    <PlusIcon />
                  </Button>
                ))}
            </div>
          </section>

          <section id="states" className="border-b border-border py-8">
            <SectionHeader
              title="Interaction States"
              description="Default, hover, pressed, focused, and disabled states from the Figma button matrix."
            />
            <div className="mt-5 overflow-x-auto rounded-md border border-border">
              <div className="grid min-w-[760px] grid-cols-[9rem_repeat(5,minmax(7.5rem,1fr))] gap-px bg-border text-sm">
                <div className="bg-card px-3 py-2 font-medium">Style</div>
                {buttonStates.map((state) => (
                  <div key={state.id} className="bg-card px-3 py-2 font-medium">
                    {state.label}
                  </div>
                ))}
                {buttonVariants.map((variant) => (
                  <React.Fragment key={variant.id}>
                    <div className="bg-card px-3 py-3">
                      <p className="font-medium">{variant.label}</p>
                      <p className="text-xs text-muted-foreground">{variant.id}</p>
                    </div>
                    {buttonStates.map((state) => (
                      <div
                        key={`${variant.id}-${state.id}`}
                        className="flex items-center bg-background px-3 py-3"
                      >
                        <ButtonStatePreview variant={variant} state={state} />
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          <section id="rtl" className="border-b border-border py-8">
            <SectionHeader
              title="Arabic And RTL"
              description="The same component inherits direction. Directional icons flip only when data-rtl-flip is set."
            />
            <div dir="rtl" className="mt-5 rounded-md border border-border bg-card p-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button>إرسال</Button>
                <Button variant="secondary">حفظ</Button>
                <Button variant="outline">
                  متابعة
                  <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
                </Button>
                <Button variant="ghost-primary">رابط</Button>
                <Button variant="danger">
                  <Trash2Icon data-icon="inline-start" />
                  حذف
                </Button>
                <Button variant="soft-danger">حذف هادئ</Button>
                <Button disabled aria-busy="true">
                  <Spinner data-icon="inline-start" />
                  جاري التحميل
                </Button>
              </div>
            </div>
          </section>
            </>
          )}

          {page === "social-button" && (
            <SocialButtonPage direction={direction} tokens={tokens} />
          )}

          {page === "input" && (
            <InputPage direction={direction} tokens={tokens} />
          )}

          {page === "select" && (
            <SelectPage direction={direction} tokens={tokens} />
          )}

          {page === "textarea" && (
            <TextareaPage direction={direction} tokens={tokens} />
          )}

          {page === "button-group" && (
            <ButtonGroupPage direction={direction} tokens={tokens} />
          )}

          {page === "checkbox" && <CheckboxPage tokens={tokens} />}

          {page === "radio-card" && (
            <RadioCardPage direction={direction} tokens={tokens} />
          )}

          {page === "divider" && <DividerPage tokens={tokens} />}

          {page === "menu" && (
            <MenuPage direction={direction} tokens={tokens} />
          )}

          {page === "pagination" && (
            <PaginationPage direction={direction} tokens={tokens} />
          )}

          {page === "badge" && (
          <section id="badge" className="border-b border-border py-8">
            <ComponentPageHeader
              title="Badge"
              description="Focused inspection page for badge styles, accent colors, types, sizes, icon composition, numeric badges, and RTL behavior."
            />
            <BadgeZoomInspector />

            <SectionHeader
              title="Badge"
              description="Status labels, metadata, icon and spinner composition, links, sizes, and bilingual RTL behavior."
            />

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Styles and colors</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {badgeColors.map((color) => (
                    <BadgeVariantPreview key={color.id} color={color} />
                  ))}
                </div>
              </div>

              <div className="grid gap-5">
                <div className="rounded-md border border-border bg-card p-4">
                  <h3 className="text-sm font-semibold">Composition</h3>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Badge
                      data-audit-badge
                      badgeStyle="solid"
                      color="green"
                      type="leading-icon"
                    >
                      <BadgeCheckIcon data-icon="inline-start" />
                      Verified
                    </Badge>
                    <Badge
                      data-audit-badge
                      badgeStyle="outline"
                      color="neutral"
                      type="leading-icon"
                    >
                      <BookmarkIcon data-icon="inline-start" />
                      Bookmark
                    </Badge>
                    <Badge data-audit-badge color="sky" type="leading-icon">
                      <Spinner data-icon="inline-start" />
                      Syncing
                    </Badge>
                    <Badge
                      data-audit-badge
                      aria-invalid
                      badgeStyle="outline"
                      color="danger"
                    >
                      Needs review
                    </Badge>
                    <Badge data-audit-badge color="purple" type="dot">
                      Live
                    </Badge>
                    <Badge data-audit-badge color="rose" showNumber>
                      2
                    </Badge>
                    <Badge
                      data-audit-badge
                      asChild
                      badgeStyle="outline"
                      color="blue"
                      type="trailing-icon"
                    >
                      <a href="#badge">
                        Open
                        <ArrowUpRightIcon
                          data-icon="inline-end"
                          data-rtl-flip="true"
                        />
                      </a>
                    </Badge>
                  </div>
                </div>

                <div className="rounded-md border border-border bg-card p-4">
                  <h3 className="text-sm font-semibold">Sizes</h3>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {badgeSizes.map((size) => (
                      <Badge
                        key={size.id}
                        data-audit-badge
                        data-size={size.id}
                        size={size.id}
                      >
                        {size.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div dir="rtl" className="rounded-md border border-border bg-card p-4">
                  <h3 className="text-sm font-semibold">RTL</h3>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Badge data-audit-badge badgeStyle="solid" color="blue">
                      نشط
                    </Badge>
                    <Badge
                      data-audit-badge
                      badgeStyle="solid"
                      color="green"
                      type="leading-icon"
                    >
                      <BadgeCheckIcon data-icon="inline-start" />
                      متحقق
                    </Badge>
                    <Badge data-audit-badge color="amber">
                      قيد المراجعة
                    </Badge>
                    <Badge data-audit-badge badgeStyle="outline">
                      English status
                    </Badge>
                    <Badge
                      data-audit-badge
                      asChild
                      badgeStyle="outline"
                      color="blue"
                      type="trailing-icon"
                    >
                      <a href="#badge">
                        متابعة
                        <ArrowUpRightIcon
                          data-icon="inline-end"
                          data-rtl-flip="true"
                        />
                      </a>
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </section>
          )}

          {page === "tag" && (
            <TagPage direction={direction} tokens={tokens} />
          )}

          {page === "accordion" && (
          <section id="accordion" className="border-b border-border py-8">
            <ComponentPageHeader
              title="Accordion"
              description="Focused inspection page for disclosure variants, spacing, trigger rhythm, content padding, and RTL alignment."
            />
            <AccordionZoomInspector />

            <SectionHeader
              title="Accordion"
              description="Single, multiple, disabled, bordered, card, soft, compact, large, and RTL disclosure patterns."
            />

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Single</h3>
                <Accordion
                  data-audit-accordion
                  data-variant="bordered"
                  data-size="default"
                  className="mt-4"
                  type="single"
                  collapsible
                  defaultValue="support"
                  variant="bordered"
                >
                  <AccordionItem value="support">
                    <AccordionTrigger>What support channels are included?</AccordionTrigger>
                    <AccordionContent>
                      Email, chat, and priority escalation are available. Critical
                      production issues receive the fastest response window.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="billing">
                    <AccordionTrigger>Can billing details be changed?</AccordionTrigger>
                    <AccordionContent>
                      Admins can update billing profiles, tax details, and renewal
                      preferences from account settings.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="security">
                    <AccordionTrigger>How is access controlled?</AccordionTrigger>
                    <AccordionContent>
                      Role-based permissions, audit logs, and two-step account
                      protection are supported by default.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Variants</h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {accordionVariants.map((variant) => (
                    <AccordionVariantPreview
                      key={variant.id}
                      variant={variant.id}
                      label={variant.label}
                      arabic={variant.arabic}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-3">
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Sizes</h3>
                <div className="mt-4 grid gap-4">
                  {accordionSizes.map((size) => (
                    <AccordionSizePreview key={size.id} size={size.id} label={size.label} />
                  ))}
                </div>
              </div>

              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Multiple And Disabled</h3>
                <Accordion
                  data-audit-accordion
                  data-variant="cards"
                  data-size="default"
                  className="mt-4"
                  type="multiple"
                  defaultValue={["email", "security"]}
                  variant="cards"
                >
                  <AccordionItem value="email">
                    <AccordionTrigger>Email notifications</AccordionTrigger>
                    <AccordionContent>
                      Product updates and workspace summaries can stay open with
                      other sections.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="security">
                    <AccordionTrigger>Security alerts</AccordionTrigger>
                    <AccordionContent>
                      Critical account events remain visible while another panel is
                      expanded.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="premium" disabled>
                    <AccordionTrigger>Premium workflows</AccordionTrigger>
                    <AccordionContent>
                      Disabled items keep layout and spacing while preventing
                      interaction.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div dir="rtl" className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">RTL</h3>
                <Accordion
                  data-audit-accordion
                  data-variant="soft"
                  data-size="default"
                  className="mt-4"
                  type="single"
                  collapsible
                  defaultValue="reset"
                  variant="soft"
                >
                  <AccordionItem value="reset">
                    <AccordionTrigger>كيف يمكنني إعادة تعيين كلمة المرور؟</AccordionTrigger>
                    <AccordionContent>
                      افتح صفحة تسجيل الدخول، اختر نسيت كلمة المرور، ثم اتبع
                      الرابط الذي يصل إلى بريدك الإلكتروني.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="plan">
                    <AccordionTrigger>هل يمكنني تغيير خطة الاشتراك؟</AccordionTrigger>
                    <AccordionContent>
                      نعم، يمكن للمسؤول تعديل الخطة والفوترة من إعدادات الحساب.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </section>
          )}

          {page === "avatar" && (
          <section id="avatar" className="border-b border-border py-8">
            <ComponentPageHeader
              title="Avatar"
              description="Focused inspection page for avatar sizes, fallback typography, badges, grouped overlap, and RTL behavior."
            />
            <AvatarZoomInspector />

            <SectionHeader
              title="Avatar"
              description="Image, fallback, badge, grouped users, count indicators, size scale, and RTL-safe overlap."
            />

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Image And Fallback</h3>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <Avatar data-audit-avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <Avatar data-audit-avatar>
                    <AvatarImage src="/missing-avatar.png" alt="Missing image" />
                    <AvatarFallback>ER</AvatarFallback>
                  </Avatar>
                  <Avatar data-audit-avatar>
                    <AvatarFallback>LR</AvatarFallback>
                  </Avatar>
                  <Avatar data-audit-avatar>
                    <AvatarFallback>أح</AvatarFallback>
                  </Avatar>
                </div>
              </div>

              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Badges</h3>
                <div className="mt-4 flex flex-wrap items-center gap-5">
                  <Avatar data-audit-avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                    <AvatarBadge />
                  </Avatar>
                  <Avatar data-audit-avatar>
                    <AvatarFallback>AW</AvatarFallback>
                    <AvatarBadge className="bg-success" />
                  </Avatar>
                  <Avatar data-audit-avatar>
                    <AvatarFallback>BR</AvatarFallback>
                    <AvatarBadge className="bg-warning" />
                  </Avatar>
                  <Avatar data-audit-avatar>
                    <AvatarFallback>DL</AvatarFallback>
                    <AvatarBadge className="bg-destructive" />
                  </Avatar>
                  <Avatar data-audit-avatar>
                    <AvatarFallback>PP</AvatarFallback>
                    <AvatarBadge className="size-5 bg-primary">
                      <PlusIcon className="size-3" />
                    </AvatarBadge>
                  </Avatar>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-3">
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Sizes</h3>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  {avatarSizes.map((size) => (
                    <Avatar
                      key={size.id}
                      data-audit-avatar
                      size={size.id}
                    >
                      <AvatarFallback size={size.id}>
                        {size.id === "xl" ? "XL" : size.label.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </div>

              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">Group</h3>
                <AvatarGroup className="mt-4">
                  <Avatar>
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>LR</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>ER</AvatarFallback>
                  </Avatar>
                  <AvatarGroupCount>+3</AvatarGroupCount>
                </AvatarGroup>
              </div>

              <div dir="rtl" className="rounded-md border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">RTL Group</h3>
                <AvatarGroup className="mt-4">
                  <Avatar>
                    <AvatarFallback>ح</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>ن</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>م</AvatarFallback>
                  </Avatar>
                  <AvatarGroupCount>+٣</AvatarGroupCount>
                </AvatarGroup>
              </div>
            </div>

            <div className="mt-5 rounded-md border border-border bg-card p-4">
              <h3 className="text-sm font-semibold">Trigger Composition</h3>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button variant="outline">
                  <Avatar className="size-6">
                    <AvatarFallback className="text-xs">AG</AvatarFallback>
                  </Avatar>
                  Account
                </Button>
                <Button variant="secondary">
                  <MailIcon data-icon="inline-start" />
                  Message
                  <Avatar className="size-6">
                    <AvatarFallback className="text-xs">ER</AvatarFallback>
                  </Avatar>
                </Button>
              </div>
            </div>
          </section>
          )}

          {newComponentPageIds.has(page) && (
            <NewComponentsPage page={page as NewComponentPageId} />
          )}

          {page === "audit" && (
          <section id="audit" className="py-8">
            <ComponentPageHeader
              title="Visual Audit"
              description="Computed CSS values and token snapshots for the currently rendered component surfaces."
            />

            <SectionHeader
              title="Computed Tables"
              description="Computed values from the rendered buttons, plus token values for shadow, color, radius, spacing, and focus review."
            />

            <AuditSampleSurface />

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
              <AuditTable metrics={metrics} />
              <TokenPanel tokens={tokens} />
            </div>

            <ShadowAudit tokens={tokens} />
            <ButtonGroupAudit metrics={buttonGroupMetrics} tokens={tokens} />
            <CheckboxAudit metrics={checkboxMetrics} tokens={tokens} />
            <RadioCardAudit metrics={radioCardMetrics} tokens={tokens} />
            <DividerAudit metrics={dividerMetrics} tokens={tokens} />
            <MenuAudit metrics={menuMetrics} tokens={tokens} />
            <SocialButtonAudit metrics={socialButtonMetrics} tokens={tokens} />
            <SelectAudit metrics={selectMetrics} tokens={tokens} />
            <TextareaAudit metrics={textareaMetrics} tokens={tokens} />
            <BadgeAudit metrics={badgeMetrics} tokens={tokens} />
            <TagAudit metrics={tagMetrics} tokens={tokens} />
            <AvatarAudit metrics={avatarMetrics} tokens={tokens} />
            <AccordionAudit metrics={accordionMetrics} tokens={tokens} />
          </section>
          )}
        </main>
      </div>
    </div>
  )
}

function getInitialTheme(): Theme {
  const theme = new URLSearchParams(window.location.search).get("theme")
  return theme === "dark" ? "dark" : "light"
}

function getInitialBrandTheme(): BrandTheme {
  return "blue"
}

function getInitialRadiusMode(): RadiusMode {
  const radiusMode = new URLSearchParams(window.location.search).get("radius")
  return radiusMode === "rounded" || radiusMode === "sharp"
    ? radiusMode
    : "default"
}

function getInitialDirection(): Direction {
  const direction = new URLSearchParams(window.location.search).get("dir")
  return direction === "rtl" ? "rtl" : "ltr"
}

function getPageFromHash(hash: string): PlaygroundPage {
  const key = hash.replace(/^#/, "")
  return pageAliases[key] || "overview"
}

function getFilteredNavGroups(query: string): FilteredNavGroup[] {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return navGroups.map((group) => ({
      ...group,
      pages: group.pages.map(getNavItem),
    }))
  }

  return navGroups
    .map((group) => ({
      ...group,
      pages: group.pages
        .map(getNavItem)
        .filter((item) =>
          `${item.id} ${item.label}`.toLowerCase().includes(normalizedQuery)
        ),
    }))
    .filter((group) => group.pages.length > 0)
}

function getNavItem(pageId: PlaygroundPage) {
  return navItems.find((item) => item.id === pageId) || navItems[0]
}

function NavGroupSection({
  activePage,
  group,
}: {
  activePage: PlaygroundPage
  group: FilteredNavGroup
}) {
  const GroupIcon = group.icon

  return (
    <section className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-3 px-2">
        <div className="flex min-w-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          <GroupIcon className="size-3.5" aria-hidden="true" />
          <span className="truncate">{group.title}</span>
        </div>
        <ChevronRightIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="grid gap-1">
        {group.pages.map((item) => {
          const ItemIcon = pageIcons[item.id]
          const isActive = activePage === item.id

          return (
            <a
              key={item.id}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "flex min-w-0 items-center gap-2 rounded-md bg-primary/10 px-2.5 py-2 font-medium text-primary"
                  : "flex min-w-0 items-center gap-2 rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              }
              href={item.href}
            >
              <ItemIcon className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
              {isActive && (
                <ChevronRightIcon
                  className="ms-auto size-4 shrink-0"
                  aria-hidden="true"
                />
              )}
            </a>
          )
        })}
      </div>
    </section>
  )
}

function OverviewPage() {
  const tokenPages = navItems.filter((item) => tokenPageIds.has(item.id))
  const componentPages = navItems.filter(
    (item) => item.id !== "overview" && !tokenPageIds.has(item.id)
  )

  return (
    <section id="overview" className="pb-8">
      <PageLead
        title="Playground Pages"
        description="Dedicated inspection pages for Banhaten tokens and components, with visual previews, raw token values, and computed CSS readouts."
      />

      <OverviewLinkGrid title="Token Pages" items={tokenPages} />
      <OverviewLinkGrid title="Component Pages" items={componentPages} />
    </section>
  )
}

function OverviewLinkGrid({
  title,
  items,
}: {
  title: string
  items: { id: PlaygroundPage; label: string; href: string }[]
}) {
  return (
    <section className="border-b border-border py-8 first:pt-5 last:border-b-0">
      <SectionHeader
        title={title}
        description={`Open one of the ${title.toLowerCase()} for focused visual review.`}
      />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <a
            key={item.id}
            className="group rounded-md border border-border bg-card p-4 transition-colors hover:bg-accent"
            href={item.href}
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              {React.createElement(pageIcons[item.id], {
                "aria-hidden": true,
                className:
                  "size-4 text-muted-foreground transition-colors group-hover:text-foreground",
              })}
              {item.label}
            </span>
            <span className="mt-2 block text-sm leading-6 text-muted-foreground">
              Open the focused {item.label.toLowerCase()} review surface.
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

function ColorsPage({
  activeMode,
  tokens,
}: {
  activeMode: Theme
  tokens: Record<string, string>
}) {
  const modes = tokenCatalog.modes.color

  return (
    <section id="colors" className="pb-8">
      <ComponentPageHeader
        title="Colors"
        description="Semantic color-mode tokens rendered as swatches for every available light and dark mode."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Color mode.zip"],
          ["Modes", modes.join(", ")],
          [
            "Tokens",
            `${modes.reduce(
              (count, mode) =>
                count + Object.keys(tokenCatalog.tokens.colorMode[mode] || {}).length,
              0
            )} color values`,
          ],
        ]}
      />

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = tokenEntries(tokenCatalog.tokens.colorMode[mode] || {})
          const groups = groupCatalogTokens(entries, (path) =>
            getTokenCategory(path)
          )

          return (
            <section
              key={mode}
              className="border-b border-border pb-10 last:border-b-0"
            >
              <TokenModeHeader
                active={mode === activeMode}
                count={entries.length}
                label={mode}
                title={`${titleCase(mode)} Mode`}
              />

              <div className="mt-6 grid gap-8">
                {groups.map((group) => (
                  <CatalogTokenGroup
                    key={`${mode}-${group.label}`}
                    count={group.tokens.length}
                    title={group.label}
                  >
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {group.tokens.map((token) => (
                        <ColorTokenCard
                          key={`${mode}-${token.path}`}
                          token={token}
                          tokens={tokens}
                        />
                      ))}
                    </div>
                  </CatalogTokenGroup>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

function SpacingPage({ tokens }: { tokens: Record<string, string> }) {
  const entries = sortedNumericTokens(
    tokenEntries(tokenCatalog.tokens.numbers).filter((token) =>
      token.path.startsWith("space/")
    )
  )

  return (
    <section id="spacing" className="pb-8">
      <ComponentPageHeader
        title="Spacing"
        description="Number tokens from the spacing scale, shown as pixel values and proportional bars."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Numbers.zip"],
          ["Scale", `${entries.length} spacing steps`],
          ["Range", `${entries[0]?.value ?? 0}px - ${entries.at(-1)?.value ?? 0}px`],
        ]}
      />

      <div className="mt-8 grid gap-3">
        {entries.map((token) => (
          <SpacingTokenRow key={token.path} token={token} tokens={tokens} />
        ))}
      </div>
    </section>
  )
}

function OpacityPage({ tokens }: { tokens: Record<string, string> }) {
  const entries = sortedNumericTokens(
    tokenEntries(tokenCatalog.tokens.numbers).filter((token) =>
      token.path.startsWith("opacity/")
    )
  )

  return (
    <section id="opacity" className="pb-8">
      <ComponentPageHeader
        title="Opacity"
        description="Number tokens from the opacity scale, rendered over a checkerboard so transparent steps are easy to compare."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Numbers.zip"],
          ["Scale", `${entries.length} opacity steps`],
          ["Range", `${entries[0]?.value ?? 0}% - ${entries.at(-1)?.value ?? 0}%`],
        ]}
      />

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((token) => (
          <OpacityTokenCard key={token.path} token={token} tokens={tokens} />
        ))}
      </div>
    </section>
  )
}

function RadiusTokensPage({
  activeMode,
  tokens,
}: {
  activeMode: RadiusMode
  tokens: Record<string, string>
}) {
  const modes = tokenCatalog.modes.radius

  return (
    <section id="radius" className="pb-8">
      <ComponentPageHeader
        title="Radius"
        description="Radius token modes for default, rounded, and sharp geometry, including component control radii."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Radius.zip"],
          ["Modes", modes.join(", ")],
          ["Active", activeMode],
        ]}
      />

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = sortedNumericTokens(
            tokenEntries(tokenCatalog.tokens.radius[mode] || {})
          )
          const groups = groupCatalogTokens(entries, (path) =>
            getTokenCategory(path)
          )

          return (
            <section
              key={mode}
              className="border-b border-border pb-10 last:border-b-0"
            >
              <TokenModeHeader
                active={mode === activeMode}
                count={entries.length}
                label={mode}
                title={`${titleCase(mode)} Radius`}
              />

              <div className="mt-6 grid gap-8">
                {groups.map((group) => (
                  <CatalogTokenGroup
                    key={`${mode}-${group.label}`}
                    count={group.tokens.length}
                    title={group.label}
                  >
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                      {group.tokens.map((token) => (
                        <RadiusTokenCard
                          key={`${mode}-${token.path}`}
                          active={mode === activeMode}
                          token={token}
                          tokens={tokens}
                        />
                      ))}
                    </div>
                  </CatalogTokenGroup>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <section className="pt-8">
        <SectionHeader
          title="Mode Comparison"
          description="The same radius paths compared across every mode."
        />
        <RadiusComparisonTable />
      </section>
    </section>
  )
}

function ThemesPage({
  activeTheme,
  tokens,
}: {
  activeTheme: BrandTheme
  tokens: Record<string, string>
}) {
  const modes = tokenCatalog.modes.theme

  return (
    <section id="themes" className="pb-8">
      <ComponentPageHeader
        title="Themes"
        description="Theme-level color primitives that feed semantic color modes and component aliases."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Theme.zip"],
          ["Themes", modes.join(", ")],
          ["Active", activeTheme],
        ]}
      />

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = tokenEntries(tokenCatalog.tokens.theme[mode] || {})
          const groups = groupCatalogTokens(entries, getThemeColorCategory)

          return (
            <section
              key={mode}
              className="border-b border-border pb-10 last:border-b-0"
            >
              <TokenModeHeader
                active={mode === activeTheme}
                count={entries.length}
                label={mode}
                title={`${titleCase(mode)} Theme`}
              />

              <div className="mt-6 grid gap-8">
                {groups.map((group) => (
                  <CatalogTokenGroup
                    key={`${mode}-${group.label}`}
                    count={group.tokens.length}
                    title={group.label}
                  >
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {group.tokens.map((token) => (
                        <ColorTokenCard
                          key={`${mode}-${token.path}`}
                          token={token}
                          tokens={tokens}
                        />
                      ))}
                    </div>
                  </CatalogTokenGroup>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

function TokenSummaryGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-4 border-b border-border pb-6 md:grid-cols-3">
      {items.map(([label, value]) => (
        <TypographySummaryItem key={label} label={label} value={value} />
      ))}
    </div>
  )
}

function TokenModeHeader({
  active,
  count,
  label,
  title,
}: {
  active: boolean
  count: number
  label: string
  title: string
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <SectionHeader
        title={title}
        description={`${count} tokens from the ${label} token mode.`}
      />
      {active && (
        <span className="rounded-sm bg-secondary px-2 py-1 text-xs font-medium">
          Active
        </span>
      )}
    </div>
  )
}

function CatalogTokenGroup({
  children,
  count,
  title,
}: {
  children: React.ReactNode
  count: number
  title: string
}) {
  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold tracking-normal">{title}</h3>
        <span className="text-xs text-muted-foreground">{count} tokens</span>
      </div>
      <div className="mt-3">{children}</div>
    </section>
  )
}

function ColorTokenCard({
  token,
  tokens,
}: {
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = String(token.value)
  const computedValue = tokens[token.cssVar]

  return (
    <article className="min-w-0 rounded-md border border-border bg-card p-3">
      <div className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3">
        <ColorSwatch value={value} />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium" title={token.path}>
            {token.path}
          </p>
          <p className="mt-1 truncate text-xs text-muted-foreground" title={value}>
            {value}
          </p>
          {token.alias && (
            <p
              className="mt-1 truncate text-xs text-muted-foreground"
              title={token.alias}
            >
              {token.alias}
            </p>
          )}
        </div>
      </div>

      <TokenCssLine computedValue={computedValue} cssVar={token.cssVar} />
    </article>
  )
}

function ColorSwatch({ value }: { value: string }) {
  return (
    <div
      className="h-16 overflow-hidden rounded-md border border-border"
      style={checkerboardBackground}
    >
      <div className="h-full w-full" style={{ background: value }} />
    </div>
  )
}

function SpacingTokenRow({
  token,
  tokens,
}: {
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = Number(token.value)
  const previewWidth = Math.max(1, Math.min(value, 384))

  return (
    <article className="grid gap-4 rounded-md border border-border bg-card p-4 lg:grid-cols-[13rem_minmax(0,1fr)_10rem] lg:items-center">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium" title={token.path}>
          {token.path}
        </p>
        <TokenCssLine
          computedValue={tokens[token.cssVar]}
          cssVar={token.cssVar}
          compact
        />
      </div>

      <div className="min-w-0">
        <div className="h-10 rounded-md bg-muted p-2">
          <div
            className="h-full rounded-sm bg-primary"
            style={{ maxWidth: "100%", width: `${previewWidth}px` }}
          />
        </div>
      </div>

      <p className="text-sm font-semibold lg:text-end">{value}px</p>
    </article>
  )
}

function OpacityTokenCard({
  token,
  tokens,
}: {
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = Number(token.value)
  const opacity = Math.max(0, Math.min(value / 100, 1))

  return (
    <article className="rounded-md border border-border bg-card p-3">
      <div
        className="relative h-20 overflow-hidden rounded-md border border-border"
        style={checkerboardBackground}
      >
        <div
          className="absolute inset-0 bg-primary"
          style={{ opacity }}
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium" title={token.path}>
            {token.path}
          </p>
          <TokenCssLine
            computedValue={tokens[token.cssVar]}
            cssVar={token.cssVar}
            compact
          />
        </div>
        <p className="text-sm font-semibold">{value}%</p>
      </div>
    </article>
  )
}

function RadiusTokenCard({
  active,
  token,
  tokens,
}: {
  active: boolean
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = Number(token.value)
  const radius = value >= 9999 ? "9999px" : `${value}px`

  return (
    <article className="rounded-md border border-border bg-card p-3">
      <div className="flex h-24 items-center justify-center rounded-md bg-muted">
        <div
          className="h-14 w-20 border border-primary bg-background shadow-sm"
          style={{ borderRadius: radius }}
        />
      </div>
      <div className="mt-3 min-w-0">
        <p className="truncate text-sm font-medium" title={token.path}>
          {token.path}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatRadiusValue(value)}
        </p>
        <TokenCssLine
          computedValue={active ? tokens[token.cssVar] : undefined}
          cssVar={token.cssVar}
          compact
        />
      </div>
    </article>
  )
}

function RadiusComparisonTable() {
  const modes = tokenCatalog.modes.radius
  const tokenPaths = Object.keys(
    tokenCatalog.tokens.radius[tokenCatalog.modes.radius[0]] || {}
  )

  return (
    <div className="mt-5 overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              {modes.map((mode) => (
                <th key={mode}>{titleCase(mode)}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tokenPaths.map((path) => (
              <tr key={path} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{path}</td>
                {modes.map((mode) => {
                  const value = tokenCatalog.tokens.radius[mode]?.[path]?.value
                  return (
                    <td key={`${mode}-${path}`}>
                      {formatRadiusValue(Number(value))}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function TokenCssLine({
  compact = false,
  computedValue,
  cssVar,
}: {
  compact?: boolean
  computedValue?: string
  cssVar: string
}) {
  return (
    <div className={compact ? "mt-1 text-xs" : "mt-3 grid gap-1 text-xs"}>
      <p className="truncate text-muted-foreground" title={cssVar}>
        {cssVar}
      </p>
      {computedValue && (
        <p className="truncate text-muted-foreground" title={computedValue}>
          CSS {computedValue}
        </p>
      )}
    </div>
  )
}

function collectCatalogTokenPaths() {
  const groups: TokenGroup[] = [
    ...Object.values(tokenCatalog.tokens.colorMode),
    ...Object.values(tokenCatalog.tokens.theme),
    tokenCatalog.tokens.numbers,
    ...Object.values(tokenCatalog.tokens.radius),
  ]

  return groups.flatMap((group) => Object.keys(group))
}

function tokenEntries(group: TokenGroup): CatalogToken[] {
  return Object.entries(group).map(([path, token]) => ({
    path,
    type: token.type,
    value: token.value,
    alias: token.alias,
    cssVar: toCssCustomProperty(path),
  }))
}

function groupCatalogTokens(
  entries: CatalogToken[],
  getCategory: (path: string) => string
) {
  const grouped = new Map<string, CatalogToken[]>()

  entries.forEach((entry) => {
    const category = getCategory(entry.path)
    grouped.set(category, [...(grouped.get(category) || []), entry])
  })

  return Array.from(grouped, ([label, groupTokens]) => ({
    label,
    tokens: groupTokens,
  }))
}

function sortedNumericTokens(entries: CatalogToken[]) {
  return [...entries].sort((a, b) => Number(a.value) - Number(b.value))
}

function getTokenCategory(path: string) {
  return path.split("/")[0] || "tokens"
}

function getThemeColorCategory(path: string) {
  const parts = path.split("/")

  if (parts[0] === "colors" && parts[1]) {
    return `${parts[0]}/${parts[1]}`
  }

  return parts[0] || "theme"
}

function toCssCustomProperty(path: string) {
  return `--bh-${path.replace(/\//g, "-").replace(/\s+/g, "-")}`
}

function titleCase(value: string) {
  return value
    .split(/[\s-]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function formatRadiusValue(value: number) {
  if (!Number.isFinite(value)) {
    return "-"
  }

  return value >= 9999 ? "full" : `${value}px`
}

const checkerboardBackground: React.CSSProperties = {
  backgroundColor: "var(--background)",
  backgroundImage:
    "linear-gradient(45deg, var(--muted) 25%, transparent 25%), linear-gradient(-45deg, var(--muted) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--muted) 75%), linear-gradient(-45deg, transparent 75%, var(--muted) 75%)",
  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
  backgroundSize: "16px 16px",
}

function TypographyPage({ tokens }: { tokens: Record<string, string> }) {
  const baseStyle =
    typographyStyles.find((style) => style.isBase) || typographyStyles[0]

  return (
    <section id="typography" className="pb-8">
      <ComponentPageHeader
        title="Typography"
        description="The complete Banhaten text-style ramp pulled from the Figma local text styles: Display, Heading, and Body."
      />

      <div className="grid gap-4 border-b border-border pb-6 md:grid-cols-3">
        <TypographySummaryItem label="Source" value="Figma local text styles" />
        <TypographySummaryItem
          label="Styles"
          value={`${typographyStyles.length} approved styles`}
        />
        <TypographySummaryItem
          label="Base"
          value={`${baseStyle.figmaName} - ${baseStyle.fontSize}px / ${baseStyle.lineHeight}px`}
        />
      </div>

      <div className="grid gap-10 pt-8">
        {typographyGroups.map((group) => {
          const groupStyles = typographyStyles.filter(
            (style) => style.group === group
          )

          return (
            <section key={group} className="border-b border-border pb-8 last:border-b-0">
              <SectionHeader
                title={group}
                description={`${groupStyles.length} ${group.toLowerCase()} text styles rendered with their Banhaten typography tokens.`}
              />

              <div className="mt-5 grid gap-4">
                {groupStyles.map((style) => (
                  <TypographyStyleCard
                    key={style.id}
                    style={style}
                    tokens={tokens}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

function TypographySummaryItem({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold" title={value}>
        {value}
      </p>
    </div>
  )
}

function TypographyStyleCard({
  style,
  tokens,
}: {
  style: TypographyStyle
  tokens: Record<string, string>
}) {
  const values = [
    ["Font", `${style.fontFamily} ${style.fontStyle}`],
    ["Weight", `${tokenValue(tokens, style.token, "font-weight")}`],
    [
      "Size / line",
      `${tokenValue(tokens, style.token, "font-size")} / ${tokenValue(
        tokens,
        style.token,
        "line-height"
      )}`,
    ],
    [
      "Letter",
      `${style.letterSpacing.figma} Figma - ${tokenValue(
        tokens,
        style.token,
        "letter-spacing"
      )} CSS`,
    ],
    ["Decoration", style.textDecoration],
    ["Token", style.token],
  ]

  return (
    <article className="rounded-md border border-border bg-card p-4">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold">{style.figmaName}</h3>
            {style.isBase && (
              <span className="rounded-sm bg-secondary px-1.5 py-0.5 text-xs font-medium">
                Base
              </span>
            )}
          </div>

          <div className="mt-4 overflow-x-auto overflow-y-hidden pb-2">
            <p
              data-typography-style={style.id}
              className="inline-block min-w-max max-w-none text-foreground"
              style={getTypographyPreviewStyle(style)}
            >
              {style.sample}
            </p>
          </div>
        </div>

        <div className="grid gap-2 self-start text-xs">
          {values.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"
            >
              <span className="font-medium">{label}</span>
              <span className="truncate text-muted-foreground" title={value}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

function getTypographyPreviewStyle(style: TypographyStyle): React.CSSProperties {
  return {
    fontFamily: "var(--bh-font-family)",
    fontSize: `var(${style.token}-font-size)`,
    fontWeight: `var(${style.token}-font-weight)`,
    letterSpacing: `var(${style.token}-letter-spacing)`,
    lineHeight: `var(${style.token}-line-height)`,
    textDecorationLine:
      style.textDecoration === "underline" ? "underline" : "none",
  }
}

function tokenValue(
  tokens: Record<string, string>,
  token: string,
  suffix: "font-size" | "line-height" | "letter-spacing" | "font-weight"
) {
  return tokens[`${token}-${suffix}`] || "-"
}

function ComponentPageHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="mb-8 border-b border-border pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
          <p dir="auto" className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

function PageLead({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="mb-7 max-w-3xl">
      <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
      <p dir="auto" className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function SectionHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-lg font-semibold tracking-normal">{title}</h2>
      <p dir="auto" className="mt-1 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function CheckboxPage({ tokens }: { tokens: Record<string, string> }) {
  const [checked, setChecked] = React.useState(true)

  return (
    <section id="checkbox" className="pb-8">
      <ComponentPageHeader
        title="Checkbox"
        description="Focused inspection page for the Figma checkbox primitive and checkbox card: control geometry, selected and disabled states, card padding, body typography, component shadow, and RTL layout."
      />

      <section id="checkbox-control" className="border-b border-border pb-8">
        <SectionHeader
          title="Primitive"
          description="The root is 20px, with the 16px visual control centered inside it and a 12px check-fill icon."
        />
        <div className="mt-5 flex flex-wrap items-center gap-5 rounded-md border border-border bg-card p-4">
          <Checkbox
            data-audit-checkbox
            checked={checked}
            onCheckedChange={(value) => setChecked(value === true)}
            aria-label="Toggle checkbox"
          />
          <Checkbox data-audit-checkbox checked aria-label="Checked checkbox" />
          <Checkbox data-audit-checkbox aria-label="Unchecked checkbox" />
          <Checkbox
            data-audit-checkbox
            disabled
            aria-label="Disabled checkbox"
          />
        </div>
      </section>

      <section id="checkbox-card-states" className="border-b border-border py-8">
        <SectionHeader
          title="Checkbox Card States"
          description="Default, hover, selected, and disabled card states from the linked Figma component set."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {checkboxCardStates.map((state) => (
            <CheckboxCardStatePreview key={state.id} state={state} />
          ))}
        </div>
      </section>

      <section id="checkbox-card-layouts" className="border-b border-border py-8">
        <SectionHeader
          title="Card Layouts"
          description="The card supports end and start checkbox placement, with optional media and single-line compact labels."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <CheckboxCard
            data-audit-checkbox
            label="Label"
            description="checkbox card description"
            media={<UserLineIcon />}
          />
          <CheckboxCard
            data-audit-checkbox
            controlPosition="start"
            label="Label"
            description="checkbox card description"
          />
          <CheckboxCard
            data-audit-checkbox
            checked
            label="Label"
          />
          <CheckboxCard
            data-audit-checkbox
            checked
            controlPosition="start"
            label="Label"
          />
        </div>
      </section>

      <section id="checkbox-rtl" className="border-b border-border py-8">
        <SectionHeader
          title="Arabic And RTL"
          description="Cards inherit document direction and keep text alignment, icon placement, and checkbox placement mirrored through logical layout."
        />
        <div dir="rtl" className="mt-5 grid gap-4 lg:grid-cols-2">
          <CheckboxCard
            data-audit-checkbox
            checked
            label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
            description={"\u0648\u0635\u0641 \u0628\u0637\u0627\u0642\u0629 \u0645\u0631\u0628\u0639 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631"}
            media={<UserLineIcon />}
          />
          <CheckboxCard
            data-audit-checkbox
            controlPosition="start"
            label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
            description={"\u0648\u0635\u0641 \u0628\u0637\u0627\u0642\u0629 \u0645\u0631\u0628\u0639 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631"}
          />
        </div>
      </section>

      <section id="checkbox-tokens" className="pt-8">
        <SectionHeader
          title="Checkbox Tokens"
          description="Component aliases and resolved design-system tokens used by the primitive and card."
        />
        <div className="mt-5 rounded-md border border-border bg-card p-4">
          <div className="grid gap-2 text-xs md:grid-cols-2">
            {checkboxTokenNames.map((token) => (
              <div
                key={token}
                className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3"
              >
                <span className="font-medium">{token}</span>
                <span
                  className="truncate text-muted-foreground"
                  title={tokens[token]}
                >
                  {tokens[token] || "-"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  )
}

function CheckboxCardStatePreview({ state }: { state: CheckboxCardState }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">{state.label}</p>
        <p className="text-xs text-muted-foreground">{state.id}</p>
      </div>
      <CheckboxCard
        data-audit-checkbox
        checked={state.checked}
        disabled={state.id === "disabled"}
        visualState={state.id}
        label="Label"
        description="checkbox card description"
        media={<UserLineIcon />}
      />
    </div>
  )
}

function UserLineIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M4 22A8 8 0 0 1 20 22H18A6 6 0 0 0 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
      />
    </svg>
  )
}

function RadioCardPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="radio-card" className="pb-8">
      <ComponentPageHeader
        title="Radio Card"
        description="Focused inspection page for Figma node 197:46462: seven content types, four visual states, RTL variants, 338px card width, radio control geometry, typography, spacing, and surface shadow."
      />

      <RadioCardZoomInspector direction={direction} tokens={tokens} />

      <section id="radio-card-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="All 56 variants from the Radio Card component set: seven types, default, hover, active, disabled, and both LTR and RTL layout orders."
        />

        <div className="mt-5 grid gap-5 2xl:grid-cols-2">
          {radioCardDirections.map((item) => (
            <div
              key={item.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.id === "rtl"
                      ? "Explicit Figma RTL order with right-aligned Arabic text"
                      : "Default English order from the component set"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {radioCardTypes.length * radioCardStates.length} cards
                </p>
              </div>

              <div className="mt-4 grid gap-5">
                {radioCardTypes.map((cardType) => (
                  <div key={`${item.id}-${cardType.id}`} className="grid gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <p className="font-medium">{cardType.label}</p>
                      <p className="text-muted-foreground">
                        {item.id === "rtl" ? cardType.rtlHeight : cardType.ltrHeight}
                      </p>
                    </div>
                    <div className="grid gap-3 xl:grid-cols-2">
                      {radioCardStates.map((state) => (
                        <RadioCardPreview
                          key={`${item.id}-${cardType.id}-${state.id}`}
                          dataAudit
                          direction={item.id}
                          state={state.id}
                          type={cardType.id}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="radio-card-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Resolved design-system colors, type styles, spacing, radii, indicator geometry, and the Figma radio-card shadow aliases."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <RadioCardShadowTable tokens={tokens} />
          <RadioCardTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function RadioCardZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [type, setType] = React.useState<RadioCardType>("with-icon")
  const [state, setState] = React.useState<RadioCardState>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<RadioCardDirection>(direction)
  const [zoom, setZoom] = React.useState(1.75)
  const typeSpec =
    radioCardTypes.find((item) => item.id === type) || radioCardTypes[0]
  const shadowToken =
    state === "disabled" ? "--shadow-radio-card-disabled" : "--shadow-radio-card"

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="radio-card-inspector"
      description="Inspect one Radio Card at a larger scale, including type, state, direction, expected height, typography, and shadow token."
      canvasTitle="Radio Card Canvas"
      canvasSummary={`${typeSpec.label} / ${state} / ${previewDirection.toUpperCase()}`}
      selectedNode="Radio Card"
      controls={
        <>
          <ControlGroup label="Type">
            {radioCardTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={type === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {radioCardStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {radioCardDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", "197:46462"],
                ["Type", typeSpec.label],
                ["State", state],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Card width", "338px"],
                [
                  "Expected height",
                  previewDirection === "rtl"
                    ? typeSpec.rtlHeight
                    : typeSpec.ltrHeight,
                ],
                ["Padding", tokens["--bh-space-3xl-16"] || "-"],
                ["Radius", tokens["--bh-radius-xl-10"] || "-"],
                ["Card gap", getRadioCardExpectedGap(type, previewDirection)],
                ["Radio control", "20px root / 16px circle / 6px selected dot"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Label text", "Body/body-md (base)/medium"],
                ["Description text", "Body/body-sm/regular"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Shadow token", shadowToken],
                ["Shadow value", tokens[shadowToken] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={460}
        baseHeight={170}
      >
        <RadioCardPreview
          dataAudit
          direction={previewDirection}
          state={state}
          type={type}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}

function RadioCardPreview({
  type,
  state,
  direction,
  dataAudit = false,
}: {
  type: RadioCardType
  state: RadioCardState
  direction: RadioCardDirection
  dataAudit?: boolean
}) {
  return (
    <RadioCard
      data-audit-radio-card={dataAudit ? true : undefined}
      checked={state === "active"}
      direction={direction}
      disabled={state === "disabled"}
      inputProps={{ readOnly: true }}
      state={state}
      type={type}
    />
  )
}

function RadioCardShadowTable({ tokens }: { tokens: Record<string, string> }) {
  const rows = [
    ["--shadow-radio-card", "Default, hover, and active card surface"],
    ["--shadow-radio-card-disabled", "Disabled card border-only surface"],
    ["--shadow-radio-control", "16px radio control shadow"],
  ]

  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Radio Card Shadows</h3>
      <div className="mt-4 grid gap-3">
        {rows.map(([token, usage]) => (
          <div key={token} className="grid gap-1 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium">{token}</span>
              <span className="text-muted-foreground">{usage}</span>
            </div>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RadioCardTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Radio Card Tokens</h3>
      <div className="mt-4 grid gap-2">
        {radioCardTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[14rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function getRadioCardExpectedGap(
  type: RadioCardType,
  direction: RadioCardDirection
) {
  if (direction === "rtl" && (type === "company-icon" || type === "icon-radio-left")) {
    return "12px"
  }

  return "10px"
}

function SelectPageLegacy({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="select" className="pb-8">
      <ComponentPageHeader
        title="Select"
        description="Focused inspection page for select fields and menu items: default and soft triggers, lg and md sizes, filled, focused, error, disabled, menu media, checkbox selection, and RTL."
      />

      <SelectZoomInspectorLegacy direction={direction} tokens={tokens} />

      <section id="select-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Trigger Matrix"
          description="Rendered trigger variants across states, sizes, and both text directions."
        />

        <div className="mt-5 grid gap-5 2xl:grid-cols-2">
          {selectDirections.map((item) => (
            <div
              key={item.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.id === "rtl"
                      ? "RTL placeholder, value, helper, and menu item labels"
                      : "LTR label, helper, placeholder, and menu values"}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-4">
                {selectVariants.map((variant) => (
                  <div key={`${item.id}-${variant.id}`} className="grid gap-3">
                    <p className="text-xs font-medium">{variant.label}</p>
                    <div className="grid gap-3 xl:grid-cols-2">
                      {selectStates.map((state) => (
                    <SelectPreviewLegacy
                          key={`${item.id}-${variant.id}-${state.id}`}
                          direction={item.id}
                          size="lg"
                          state={state.id}
                          variant={variant.id}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="select-menu-items" className="border-b border-border py-8">
        <SectionHeader
          title="Menu Items"
          description="Default selection check, checkbox selection, media slots, hover, and disabled rows."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {selectDirections.map((item) => (
            <div
              key={`${item.id}-menu`}
              dir={item.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <h3 className="text-sm font-semibold">{item.label}</h3>
              <div className="mt-4 grid gap-5 md:grid-cols-2">
                {selectSelectionTypes.map((selection) => (
                  <div key={`${item.id}-${selection.id}`} className="grid gap-2">
                    <p className="text-xs font-medium">{selection.label}</p>
                    <SelectMenu>
                      {selectItemTypes.map((type, index) => (
                        <SelectMenuItem
                          key={`${item.id}-${selection.id}-${type.id}`}
                          addonText={
                            item.id === "rtl"
                              ? selectDirections[1].itemAddon
                              : selectDirections[0].itemAddon
                          }
                          dir={item.id}
                          itemType={type.id}
                          label={
                            item.id === "rtl"
                              ? selectDirections[1].itemLabel
                              : type.label
                          }
                          selected={index === 1}
                          selectionType={selection.id}
                          state={index === 2 ? "hover" : index === 5 ? "disabled" : "default"}
                        />
                      ))}
                    </SelectMenu>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="select-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Select trigger, menu, item, checkbox, typography, and focus shadow aliases."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <SelectShadowTableLegacy tokens={tokens} />
          <SelectTokenTableLegacy tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function SelectZoomInspectorLegacy({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [size, setSize] = React.useState<SelectSize>("lg")
  const [variant, setVariant] = React.useState<SelectVariant>("default")
  const [state, setState] = React.useState<SelectState>("focused")
  const [previewDirection, setPreviewDirection] =
    React.useState<SelectDirection>(direction)
  const [zoom, setZoom] = React.useState(1.35)
  const sizeSpec = selectSizes.find((item) => item.id === size) || selectSizes[0]
  const shadowToken =
    state === "focused"
      ? "--shadow-select-focus-ring"
      : state === "disabled"
        ? "none"
        : "--shadow-select-trigger"

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="select-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one select field at a larger scale, including size, variant, state, direction, menu, and shadow token."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Size">
            {selectSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Variant">
            {selectVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {selectStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {selectDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={2.5} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {size} / {variant} / {state} / {previewDirection}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={previewDirection}
            baseWidth={440}
            baseHeight={state === "focused" ? 360 : 150}
          >
            <SelectPreviewLegacy
              direction={previewDirection}
              size={size}
              state={state}
              variant={variant}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Width", tokens["--bh-select-width"] || "-"],
              ["Field height", `${sizeSpec.fieldHeight}px`],
              ["Trigger radius", tokens["--bh-select-trigger-radius"] || "-"],
              ["Trigger padding y", `${sizeSpec.triggerPaddingY}px`],
              ["Menu width", tokens["--bh-select-menu-width"] || "-"],
              ["Menu radius", tokens["--bh-select-menu-radius"] || "-"],
              ["Text style", "Body/body-md regular"],
              ["Shadow token", shadowToken],
              ["Shadow value", shadowToken === "none" ? "none" : tokens[shadowToken] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function SelectPreviewLegacy({
  direction,
  size,
  state,
  variant,
}: {
  direction: SelectDirection
  size: SelectSize
  state: SelectState
  variant: SelectVariant
}) {
  const directionSpec =
    selectDirections.find((item) => item.id === direction) ||
    selectDirections[0]
  const value =
    state === "filled" || state === "focused" || state === "error"
      ? directionSpec.value
      : undefined

  return (
    <Select
      dir={direction}
      rtl={direction === "rtl"}
      size={size}
      state={state}
      value={value}
      variant={variant}
    >
      {selectItemTypes.slice(0, 5).map((type, index) => (
        <SelectMenuItem
          key={`${direction}-${type.id}`}
          addonText={directionSpec.itemAddon}
          dir={direction}
          itemType={type.id}
          label={direction === "rtl" ? directionSpec.itemLabel : type.label}
          selected={index === 1}
          state={index === 2 ? "hover" : "default"}
        />
      ))}
    </Select>
  )
}

function SelectShadowTableLegacy({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {selectShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SelectTokenTableLegacy({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Select Tokens</h3>
      <div className="mt-4 grid gap-2">
        {selectTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="button" className="pb-8">
      <ComponentPageHeader
        title="Button"
        description="Focused inspection page for Banhaten button variants, sizes, interaction states, shadows, and RTL behavior."
      />

      <div className="-mt-3 mb-7 flex flex-wrap gap-2">
        <SummaryChip label="Variants" value={String(buttonVariants.length)} />
        <SummaryChip label="States" value={String(buttonStates.length)} />
        <SummaryChip
          label="Sizes"
          value={String(buttonSizes.filter((size) => !size.id.startsWith("icon")).length)}
        />
        <SummaryChip label="RTL" value="Ready" tone="success" />
        <SummaryChip label="Audit" value="Computed" tone="neutral" />
      </div>

      <div className="mb-5 flex flex-wrap gap-2 border-b border-border">
        {[
          ["Preview", "#button-preview", EyeIcon],
          ["Matrix", "#button-matrix", Grid2X2Icon],
          ["States", "#button-states", ActivityIcon],
          ["RTL", "#button-rtl", BlocksIcon],
          ["Shadows", "#button-audit", ShieldCheckIcon],
        ].map(([label, href, Icon]) => {
          const TabIcon = Icon as React.ElementType

          return (
            <a
              key={href as string}
              className="inline-flex items-center gap-2 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              href={href as string}
            >
              <TabIcon className="size-4" aria-hidden="true" />
              {label as string}
            </a>
          )
        })}
      </div>

      <ButtonZoomInspector direction={direction} tokens={tokens} />

      <section id="button-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Button Matrix"
          description="Every semantic variant in the default size, with the installed component as the source of truth."
        />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {buttonVariants.map((variant) => (
            <VariantPreview key={variant.id} variant={variant} />
          ))}
        </div>
      </section>

      <section id="button-sizes" className="border-b border-border py-8">
        <SectionHeader
          title="Size Scale"
          description="Text buttons and icon-only buttons use the same vertical rhythm: 32, 36, 40, 48, and 52 pixels."
        />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {buttonSizes
            .filter((size) => !size.id.startsWith("icon"))
            .map((size) => (
              <Button
                key={size.id}
                data-audit-button
                data-variant="default"
                data-size={size.id}
                size={size.id}
              >
                {size.label}
              </Button>
            ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {buttonSizes
            .filter((size) => size.id.startsWith("icon"))
            .map((size) => (
              <Button
                key={size.id}
                data-audit-button
                data-variant="default"
                data-size={size.id}
                size={size.id}
                aria-label={size.label}
              >
                <PlusIcon />
              </Button>
            ))}
        </div>
      </section>

      <section id="button-states" className="border-b border-border py-8">
        <SectionHeader
          title="Interaction States"
          description="Default, hover, pressed, focused, and disabled states from the Figma button matrix."
        />
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <div className="grid min-w-[760px] grid-cols-[9rem_repeat(5,minmax(7.5rem,1fr))] gap-px bg-border text-sm">
            <div className="bg-card px-3 py-2 font-medium">Style</div>
            {buttonStates.map((state) => (
              <div key={state.id} className="bg-card px-3 py-2 font-medium">
                {state.label}
              </div>
            ))}
            {buttonVariants.map((variant) => (
              <React.Fragment key={variant.id}>
                <div className="bg-card px-3 py-3">
                  <p className="font-medium">{variant.label}</p>
                  <p className="text-xs text-muted-foreground">{variant.id}</p>
                </div>
                {buttonStates.map((state) => (
                  <div
                    key={`${variant.id}-${state.id}`}
                    className="flex items-center bg-background px-3 py-3"
                  >
                    <ButtonStatePreview variant={variant} state={state} />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <section id="button-rtl" className="border-b border-border py-8">
        <SectionHeader
          title="Arabic And RTL"
          description="The same component inherits direction. Directional icons flip only when data-rtl-flip is set."
        />
        <div dir="rtl" className="mt-5 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button>إرسال</Button>
            <Button variant="secondary">حفظ</Button>
            <Button variant="outline">
              متابعة
              <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
            <Button variant="ghost-primary">رابط</Button>
            <Button variant="danger">
              <Trash2Icon data-icon="inline-start" />
              حذف
            </Button>
            <Button variant="soft-danger">حذف هادئ</Button>
            <Button disabled aria-busy="true">
              <Spinner data-icon="inline-start" />
              جار التحميل
            </Button>
          </div>
        </div>
      </section>

      <section id="button-audit" className="pt-8">
        <SectionHeader
          title="Shadow Tokens"
          description="Reusable button elevation, focus, and pressed-state shadow tokens resolved from the active CSS contract."
        />
        <ShadowAudit tokens={tokens} />
      </section>
    </section>
  )
}

function SummaryChip({
  label,
  value,
  tone = "default",
}: {
  label: string
  value: string
  tone?: "default" | "neutral" | "success"
}) {
  return (
    <span
      className={
        tone === "success"
          ? "inline-flex items-center gap-2 rounded-md border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success"
          : tone === "neutral"
            ? "inline-flex items-center gap-2 rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-medium"
            : "inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium"
      }
    >
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </span>
  )
}

function ButtonZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [variant, setVariant] = React.useState<ButtonVariant["id"]>("default")
  const [state, setState] = React.useState<ButtonState["id"]>("default")
  const [size, setSize] = React.useState<ButtonSize["id"]>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [zoom, setZoom] = React.useState(1.75)
  const [showCss, setShowCss] = React.useState(false)
  const [openSelect, setOpenSelect] = React.useState<string | null>(null)
  const selectedVariant =
    buttonVariants.find((item) => item.id === variant) || buttonVariants[0]
  const selectedState =
    buttonStates.find((item) => item.id === state) || buttonStates[0]
  const selectedSize =
    buttonSizes.find((item) => item.id === size) || buttonSizes[2]
  const stateAttr = state === "default" ? undefined : state
  const isDisabled = state === "disabled"
  const previewLabel = selectedVariant.label
  const shadowToken = getButtonShadowToken(selectedVariant, state)
  const appearance = getButtonVisualTokens(variant, state)
  const cssSample = [
    `variant="${variant}"`,
    `size="${size}"`,
    stateAttr ? `data-state="${stateAttr}"` : undefined,
    previewDirection === "rtl" ? `dir="rtl"` : undefined,
  ]
    .filter(Boolean)
    .join(" ")
  const zoomMin = 1
  const zoomMax = 4
  const updateZoom = (nextValue: number) => {
    setZoom(Math.min(zoomMax, Math.max(zoomMin, Number(nextValue.toFixed(2)))))
  }
  const resetPreview = () => {
    setVariant("default")
    setState("default")
    setSize("default")
    setPreviewDirection(direction)
    setZoom(1.75)
    setOpenSelect(null)
  }

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="button-preview" className="border-b border-border pb-8">
      <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.36fr)]">
        <div className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
          <div className="border-b border-border p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">Button Canvas</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedVariant.label} / {selectedState.label} / {selectedSize.label} / {previewDirection.toUpperCase()}
                </p>
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={resetPreview}>
                <RotateCcwIcon data-icon="inline-start" />
                Reset
              </Button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <InspectorSelect
                label="Variant"
                open={openSelect === "variant"}
                onOpenChange={(open) => setOpenSelect(open ? "variant" : null)}
                value={variant}
                onChange={(value) => setVariant(value as ButtonVariant["id"])}
                options={buttonVariants.map((item) => ({
                  value: item.id,
                  label: item.label,
                }))}
              />
              <InspectorSelect
                label="State"
                open={openSelect === "state"}
                onOpenChange={(open) => setOpenSelect(open ? "state" : null)}
                value={state}
                onChange={(value) => setState(value as ButtonState["id"])}
                options={buttonStates.map((item) => ({
                  value: item.id,
                  label: item.label,
                }))}
              />
              <InspectorSelect
                label="Size"
                open={openSelect === "size"}
                onOpenChange={(open) => setOpenSelect(open ? "size" : null)}
                value={size}
                onChange={(value) => setSize(value as ButtonSize["id"])}
                options={buttonSizes
                  .filter((item) => !item.id.startsWith("icon"))
                  .map((item) => ({
                    value: item.id,
                    label: item.label,
                  }))}
              />
              <InspectorSelect
                label="Direction"
                open={openSelect === "direction"}
                onOpenChange={(open) => setOpenSelect(open ? "direction" : null)}
                value={previewDirection}
                onChange={(value) => setPreviewDirection(value as Direction)}
                options={(["ltr", "rtl"] as Direction[]).map((item) => ({
                  value: item,
                  label: item.toUpperCase(),
                }))}
              />
            </div>
          </div>

          <div className="p-5">
            <div className="relative min-h-[22rem] select-none overflow-auto rounded-md border border-border bg-background">
              <div className="absolute end-4 top-4 z-10 flex items-center gap-2">
                <Button
                  aria-disabled={zoom <= zoomMin}
                  aria-label="Decrease preview zoom"
                  className={zoom <= zoomMin ? "cursor-not-allowed opacity-50" : undefined}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => {
                    event.preventDefault()
                    if (zoom <= zoomMin) {
                      return
                    }
                    updateZoom(zoom - 0.25)
                  }}
                  size="icon-sm"
                  type="button"
                  variant="outline"
                >
                  <MinusIcon />
                </Button>
                <Button
                  aria-disabled={zoom >= zoomMax}
                  aria-label="Increase preview zoom"
                  className={zoom >= zoomMax ? "cursor-not-allowed opacity-50" : undefined}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => {
                    event.preventDefault()
                    if (zoom >= zoomMax) {
                      return
                    }
                    updateZoom(zoom + 0.25)
                  }}
                  size="icon-sm"
                  type="button"
                  variant="outline"
                >
                  <PlusIcon />
                </Button>
              </div>

              <div className="flex min-h-[22rem] items-center justify-center p-10">
                <div
                  className="grid place-items-center"
                  style={{
                    height: `${112 * zoom}px`,
                    width: `${280 * zoom}px`,
                  }}
                >
                  <div
                    className="inline-flex"
                    dir={previewDirection}
                    style={{
                      transform: `scale(${zoom})`,
                      transformOrigin: "center",
                    }}
                  >
                    <Button
                      data-audit-button
                      data-state={stateAttr}
                      data-variant={variant}
                      data-size={size}
                      disabled={isDisabled}
                      variant={variant}
                      size={size}
                    >
                      {variant === "danger" || variant === "soft-danger" ? (
                        <Trash2Icon data-icon="inline-start" />
                      ) : (
                        <PlusIcon data-icon="inline-start" />
                      )}
                      {previewLabel}
                      <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ButtonFigmaPropertiesPanel
          appearance={appearance}
          cssSample={cssSample}
          previewDirection={previewDirection}
          previewLabel={previewLabel}
          selectedSize={selectedSize}
          selectedState={selectedState}
          selectedVariant={selectedVariant}
          setShowCss={setShowCss}
          shadowToken={shadowToken}
          showCss={showCss}
          tokens={tokens}
        />
      </div>
    </section>
  )
}

function InspectorSelect({
  label,
  value,
  options,
  open,
  onChange,
  onOpenChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  open: boolean
  onChange: (value: string) => void
  onOpenChange: (open: boolean) => void
}) {
  const selectedOption =
    options.find((option) => option.value === value) || options[0]

  return (
    <Select
      className="[--bh-select-width:100%]"
      hasHelperText={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={label}
      onTriggerClick={() => onOpenChange(!open)}
      open={open}
      size="lg"
      state={open ? "focused" : "filled"}
      triggerClassName="min-h-12"
      value={selectedOption?.label || value}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option.value}
          label={option.label}
          onClick={() => {
            onChange(option.value)
            onOpenChange(false)
          }}
          onMouseDown={(event) => event.preventDefault()}
          selected={option.value === value}
        />
      ))}
    </Select>
  )
}

function ComponentInspector({
  id,
  title = "Zoom Inspector",
  description,
  canvasTitle,
  canvasSummary,
  controls,
  selectedNode,
  children,
  properties,
}: {
  id: string
  title?: string
  description: string
  canvasTitle: string
  canvasSummary: string
  controls?: React.ReactNode
  selectedNode: string
  children: React.ReactNode
  properties: React.ReactNode
}) {
  return (
    <section id={id} className="border-b border-border pb-8">
      <SectionHeader title={title} description={description} />

      <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.36fr)]">
        <div className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
          <div className="border-b border-border p-5">
            <div>
              <h3 className="text-lg font-semibold">{canvasTitle}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {canvasSummary}
              </p>
            </div>

            {controls && (
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3 [&>div]:mt-0 [&_label]:mt-0">
                {controls}
              </div>
            )}
          </div>

          <div className="p-5">{children}</div>
        </div>

        <ComponentPropertiesPanel selectedNode={selectedNode}>
          {properties}
        </ComponentPropertiesPanel>
      </div>
    </section>
  )
}

function ComponentPropertiesPanel({
  selectedNode,
  children,
}: {
  selectedNode: string
  children: React.ReactNode
}) {
  return (
    <aside className="min-w-0 rounded-md border border-border bg-card">
      <div className="border-b border-border p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">Figma Properties</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Selected node: {selectedNode}
            </p>
          </div>
          <span className="rounded-sm bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            Inspect
          </span>
        </div>
      </div>

      <div className="grid gap-4 p-4">{children}</div>
    </aside>
  )
}

function InspectorPropertyRows({ rows }: { rows: [string, string][] }) {
  return (
    <>
      {rows.map(([label, value], index) => (
        <PropertyRow key={`${label}-${index}`} label={label} value={value} />
      ))}
    </>
  )
}

function ButtonFigmaPropertiesPanel({
  appearance,
  selectedVariant,
  selectedState,
  selectedSize,
  previewDirection,
  shadowToken,
  tokens,
  showCss,
  setShowCss,
  cssSample,
  previewLabel,
}: {
  appearance: ButtonVisualTokens
  selectedVariant: ButtonVariant
  selectedState: ButtonState
  selectedSize: ButtonSize
  previewDirection: Direction
  shadowToken: string
  tokens: Record<string, string>
  showCss: boolean
  setShowCss: React.Dispatch<React.SetStateAction<boolean>>
  cssSample: string
  previewLabel: string
}) {
  const radiusToken = "--bh-control-default"
  const radiusValue =
    resolveTokenValue(tokens, radiusToken) ||
    resolveTokenValue(tokens, "--radius")
  const shadowValue =
    shadowToken === "none" ? "none" : resolveTokenValue(tokens, shadowToken)
  const shadowAlias =
    shadowToken === "none" ? "none" : getTokenAlias(tokens, shadowToken)
  const shadowLayers = parseShadowLayers(shadowValue)

  return (
    <aside className="min-w-0 rounded-md border border-border bg-card">
      <div className="border-b border-border p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">Figma Properties</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Selected node: Button
            </p>
          </div>
          <span className="rounded-sm bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            Inspect
          </span>
        </div>
      </div>

      <div className="grid gap-4 p-4">
        <PropertySection title="Component">
          <PropertyRow label="Name" value="Button" />
          <PropertyRow label="Variant" value={`${selectedVariant.label} (${selectedVariant.id})`} />
          <PropertyRow label="State" value={selectedState.label} />
          <PropertyRow label="Size" value={`${selectedSize.label} / ${selectedSize.expectedHeight}`} />
          <PropertyRow label="Direction" value={previewDirection.toUpperCase()} />
        </PropertySection>

        <PropertySection title="Fill">
          <ColorPropertyRow
            label="Fill"
            name={appearance.fill.name}
            token={appearance.fill.token}
            value={resolveTokenValue(tokens, appearance.fill.token)}
          />
          <ColorPropertyRow
            label="Text"
            name={appearance.text.name}
            token={appearance.text.token}
            value={resolveTokenValue(tokens, appearance.text.token)}
          />
          {appearance.opacity && (
            <PropertyRow
              label="Opacity"
              value={resolveTokenValue(tokens, appearance.opacity.token)}
              token={appearance.opacity.token}
            />
          )}
        </PropertySection>

        <PropertySection title="Stroke">
          <ColorPropertyRow
            label="Stroke"
            name={appearance.stroke.name}
            token={appearance.stroke.token}
            value={resolveTokenValue(tokens, appearance.stroke.token)}
          />
          <PropertyRow label="Width" value={appearance.stroke.width} />
        </PropertySection>

        <PropertySection title="Effects">
          <PropertyRow label="Token" value={shadowToken} />
          <ShadowLayerList layers={shadowLayers} />
          <ShadowRawDetails alias={shadowAlias} value={shadowValue} />
        </PropertySection>

        <PropertySection title="Geometry">
          <PropertyRow label="Height" value={selectedSize.expectedHeight} />
          <PropertyRow label="Padding X" value={selectedSize.expectedPadding} />
          <PropertyRow label="Radius" value={radiusValue} token={radiusToken} />
          <PropertyRow label="Gap" value="4px" />
          <PropertyRow label="Icon" value="20px" />
        </PropertySection>

        <PropertySection title="Typography">
          <PropertyRow
            label="Family"
            value={resolveTokenValue(tokens, "--bh-font-family")}
            token="--bh-font-family"
          />
          <PropertyRow
            label="Size"
            value={resolveTokenValue(tokens, "--bh-text-button-font-size")}
            token="--bh-text-button-font-size"
          />
          <PropertyRow
            label="Line"
            value={resolveTokenValue(tokens, "--bh-text-button-line-height")}
            token="--bh-text-button-line-height"
          />
          <PropertyRow
            label="Weight"
            value={resolveTokenValue(tokens, "--bh-text-button-font-weight")}
            token="--bh-text-button-font-weight"
          />
        </PropertySection>

        <Button
          className="w-full"
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowCss((value) => !value)}
        >
          <Code2Icon data-icon="inline-start" />
          {showCss ? "Hide Code" : "Show Code"}
        </Button>

        {showCss && (
          <pre className="max-h-48 overflow-auto rounded-md bg-muted p-3 text-xs leading-5 text-muted-foreground">
            {`<Button ${cssSample}>
  <PlusIcon data-icon="inline-start" />
  ${previewLabel}
  <ArrowRightIcon data-icon="inline-end" data-rtl-flip />
</Button>`}
          </pre>
        )}
      </div>
    </aside>
  )
}

function PropertySection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="grid gap-2 border-b border-border pb-4 last:border-b-0 last:pb-0">
      <h4 className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
        {title}
      </h4>
      <div className="grid gap-2">{children}</div>
    </section>
  )
}

function PropertyRow({
  label,
  value,
  token,
}: {
  label: string
  value: string
  token?: string
}) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="min-w-0">
        <span className="block truncate font-medium text-foreground" title={value}>
          {value || "-"}
        </span>
        {token && (
          <span className="mt-0.5 block truncate text-muted-foreground" title={token}>
            {token}
          </span>
        )}
      </span>
    </div>
  )
}

function ColorPropertyRow({
  label,
  name,
  token,
  value,
}: {
  label: string
  name: string
  token: string
  value: string
}) {
  const isEmptyPaint =
    token === "transparent" ||
    value === "transparent" ||
    token === "none" ||
    value === "none"
  const swatchStyle: React.CSSProperties = isEmptyPaint
    ? {
        backgroundColor: "transparent",
        backgroundImage:
          "linear-gradient(45deg, rgb(0 0 0 / 0.1) 25%, transparent 25%), linear-gradient(-45deg, rgb(0 0 0 / 0.1) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgb(0 0 0 / 0.1) 75%), linear-gradient(-45deg, transparent 75%, rgb(0 0 0 / 0.1) 75%)",
        backgroundPosition: "0 0, 0 6px, 6px -6px, -6px 0",
        backgroundSize: "12px 12px",
      }
    : token.startsWith("--")
      ? { backgroundColor: `var(${token})` }
      : { backgroundColor: value }

  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="flex min-w-0 items-start gap-2">
        <span
          className="mt-0.5 size-5 shrink-0 rounded-sm border border-border"
          style={swatchStyle}
        />
        <span className="min-w-0">
          <span className="block truncate font-medium text-foreground" title={name}>
            {name}
          </span>
          <span className="mt-0.5 block truncate text-muted-foreground" title={token}>
            {token}
          </span>
          <span className="mt-0.5 block truncate text-muted-foreground" title={value}>
            {value || "-"}
          </span>
        </span>
      </span>
    </div>
  )
}

function ShadowLayerList({ layers }: { layers: ShadowLayerDetail[] }) {
  if (layers.length === 0) {
    return <PropertyRow label="Layers" value="None" />
  }

  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">Layers</span>
      <div className="grid gap-2">
        {layers.map((layer, index) => (
          <div
            key={`${layer.raw}-${index}`}
            className="rounded-md border border-border bg-background p-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-medium text-foreground">
                {layer.kind}
              </span>
              <span className="shrink-0 text-[11px] text-muted-foreground">
                Layer {index + 1}
              </span>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-1.5">
              <ShadowMetric label="X" value={layer.x} />
              <ShadowMetric label="Y" value={layer.y} />
              <ShadowMetric label="Blur" value={layer.blur} />
              <ShadowMetric label="Spread" value={layer.spread} />
            </div>

            <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_4.5rem] gap-1.5">
              <div className="flex min-w-0 items-center gap-1.5 rounded-sm border border-border bg-muted/40 px-1.5 py-1">
                <span
                  className="size-4 shrink-0 rounded-sm border border-border"
                  style={{ backgroundColor: layer.swatchColor }}
                />
                <span className="min-w-0">
                  <span className="block text-[9px] font-medium uppercase leading-3 text-muted-foreground">
                    Color
                  </span>
                  <span
                    className="block truncate text-[11px] font-medium leading-4 text-foreground"
                    title={layer.colorLabel}
                  >
                    {layer.colorLabel}
                  </span>
                </span>
              </div>
              <ShadowMetric label="Alpha" value={layer.opacity} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ShadowMetric({ label, value }: { label: string; value: string }) {
  return (
    <span className="min-w-0 rounded-sm border border-border bg-muted/40 px-1.5 py-1">
      <span className="block text-[9px] font-medium uppercase leading-3 text-muted-foreground">
        {label}
      </span>
      <span
        className="block truncate text-[11px] font-medium leading-4 text-foreground"
        title={value}
      >
        {value}
      </span>
    </span>
  )
}

function ShadowRawDetails({
  alias,
  value,
}: {
  alias: string
  value: string
}) {
  if (value === "none") {
    return null
  }

  return (
    <details className="rounded-md border border-border bg-background px-2 py-1.5 text-xs">
      <summary className="cursor-pointer font-medium text-muted-foreground">
        Raw CSS
      </summary>
      <div className="mt-2 grid gap-2">
        <PropertyRow label="Alias" value={alias} />
        <PropertyRow label="Value" value={value} />
      </div>
    </details>
  )
}

type ButtonTokenRef = {
  name: string
  token: string
}

type ButtonStrokeRef = ButtonTokenRef & {
  width: string
}

type ButtonVisualTokens = {
  fill: ButtonTokenRef
  text: ButtonTokenRef
  stroke: ButtonStrokeRef
  opacity?: ButtonTokenRef
}

function getButtonVisualTokens(
  variant: ButtonVariant["id"],
  state: ButtonState["id"]
): ButtonVisualTokens {
  const interactiveState = state === "focused" ? "default" : state
  const stateLabel =
    interactiveState.charAt(0).toUpperCase() + interactiveState.slice(1)
  const transparentStroke = {
    name: "Transparent border",
    token: "transparent",
    width: "1px",
  }
  const brandFocusStroke = {
    name: "Focus border / brand strong",
    token: "--bh-border-brand-strong",
    width: "1px",
  }

  if (state === "disabled") {
    if (variant === "danger") {
      return {
        fill: {
          name: "Interactive / danger / disabled",
          token: "--bh-interactive-danger-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: { name: "No stroke", token: "none", width: "0px" },
      }
    }

    if (variant === "soft-danger") {
      return {
        fill: {
          name: "Interactive / danger soft / disabled",
          token: "--bh-interactive-danger-soft-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: transparentStroke,
      }
    }

    if (variant === "secondary") {
      return {
        fill: {
          name: "Interactive / secondary / disabled",
          token: "--bh-interactive-secondary-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: {
          name: "Border / disabled",
          token: "--bh-border-disabled",
          width: "1px",
        },
      }
    }

    if (variant === "soft") {
      return {
        fill: {
          name: "Interactive / soft / disabled",
          token: "--bh-interactive-soft-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: transparentStroke,
      }
    }

    if (variant === "outline") {
      return {
        fill: {
          name: "Interactive / outlined / disabled",
          token: "--bh-interactive-outlined-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: {
          name: "Border / disabled",
          token: "--bh-border-disabled",
          width: "1px",
        },
      }
    }

    if (variant === "ghost" || variant === "ghost-primary") {
      return {
        fill: {
          name: "Interactive / ghost / disabled",
          token: "--bh-interactive-ghost-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: transparentStroke,
      }
    }

    if (variant === "white") {
      return {
        fill: { name: "Background / always white", token: "--bh-bg-always-white" },
        text: { name: "Content / on light", token: "--bh-content-on-light" },
        stroke: transparentStroke,
        opacity: { name: "Opacity / disabled", token: "--bh-opacity-30" },
      }
    }

    return {
      fill: {
        name: "Interactive / brand / disabled",
        token: "--bh-interactive-brand-disabled",
      },
      text: { name: "Content / disabled", token: "--bh-content-disabled" },
      stroke: { name: "No stroke", token: "none", width: "0px" },
    }
  }

  if (variant === "danger") {
    return {
      fill: {
        name: `Interactive / danger / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--destructive", interactiveState),
      },
      text: { name: "Content / danger foreground", token: "--destructive-foreground" },
      stroke: { name: "No stroke", token: "none", width: "0px" },
    }
  }

  if (variant === "secondary") {
    return {
      fill: {
        name: `Interactive / secondary / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--secondary", interactiveState),
      },
      text: { name: "Content / default", token: "--secondary-foreground" },
      stroke:
        state === "focused"
          ? brandFocusStroke
          : { name: "Border / default", token: "--bh-border-default", width: "1px" },
    }
  }

  if (variant === "soft") {
    return {
      fill: {
        name: `Interactive / soft / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--soft", interactiveState),
      },
      text: { name: "Content / default", token: "--foreground" },
      stroke: state === "focused" ? brandFocusStroke : transparentStroke,
    }
  }

  if (variant === "outline") {
    return {
      fill: {
        name: `Interactive / outlined / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--outline", interactiveState),
      },
      text: { name: "Content / default", token: "--foreground" },
      stroke:
        state === "focused"
          ? brandFocusStroke
          : { name: "Border / default", token: "--bh-border-default", width: "1px" },
    }
  }

  if (variant === "ghost" || variant === "ghost-primary") {
    return {
      fill: {
        name: `Interactive / ghost / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--ghost", interactiveState),
      },
      text:
        variant === "ghost-primary"
          ? {
              name: "Content / brand default",
              token: "--bh-content-brand-default",
            }
          : { name: "Content / default", token: "--foreground" },
      stroke: state === "focused" ? brandFocusStroke : transparentStroke,
    }
  }

  if (variant === "soft-danger") {
    return {
      fill: {
        name: `Interactive / danger soft / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--destructive-soft", interactiveState),
      },
      text: {
        name: "Content / danger soft foreground",
        token: "--destructive-soft-foreground",
      },
      stroke:
        state === "focused"
          ? { name: "Focus border / danger", token: "--destructive", width: "1px" }
          : transparentStroke,
    }
  }

  if (variant === "white") {
    return {
      fill: { name: "Background / always white", token: "--bh-bg-always-white" },
      text: { name: "Content / on light", token: "--bh-content-on-light" },
      stroke:
        state === "focused"
          ? { name: "Focus border", token: "--bh-border-focus", width: "1px" }
          : transparentStroke,
    }
  }

  return {
    fill: {
      name: `Interactive / brand / ${stateLabel.toLowerCase()}`,
      token: getStatefulButtonToken("--primary", interactiveState),
    },
    text: { name: "Content / primary foreground", token: "--primary-foreground" },
    stroke: { name: "No stroke", token: "none", width: "0px" },
  }
}

function getStatefulButtonToken(
  baseToken: string,
  state: ButtonState["id"]
) {
  if (state === "hover") {
    return `${baseToken}-hover`
  }

  if (state === "pressed") {
    return `${baseToken}-pressed`
  }

  return baseToken
}

function resolveTokenValue(
  tokens: Record<string, string>,
  token: string,
  seen = new Set<string>()
): string {
  if (!token || token === "none" || token === "transparent") {
    return token || "-"
  }

  if (!token.startsWith("--")) {
    return token
  }

  if (seen.has(token)) {
    return tokens[token] || "-"
  }

  seen.add(token)

  const value = tokens[token]?.trim()

  if (!value) {
    return "-"
  }

  const varOnlyMatch = value.match(/^var\((--[^,\s)]+)(?:,\s*([^)]+))?\)$/)

  if (varOnlyMatch) {
    const resolved = resolveTokenValue(tokens, varOnlyMatch[1], seen)

    return resolved === "-" ? varOnlyMatch[2] || value : resolved
  }

  return value
}

function getTokenAlias(tokens: Record<string, string>, token: string) {
  if (!token.startsWith("--")) {
    return token
  }

  return tokens[token] || "-"
}

type ShadowLayerDetail = {
  raw: string
  kind: string
  x: string
  y: string
  blur: string
  spread: string
  color: string
  colorLabel: string
  swatchColor: string
  opacity: string
}

function parseShadowLayers(value: string): ShadowLayerDetail[] {
  return splitShadowLayers(value).map(parseShadowLayer)
}

function parseShadowLayer(layer: string): ShadowLayerDetail {
  const raw = layer.trim()
  const kind = raw.startsWith("inset ") ? "Inner shadow" : "Drop shadow"
  const value = raw.replace(/^inset\s+/, "")
  const colorMatch = value.match(
    /(rgba?\([^)]+\)|var\([^)]+\)|#[0-9a-fA-F]{3,8}|[a-zA-Z]+)$/
  )
  const metricText =
    colorMatch && typeof colorMatch.index === "number"
      ? value.slice(0, colorMatch.index).trim()
      : value
  const metrics = metricText.split(/\s+/).filter(Boolean)
  const color = colorMatch?.[1] || "currentColor"
  const parsedColor = parseShadowColor(color)

  return {
    raw,
    kind,
    x: metrics[0] || "0px",
    y: metrics[1] || "0px",
    blur: metrics[2] || "0px",
    spread: metrics[3] || "0px",
    color,
    colorLabel: parsedColor.label,
    swatchColor: parsedColor.swatchColor,
    opacity: parsedColor.opacity,
  }
}

function parseShadowColor(color: string) {
  const rgbMatch = color.match(/^rgba?\((.*)\)$/)

  if (!rgbMatch) {
    return { label: color, opacity: "-", swatchColor: color }
  }

  const [channelPart, slashAlpha] = rgbMatch[1].split("/")
  const commaParts = channelPart.split(",").map((part) => part.trim())
  const channels =
    commaParts.length >= 3
      ? commaParts.slice(0, 3)
      : channelPart.trim().split(/\s+/).slice(0, 3)
  const commaAlpha = commaParts.length >= 4 ? commaParts[3] : undefined
  const alphaRaw = (slashAlpha || commaAlpha || "1").trim()
  const alphaValue = alphaRaw.endsWith("%")
    ? Number.parseFloat(alphaRaw)
    : Number.parseFloat(alphaRaw) * 100
  const opacity = Number.isFinite(alphaValue)
    ? `${Number(alphaValue.toFixed(1)).toString()}%`
    : "-"
  const hex = channelsToHex(channels)
  const label = hex || color

  return { label, opacity, swatchColor: label }
}

function channelsToHex(channels: string[]) {
  if (channels.length < 3) {
    return ""
  }

  return `#${channels
    .map((channel) =>
      Math.min(255, Math.max(0, Math.round(Number.parseFloat(channel))))
        .toString(16)
        .padStart(2, "0")
        .toUpperCase()
    )
    .join("")}`
}

function splitShadowLayers(value: string) {
  if (!value || value === "-" || value === "none") {
    return []
  }

  const layers: string[] = []
  let current = ""
  let depth = 0

  for (const character of value) {
    if (character === "(") {
      depth += 1
    } else if (character === ")") {
      depth = Math.max(0, depth - 1)
    }

    if (character === "," && depth === 0) {
      layers.push(current.trim())
      current = ""
    } else {
      current += character
    }
  }

  if (current.trim()) {
    layers.push(current.trim())
  }

  return layers
}

const buttonGroupStates = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "focused", label: "Focused" },
] as const

type ButtonGroupState = (typeof buttonGroupStates)[number]["id"]

function ButtonGroupPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="button-group" className="pb-8">
      <ComponentPageHeader
        title="Button Group"
        description="Focused inspection page for Figma node 390:12616: connected seven-item groups, default and icon-only modes, md/sm/xs sizing, dividers, shadow, and RTL widths."
      />

      <ButtonGroupZoomInspector direction={direction} tokens={tokens} />

      <section id="button-group-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The 12 variants from the component set: default and icon-only rows across md, sm, xs, LTR, and RTL."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {buttonGroupDirections.map((groupDirection) => (
            <div
              key={groupDirection.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">
                    {groupDirection.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {groupDirection.id === "rtl"
                      ? "Arabic label with mirrored icon order"
                      : "English label with leading icon"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  7 connected items
                </p>
              </div>

              <div className="mt-4 grid gap-4">
                {buttonGroupSizes.map((sizeSpec) => (
                  <React.Fragment key={`${groupDirection.id}-${sizeSpec.id}`}>
                    <ButtonGroupMatrixRow
                      direction={groupDirection.id}
                      mode="default"
                      sizeSpec={sizeSpec}
                    />
                    <ButtonGroupMatrixRow
                      direction={groupDirection.id}
                      mode="iconOnly"
                      sizeSpec={sizeSpec}
                    />
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="button-group-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Button Group dimensions, dividers, typography, and the reusable group surface shadow from the Figma component."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <ButtonGroupShadowTable tokens={tokens} />
          <ButtonGroupTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function ButtonGroupZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [size, setSize] = React.useState<ButtonGroupSize>("md")
  const [mode, setMode] = React.useState<ButtonGroupMode>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<ButtonGroupDirection>(direction)
  const [state, setState] = React.useState<ButtonGroupState>("default")
  const [zoom, setZoom] = React.useState(1.5)
  const selectedSize =
    buttonGroupSizes.find((item) => item.id === size) || buttonGroupSizes[0]
  const expectedItemWidth = getButtonGroupItemWidth(
    selectedSize,
    mode,
    previewDirection
  )
  const expectedGroupWidth =
    typeof expectedItemWidth === "number" ? expectedItemWidth * 7 : "auto"
  const stageGroupWidth =
    typeof expectedItemWidth === "number"
      ? expectedItemWidth * 7
      : selectedSize.itemWidth * 7
  const shadowToken =
    state === "focused" ? "--shadow-button-group-focus" : "--shadow-button-group"

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="button-group-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one Button Group at a larger scale, including Figma width, item width, direction, dividers, and shadow token."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Size">
            {buttonGroupSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Mode">
            {buttonGroupModes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={mode === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {buttonGroupDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {buttonGroupStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {size} / {mode} / {previewDirection} / {state}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={previewDirection}
            baseWidth={Math.max(360, stageGroupWidth + 80)}
            baseHeight={96}
          >
            <ButtonGroupPreview
              dataAudit
              direction={previewDirection}
              mode={mode}
              size={size}
              state={state}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Figma node", "390:12616"],
              [
                "Group width",
                typeof expectedGroupWidth === "number"
                  ? `${expectedGroupWidth}px`
                  : "content-sized",
              ],
              [
                "Item width",
                typeof expectedItemWidth === "number"
                  ? `${expectedItemWidth}px`
                  : "auto",
              ],
              ["Height", `${selectedSize.height}px`],
              ["Padding", `${selectedSize.paddingX}px default / ${selectedSize.iconPaddingX}px icon`],
              ["Gap", `${selectedSize.gap}px`],
              ["Radius", tokens["--bh-button-group-radius"] || "-"],
              ["Divider", tokens["--bh-button-group-divider"] || "-"],
              ["Text style", "Body/body-md (base)/medium"],
              ["Font", tokens["--bh-font-family"] || "-"],
              ["Type", `${tokens["--bh-text-button-font-size"] || "-"} / ${tokens["--bh-text-button-line-height"] || "-"}`],
              ["Weight", tokens["--bh-text-button-font-weight"] || "-"],
              ["Shadow token", shadowToken],
              ["Shadow value", tokens[shadowToken] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function ButtonGroupMatrixRow({
  direction,
  mode,
  sizeSpec,
}: {
  direction: ButtonGroupDirection
  mode: ButtonGroupMode
  sizeSpec: ButtonGroupSizeSpec
}) {
  const itemWidth = getButtonGroupItemWidth(sizeSpec, mode, direction)
  const widthSummary =
    typeof itemWidth === "number"
      ? `${itemWidth * 7}px group / ${itemWidth}px item`
      : "content-sized group / auto item"

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">
          {sizeSpec.label} / {mode === "iconOnly" ? "Icon only" : "Default"}
        </p>
        <p className="text-muted-foreground">{widthSummary}</p>
      </div>
      <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
        <ButtonGroupPreview
          dataAudit
          direction={direction}
          mode={mode}
          size={sizeSpec.id}
        />
      </div>
    </div>
  )
}

function ButtonGroupPreview({
  size,
  mode,
  direction,
  state = "default",
  dataAudit = false,
}: {
  size: ButtonGroupSize
  mode: ButtonGroupMode
  direction: ButtonGroupDirection
  state?: ButtonGroupState
  dataAudit?: boolean
}) {
  const label = getButtonGroupLabel(direction)
  const stateAttr = state === "default" ? undefined : state

  return (
    <ButtonGroup
      aria-label={`${direction} ${mode} button group`}
      data-audit-button-group={dataAudit ? true : undefined}
      data-direction={direction}
      dir={direction}
      mode={mode}
      size={size}
    >
      {Array.from({ length: 7 }).map((_, index) => (
        <ButtonGroupItem
          key={`${direction}-${mode}-${size}-${index}`}
          aria-label={mode === "iconOnly" ? `Action ${index + 1}` : undefined}
          data-state={stateAttr}
        >
          <PlusIcon data-icon="inline-start" />
          {mode === "default" ? label : null}
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  )
}

function ButtonGroupTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Button Group Tokens</h3>
      <div className="mt-4 grid gap-2">
        {buttonGroupTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ButtonGroupShadowTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {buttonGroupShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function getButtonGroupLabel(direction: ButtonGroupDirection) {
  return (
    buttonGroupDirections.find((item) => item.id === direction)?.text ||
    "Button"
  )
}

function getButtonGroupItemWidth(
  sizeSpec: ButtonGroupSizeSpec,
  mode: ButtonGroupMode,
  direction: ButtonGroupDirection
) {
  if (mode === "iconOnly") {
    return sizeSpec.iconItemWidth
  }

  return direction === "rtl" ? sizeSpec.rtlItemWidth : sizeSpec.itemWidth
}

function MenuPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="menu" className="pb-8">
      <ComponentPageHeader
        title="Menu"
        description="Focused inspection page for Figma nodes 393:90076 and 174:15047: menu surface, item states, slot composition, progress, divider, button, label, caption, and RTL."
      />

      <MenuZoomInspector direction={direction} tokens={tokens} />

      <section id="menu-surface" className="border-b border-border py-8">
        <SectionHeader
          title="Menu Surface"
          description="The compact 228px menu surface from the linked Figma frame, shown in LTR and RTL."
        />
        <div className="mt-5 flex flex-wrap items-start gap-8 rounded-md border border-border bg-card p-4">
          <MenuCompactPreview direction="ltr" />
          <MenuCompactPreview direction="rtl" />
        </div>
      </section>

      <section id="menu-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="Menu item kinds across their supported states and both document directions."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {menuDirections.map((item) => (
            <div
              key={item.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.id === "rtl"
                      ? "Arabic labels with mirrored logical slots"
                      : "English labels with leading and trailing slots"}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-4">
                {menuItemKinds.map((kind) => (
                  <MenuMatrixRow
                    key={`${item.id}-${kind.id}`}
                    direction={item.id}
                    kind={kind.id}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="menu-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Menu dimensions, typography, colors, spacing, and the Figma surface shadow all resolve through design-system tokens."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <MenuShadowTable tokens={tokens} />
          <MenuTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function MenuZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [kind, setKind] = React.useState<MenuItemKind>("default")
  const [state, setState] = React.useState<MenuItemState>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<MenuDirection>(direction)
  const [zoom, setZoom] = React.useState(1.6)
  const selectedKind =
    menuItemKinds.find((item) => item.id === kind) || menuItemKinds[0]
  const availableStates = menuItemStates.filter((item) =>
    supportsMenuItemState(kind, item.id)
  )

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  React.useEffect(() => {
    if (!supportsMenuItemState(kind, state)) {
      setState("default")
    }
  }, [kind, state])

  return (
    <section id="menu-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one menu item kind at a larger scale, including state, direction, slot order, width, height, and shadow token."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Kind">
            {menuItemKinds.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={kind === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setKind(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {availableStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {menuDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {kind} / {state} / {previewDirection}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={previewDirection}
            baseWidth={Math.max(360, selectedKind.width + 96)}
            baseHeight={150}
          >
            <MenuPreview
              dataAudit
              direction={previewDirection}
              kind={kind}
              state={state}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Figma nodes", "393:90076 / 174:15047"],
              ["Item width", `${selectedKind.width}px`],
              ["Item height", `${selectedKind.height}px`],
              ["Surface radius", tokens["--bh-menu-radius"] || "-"],
              ["Content radius", tokens["--bh-menu-item-radius"] || "-"],
              ["Gap", tokens["--bh-menu-item-gap"] || "-"],
              ["Text style", "Body/body-md regular + body-2xs regular"],
              ["Shadow token", "--shadow-menu"],
              ["Shadow value", tokens["--shadow-menu"] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function MenuCompactPreview({ direction }: { direction: MenuDirection }) {
  const text =
    direction === "rtl"
      ? "\u0639\u0646\u0635\u0631 \u0646\u0635\u064a"
      : "Text item"

  return (
    <div dir={direction}>
      <Menu aria-label={`${direction} compact menu`}>
        {Array.from({ length: 11 }).map((_, index) => (
          <MenuItem key={`${direction}-compact-${index}`}>
            <MenuItemIcon>
              <PlusIcon />
            </MenuItemIcon>
            {text}
            <MenuItemIcon position="trailing">
              <ChevronRightIcon data-rtl-flip="true" />
            </MenuItemIcon>
          </MenuItem>
        ))}
      </Menu>
    </div>
  )
}

function MenuMatrixRow({
  direction,
  kind,
}: {
  direction: MenuDirection
  kind: MenuItemKind
}) {
  const kindSpec = menuItemKinds.find((item) => item.id === kind)
  const states = menuItemStates.filter((item) =>
    supportsMenuItemState(kind, item.id)
  )

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">{kindSpec?.label || kind}</p>
        <p className="text-muted-foreground">
          {kindSpec?.width}px / {kindSpec?.height}px
        </p>
      </div>
      <div className="grid min-w-0 gap-2 overflow-x-auto rounded-md bg-background p-3">
        {states.map((state) => (
          <MenuPreview
            key={`${direction}-${kind}-${state.id}`}
            dataAudit
            direction={direction}
            kind={kind}
            state={state.id}
          />
        ))}
      </div>
    </div>
  )
}

function MenuPreview({
  dataAudit = false,
  direction,
  kind,
  state = "default",
}: {
  dataAudit?: boolean
  direction: MenuDirection
  kind: MenuItemKind
  state?: MenuItemState
}) {
  const text = getMenuText(direction)
  const support = getMenuSupportText(direction)
  const action = getMenuActionText(direction)
  const isDisabled = state === "disabled"
  const auditProps = dataAudit
    ? {
        "data-audit-menu-item": true,
      }
    : {}

  if (kind === "label") {
    return (
      <div dir={direction}>
        <Menu aria-label={`${direction} label menu`} width="action">
          <MenuLabel
            {...auditProps}
            data-kind="label"
            data-state="default"
            caption="Caption"
            label="Label"
          />
        </Menu>
      </div>
    )
  }

  if (kind === "caption") {
    return (
      <div dir={direction}>
        <Menu aria-label={`${direction} caption menu`} width="action">
          <MenuCaption
            {...auditProps}
            data-kind="caption"
            data-state="default"
          >
            Lorem ipsum dolor sit amet
          </MenuCaption>
        </Menu>
      </div>
    )
  }

  if (kind === "divider") {
    return (
      <div dir={direction}>
        <Menu aria-label={`${direction} divider menu`}>
          <MenuSeparator
            {...auditProps}
            data-kind="divider"
            data-state="default"
          />
        </Menu>
      </div>
    )
  }

  return (
    <div dir={direction}>
      <Menu aria-label={`${direction} ${kind} menu`} width={getMenuWidth(kind)}>
        <MenuItem
          {...auditProps}
          disabled={isDisabled}
          kind={getMenuComponentKind(kind)}
          state={state}
        >
          {kind === "progress" ? (
            <MenuProgress
              label={direction === "rtl" ? "\u0639\u0646\u0648\u0627\u0646" : "Label"}
              optional={
                direction === "rtl"
                  ? "\u0028\u0627\u062e\u062a\u064a\u0627\u0631\u064a\u0029"
                  : "(Optional)"
              }
            />
          ) : kind === "button" ? (
            action
          ) : (
            <>
              <MenuItemIcon>
                <PlusIcon />
              </MenuItemIcon>
              {kind === "multiline" ? (
                <MenuItemAvatar size="lg">AG</MenuItemAvatar>
              ) : (
                <MenuItemAvatar>AG</MenuItemAvatar>
              )}
              <MenuItemText>
                <MenuItemTitle>{text}</MenuItemTitle>
                {kind !== "default" ? (
                  <MenuItemDescription>{support}</MenuItemDescription>
                ) : null}
              </MenuItemText>
              {kind === "action" ? (
                <MenuItemAction>{action}</MenuItemAction>
              ) : (
                <>
                  <MenuItemSwitch active={state === "hover"} />
                  <MenuItemBadge>Badge</MenuItemBadge>
                  <MenuItemMeta>
                    {direction === "rtl"
                      ? "\u0627\u0644\u0646\u0635 \u0627\u0644\u0623\u064a\u0645\u0646"
                      : "Text Right"}
                  </MenuItemMeta>
                  <MenuItemIcon position="trailing">
                    <ChevronRightIcon data-rtl-flip="true" />
                  </MenuItemIcon>
                </>
              )}
            </>
          )}
        </MenuItem>
      </Menu>
    </div>
  )
}

function MenuTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Menu Tokens</h3>
      <TokenReadout
        rows={menuTokenNames.map((token) => [token, tokens[token] || "-"])}
      />
    </div>
  )
}

function MenuShadowTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {menuShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function supportsMenuItemState(kind: MenuItemKind, state: MenuItemState) {
  if (state === "default") {
    return true
  }

  return kind === "default" || kind === "multiline" || kind === "action"
}

function getMenuWidth(kind: MenuItemKind): "menu" | "default" | "multiline" | "action" {
  if (kind === "default") return "default"
  if (kind === "multiline") return "multiline"
  if (kind === "action" || kind === "label" || kind === "caption") return "action"
  return "menu"
}

function getMenuComponentKind(
  kind: MenuItemKind
): "default" | "multiline" | "action" | "progress" | "button" {
  if (kind === "multiline") return "multiline"
  if (kind === "action") return "action"
  if (kind === "progress") return "progress"
  if (kind === "button") return "button"
  return "default"
}

function getMenuText(direction: MenuDirection) {
  return (
    menuDirections.find((item) => item.id === direction)?.text || "Text item"
  )
}

function getMenuSupportText(direction: MenuDirection) {
  return (
    menuDirections.find((item) => item.id === direction)?.support ||
    "Supporting text"
  )
}

function getMenuActionText(direction: MenuDirection) {
  return (
    menuDirections.find((item) => item.id === direction)?.action || "Button"
  )
}

function CheckboxTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Checkbox Tokens</h3>
      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {checkboxTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const dividerDirections: {
  id: DividerVariantSpec["direction"]
  label: string
}[] = [
  { id: "horizontal", label: "Horizontal" },
  { id: "vertical", label: "Vertical" },
]

const dividerTypes: {
  id: DividerVariantSpec["type"]
  label: string
}[] = [
  { id: "solid", label: "Solid" },
  { id: "dotted", label: "Dotted" },
]

function DividerPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="divider" className="pb-8">
      <ComponentPageHeader
        title="Divider"
        description="Focused inspection page for Figma node 165:3111: horizontal and vertical dividers, solid and dotted types, 1px stroke, 2px dash rhythm, and Color mode divider tokens."
      />

      <DividerZoomInspector tokens={tokens} />

      <section id="divider-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The four variants from the component set: horizontal solid, horizontal dotted, vertical dotted, and vertical solid."
        />

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dividerVariants.map((variant) => (
            <DividerVariantPreview key={variant.id} variant={variant} />
          ))}
        </div>
      </section>

      <section id="divider-tokens" className="pt-8">
        <SectionHeader
          title="Tokens"
          description="Divider color and geometry resolve through existing Color mode and Numbers tokens."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Figma Contract</h3>
            <TokenReadout
              rows={[
                ["Node", "165:3111"],
                ["Color", "Color mode / border/subtle"],
                ["CSS token", "--bh-border-subtle"],
                ["Alias token", "--bh-bg-divider"],
                ["Light", "rgb(55 83 122 / 0.13)"],
                ["Dark", "rgb(195 216 247 / 0.11)"],
                ["Stroke", tokens["--bh-space-xxxs-1"] || "-"],
                ["Dash / gap", `${tokens["--bh-space-xxs-2"] || "-"} / ${tokens["--bh-space-xxs-2"] || "-"}`],
                ["Length", tokens["--bh-space-15xl-224"] || "-"],
              ]}
            />
          </div>
          <DividerTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function DividerZoomInspector({ tokens }: { tokens: Record<string, string> }) {
  const [previewDirection, setPreviewDirection] =
    React.useState<DividerVariantSpec["direction"]>("horizontal")
  const [previewType, setPreviewType] =
    React.useState<DividerVariantSpec["type"]>("solid")
  const [zoom, setZoom] = React.useState(3)
  const isVertical = previewDirection === "vertical"

  return (
    <section id="divider-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one Divider variant at a larger scale, including its direction, type, color token, and Figma dash rhythm."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Direction">
            {dividerDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Type">
            {dividerTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewType === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={5} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {previewDirection} / {previewType}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            baseWidth={isVertical ? 80 : 288}
            baseHeight={isVertical ? 248 : 64}
          >
            <div
              className={
                isVertical
                  ? "flex h-[var(--bh-space-15xl-224)] items-start"
                  : "flex items-start"
              }
            >
              <Divider
                direction={previewDirection}
                type={previewType}
              />
            </div>
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Color token", "--bh-border-subtle"],
              ["Color value", tokens["--bh-border-subtle"] || "-"],
              ["Stroke", tokens["--bh-space-xxxs-1"] || "-"],
              ["Dash / gap", `${tokens["--bh-space-xxs-2"] || "-"} / ${tokens["--bh-space-xxs-2"] || "-"}`],
              ["Length", tokens["--bh-space-15xl-224"] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function DividerVariantPreview({
  variant,
}: {
  variant: DividerVariantSpec
}) {
  const isVertical = variant.direction === "vertical"

  return (
    <div className="rounded-md border border-border bg-card p-4">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{variant.label}</h3>
          <p className="text-xs text-muted-foreground">
            {variant.direction} / {variant.type}
          </p>
        </div>
      </div>
      <div
        className={
          isVertical
            ? "mt-4 flex h-[var(--bh-space-15xl-224)] items-start"
            : "mt-4 flex items-start"
        }
      >
        <Divider
          data-audit-divider
          direction={variant.direction}
          type={variant.type}
        />
      </div>
    </div>
  )
}

function DividerTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Divider Tokens</h3>
      <div className="mt-4 grid gap-2">
        {dividerTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[10rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SelectPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="select" className="pb-8">
      <ComponentPageHeader
        title="Select"
        description="Focused inspection page for Figma nodes 473:77743 and 188:19634: select trigger styles, lg/md sizes, focused/error/filled/disabled states, menu surface, check and checkbox selection, item media types, and RTL layout."
      />

      <SelectZoomInspector direction={direction} tokens={tokens} />

      <section id="select-trigger-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Trigger Matrix"
          description="Default and soft trigger styles across lg/md sizes and the supported visual states."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {selectVariants.map((variant) => (
            <div
              key={variant.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <h3 className="text-sm font-semibold">{variant.label}</h3>
              <div className="mt-4 grid gap-4">
                {selectSizes.map((size) => (
                  <div key={`${variant.id}-${size.id}`} className="grid gap-3">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <p className="font-medium">{size.label}</p>
                      <p className="text-muted-foreground">
                        {size.fieldHeight}px field / {size.triggerPaddingY}px vertical padding
                      </p>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {selectStates.map((state) => (
                        <SelectPreview
                          key={`${variant.id}-${size.id}-${state.id}`}
                          direction="ltr"
                          itemType="avatar"
                          selectionType="default"
                          size={size.id}
                          state={state.id}
                          variant={variant.id}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="select-item-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Menu Item Use Cases"
          description="Every supported row type from the Figma menu-item matrix, shown with default check selection and checkbox selection in both directions."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {selectDirections.map((itemDirection) => (
            <div
              key={itemDirection.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
              dir={itemDirection.id}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{itemDirection.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {itemDirection.id === "rtl"
                      ? "Selected check moves to inline-start"
                      : "Selected check sits at inline-end"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">400px Figma rows</p>
              </div>

              <div className="mt-4 grid gap-4">
                {selectSelectionTypes.map((selectionType) => (
                  <div key={`${itemDirection.id}-${selectionType.id}`} className="grid gap-2">
                    <p className="text-xs font-medium">{selectionType.label}</p>
                    <SelectMenu className="w-full">
                      {selectItemTypes.map((itemType, index) => (
                        <SelectMenuItem
                          key={`${itemDirection.id}-${selectionType.id}-${itemType.id}`}
                          addonText={itemDirection.itemAddon}
                          dir={itemDirection.id}
                          itemType={itemType.id}
                          label={getSelectItemLabel(itemType.id, itemDirection)}
                          selected={index === 3}
                          selectionType={selectionType.id}
                          state={index === 1 ? "hover" : index === 6 ? "disabled" : "default"}
                        />
                      ))}
                    </SelectMenu>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="select-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Select dimensions, typography, menu surface, media slots, checkbox indicators, and Figma elevation aliases."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <SelectShadowTable tokens={tokens} />
          <SelectTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function SelectZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [size, setSize] = React.useState<SelectSize>("lg")
  const [variant, setVariant] = React.useState<SelectVariant>("default")
  const [state, setState] = React.useState<SelectState>("focused")
  const [previewDirection, setPreviewDirection] =
    React.useState<SelectDirection>(direction)
  const [itemType, setItemType] = React.useState<SelectItemType>("avatar")
  const [selectionType, setSelectionType] =
    React.useState<SelectSelectionType>("default")
  const [itemState, setItemState] = React.useState<SelectItemState>("default")
  const [zoom, setZoom] = React.useState(1.5)
  const sizeSpec = selectSizes.find((item) => item.id === size) || selectSizes[0]
  const shadowToken = getSelectShadowToken(state, variant)

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="select-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one select field at a larger scale, including trigger state, menu row type, selection style, direction, and the exact token readout."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Style">
            {selectVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Size">
            {selectSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Trigger State">
            {selectStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {selectDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Item Type">
            {selectItemTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={itemType === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setItemType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Selection">
            {selectSelectionTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={selectionType === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectionType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Item State">
            {selectItemStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={itemState === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setItemState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {variant} / {size} / {state} / {previewDirection}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={previewDirection}
            baseWidth={420}
            baseHeight={state === "focused" ? 410 : 140}
          >
            <SelectPreview
              direction={previewDirection}
              itemState={itemState}
              itemType={itemType}
              selectionType={selectionType}
              size={size}
              state={state}
              variant={variant}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Figma nodes", "473:77743 / 188:19634"],
              ["Width", tokens["--bh-select-width"] || "-"],
              ["Field height", `${sizeSpec.fieldHeight}px`],
              ["Trigger padding", `${tokens["--bh-select-trigger-padding-x"] || "-"} / ${sizeSpec.triggerPaddingY}px`],
              ["Radius", tokens["--bh-select-trigger-radius"] || "-"],
              ["Item height", tokens["--bh-select-item-min-height"] || "-"],
              ["Item gap", tokens["--bh-select-item-gap"] || "-"],
              ["Payment media", `${tokens["--bh-select-payment-width"] || "-"} / ${tokens["--bh-select-payment-height"] || "-"}`],
              ["Text style", "Body/body-md (base)/regular"],
              ["Addon style", "Body/body-2xs/regular"],
              ["Shadow token", shadowToken],
              ["Shadow value", shadowToken === "none" ? "none" : tokens[shadowToken] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function SelectPreview({
  direction,
  itemState = "default",
  itemType,
  selectionType,
  size,
  state,
  variant,
}: {
  direction: SelectDirection
  itemState?: SelectItemState
  itemType: SelectItemType
  selectionType: SelectSelectionType
  size: SelectSize
  state: SelectState
  variant: SelectVariant
}) {
  const directionConfig = getSelectDirectionConfig(direction)
  const isFilled = state === "filled" || state === "focused"

  return (
    <Select
      data-variant={variant}
      dir={direction}
      errorMessage="Error message"
      helperText="This is a hint text"
      label={direction === "rtl" ? "\u0645\u0644\u0635\u0642" : "Label"}
      open={state === "focused"}
      placeholder={directionConfig.placeholder}
      rtl={direction === "rtl"}
      rtlErrorMessage="\u0631\u0633\u0627\u0644\u0629 \u062e\u0637\u0623"
      rtlHelperText="\u0647\u0630\u0647 \u0646\u0635 \u062a\u0644\u0645\u064a\u062d."
      rtlLabel="\u0645\u0644\u0635\u0642"
      rtlPlaceholder={directionConfig.placeholder}
      rtlValue={directionConfig.value}
      size={size}
      state={state}
      triggerProps={{
        disabled: state === "disabled",
      }}
      value={isFilled ? directionConfig.value : undefined}
      variant={variant}
    >
      {selectItemTypes.slice(0, 6).map((type, index) => (
        <SelectMenuItem
          key={`${direction}-${type.id}-${index}`}
          addonText={directionConfig.itemAddon}
          dir={direction}
          itemType={index === 0 ? itemType : type.id}
          label={getSelectItemLabel(index === 0 ? itemType : type.id, directionConfig)}
          selected={index === 3}
          selectionType={selectionType}
          state={index === 0 ? itemState : "default"}
        />
      ))}
    </Select>
  )
}

function SelectTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Select Tokens</h3>
      <div className="mt-4 grid gap-2">
        {selectTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SelectShadowTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {selectShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function getSelectDirectionConfig(direction: SelectDirection) {
  return (
    selectDirections.find((item) => item.id === direction) ||
    selectDirections[0]
  )
}

function getSelectItemLabel(
  itemType: SelectItemType,
  directionConfig: (typeof selectDirections)[number]
) {
  if (directionConfig.id === "rtl") {
    const labels: Record<SelectItemType, string> = {
      default: "\u062d\u062f\u062f",
      icon: "\u0625\u0636\u0627\u0641\u0629",
      avatar: "\u0645\u0633\u062a\u062e\u062f\u0645",
      flag: "\u0639\u0644\u0645",
      company: "\u0634\u0631\u0643\u0629",
      payment: "\u062f\u0641\u0639",
      dot: "\u062d\u0627\u0644\u0629",
    }

    return labels[itemType]
  }

  const labels: Record<SelectItemType, string> = {
    default: directionConfig.itemLabel,
    icon: "Add item",
    avatar: "Select user",
    flag: "Country",
    company: "Company",
    payment: "Payment method",
    dot: "Status",
  }

  return labels[itemType]
}

function getSelectShadowToken(state: SelectState, variant: SelectVariant) {
  if (state === "disabled" || variant === "soft") return "none"
  if (state === "focused") return "--shadow-select-focus-ring"

  return "--shadow-select-trigger"
}

function InputPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="input" className="pb-8">
      <ComponentPageHeader
        title="Input"
        description="Focused inspection page for Figma node 465:7062: 480 variants across type, default/soft style, lg/md size, default/focus/filled/error/disabled state, and LTR/RTL direction."
      />

      <InputZoomInspector direction={direction} tokens={tokens} />

      <section id="input-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The 12 Figma input types rendered in LTR and RTL, using filled examples where the slot needs visible content."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {inputDirections.map((item) => (
            <InputMatrixCard key={item.id} direction={item.id} />
          ))}
        </div>
      </section>

      <section id="input-states" className="border-b border-border py-8">
        <SectionHeader
          title="States And Styles"
          description="Default input type across all Figma states, both surface styles, and both sizes."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {inputVariants.map((variant) => (
            <div key={variant.id} className="rounded-md border border-border bg-card p-4">
              <h3 className="text-sm font-semibold">{variant.label}</h3>
              <div className="mt-4 grid gap-4">
                {inputSizes.map((size) => (
                  <div key={`${variant.id}-${size.id}`} className="grid gap-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      {size.label}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {inputStates.map((state) => (
                        <Input
                          key={`${variant.id}-${size.id}-${state.id}`}
                          size={size.id}
                          state={state.id}
                          variant={variant.id}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="input-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Input dimensions, typography, colors, borders, add-on geometry, tag chips, focus ring, and component shadow resolve through existing Banhaten tokens."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <InputShadowTable tokens={tokens} />
          <InputTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function InputZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [size, setSize] = React.useState<InputSize>("lg")
  const [kind, setKind] = React.useState<InputKind>("default")
  const [variant, setVariant] = React.useState<InputVariant>("default")
  const [state, setState] = React.useState<InputState>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<InputDirection>(direction)
  const [zoom, setZoom] = React.useState(1.7)
  const selectedSize =
    inputSizes.find((item) => item.id === size) || inputSizes[0]
  const previewState = getInputPreviewState(kind, state)
  const baseHeight =
    kind === "inline-tags" && previewState !== "default"
      ? selectedSize.rootHeight + 34
      : selectedSize.rootHeight + 4

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="input-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one Input variant at a larger scale, including the Figma type, state, size, style, direction, and exact token values."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Type">
            {inputKinds.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={kind === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setKind(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Style">
            {inputVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Size">
            {inputSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {inputStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {inputDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={2.5} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {kind} / {previewState} / {variant} / {size} / {previewDirection}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={previewDirection}
            baseWidth={380}
            baseHeight={baseHeight + 36}
          >
            <Input
              dir={previewDirection}
              kind={kind}
              rtl={previewDirection === "rtl"}
              size={size}
              state={previewState}
              variant={variant}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Figma node", "465:7062"],
              ["Width", tokens["--bh-input-width"] || "-"],
              [
                "Field height",
                size === "lg"
                  ? tokens["--bh-input-lg-height"] || "-"
                  : tokens["--bh-input-md-height"] || "-",
              ],
              ["Root height", `${selectedSize.rootHeight}px`],
              ["Radius", tokens["--bh-input-radius"] || "-"],
              ["Text style", "Body/body-md (base)/regular"],
              ["Border", tokens["--bh-border-input"] || "-"],
              ["Focus", tokens["--bh-border-focus"] || "-"],
              ["Shadow", tokens["--shadow-input"] || "-"],
              ["Focus shadow", tokens["--shadow-input-focus-ring"] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function InputMatrixCard({ direction }: { direction: InputDirection }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{direction.toUpperCase()}</h3>
          <p className="text-xs text-muted-foreground">
            All Figma input types in default style and lg size.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        {inputKinds.map((kind) => (
          <div key={`${direction}-${kind.id}`} className="grid gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              {kind.label}
            </p>
            <Input
              dir={direction}
              kind={kind.id}
              rtl={direction === "rtl"}
              state={getInputPreviewState(kind.id, "default")}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function InputShadowTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Computed Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {inputShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function InputTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Input Tokens</h3>
      <div className="mt-4 grid gap-2">
        {inputTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function getInputPreviewState(kind: InputKind, state: InputState) {
  if (
    state === "default" &&
    ["tags", "inline-tags", "quantity", "quantity-2"].includes(kind)
  ) {
    return "filled"
  }

  return state
}

function TextareaPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="textarea" className="pb-8">
      <ComponentPageHeader
        title="Textarea"
        description="Focused inspection page for Figma node 204:38558: default and tags modes, label and helper text, placeholder, filled, focused, disabled, error, and RTL states."
      />

      <TextareaZoomInspector direction={direction} tokens={tokens} />

      <section id="textarea-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The 24 variants from the component set: default and tags modes across LTR and RTL, including error states where Figma defines them."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {textareaDirections.map((item) => (
            <TextareaMatrixCard key={item.id} direction={item.id} />
          ))}
        </div>
      </section>

      <section id="textarea-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Textarea dimensions, typography, borders, colors, icons, tags, and the Figma Shadow/component/default effect."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <TextareaShadowTable tokens={tokens} />
          <TextareaTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function TextareaZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [mode, setMode] = React.useState<TextareaMode>("default")
  const [state, setState] = React.useState<TextareaState>("placeholder")
  const [previewDirection, setPreviewDirection] =
    React.useState<TextareaDirection>(direction)
  const [hasError, setHasError] = React.useState(false)
  const [zoom, setZoom] = React.useState(1.75)
  const effectiveError = hasError && supportsTextareaError(state)
  const shadowToken =
    state === "focused" || state === "disabled" ? "none" : "--shadow-textarea"

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="textarea-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one Textarea variant at a larger scale, including mode, state, direction, error styling, typography, and surface shadow."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Mode">
            {textareaModes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={mode === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {textareaStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {textareaDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Error">
            <Button
              type="button"
              variant={!hasError ? "default" : "outline"}
              size="sm"
              onClick={() => setHasError(false)}
            >
              Off
            </Button>
            <Button
              type="button"
              variant={hasError ? "default" : "outline"}
              size="sm"
              disabled={!supportsTextareaError(state)}
              onClick={() => setHasError(true)}
            >
              On
            </Button>
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {mode} / {state} / {previewDirection}
              {effectiveError ? " / error" : ""}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={previewDirection}
            baseWidth={440}
            baseHeight={230}
          >
            <Textarea
              hasError={effectiveError}
              rtl={previewDirection === "rtl"}
              state={state}
              type={mode}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Figma node", "204:38558"],
              ["Width", tokens["--bh-textarea-width"] || "-"],
              ["Surface min height", tokens["--bh-textarea-min-height"] || "-"],
              ["Padding", tokens["--bh-textarea-padding"] || "-"],
              ["Gap", tokens["--bh-textarea-gap"] || "-"],
              ["Radius", tokens["--bh-textarea-radius"] || "-"],
              ["Body text", "Body/body-md (base)/regular"],
              ["Helper text", "Body/body-xs/regular"],
              ["Label text", "Body/body-sm/medium"],
              ["Shadow token", shadowToken],
              ["Shadow value", shadowToken === "none" ? "none" : tokens[shadowToken] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function TextareaMatrixCard({
  direction,
}: {
  direction: TextareaDirection
}) {
  return (
    <div className="min-w-0 rounded-md border border-border bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">
            {direction === "rtl" ? "RTL" : "LTR"}
          </h3>
          <p className="text-xs text-muted-foreground">
            8 base states and 4 error states
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-5">
        <TextareaMatrixSection direction={direction} hasError={false} />
        <TextareaMatrixSection direction={direction} hasError />
      </div>
    </div>
  )
}

function TextareaMatrixSection({
  direction,
  hasError,
}: {
  direction: TextareaDirection
  hasError: boolean
}) {
  const states = hasError
    ? textareaStates.filter((item) => item.supportsError)
    : textareaStates

  return (
    <div className="grid gap-3">
      <p className="text-xs font-medium text-muted-foreground">
        {hasError ? "Error" : "Base"}
      </p>
      <div className="grid gap-4">
        {textareaModes.map((mode) => (
          <div key={`${direction}-${mode.id}-${hasError}`} className="grid gap-3">
            <p className="text-xs font-medium">{mode.label}</p>
            <div className="grid gap-4">
              {states.map((state) => (
                <TextareaMatrixPreview
                  key={`${direction}-${mode.id}-${state.id}-${hasError}`}
                  direction={direction}
                  hasError={hasError}
                  mode={mode.id}
                  state={state.id}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TextareaMatrixPreview({
  direction,
  hasError,
  mode,
  state,
}: {
  direction: TextareaDirection
  hasError: boolean
  mode: TextareaMode
  state: TextareaState
}) {
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">
          {mode} / {state}
        </p>
        <p className="text-muted-foreground">
          {direction}
          {hasError ? " / error" : ""}
        </p>
      </div>
      <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
        <Textarea
          hasError={hasError}
          rtl={direction === "rtl"}
          state={state}
          type={mode}
        />
      </div>
    </div>
  )
}

function TextareaTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Textarea Tokens</h3>
      <div className="mt-4 grid gap-2">
        {textareaTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TextareaShadowTable({
  tokens,
}: {
  tokens: Record<string, string>
}) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {textareaShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function supportsTextareaError(state: TextareaState) {
  return state === "placeholder" || state === "filled"
}

const paginationDirections: { id: Direction; label: string }[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

function PaginationPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="pagination" className="pb-8">
      <ComponentPageHeader
        title="Pagination"
        description="Focused inspection page for Figma node 407:69033: numeric, simple, and summary pagination with soft and ghost styles, exact 32px controls, captions, shadows, and RTL labels."
      />

      <PaginationZoomInspector direction={direction} tokens={tokens} />

      <section id="pagination-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The component set combinations from the Figma node: three pagination types, two styles, and both document directions."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {paginationDirections.map((paginationDirection) => (
            <div
              key={paginationDirection.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">
                    {paginationDirection.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {paginationDirection.id === "rtl"
                      ? "Arabic labels and mirrored directional arrows"
                      : "English labels and Figma default ordering"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  3 types / 2 styles
                </p>
              </div>

              <div className="mt-4 grid gap-4">
                {paginationTypes.map((typeSpec) => (
                  <div
                    key={`${paginationDirection.id}-${typeSpec.id}`}
                    className="grid gap-3"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <p className="font-medium">
                        {typeSpec.label} / {typeSpec.width}px
                      </p>
                    </div>
                    {paginationVariants.map((variantSpec) => (
                      <PaginationMatrixRow
                        key={`${paginationDirection.id}-${typeSpec.id}-${variantSpec.id}`}
                        direction={paginationDirection.id}
                        typeSpec={typeSpec}
                        variantSpec={variantSpec}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="pagination-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Pagination dimensions, typography, color roles, spacing, and effects are all sourced from the Banhaten token layer."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <PaginationShadowTable tokens={tokens} />
          <PaginationTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function PaginationZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [type, setType] = React.useState<PaginationTypeSpec["id"]>("numeric")
  const [variant, setVariant] =
    React.useState<PaginationVariantSpec["id"]>("soft")
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [page, setPage] = React.useState(2)
  const [showCaption, setShowCaption] = React.useState(true)
  const [zoom, setZoom] = React.useState(1.4)
  const selectedType =
    paginationTypes.find((item) => item.id === type) || paginationTypes[0]
  const selectedVariant =
    paginationVariants.find((item) => item.id === variant) || paginationVariants[0]

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="pagination-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one pagination variant at a larger scale, including type, style, direction, active page, caption visibility, dimensions, and shadow tokens."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Type">
            {paginationTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={type === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Style">
            {paginationVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {paginationDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Caption">
            <Button
              type="button"
              variant={showCaption ? "default" : "outline"}
              size="sm"
              onClick={() => setShowCaption(true)}
            >
              Show
            </Button>
            <Button
              type="button"
              variant={!showCaption ? "default" : "outline"}
              size="sm"
              onClick={() => setShowCaption(false)}
            >
              Hide
            </Button>
          </ControlGroup>

          <ControlGroup label="Page">
            {[1, 2, 3, 4].map((item) => (
              <Button
                key={item}
                type="button"
                variant={page === item ? "default" : "outline"}
                size="sm"
                onClick={() => setPage(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {selectedType.label} / {selectedVariant.label} / {previewDirection}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={previewDirection}
            baseWidth={Math.max(660, selectedType.width + 96)}
            baseHeight={120}
          >
            <Pagination
              data-audit-pagination
              dir={previewDirection}
              page={page}
              showCaption={showCaption}
              type={type}
              variant={variant}
              onPageChange={setPage}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Figma node", "407:69033"],
              ["Width", `${selectedType.width}px`],
              ["Control size", tokens["--bh-pagination-item-size"] || "-"],
              ["Icon size", tokens["--bh-pagination-icon-size"] || "-"],
              ["Radius", tokens["--bh-pagination-radius"] || "-"],
              ["Caption width", tokens["--bh-pagination-caption-width"] || "-"],
              ["Text style", "Body/body-md (base)"],
              ["Font", tokens["--bh-font-family"] || "-"],
              [
                "Type",
                `${tokens["--bh-pagination-font-size"] || "-"} / ${tokens["--bh-pagination-line-height"] || "-"}`,
              ],
              ["Label weight", tokens["--bh-pagination-label-font-weight"] || "-"],
              [
                "Caption weight",
                tokens["--bh-pagination-caption-font-weight"] || "-",
              ],
              ["Control shadow", tokens["--shadow-pagination-control"] || "-"],
              ["Active shadow", tokens["--shadow-pagination-active"] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function PaginationMatrixRow({
  direction,
  typeSpec,
  variantSpec,
}: {
  direction: Direction
  typeSpec: PaginationTypeSpec
  variantSpec: PaginationVariantSpec
}) {
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">{variantSpec.label}</p>
        <p className="text-muted-foreground">{typeSpec.id}</p>
      </div>
      <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
        <Pagination
          data-audit-pagination
          dir={direction}
          type={typeSpec.id}
          variant={variantSpec.id}
        />
      </div>
    </div>
  )
}

function PaginationTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Pagination Tokens</h3>
      <div className="mt-4 grid gap-2">
        {paginationTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const paginationShadowSpecs = [
  {
    token: "--shadow-pagination-control",
    layers: 1,
    usage: "Soft pagination buttons use the Figma transparent top inset.",
  },
  {
    token: "--shadow-pagination-active",
    layers: 3,
    usage:
      "Active numeric page uses the brand button shadow from the Figma color-button effect.",
  },
  {
    token: "--shadow-pagination-focus",
    layers: 1,
    usage: "Keyboard focus ring reuses the Banhaten brand focus token.",
  },
]

function PaginationShadowTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginationShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SocialButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="social-button" className="pb-8">
      <ComponentPageHeader
        title="Social Button"
        description="Focused inspection page for Figma node 165:12883: platform colors, 36px rhythm, 8px radius, social button shadow, focus ring, icon-only mode, and RTL labels."
      />

      <SocialButtonZoomInspector direction={direction} tokens={tokens} />

      <section id="social-button-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="Default state rows for every platform with solid, outlined, outlined icon-only, and solid icon-only variants."
        />

        <div className="mt-5 overflow-x-auto rounded-md border border-border bg-card">
          <div className="min-w-[920px] p-4">
            <div className="grid grid-cols-[9rem_repeat(4,minmax(9rem,1fr))] gap-3 text-sm">
              <SocialMatrixHeader label="Platform" />
              <SocialMatrixHeader label="Solid" />
              <SocialMatrixHeader label="Outlined" />
              <SocialMatrixHeader label="Icon outline" />
              <SocialMatrixHeader label="Icon solid" />

              {socialButtonPlatforms.map((platform) => (
                <React.Fragment key={platform.id}>
                  <div className="flex min-h-12 flex-col justify-center rounded-md bg-background px-3 py-2">
                    <p className="font-medium">{platform.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {platform.width.ltr}px / {platform.width.rtl}px RTL
                    </p>
                  </div>
                  <SocialButtonCell>
                    <SocialButtonStatePreview
                      platform={platform}
                      variant="solid"
                      state="default"
                    />
                  </SocialButtonCell>
                  <SocialButtonCell>
                    <SocialButtonStatePreview
                      platform={platform}
                      variant="outline"
                      state="default"
                    />
                  </SocialButtonCell>
                  <SocialButtonCell>
                    <SocialButtonStatePreview
                      platform={platform}
                      variant="outline"
                      size="icon"
                      state="default"
                    />
                  </SocialButtonCell>
                  <SocialButtonCell>
                    <SocialButtonStatePreview
                      platform={platform}
                      variant="solid"
                      size="icon"
                      state="default"
                    />
                  </SocialButtonCell>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="social-button-states" className="border-b border-border py-8">
        <SectionHeader
          title="Interaction States"
          description="Default, hover, and focused states from the Figma component set. Focused outlined buttons switch the border to #3276FF and add the 4px focus ring."
        />

        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          {socialButtonPlatforms.map((platform) => (
            <div
              key={platform.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{platform.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {platform.solidBg} solid / {platform.outlineIcon} outline icon
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {platform.width.ltr}px
                </p>
              </div>

              <div className="mt-4 overflow-x-auto">
                <div className="grid min-w-[560px] grid-cols-[5.5rem_repeat(4,minmax(5.5rem,1fr))] gap-3 text-sm">
                  <SocialMatrixHeader label="State" />
                  <SocialMatrixHeader label="Solid" />
                  <SocialMatrixHeader label="Outlined" />
                  <SocialMatrixHeader label="Icon outline" />
                  <SocialMatrixHeader label="Icon solid" />

                  {socialButtonStates.map((state) => (
                    <React.Fragment key={`${platform.id}-${state.id}`}>
                      <div className="flex items-center rounded-md bg-background px-3 py-2 text-xs font-medium">
                        {state.label}
                      </div>
                      <SocialButtonCell>
                        <SocialButtonStatePreview
                          platform={platform}
                          variant="solid"
                          state={state.id}
                        />
                      </SocialButtonCell>
                      <SocialButtonCell>
                        <SocialButtonStatePreview
                          platform={platform}
                          variant="outline"
                          state={state.id}
                        />
                      </SocialButtonCell>
                      <SocialButtonCell>
                        <SocialButtonStatePreview
                          platform={platform}
                          variant="outline"
                          size="icon"
                          state={state.id}
                        />
                      </SocialButtonCell>
                      <SocialButtonCell>
                        <SocialButtonStatePreview
                          platform={platform}
                          variant="solid"
                          size="icon"
                          state={state.id}
                        />
                      </SocialButtonCell>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="social-button-rtl" className="border-b border-border py-8">
        <SectionHeader
          title="Arabic And RTL"
          description="The same platform variants rendered with Arabic labels and inherited RTL layout."
        />

        <div dir="rtl" className="mt-5 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center gap-3">
            {socialButtonPlatforms.map((platform) => (
              <SocialButton
                key={`rtl-${platform.id}`}
                data-audit-social-button
                label={platform.labelAr}
                platform={platform.id}
                variant="outline"
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {socialButtonPlatforms.map((platform) => (
              <SocialButton
                key={`rtl-solid-${platform.id}`}
                data-audit-social-button
                label={platform.labelAr}
                platform={platform.id}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="social-button-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Social button dimensions, typography, focus, and shadow tokens added to the Banhaten library for reuse."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <SocialButtonShadowTable tokens={tokens} />
          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Social Button Tokens</h3>
            <div className="mt-4 grid gap-2">
              {socialButtonTokenNames.map((token) => (
                <div
                  key={token}
                  className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
                >
                  <span className="font-medium">{token}</span>
                  <span
                    className="truncate text-muted-foreground"
                    title={tokens[token]}
                  >
                    {tokens[token] || "-"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}

function SocialButtonZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [platform, setPlatform] = React.useState<SocialButtonPlatform>("apple")
  const [variant, setVariant] = React.useState<SocialButtonVariant>("solid")
  const [state, setState] = React.useState<SocialButtonState>("default")
  const [size, setSize] = React.useState<SocialButtonSize>("default")
  const [zoom, setZoom] = React.useState(3)
  const selectedPlatform =
    socialButtonPlatforms.find((item) => item.id === platform) ||
    socialButtonPlatforms[0]
  const stateAttr = state === "default" ? undefined : state
  const label =
    direction === "rtl" ? selectedPlatform.labelAr : selectedPlatform.labelEn
  const expectedWidth =
    size === "icon" ? 36 : selectedPlatform.width[direction]
  const shadowToken =
    state === "focused" ? "--shadow-social-button-focus" : "--shadow-social-button"

  return (
    <section id="social-button-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one social button from the Figma set at a larger scale, including platform, variant, state, icon-only mode, width, and shadow token."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>

          <ControlGroup label="Platform">
            {socialButtonPlatforms.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={platform === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPlatform(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Variant">
            {socialButtonVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {socialButtonStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Size">
            {socialButtonSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={4} />
        </div>

        <div className="min-w-0 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {selectedPlatform.label} / {variant} / {state} / {size}
            </p>
          </div>

          <ZoomStage
            zoom={zoom}
            direction={direction}
            baseWidth={Math.max(160, expectedWidth + 80)}
            baseHeight={96}
          >
            <SocialButton
              data-audit-social-button
              data-state={stateAttr}
              label={label}
              platform={platform}
              size={size}
              variant={variant}
            />
          </ZoomStage>

          <TokenReadout
            rows={[
              ["Figma node", "165:12883"],
              ["Expected width", `${expectedWidth}px`],
              ["Height", tokens["--bh-social-button-height"] || "-"],
              ["Radius", tokens["--bh-social-button-radius"] || "-"],
              ["Padding", `${tokens["--bh-social-button-padding-x"] || "-"} / ${tokens["--bh-social-button-padding-y"] || "-"}`],
              ["Gap", tokens["--bh-social-button-gap"] || "-"],
              ["Icon size", tokens["--bh-social-button-icon-size"] || "-"],
              ["Text style", "Body/body-md (base)/medium"],
              ["Font", tokens["--bh-font-family"] || "-"],
              ["Type", `${tokens["--bh-text-button-font-size"] || "-"} / ${tokens["--bh-text-button-line-height"] || "-"}`],
              ["Weight", tokens["--bh-text-button-font-weight"] || "-"],
              ["Shadow token", shadowToken],
              ["Shadow value", tokens[shadowToken] || "-"],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function SocialMatrixHeader({ label }: { label: string }) {
  return (
    <div className="flex min-h-10 items-center rounded-md bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
      {label}
    </div>
  )
}

function SocialButtonCell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-12 items-center justify-center rounded-md bg-background px-3 py-2">
      {children}
    </div>
  )
}

function SocialButtonStatePreview({
  platform,
  variant,
  state,
  size = "default",
}: {
  platform: SocialButtonPlatformSpec
  variant: SocialButtonVariant
  state: SocialButtonState
  size?: SocialButtonSize
}) {
  const stateAttr = state === "default" ? undefined : state

  return (
    <SocialButton
      data-audit-social-button
      data-state={stateAttr}
      label={platform.labelEn}
      platform={platform.id}
      size={size}
      variant={variant}
    />
  )
}

function SocialButtonShadowTable({
  tokens,
}: {
  tokens: Record<string, string>
}) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {socialButtonShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function TagPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="tag" className="border-b border-border py-8">
      <ComponentPageHeader
        title="Tag"
        description="Focused inspection page for Tag types, states, sizes, close-button variants, and RTL behavior."
      />
      <TagZoomInspector direction={direction} />

      <SectionHeader
        title="Tag"
        description="Simple, dot, flag, avatar, icon, close-button, active, focused, disabled, and RTL tag variants."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)]">
        <div className="grid gap-5">
          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Types</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tagTypes.map((type) => (
                <TagPreview
                  key={type.id}
                  dataAudit
                  showCloseButton
                  type={type.id}
                />
              ))}
            </div>
          </div>

          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">States</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tagStates.map((state) => (
                <TagPreview
                  key={state.id}
                  dataAudit
                  state={state.id}
                  type={state.id === "active" ? "dot" : "simple"}
                >
                  {state.label}
                </TagPreview>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Sizes and close button</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tagSizes.map((size) => (
                <React.Fragment key={size.id}>
                  <TagPreview dataAudit size={size.id}>
                    {size.label}
                  </TagPreview>
                  <TagPreview dataAudit showCloseButton size={size.id}>
                    {size.label}
                  </TagPreview>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div dir="rtl" className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">RTL</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <TagPreview dataAudit direction="rtl" showCloseButton>
                ملصق
              </TagPreview>
              <TagPreview dataAudit direction="rtl" showCloseButton type="dot">
                مباشر
              </TagPreview>
              <TagPreview dataAudit direction="rtl" showCloseButton type="flag">
                مصر
              </TagPreview>
              <TagPreview
                dataAudit
                direction="rtl"
                showCloseButton
                state="active"
                type="icon"
              >
                إضافة
              </TagPreview>
            </div>
          </div>
        </div>

        <TagTokenTable tokens={tokens} />
      </div>
    </section>
  )
}

function TagZoomInspector({ direction }: { direction: Direction }) {
  const [type, setType] = React.useState<TagType>("simple")
  const [state, setState] = React.useState<TagState>("default")
  const [size, setSize] = React.useState<TagSize>("md")
  const [showCloseButton, setShowCloseButton] = React.useState(true)
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [zoom, setZoom] = React.useState(2.5)

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <section id="tag-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Inspector"
        description="Inspect one tag at a larger scale with type, state, size, close button, and direction controls."
      />
      <div className="mt-5 grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>
          <ControlGroup label="Type">
            {tagTypes.map((item) => (
              <Button
                key={item.id}
                size="sm"
                type="button"
                variant={type === item.id ? "default" : "outline"}
                onClick={() => setType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="State">
            {tagStates.map((item) => (
              <Button
                key={item.id}
                size="sm"
                type="button"
                variant={state === item.id ? "default" : "outline"}
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Size">
            {tagSizes.map((item) => (
              <Button
                key={item.id}
                size="sm"
                type="button"
                variant={size === item.id ? "default" : "outline"}
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Close button">
            {[true, false].map((item) => (
              <Button
                key={String(item)}
                size="sm"
                type="button"
                variant={showCloseButton === item ? "default" : "outline"}
                onClick={() => setShowCloseButton(item)}
              >
                {item ? "Shown" : "Hidden"}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Direction">
            {(["ltr", "rtl"] as Direction[]).map((item) => (
              <Button
                key={item}
                size="sm"
                type="button"
                variant={previewDirection === item ? "default" : "outline"}
                onClick={() => setPreviewDirection(item)}
              >
                {item.toUpperCase()}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} max={5} />
        </div>

        <div className="rounded-md border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {type} / {state} / {size} / {showCloseButton ? "close" : "plain"}
            </p>
          </div>
          <ZoomStage zoom={zoom} baseWidth={180} baseHeight={96}>
            <div className="flex min-h-[4rem] items-center justify-center">
              <TagPreview
                dataAudit
                direction={previewDirection}
                showCloseButton={showCloseButton}
                size={size}
                state={state}
                type={type}
              >
                {previewDirection === "rtl" ? "ملصق" : "Label"}
              </TagPreview>
            </div>
          </ZoomStage>
        </div>
      </div>
    </section>
  )
}

function TagPreview({
  children,
  dataAudit = false,
  direction = "ltr",
  showCloseButton = false,
  size = "md",
  state = "default",
  type = "simple",
}: {
  children?: React.ReactNode
  dataAudit?: boolean
  direction?: Direction
  showCloseButton?: boolean
  size?: TagSize
  state?: TagState
  type?: TagType
}) {
  return (
    <Tag
      data-audit-tag={dataAudit ? true : undefined}
      avatar="AG"
      dir={direction}
      icon={<PlusIcon aria-hidden="true" />}
      showCloseButton={showCloseButton}
      size={size}
      state={state}
      type={type}
    >
      {children ?? (direction === "rtl" ? "ملصق" : "Label")}
    </Tag>
  )
}

function TagTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Tag Tokens</h3>
      <div className="mt-4 grid gap-2">
        {tagTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function BadgeZoomInspector() {
  const [badgeStyle, setBadgeStyle] = React.useState<BadgeStyle>("light")
  const [color, setColor] = React.useState<BadgeColor>("blue")
  const [type, setType] = React.useState<BadgeType>("leading-icon")
  const [size, setSize] = React.useState<BadgeSize>("sm")
  const [showNumber, setShowNumber] = React.useState(false)
  const [zoom, setZoom] = React.useState(2)
  const selectedColor =
    badgeColors.find((item) => item.id === color) || badgeColors[0]

  return (
    <section id="badge-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one badge at a larger scale with style, color, type, size, and numeric mode."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>
          <ControlGroup label="Style">
            {badgeStyles.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={badgeStyle === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setBadgeStyle(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Color">
            {badgeColors.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={color === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setColor(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Type">
            {badgeTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={type === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setType(item.id)
                  setShowNumber(false)
                }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              type="button"
              variant={showNumber ? "default" : "outline"}
              size="sm"
              onClick={() => setShowNumber((value) => !value)}
            >
              Number
            </Button>
          </ControlGroup>
          <ControlGroup label="Size">
            {badgeSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} />
        </div>

        <div className="rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {badgeStyle} / {color} / {showNumber ? "number" : type} / {size}
            </p>
          </div>

          <ZoomStage zoom={zoom} baseWidth={200} baseHeight={72}>
            <Badge
              data-audit-badge
              badgeStyle={badgeStyle}
              color={color}
              showNumber={showNumber}
              size={size}
              type={type}
            >
              {showNumber ? (
                "2"
              ) : type === "leading-icon" ? (
                <>
                  <BadgeCheckIcon data-icon="inline-start" />
                  {selectedColor.label}
                </>
              ) : type === "trailing-icon" ? (
                <>
                  {selectedColor.label}
                  <ArrowUpRightIcon
                    data-icon="inline-end"
                    data-rtl-flip="true"
                  />
                </>
              ) : (
                selectedColor.label
              )}
            </Badge>
          </ZoomStage>
        </div>
      </div>
    </section>
  )
}

function AccordionZoomInspector() {
  const [variant, setVariant] = React.useState<AccordionVariant>("bordered")
  const [size, setSize] = React.useState<AccordionSize>("default")
  const [zoom, setZoom] = React.useState(1.4)
  const selectedVariant =
    accordionVariants.find((item) => item.id === variant) || accordionVariants[0]

  return (
    <section id="accordion-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one accordion variant at a larger scale with trigger height, content padding, borders, and item shadow."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>
          <ControlGroup label="Variant">
            {accordionVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Size">
            {accordionSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={2.5} />
        </div>

        <div className="rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {selectedVariant.label} / {size}
            </p>
          </div>

          <ZoomStage zoom={zoom} baseWidth={360} baseHeight={210}>
            <Accordion
              data-audit-accordion
              data-variant={variant}
              data-size={size}
              type="single"
              collapsible
              defaultValue="zoom-item"
              variant={variant}
              size={size}
              className="w-[320px]"
            >
              <AccordionItem value="zoom-item">
                <AccordionTrigger>{selectedVariant.label} item</AccordionTrigger>
                <AccordionContent>
                  The preview keeps the real installed spacing, shadow, and
                  content rhythm.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="second">
                <AccordionTrigger>Secondary item</AccordionTrigger>
                <AccordionContent>
                  A second item shows separation and collapsed rhythm.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ZoomStage>
        </div>
      </div>
    </section>
  )
}

function AvatarZoomInspector() {
  const [size, setSize] = React.useState(avatarSizes[1].id)
  const [zoom, setZoom] = React.useState(2.2)
  const selectedSize = avatarSizes.find((item) => item.id === size) || avatarSizes[1]

  return (
    <section id="avatar-inspector" className="border-b border-border pb-8">
      <SectionHeader
        title="Zoom Inspector"
        description="Inspect one avatar size at a larger scale with fallback typography, badge placement, badge shadow, and radius."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1fr)]">
        <div className="rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Controls</h3>
          <ControlGroup label="Size">
            {avatarSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={4} />
        </div>

        <div className="rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Preview</h3>
            <p className="text-xs text-muted-foreground">
              {selectedSize.label} / {selectedSize.expectedSize}
            </p>
          </div>

          <ZoomStage zoom={zoom} baseWidth={160} baseHeight={120}>
            <Avatar data-audit-avatar data-size={size} size={size}>
              <AvatarFallback size={size}>AG</AvatarFallback>
              <AvatarBadge />
            </Avatar>
          </ZoomStage>
        </div>
      </div>
    </section>
  )
}

function ControlGroup({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="mt-4">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function ZoomControl({
  value,
  onChange,
  min = 1,
  max = 4,
}: {
  value: number
  onChange: React.Dispatch<React.SetStateAction<number>>
  min?: number
  max?: number
}) {
  const updateZoom = (nextValue: number) => {
    onChange(Math.min(max, Math.max(min, Number(nextValue.toFixed(2)))))
  }

  return (
    <label className="grid gap-2 text-xs font-medium text-muted-foreground">
      <span>Zoom {value.toFixed(2)}x</span>
      <div className="flex items-center gap-2">
        <Button
          aria-label="Decrease zoom"
          disabled={value <= min}
          onClick={() => updateZoom(value - 0.25)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <MinusIcon />
        </Button>
        <input
          aria-label="Preview zoom"
          className="min-w-0 flex-1 accent-primary"
          max={max}
          min={min}
          onChange={(event) => updateZoom(Number(event.currentTarget.value))}
          onInput={(event) => updateZoom(Number(event.currentTarget.value))}
          step="0.25"
          type="range"
          value={value}
        />
        <Button
          aria-label="Increase zoom"
          disabled={value >= max}
          onClick={() => updateZoom(value + 0.25)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <PlusIcon />
        </Button>
      </div>
    </label>
  )
}

function ZoomStage({
  zoom,
  children,
  direction = "ltr",
  baseWidth,
  baseHeight,
}: {
  zoom: number
  children: React.ReactNode
  direction?: Direction
  baseWidth: number
  baseHeight: number
}) {
  return (
    <div className="min-w-0 overflow-auto rounded-md border border-border bg-background p-8">
      <div
        className="relative"
        style={{
          height: `${baseHeight * zoom}px`,
          width: `${baseWidth * zoom}px`,
        }}
      >
        <div
          className="inline-flex"
          dir={direction}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function TokenReadout({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-4 grid gap-2 text-xs">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3">
          <span className="font-medium">{label}</span>
          <span className="truncate text-muted-foreground" title={value}>
            {value || "-"}
          </span>
        </div>
      ))}
    </div>
  )
}

function getButtonShadowToken(
  variant: ButtonVariant,
  state: ButtonState["id"]
) {
  if (state === "disabled") {
    return "none"
  }

  if (state === "focused") {
    return variant.id === "danger" || variant.id === "soft-danger"
      ? "--shadow-button-danger-focus"
      : "--shadow-button-focus"
  }

  if (variant.shadow === "raised") {
    return "--shadow-button-raised"
  }

  if (variant.shadow === "surface") {
    return "--shadow-button-surface"
  }

  if (variant.shadow === "soft") {
    return "--shadow-button-soft"
  }

  return "none"
}

function VariantPreview({ variant }: { variant: ButtonVariant }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{variant.label}</p>
          <p dir="auto" className="text-xs text-muted-foreground">
            {variant.id}
          </p>
        </div>
        <Button
          data-audit-button
          data-variant={variant.id}
          data-size="default"
          variant={variant.id}
        >
          {variant.label}
        </Button>
      </div>
      <div dir="rtl" className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{variant.arabic}</p>
        <Button variant={variant.id}>{variant.arabic}</Button>
      </div>
    </div>
  )
}

function ButtonStatePreview({
  variant,
  state,
}: {
  variant: ButtonVariant
  state: ButtonState
}) {
  const isDisabled = state.id === "disabled"
  const stateAttr = state.id === "default" ? undefined : state.id

  return (
    <Button
      data-state={stateAttr}
      disabled={isDisabled}
      variant={variant.id}
      size="default"
    >
      {variant.label}
    </Button>
  )
}

function BadgeVariantPreview({
  color,
}: {
  color: (typeof badgeColors)[number]
}) {
  return (
    <div className="grid min-w-0 gap-2 rounded-md border border-border bg-background p-3">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="text-sm font-medium">{color.label}</p>
        <p className="text-xs text-muted-foreground">{color.id}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {badgeStyles.map((style) => (
          <Badge
            key={`${color.id}-${style.id}`}
            data-audit-badge
            badgeStyle={style.id}
            color={color.id}
          >
            {style.label}
          </Badge>
        ))}
      </div>
    </div>
  )
}

function AccordionVariantPreview({
  variant,
  label,
  arabic,
}: {
  variant: AccordionVariant
  label: string
  arabic: string
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">{label}</p>
        <p dir="rtl" className="text-xs text-muted-foreground">
          {arabic}
        </p>
      </div>
      <Accordion
        data-audit-accordion
        data-variant={variant}
        data-size="default"
        type="single"
        collapsible
        defaultValue={`${variant}-item`}
        variant={variant}
      >
        <AccordionItem value={`${variant}-item`}>
          <AccordionTrigger>{label} item</AccordionTrigger>
          <AccordionContent>
            Rendered with the installed Accordion component and the{" "}
            {variant} variant contract.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value={`${variant}-second`}>
          <AccordionTrigger>Secondary item</AccordionTrigger>
          <AccordionContent>
            The spacing, border, shadow, and content rhythm are measured in the
            audit table.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

function AccordionSizePreview({
  size,
  label,
}: {
  size: AccordionSize
  label: string
}) {
  return (
    <Accordion
      data-audit-accordion
      data-variant="bordered"
      data-size={size}
      type="single"
      collapsible
      defaultValue={`${size}-item`}
      variant="bordered"
      size={size}
    >
      <AccordionItem value={`${size}-item`}>
        <AccordionTrigger>{label}</AccordionTrigger>
        <AccordionContent>
          Size {size} keeps the same alignment and animation behavior.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function AuditSampleSurface() {
  return (
    <div className="mt-5 rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Rendered Samples</h3>

      <div className="mt-4 grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {buttonVariants.map((variant) => (
            <Button
              key={variant.id}
              data-audit-button
              data-variant={variant.id}
              data-size="default"
              variant={variant.id}
            >
              {variant.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {badgeColors.map((color) => (
            <React.Fragment key={`audit-badge-${color.id}`}>
              {badgeStyles.map((style) => (
                <Badge
                  key={`${style.id}-${color.id}`}
                  data-audit-badge
                  badgeStyle={style.id}
                  color={color.id}
                >
                  {color.label}
                </Badge>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tagTypes.map((type) => (
            <TagPreview
              key={`audit-tag-${type.id}`}
              dataAudit
              showCloseButton
              type={type.id}
            />
          ))}
          {tagStates.map((state) => (
            <TagPreview
              key={`audit-tag-state-${state.id}`}
              dataAudit
              state={state.id}
            >
              {state.label}
            </TagPreview>
          ))}
          <TagPreview dataAudit direction="rtl" showCloseButton type="dot">
            ملصق
          </TagPreview>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {socialButtonPlatforms.slice(0, 3).map((platform) => (
            <React.Fragment key={`audit-social-${platform.id}`}>
              <SocialButton
                data-audit-social-button
                platform={platform.id}
              />
              <SocialButton
                data-audit-social-button
                platform={platform.id}
                variant="outline"
              />
              <SocialButton
                data-audit-social-button
                platform={platform.id}
                size="icon"
              />
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-wrap items-start gap-4">
          <Textarea />
          <Textarea hasError state="filled" />
          <Textarea state="focused" type="tags" />
          <Textarea rtl state="filled" />
        </div>

        <div className="flex flex-wrap items-start gap-4">
          <Select value="Username">
            <SelectMenuItem itemType="avatar" label="Select user" addonText="Active" />
            <SelectMenuItem itemType="payment" label="Payment method" selected />
          </Select>
          <Select state="error" />
          <Select variant="soft" state="filled" value="Company" />
          <Select rtl state="focused" value="\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645">
            <SelectMenuItem
              dir="rtl"
              itemType="company"
              label="\u0634\u0631\u0643\u0629"
              addonText="\u0625\u0636\u0627\u0641\u0629 \u0646\u0635"
              selected
            />
            <SelectMenuItem
              dir="rtl"
              itemType="dot"
              label="\u062d\u0627\u0644\u0629"
              addonText="\u0645\u062a\u0635\u0644"
              selectionType="checkbox"
              selected
            />
          </Select>
        </div>

        <div className="grid gap-3">
          <ButtonGroupPreview
            dataAudit
            direction="ltr"
            mode="default"
            size="md"
          />
          <div dir="rtl">
            <ButtonGroupPreview
              dataAudit
              direction="rtl"
              mode="default"
              size="sm"
            />
          </div>
          <ButtonGroupPreview
            dataAudit
            direction="ltr"
            mode="iconOnly"
            size="xs"
          />
        </div>

        <div className="flex flex-wrap items-start gap-4">
          <MenuPreview
            dataAudit
            direction="ltr"
            kind="default"
            state="default"
          />
          <MenuPreview
            dataAudit
            direction="ltr"
            kind="multiline"
            state="hover"
          />
          <MenuPreview dataAudit direction="rtl" kind="progress" />
        </div>

        <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)]">
          <div className="flex flex-wrap items-center gap-4">
            <Checkbox data-audit-checkbox checked aria-label="Audit checked" />
            <Checkbox data-audit-checkbox aria-label="Audit unchecked" />
            <Checkbox
              data-audit-checkbox
              disabled
              aria-label="Audit disabled"
            />
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            <CheckboxCard
              data-audit-checkbox
              checked
              label="Label"
              description="checkbox card description"
              media={<UserLineIcon />}
            />
            <CheckboxCard
              data-audit-checkbox
              visualState="disabled"
              label="Label"
              description="checkbox card description"
            />
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-4">
          <RadioCardPreview
            dataAudit
            direction="ltr"
            state="default"
            type="with-icon"
          />
          <RadioCardPreview
            dataAudit
            direction="ltr"
            state="active"
            type="payment"
          />
          <RadioCardPreview
            dataAudit
            direction="rtl"
            state="hover"
            type="company-icon"
          />
          <RadioCardPreview
            dataAudit
            direction="rtl"
            state="disabled"
            type="radio-label"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="grid gap-4">
            <Divider data-audit-divider />
            <Divider data-audit-divider type="dotted" />
          </div>
          <div className="flex h-[var(--bh-space-15xl-224)] gap-6">
            <Divider data-audit-divider direction="vertical" type="dotted" />
            <Divider data-audit-divider direction="vertical" />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {accordionVariants.map((variant) => (
            <Accordion
              key={variant.id}
              data-audit-accordion
              data-variant={variant.id}
              data-size="default"
              type="single"
              collapsible
              defaultValue={`${variant.id}-audit`}
              variant={variant.id}
            >
              <AccordionItem value={`${variant.id}-audit`}>
                <AccordionTrigger>{variant.label}</AccordionTrigger>
                <AccordionContent>
                  Audit source for computed values.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {avatarSizes.map((size) => (
            <Avatar
              key={size.id}
              data-audit-avatar
              data-size={size.id}
              size={size.id}
            >
              <AvatarFallback size={size.id}>
                {size.id === "xl" ? "XL" : size.label.slice(0, 2)}
              </AvatarFallback>
              <AvatarBadge />
            </Avatar>
          ))}
        </div>
      </div>
    </div>
  )
}

function AuditTable({ metrics }: { metrics: AuditMetric[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Variant</th>
              <th>Size</th>
              <th>Height</th>
              <th>Padding inline</th>
              <th>Radius</th>
              <th>Gap</th>
              <th>Font family</th>
              <th>Font size</th>
              <th>Weight</th>
              <th>Line height</th>
              <th>Letter spacing</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {metrics.map((metric) => (
              <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{metric.variant}</td>
                <td>{metric.size}</td>
                <td>{metric.height}</td>
                <td>{metric.paddingInline}</td>
                <td>{metric.radius}</td>
                <td>{metric.gap}</td>
                <td className="max-w-[12rem] truncate text-muted-foreground">
                  {metric.fontFamily}
                </td>
                <td>{metric.fontSize}</td>
                <td>{metric.fontWeight}</td>
                <td>{metric.lineHeight}</td>
                <td>{metric.letterSpacing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function BadgeAudit({
  metrics,
  tokens,
}: {
  metrics: BadgeMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Style</th>
                <th>Color</th>
                <th>Type</th>
                <th>Number</th>
                <th>Size</th>
                <th>Height</th>
                <th>Padding inline</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Font</th>
                <th>Stroke</th>
                <th>Shadow</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.style}</td>
                  <td>{metric.color}</td>
                  <td>{metric.type}</td>
                  <td>{metric.number}</td>
                  <td>{metric.size}</td>
                  <td>{metric.height}</td>
                  <td>{metric.paddingInline}</td>
                  <td>{metric.radius}</td>
                  <td>{metric.gap}</td>
                  <td>{metric.font}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[16rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Badge Tokens</h3>
        <div className="mt-4 grid gap-2">
          {badgeTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[10rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TagAudit({
  metrics,
  tokens,
}: {
  metrics: TagMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Type</th>
                <th>State</th>
                <th>Size</th>
                <th>Close</th>
                <th>Height</th>
                <th>Padding inline</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Font</th>
                <th>Border</th>
                <th>Background</th>
                <th>Color</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.type}</td>
                  <td>{metric.state}</td>
                  <td>{metric.size}</td>
                  <td>{metric.close}</td>
                  <td>{metric.height}</td>
                  <td>{metric.paddingInline}</td>
                  <td>{metric.radius}</td>
                  <td>{metric.gap}</td>
                  <td>{metric.font}</td>
                  <td className="max-w-[14rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[14rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[14rem] truncate text-muted-foreground">
                    {metric.color}
                  </td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <TagTokenTable tokens={tokens} />
    </div>
  )
}

function AccordionAudit({
  metrics,
  tokens,
}: {
  metrics: AccordionMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Variant</th>
                <th>Size</th>
                <th>Gap</th>
                <th>Trigger height</th>
                <th>Padding inline</th>
                <th>Padding block</th>
                <th>Radius</th>
                <th>Font</th>
                <th>Content block</th>
                <th>Line height</th>
                <th>Item shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.variant}</td>
                  <td>{metric.size}</td>
                  <td>{metric.itemGap}</td>
                  <td>{metric.triggerHeight}</td>
                  <td>{metric.triggerPaddingInline}</td>
                  <td>{metric.triggerPaddingBlock}</td>
                  <td>{metric.triggerRadius}</td>
                  <td>{metric.triggerFont}</td>
                  <td>{metric.contentPaddingBlock}</td>
                  <td>{metric.contentLineHeight}</td>
                  <td className="max-w-[18rem] truncate text-muted-foreground">
                    {metric.itemShadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Accordion Tokens</h3>
        <div className="mt-4 grid gap-2">
          {accordionTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[10rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TokenPanel({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Token Snapshot</h3>
      <div className="mt-4 grid gap-2">
        {tokenNames.map((token) => (
          <div key={token} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-3 text-xs">
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AvatarAudit({
  metrics,
  tokens,
}: {
  metrics: AvatarMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Avatar size</th>
                <th>Width</th>
                <th>Height</th>
                <th>Radius</th>
                <th>Fallback font</th>
                <th>Badge size</th>
                <th>Badge shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.size}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.radius}</td>
                  <td>
                    {metric.fallbackFont} / {metric.fallbackWeight}
                  </td>
                  <td>{metric.badgeSize}</td>
                  <td className="max-w-[18rem] truncate text-muted-foreground">
                    {metric.badgeShadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Avatar Tokens</h3>
        <div className="mt-4 grid gap-2">
          {avatarTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[9rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ShadowAudit({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="mt-5 overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[36rem] truncate text-muted-foreground">
                  {tokens[shadow.token]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SocialButtonAudit({
  metrics,
  tokens,
}: {
  metrics: SocialButtonMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Platform</th>
                <th>Variant</th>
                <th>Size</th>
                <th>State</th>
                <th>Width</th>
                <th>Height</th>
                <th>Padding inline</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Font</th>
                <th>Border</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.platform}</td>
                  <td>{metric.variant}</td>
                  <td>{metric.size}</td>
                  <td>{metric.state}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.paddingInline}</td>
                  <td>{metric.radius}</td>
                  <td>{metric.gap}</td>
                  <td>{metric.font}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Social Button Tokens</h3>
        <div className="mt-4 grid gap-2">
          {socialButtonTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RadioCardAuditFallback({
  metrics,
  tokens,
}: {
  metrics: RadioCardMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Type</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Layout gap</th>
                <th>Indicator</th>
                <th>Label font</th>
                <th>Description font</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.type}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.padding}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.layoutGap}</td>
                  <td>{metric.indicator}</td>
                  <td>{metric.labelFont}</td>
                  <td>{metric.descriptionFont}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <RadioCardTokenTable tokens={tokens} />
    </div>
  )
}

function SelectAuditLegacy({
  metrics,
  tokens,
}: {
  metrics: SelectMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1280px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Variant</th>
                <th>State</th>
                <th>Size</th>
                <th>Dir</th>
                <th>Trigger height</th>
                <th>Trigger padding</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Trigger shadow</th>
                <th>Value font</th>
                <th>Menu radius</th>
                <th>Menu shadow</th>
                <th>Item height</th>
                <th>Item padding</th>
                <th>Item gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.variant}</td>
                  <td>{metric.state}</td>
                  <td>{metric.size}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.triggerHeight}</td>
                  <td>{metric.triggerPadding}</td>
                  <td>{metric.triggerRadius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.triggerBorder}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.triggerBackground}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.triggerShadow}
                  </td>
                  <td>{metric.valueFont}</td>
                  <td>{metric.menuRadius}</td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.menuShadow}
                  </td>
                  <td>{metric.itemHeight}</td>
                  <td>{metric.itemPadding}</td>
                  <td>{metric.itemGap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SelectTokenTable tokens={tokens} />
    </div>
  )
}

function TextareaAudit({
  metrics,
  tokens,
}: {
  metrics: TextareaMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Mode</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Surface height</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Font</th>
                <th>Helper color</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.mode}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.surfaceHeight}</td>
                  <td>{metric.padding}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.font}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.helperColor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <TextareaTokenTable tokens={tokens} />
    </div>
  )
}

function ButtonGroupAudit({
  metrics,
  tokens,
}: {
  metrics: ButtonGroupMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Mode</th>
                <th>Size</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Item width</th>
                <th>Item padding</th>
                <th>Item gap</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Divider</th>
                <th>Shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.mode}</td>
                  <td>{metric.size}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.itemWidth}</td>
                  <td>{metric.itemPaddingInline}</td>
                  <td>{metric.itemGap}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td>{metric.divider}</td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Button Group Tokens</h3>
        <div className="mt-4 grid gap-2">
          {buttonGroupTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RadioCardAudit({
  metrics,
  tokens,
}: {
  metrics: RadioCardMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1160px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Type</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Layout gap</th>
                <th>Indicator</th>
                <th>Label font</th>
                <th>Description font</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.type}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.padding}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.layoutGap}</td>
                  <td>{metric.indicator}</td>
                  <td>{metric.labelFont}</td>
                  <td>{metric.descriptionFont}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <RadioCardTokenTable tokens={tokens} />
    </div>
  )
}

function CheckboxAudit({
  metrics,
  tokens,
}: {
  metrics: CheckboxMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Slot</th>
                <th>State</th>
                <th>Checked</th>
                <th>Width</th>
                <th>Height</th>
                <th>Control</th>
                <th>Radius</th>
                <th>Control bg</th>
                <th>Control border</th>
                <th>Surface</th>
                <th>Shadow</th>
                <th>Font</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.slot}</td>
                  <td>{metric.state}</td>
                  <td>{metric.checked}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.controlSize}</td>
                  <td>{metric.controlRadius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.controlBackground}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.controlBorder}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.surfaceBackground}
                  </td>
                  <td className="max-w-[18rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.font}</td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CheckboxTokenTable tokens={tokens} />
    </div>
  )
}

function RadioCardAuditLegacy({
  metrics,
  tokens,
}: {
  metrics: RadioCardMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Type</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Background</th>
                <th>Gap</th>
                <th>Indicator</th>
                <th>Label font</th>
                <th>Description font</th>
                <th>Shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.type}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.padding}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td>{metric.layoutGap}</td>
                  <td>{metric.indicator}</td>
                  <td>{metric.labelFont}</td>
                  <td>{metric.descriptionFont}</td>
                  <td className="max-w-[22rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <RadioCardTokenTable tokens={tokens} />
    </div>
  )
}

function TextareaAuditLegacy({
  metrics,
  tokens,
}: {
  metrics: TextareaMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Mode</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Surface height</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Font</th>
                <th>Helper</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.mode}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.surfaceHeight}</td>
                  <td>{metric.padding}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[18rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.font}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.helperColor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <TextareaTokenTable tokens={tokens} />
    </div>
  )
}

function CheckboxAuditLegacy({
  metrics,
  tokens,
}: {
  metrics: CheckboxMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Slot</th>
                <th>State</th>
                <th>Checked</th>
                <th>Width</th>
                <th>Height</th>
                <th>Control</th>
                <th>Radius</th>
                <th>Control bg</th>
                <th>Control border</th>
                <th>Surface bg</th>
                <th>Shadow</th>
                <th>Font</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.slot}</td>
                  <td>{metric.state}</td>
                  <td>{metric.checked}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.controlSize}</td>
                  <td>{metric.controlRadius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.controlBackground}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.controlBorder}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.surfaceBackground}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.font}</td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Checkbox Tokens</h3>
        <div className="mt-4 grid gap-2">
          {checkboxTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DividerAudit({
  metrics,
  tokens,
}: {
  metrics: DividerMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Direction</th>
                <th>Type</th>
                <th>Width</th>
                <th>Height</th>
                <th>Color</th>
                <th>Image</th>
                <th>Role</th>
                <th>Orientation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.direction}</td>
                  <td>{metric.type}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.color}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.image}
                  </td>
                  <td>{metric.role}</td>
                  <td>{metric.orientation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DividerTokenTable tokens={tokens} />
    </div>
  )
}

function MenuAudit({
  metrics,
  tokens,
}: {
  metrics: MenuMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Kind</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Content</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Title font</th>
                <th>Meta font</th>
                <th>Shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.kind}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.contentHeight}</td>
                  <td>{metric.contentPadding}</td>
                  <td>{metric.contentRadius}</td>
                  <td>{metric.contentGap}</td>
                  <td>{metric.titleFont}</td>
                  <td>{metric.metaFont}</td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Menu Tokens</h3>
        <TokenReadout
          rows={[
            ["--bh-menu-width", tokens["--bh-menu-width"] || "-"],
            ["--bh-menu-radius", tokens["--bh-menu-radius"] || "-"],
            ["--bh-menu-item-radius", tokens["--bh-menu-item-radius"] || "-"],
            ["--bh-menu-item-gap", tokens["--bh-menu-item-gap"] || "-"],
            ["--bh-menu-leading-icon-size", tokens["--bh-menu-leading-icon-size"] || "-"],
            ["--bh-menu-trailing-icon-size", tokens["--bh-menu-trailing-icon-size"] || "-"],
            ["--shadow-menu", tokens["--shadow-menu"] || "-"],
          ]}
        />
      </div>
    </div>
  )
}

function SelectAudit({
  metrics,
  tokens,
}: {
  metrics: SelectMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1240px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Variant</th>
                <th>State</th>
                <th>Size</th>
                <th>Dir</th>
                <th>Trigger height</th>
                <th>Trigger padding</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Trigger shadow</th>
                <th>Value font</th>
                <th>Menu radius</th>
                <th>Menu shadow</th>
                <th>Item height</th>
                <th>Item padding</th>
                <th>Item gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.variant}</td>
                  <td>{metric.state}</td>
                  <td>{metric.size}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.triggerHeight}</td>
                  <td>{metric.triggerPadding}</td>
                  <td>{metric.triggerRadius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.triggerBorder}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.triggerBackground}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.triggerShadow}
                  </td>
                  <td>{metric.valueFont}</td>
                  <td>{metric.menuRadius}</td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.menuShadow}
                  </td>
                  <td>{metric.itemHeight}</td>
                  <td>{metric.itemPadding}</td>
                  <td>{metric.itemGap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SelectTokenTable tokens={tokens} />
    </div>
  )
}
