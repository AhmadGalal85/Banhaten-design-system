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

export function CheckboxPage({ tokens }: { tokens: Record<string, string> }) {
  const [checked, setChecked] = React.useState(true)

  return (
    <section id="checkbox" className="pb-8">
      <ComponentPageHeader
        title="Checkbox"
        description="Focused inspection page for the Figma checkbox primitive and checkbox card: control geometry, selected and disabled states, card padding, body typography, component shadow, and RTL layout."
      />

      <CheckboxZoomInspector tokens={tokens} />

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

type CheckboxInspectorMode = "primitive" | "card"
type CheckboxInspectorControlPosition = "start" | "end"

function CheckboxZoomInspector({ tokens }: { tokens: Record<string, string> }) {
  const [mode, setMode] = React.useState<CheckboxInspectorMode>("card")
  const [state, setState] =
    React.useState<CheckboxCardState["id"]>("selected")
  const [controlPosition, setControlPosition] =
    React.useState<CheckboxInspectorControlPosition>("end")
  const [showMedia, setShowMedia] = React.useState(true)
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>("ltr")
  const [zoom, setZoom] = React.useState(2)
  const selectedState =
    checkboxCardStates.find((item) => item.id === state) ||
    checkboxCardStates[2]
  const checked = state === "selected"
  const disabled = state === "disabled"

  return (
    <ComponentInspector
      id="checkbox-inspector"
      description="Inspect the checkbox primitive or the checkbox card at a larger scale, including state, control placement, direction, geometry, typography, and shadows."
      canvasTitle="Checkbox Canvas"
      canvasSummary={`${mode} / ${selectedState.label} / ${previewDirection.toUpperCase()}`}
      selectedNode={mode === "card" ? "Checkbox Card" : "Checkbox"}
      controls={
        <>
          <ControlGroup label="Mode">
            {(["card", "primitive"] as CheckboxInspectorMode[]).map((item) => (
              <Button
                key={item}
                type="button"
                variant={mode === item ? "default" : "outline"}
                size="sm"
                onClick={() => setMode(item)}
              >
                {item === "card" ? "Card" : "Primitive"}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {checkboxCardStates.map((item) => (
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

          <ControlGroup label="Control">
            {(["end", "start"] as CheckboxInspectorControlPosition[]).map(
              (item) => (
                <Button
                  key={item}
                  type="button"
                  variant={controlPosition === item ? "default" : "outline"}
                  size="sm"
                  disabled={mode === "primitive"}
                  onClick={() => setControlPosition(item)}
                >
                  {item === "end" ? "End" : "Start"}
                </Button>
              )
            )}
          </ControlGroup>

          <ControlGroup label="Media">
            {[true, false].map((item) => (
              <Button
                key={String(item)}
                type="button"
                variant={showMedia === item ? "default" : "outline"}
                size="sm"
                disabled={mode === "primitive"}
                onClick={() => setShowMedia(item)}
              >
                {item ? "Shown" : "Hidden"}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {(["ltr", "rtl"] as Direction[]).map((item) => (
              <Button
                key={item}
                type="button"
                variant={previewDirection === item ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item)}
              >
                {item.toUpperCase()}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={4} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Mode", mode === "card" ? "Checkbox Card" : "Primitive"],
                ["State", selectedState.label],
                ["Checked", checked ? "True" : "False"],
                ["Disabled", disabled ? "True" : "False"],
                ["Direction", previewDirection.toUpperCase()],
                [
                  "Control",
                  mode === "card"
                    ? controlPosition === "end"
                      ? "Inline end"
                      : "Inline start"
                    : "Centered",
                ],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Root size", tokens["--bh-checkbox-root-size"] || "-"],
                ["Control size", tokens["--bh-checkbox-control-size"] || "-"],
                ["Icon size", tokens["--bh-checkbox-icon-size"] || "-"],
                ["Control radius", tokens["--bh-checkbox-control-radius"] || "-"],
                ["Card width", tokens["--bh-checkbox-card-width"] || "-"],
                ["Card radius", tokens["--bh-checkbox-card-radius"] || "-"],
                ["Card padding", tokens["--bh-checkbox-card-padding"] || "-"],
                ["Card gap", tokens["--bh-checkbox-card-gap"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Label", "Body/body-md (base)/medium"],
                ["Description", "Body/body-sm/regular"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Control shadow", tokens["--shadow-checkbox-control"] || "-"],
                ["Card shadow", tokens["--shadow-checkbox-card"] || "-"],
                ["Focus shadow", tokens["--shadow-checkbox-focus"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={mode === "card" ? 420 : 96}
        baseHeight={mode === "card" ? 150 : 72}
      >
        {mode === "card" ? (
          <CheckboxCard
            data-audit-checkbox
            checked={checked}
            controlPosition={controlPosition}
            disabled={disabled}
            label="Label"
            description="checkbox card description"
            media={showMedia ? <UserLineIcon /> : undefined}
            visualState={state}
          />
        ) : (
          <div className="flex min-h-[3rem] items-center justify-center">
            <Checkbox
              data-audit-checkbox
              checked={checked}
              disabled={disabled}
              aria-label="Inspect checkbox"
            />
          </div>
        )}
      </ZoomStage>
    </ComponentInspector>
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
