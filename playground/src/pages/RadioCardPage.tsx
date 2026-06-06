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

export function RadioCardPage({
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
