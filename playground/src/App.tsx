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
import { AccordionPage as AccordionComponentPage } from "./pages/AccordionPage"
import { AvatarPage as AvatarComponentPage } from "./pages/AvatarPage"
import { BadgePage as BadgeComponentPage } from "./pages/BadgePage"
import { ButtonPage as ButtonComponentPage } from "./pages/ButtonPage"
import { ButtonGroupPage as ButtonGroupComponentPage } from "./pages/ButtonGroupPage"
import { CheckboxPage as CheckboxComponentPage } from "./pages/CheckboxPage"
import { DividerPage as DividerComponentPage } from "./pages/DividerPage"
import { InputPage as InputComponentPage } from "./pages/InputPage"
import { MenuPage as MenuComponentPage } from "./pages/MenuPage"
import { PaginationPage as PaginationComponentPage } from "./pages/PaginationPage"
import { RadioCardPage as RadioCardComponentPage } from "./pages/RadioCardPage"
import { SelectPage as SelectComponentPage } from "./pages/SelectPage"
import { SocialButtonPage as SocialButtonComponentPage } from "./pages/SocialButtonPage"
import { TagPage as TagComponentPage } from "./pages/TagPage"
import { TextareaPage as TextareaComponentPage } from "./pages/TextareaPage"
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
            <ButtonComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "social-button" && (
            <SocialButtonComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "input" && (
            <InputComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "select" && (
            <SelectComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "textarea" && (
            <TextareaComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "button-group" && (
            <ButtonGroupComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "checkbox" && <CheckboxComponentPage tokens={tokens} />}

          {page === "radio-card" && (
            <RadioCardComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "divider" && <DividerComponentPage tokens={tokens} />}

          {page === "menu" && (
            <MenuComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "pagination" && (
            <PaginationComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "badge" && <BadgeComponentPage tokens={tokens} />}

          {page === "tag" && (
            <TagComponentPage direction={direction} tokens={tokens} />
          )}

          {page === "accordion" && <AccordionComponentPage tokens={tokens} />}

          {page === "avatar" && <AvatarComponentPage tokens={tokens} />}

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

type CheckboxInspectorMode = "primitive" | "card"
type CheckboxInspectorControlPosition = "start" | "end"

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

const buttonGroupStates = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "focused", label: "Focused" },
] as const

type ButtonGroupState = (typeof buttonGroupStates)[number]["id"]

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

function getButtonGroupLabel(direction: ButtonGroupDirection) {
  return (
    buttonGroupDirections.find((item) => item.id === direction)?.text ||
    "Button"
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

const paginationDirections: { id: Direction; label: string }[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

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
