import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ActivityIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  Badge,
  BadgeCheckIcon,
  BlocksIcon,
  BookmarkIcon,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Checkbox,
  CheckboxCard,
  ChevronRightIcon,
  Code2Icon,
  ColorPropertyRow,
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  Divider,
  EyeIcon,
  Grid2X2Icon,
  Input,
  InspectorPropertyRows,
  InspectorSelect,
  MailIcon,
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
  MinusIcon,
  Pagination,
  PlusIcon,
  PropertyRow,
  PropertySection,
  RadioCard,
  RotateCcwIcon,
  SectionHeader,
  Select,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemFlag,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
  SelectMenu,
  SelectMenuItem,
  ShadowAudit,
  ShadowLayerList,
  ShadowRawDetails,
  ShieldCheckIcon,
  SocialButton,
  Spinner,
  SummaryChip,
  Tag,
  Textarea,
  TokenReadout,
  Trash2Icon,
  ZoomControl,
  ZoomStage,
  accordionSizes,
  accordionTokenNames,
  accordionVariants,
  avatarSizes,
  avatarTokenNames,
  badgeColors,
  badgeSizes,
  badgeStyles,
  badgeTokenNames,
  badgeTypes,
  buttonGroupDirections,
  buttonGroupModes,
  buttonGroupShadowSpecs,
  buttonGroupSizes,
  buttonGroupTokenNames,
  buttonSizes,
  buttonStates,
  buttonVariants,
  checkboxCardStates,
  checkboxTokenNames,
  dividerTokenNames,
  dividerVariants,
  getTokenAlias,
  inputDirections,
  inputKinds,
  inputShadowSpecs,
  inputSizes,
  inputStates,
  inputTokenNames,
  inputVariants,
  menuDirections,
  menuItemKinds,
  menuItemStates,
  menuShadowSpecs,
  menuTokenNames,
  paginationTokenNames,
  paginationTypes,
  paginationVariants,
  parseShadowLayers,
  radioCardDirections,
  radioCardStates,
  radioCardTokenNames,
  radioCardTypes,
  resolveTokenValue,
  selectDirections,
  selectItemStates,
  selectItemTypes,
  selectSelectionTypes,
  selectShadowSpecs,
  selectSizes,
  selectStates,
  selectTokenNames,
  selectVariants,
  shadowSpecs,
  socialButtonPlatforms,
  socialButtonShadowSpecs,
  socialButtonSizes,
  socialButtonStates,
  socialButtonTokenNames,
  socialButtonVariants,
  tagSizes,
  tagStates,
  tagTokenNames,
  tagTypes,
  textareaDirections,
  textareaModes,
  textareaShadowSpecs,
  textareaStates,
  textareaTokenNames,
  tokenNames,
  type AccordionSize,
  type AccordionVariant,
  type BadgeColor,
  type BadgeSize,
  type BadgeStyle,
  type BadgeType,
  type ButtonGroupDirection,
  type ButtonGroupMode,
  type ButtonGroupSize,
  type ButtonGroupSizeSpec,
  type ButtonSize,
  type ButtonState,
  type ButtonVariant,
  type CheckboxCardState,
  type Direction,
  type DividerVariantSpec,
  type InputDirection,
  type InputKind,
  type InputSize,
  type InputState,
  type InputVariant,
  type MenuDirection,
  type MenuItemKind,
  type MenuItemState,
  type PaginationTypeSpec,
  type PaginationVariantSpec,
  type RadioCardDirection,
  type RadioCardState,
  type RadioCardType,
  type SelectDirection,
  type SelectItemState,
  type SelectItemType,
  type SelectSelectionType,
  type SelectSize,
  type SelectState,
  type SelectVariant,
  type ShadowLayerDetail,
  type SocialButtonPlatform,
  type SocialButtonPlatformSpec,
  type SocialButtonSize,
  type SocialButtonState,
  type SocialButtonVariant,
  type TagSize,
  type TagState,
  type TagType,
  type TextareaDirection,
  type TextareaMode,
  type TextareaState,
} from "./_component-page-deps"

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

export function DividerPage({ tokens }: { tokens: Record<string, string> }) {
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
    <ComponentInspector
      id="divider-inspector"
      description="Inspect one Divider variant at a larger scale, including its direction, type, color token, and Figma dash rhythm."
      canvasTitle="Divider Canvas"
      canvasSummary={`${previewDirection} / ${previewType}`}
      selectedNode="Divider"
      controls={
        <>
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
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Direction", previewDirection],
                ["Type", previewType],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Stroke", tokens["--bh-space-xxxs-1"] || "-"],
                [
                  "Dash / gap",
                  `${tokens["--bh-space-xxs-2"] || "-"} / ${tokens["--bh-space-xxs-2"] || "-"}`,
                ],
                ["Length", tokens["--bh-space-15xl-224"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Fill">
            <ColorPropertyRow
              label="Color"
              name="Color mode / border/subtle"
              token="--bh-border-subtle"
              value={tokens["--bh-border-subtle"] || "-"}
            />
          </PropertySection>
        </>
      }
    >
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
          <Divider direction={previewDirection} type={previewType} />
        </div>
      </ZoomStage>
    </ComponentInspector>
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
