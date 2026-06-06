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

export function TextareaPage({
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
    <ComponentInspector
      id="textarea-inspector"
      description="Inspect one Textarea variant at a larger scale, including mode, state, direction, error styling, typography, and surface shadow."
      canvasTitle="Textarea Canvas"
      canvasSummary={`${mode} / ${state} / ${previewDirection.toUpperCase()}${effectiveError ? " / error" : ""}`}
      selectedNode="Textarea"
      controls={
        <>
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
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", "204:38558"],
                ["Mode", mode],
                ["State", state],
                ["Direction", previewDirection.toUpperCase()],
                ["Error", effectiveError ? "On" : "Off"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", tokens["--bh-textarea-width"] || "-"],
                ["Surface min height", tokens["--bh-textarea-min-height"] || "-"],
                ["Padding", tokens["--bh-textarea-padding"] || "-"],
                ["Gap", tokens["--bh-textarea-gap"] || "-"],
                ["Radius", tokens["--bh-textarea-radius"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Body text", "Body/body-md (base)/regular"],
                ["Helper text", "Body/body-xs/regular"],
                ["Label text", "Body/body-sm/medium"],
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
    </ComponentInspector>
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
