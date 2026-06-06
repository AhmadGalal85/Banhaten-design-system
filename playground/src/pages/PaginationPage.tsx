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

const paginationDirections: { id: Direction; label: string }[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export function PaginationPage({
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
    <ComponentInspector
      id="pagination-inspector"
      description="Inspect one pagination variant at a larger scale, including type, style, direction, active page, caption visibility, dimensions, and shadow tokens."
      canvasTitle="Pagination Canvas"
      canvasSummary={`${selectedType.label} / ${selectedVariant.label} / ${previewDirection.toUpperCase()}`}
      selectedNode="Pagination"
      controls={
        <>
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
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", "407:69033"],
                ["Type", selectedType.label],
                ["Style", selectedVariant.label],
                ["Direction", previewDirection.toUpperCase()],
                ["Active page", String(page)],
                ["Caption", showCaption ? "Shown" : "Hidden"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", `${selectedType.width}px`],
                ["Control size", tokens["--bh-pagination-item-size"] || "-"],
                ["Icon size", tokens["--bh-pagination-icon-size"] || "-"],
                ["Radius", tokens["--bh-pagination-radius"] || "-"],
                ["Caption width", tokens["--bh-pagination-caption-width"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Text style", "Body/body-md (base)"],
                ["Font", tokens["--bh-font-family"] || "-"],
                [
                  "Type",
                  `${tokens["--bh-pagination-font-size"] || "-"} / ${tokens["--bh-pagination-line-height"] || "-"}`,
                ],
                [
                  "Label weight",
                  tokens["--bh-pagination-label-font-weight"] || "-",
                ],
                [
                  "Caption weight",
                  tokens["--bh-pagination-caption-font-weight"] || "-",
                ],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Control shadow", tokens["--shadow-pagination-control"] || "-"],
                ["Active shadow", tokens["--shadow-pagination-active"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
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
    </ComponentInspector>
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
