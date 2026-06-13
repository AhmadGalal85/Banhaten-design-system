import * as React from "react"
import {
  ChevronRightIcon,
  PlusIcon,
} from "lucide-react"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  TokenReadout,
  ZoomControl,
  ZoomStage,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import {
  menuDirections,
  menuItemKinds,
  menuItemStates,
  menuShadowSpecs,
  menuTokenNames,
  type MenuDirection,
  type MenuItemKind,
  type MenuItemState,
} from "./shared/specs"

export function MenuPage({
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

      <RegistryComponentDocs componentId="menu" omitSections={["visualReference"]} />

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
    <ComponentInspector
      id="menu-inspector"
      description="Inspect one menu item kind at a larger scale, including state, direction, slot order, width, height, and shadow token."
      canvasTitle="Menu Canvas"
      canvasSummary={`${selectedKind.label} / ${state} / ${previewDirection.toUpperCase()}`}
      selectedNode="Menu Item"
      controls={
        <>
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
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma nodes", "393:90076 / 174:15047"],
                ["Kind", selectedKind.label],
                ["State", state],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Item width", `${selectedKind.width}px`],
                ["Item height", `${selectedKind.height}px`],
                ["Surface radius", tokens["--bh-menu-radius"] || "-"],
                ["Content radius", tokens["--bh-menu-item-radius"] || "-"],
                ["Gap", tokens["--bh-menu-item-gap"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[["Text style", "Body/body-md regular + body-2xs regular"]]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Shadow token", "--shadow-menu"],
                ["Shadow value", tokens["--shadow-menu"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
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
    </ComponentInspector>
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
        >
          {kind === "progress" ? (
            <MenuProgress
              indicator="40%"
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
                  <MenuItemSwitch active={false} />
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
