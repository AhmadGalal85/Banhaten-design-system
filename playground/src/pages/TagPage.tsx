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

export function TagPage({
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
      <TagZoomInspector direction={direction} tokens={tokens} />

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

function TagZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [type, setType] = React.useState<TagType>("simple")
  const [state, setState] = React.useState<TagState>("default")
  const [size, setSize] = React.useState<TagSize>("md")
  const [showCloseButton, setShowCloseButton] = React.useState(true)
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [zoom, setZoom] = React.useState(2.5)
  const selectedSize =
    tagSizes.find((item) => item.id === size) || tagSizes[1]

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="tag-inspector"
      title="Inspector"
      description="Inspect one tag at a larger scale with type, state, size, close button, and direction controls."
      canvasTitle="Tag Canvas"
      canvasSummary={`${type} / ${state} / ${size} / ${showCloseButton ? "close" : "plain"}`}
      selectedNode="Tag"
      controls={
        <>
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
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Type", type],
                ["State", state],
                ["Size", size],
                ["Close button", showCloseButton ? "Shown" : "Hidden"],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Height", selectedSize.expectedHeight],
                [
                  "Radius",
                  size === "xs"
                    ? tokens["--bh-control-md"] || "-"
                    : tokens["--bh-control-default"] || "-",
                ],
                ["Gap", tokens["--bh-space-xs-4"] || "-"],
                ["Icon", tokens["--bh-space-4xl-20"] || "-"],
                ["Close", tokens["--bh-space-3xl-16"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Font", tokens["--bh-font-family"] || "-"],
                [
                  "Type",
                  size === "lg"
                    ? tokens["--bh-text-body-md-medium-font-size"] || "-"
                    : size === "xs"
                      ? tokens["--bh-text-body-xs-medium-font-size"] || "-"
                      : tokens["--bh-text-body-sm-medium-font-size"] || "-",
                ],
                [
                  "Weight",
                  size === "lg"
                    ? tokens["--bh-text-body-md-medium-font-weight"] || "-"
                    : size === "xs"
                      ? tokens["--bh-text-body-xs-medium-font-weight"] || "-"
                      : tokens["--bh-text-body-sm-medium-font-weight"] || "-",
                ],
              ]}
            />
          </PropertySection>
        </>
      }
    >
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
    </ComponentInspector>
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
