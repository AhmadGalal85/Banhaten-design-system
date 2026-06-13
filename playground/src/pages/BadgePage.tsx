import * as React from "react"
import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  BookmarkIcon,
} from "lucide-react"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import {
  badgeColors,
  badgeSizes,
  badgeStyles,
  badgeTypes,
  type BadgeColor,
  type BadgeSize,
  type BadgeStyle,
  type BadgeType,
} from "./shared/specs"

export function BadgePage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="badge" className="border-b border-border py-8">
                <ComponentPageHeader
                  title="Badge"
                  description="Focused inspection page for badge styles, accent colors, types, sizes, icon composition, numeric badges, and RTL behavior."
                />

      <RegistryComponentDocs componentId="badge" />
                <BadgeZoomInspector tokens={tokens} />
    
                <SectionHeader
                  title="Badge"
                  description="Status labels, metadata, icon and spinner composition, links, sizes, and bilingual RTL behavior."
                />
    
                <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Styles and colors</h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {badgeColors.map((color) => (
                        <BadgeVariantPreview key={color.id} color={color} />
                      ))}
                    </div>
                  </div>
    
                  <div className="grid gap-5">
                    <div className="rounded-md border border-border bg-card p-4">
                      <h3 className="text-sm font-semibold">Composition</h3>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <Badge
                          data-audit-badge
                          badgeStyle="solid"
                          color="green"
                          type="leading-icon"
                        >
                          <BadgeCheckIcon data-icon="inline-start" />
                          Verified
                        </Badge>
                        <Badge
                          data-audit-badge
                          badgeStyle="outline"
                          color="neutral"
                          type="leading-icon"
                        >
                          <BookmarkIcon data-icon="inline-start" />
                          Bookmark
                        </Badge>
                        <Badge data-audit-badge color="sky" type="leading-icon">
                          <Spinner data-icon="inline-start" />
                          Syncing
                        </Badge>
                        <Badge
                          data-audit-badge
                          aria-invalid
                          badgeStyle="outline"
                          color="danger"
                        >
                          Needs review
                        </Badge>
                        <Badge data-audit-badge color="purple" type="dot">
                          Live
                        </Badge>
                        <Badge data-audit-badge color="rose" showNumber>
                          2
                        </Badge>
                        <Badge
                          data-audit-badge
                          asChild
                          badgeStyle="outline"
                          color="blue"
                          type="trailing-icon"
                        >
                          <a href="#badge">
                            Open
                            <ArrowUpRightIcon
                              data-icon="inline-end"
                              data-rtl-flip="true"
                            />
                          </a>
                        </Badge>
                      </div>
                    </div>
    
                    <div className="rounded-md border border-border bg-card p-4">
                      <h3 className="text-sm font-semibold">Sizes</h3>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {badgeSizes.map((size) => (
                          <Badge
                            key={size.id}
                            data-audit-badge
                            data-size={size.id}
                            size={size.id}
                          >
                            {size.label}
                          </Badge>
                        ))}
                      </div>
                    </div>
    
                    <div dir="rtl" className="rounded-md border border-border bg-card p-4">
                      <h3 className="text-sm font-semibold">RTL</h3>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <Badge data-audit-badge badgeStyle="solid" color="blue">
                          نشط
                        </Badge>
                        <Badge
                          data-audit-badge
                          badgeStyle="solid"
                          color="green"
                          type="leading-icon"
                        >
                          <BadgeCheckIcon data-icon="inline-start" />
                          متحقق
                        </Badge>
                        <Badge data-audit-badge color="amber">
                          قيد المراجعة
                        </Badge>
                        <Badge data-audit-badge badgeStyle="outline">
                          English status
                        </Badge>
                        <Badge
                          data-audit-badge
                          asChild
                          badgeStyle="outline"
                          color="blue"
                          type="trailing-icon"
                        >
                          <a href="#badge">
                            متابعة
                            <ArrowUpRightIcon
                              data-icon="inline-end"
                              data-rtl-flip="true"
                            />
                          </a>
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
  )
}

function BadgeZoomInspector({ tokens }: { tokens: Record<string, string> }) {
  const [badgeStyle, setBadgeStyle] = React.useState<BadgeStyle>("light")
  const [color, setColor] = React.useState<BadgeColor>("blue")
  const [type, setType] = React.useState<BadgeType>("leading-icon")
  const [size, setSize] = React.useState<BadgeSize>("sm")
  const [showNumber, setShowNumber] = React.useState(false)
  const [zoom, setZoom] = React.useState(2)
  const selectedColor =
    badgeColors.find((item) => item.id === color) || badgeColors[0]
  const selectedSize =
    badgeSizes.find((item) => item.id === size) || badgeSizes[0]

  return (
    <ComponentInspector
      id="badge-inspector"
      description="Inspect one badge at a larger scale with style, color, type, size, and numeric mode."
      canvasTitle="Badge Canvas"
      canvasSummary={`${badgeStyle} / ${color} / ${showNumber ? "number" : type} / ${size}`}
      selectedNode="Badge"
      controls={
        <>
          <ControlGroup label="Style">
            {badgeStyles.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={badgeStyle === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setBadgeStyle(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Color">
            {badgeColors.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={color === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setColor(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Type">
            {badgeTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={type === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setType(item.id)
                  setShowNumber(false)
                }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              type="button"
              variant={showNumber ? "default" : "outline"}
              size="sm"
              onClick={() => setShowNumber((value) => !value)}
            >
              Number
            </Button>
          </ControlGroup>
          <ControlGroup label="Size">
            {badgeSizes.map((item) => (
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
          <ZoomControl value={zoom} onChange={setZoom} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Style", badgeStyle],
                ["Color", selectedColor.label],
                ["Type", showNumber ? "number" : type],
                ["Size", selectedSize.label],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Height", selectedSize.expectedHeight],
                ["Radius", tokens["--bh-radius-full"] || "-"],
                ["Gap", tokens["--bh-space-xs-4"] || "-"],
                ["Padding", tokens["--bh-space-md-8"] || "-"],
                ["Icon", tokens["--bh-space-3xl-16"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                [
                  "Type",
                  size === "lg"
                    ? tokens["--bh-text-body-2xs-medium-font-size"] || "-"
                    : tokens["--bh-text-body-3xs-medium-font-size"] || "-",
                ],
                [
                  "Line",
                  size === "lg"
                    ? tokens["--bh-text-body-2xs-medium-line-height"] || "-"
                    : tokens["--bh-text-body-3xs-medium-line-height"] || "-",
                ],
                [
                  "Weight",
                  size === "lg"
                    ? tokens["--bh-text-body-2xs-medium-font-weight"] || "-"
                    : tokens["--bh-text-body-3xs-medium-font-weight"] || "-",
                ],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={200} baseHeight={72}>
        <Badge
          data-audit-badge
          badgeStyle={badgeStyle}
          color={color}
          showNumber={showNumber}
          size={size}
          type={type}
        >
          {showNumber ? (
            "2"
          ) : type === "leading-icon" ? (
            <>
              <BadgeCheckIcon data-icon="inline-start" />
              {selectedColor.label}
            </>
          ) : type === "trailing-icon" ? (
            <>
              {selectedColor.label}
              <ArrowUpRightIcon
                data-icon="inline-end"
                data-rtl-flip="true"
              />
            </>
          ) : (
            selectedColor.label
          )}
        </Badge>
      </ZoomStage>
    </ComponentInspector>
  )
}

function BadgeVariantPreview({
  color,
}: {
  color: (typeof badgeColors)[number]
}) {
  return (
    <div className="grid min-w-0 gap-2 rounded-md border border-border bg-background p-3">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="text-sm font-medium">{color.label}</p>
        <p className="text-xs text-muted-foreground">{color.id}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {badgeStyles.map((style) => (
          <Badge
            key={`${color.id}-${style.id}`}
            data-audit-badge
            badgeStyle={style.id}
            color={color.id}
          >
            {style.label}
          </Badge>
        ))}
      </div>
    </div>
  )
}
