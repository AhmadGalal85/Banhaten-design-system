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

export function SocialButtonPage({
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
    <ComponentInspector
      id="social-button-inspector"
      description="Inspect one social button from the Figma set at a larger scale, including platform, variant, state, icon-only mode, width, and shadow token."
      canvasTitle="Social Button Canvas"
      canvasSummary={`${selectedPlatform.label} / ${variant} / ${state} / ${size}`}
      selectedNode="Social Button"
      controls={
        <>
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
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", "165:12883"],
                ["Platform", selectedPlatform.label],
                ["Variant", variant],
                ["State", state],
                ["Size", size],
                ["Direction", direction.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Expected width", `${expectedWidth}px`],
                ["Height", tokens["--bh-social-button-height"] || "-"],
                ["Radius", tokens["--bh-social-button-radius"] || "-"],
                [
                  "Padding",
                  `${tokens["--bh-social-button-padding-x"] || "-"} / ${tokens["--bh-social-button-padding-y"] || "-"}`,
                ],
                ["Gap", tokens["--bh-social-button-gap"] || "-"],
                ["Icon size", tokens["--bh-social-button-icon-size"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Text style", "Body/body-md (base)/medium"],
                ["Font", tokens["--bh-font-family"] || "-"],
                [
                  "Type",
                  `${tokens["--bh-text-button-font-size"] || "-"} / ${tokens["--bh-text-button-line-height"] || "-"}`,
                ],
                ["Weight", tokens["--bh-text-button-font-weight"] || "-"],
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
    </ComponentInspector>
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
