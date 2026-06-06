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

export function SelectPage({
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
    <ComponentInspector
      id="select-inspector"
      description="Inspect one select field at a larger scale, including trigger state, menu row type, selection style, direction, and the exact token readout."
      canvasTitle="Select Canvas"
      canvasSummary={`${variant} / ${size} / ${state} / ${previewDirection.toUpperCase()}`}
      selectedNode="Select"
      controls={
        <>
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
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma nodes", "473:77743 / 188:19634"],
                ["Style", variant],
                ["Size", size],
                ["Trigger state", state],
                ["Direction", previewDirection.toUpperCase()],
                ["Item type", itemType],
                ["Selection", selectionType],
                ["Item state", itemState],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", tokens["--bh-select-width"] || "-"],
                ["Field height", `${sizeSpec.fieldHeight}px`],
                [
                  "Trigger padding",
                  `${tokens["--bh-select-trigger-padding-x"] || "-"} / ${sizeSpec.triggerPaddingY}px`,
                ],
                ["Radius", tokens["--bh-select-trigger-radius"] || "-"],
                ["Item height", tokens["--bh-select-item-min-height"] || "-"],
                ["Item gap", tokens["--bh-select-item-gap"] || "-"],
                [
                  "Payment media",
                  `${tokens["--bh-select-payment-width"] || "-"} / ${tokens["--bh-select-payment-height"] || "-"}`,
                ],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Text style", "Body/body-md (base)/regular"],
                ["Addon style", "Body/body-2xs/regular"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Shadow token", shadowToken],
                [
                  "Shadow value",
                  shadowToken === "none" ? "none" : tokens[shadowToken] || "-",
                ],
              ]}
            />
          </PropertySection>
        </>
      }
    >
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
    </ComponentInspector>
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
