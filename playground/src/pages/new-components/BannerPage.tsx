import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Banner,
  type BannerColor,
  type BannerContent,
  type BannerDirection,
  type BannerSize,
  type BannerType,
} from "@/banban-components/Banner"
import { BannerBoard } from "@/banban-components/BannerBoard"
import {
  ComponentInspector,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "../../playground/shared"
import { MatrixFrame } from "./shared"

const bannerTypes: BannerType[] = [
  "slim",
  "single-action-inline",
  "single-action",
  "input",
]
const bannerSizes: BannerSize[] = ["floating", "full-width"]
const bannerColors: BannerColor[] = ["brand", "grey", "brand-light"]
const bannerContents: BannerContent[] = ["title", "title-description"]
const bannerDirections: BannerDirection[] = ["ltr", "rtl"]

export function BannerPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <BannerInspector />

      <section>
        <SectionHeader
          title="Banner Matrix"
          description="Slim, action, inline-action, input, floating, full-width, brand, grey, brand-light, and RTL banner states."
        />
        <div className="mt-5">
          <MatrixFrame label="Banner matrix">
            <BannerBoard />
          </MatrixFrame>
        </div>
      </section>
    </div>
  )
}

function BannerInspector() {
  const [type, setType] = React.useState<BannerType>("slim")
  const [size, setSize] = React.useState<BannerSize>("floating")
  const [color, setColor] = React.useState<BannerColor>("brand")
  const [content, setContent] = React.useState<BannerContent>("title")
  const [dir, setDir] = React.useState<BannerDirection>("ltr")
  const [showIcon, setShowIcon] = React.useState(true)
  const [zoom, setZoom] = React.useState(0.9)

  return (
    <ComponentInspector
      id="banner-inspector"
      description="Inspect one Banner with type, size, color, content density, direction, and icon controls."
      canvasTitle="Banner Canvas"
      canvasSummary={`${type} / ${size} / ${color} / ${content} / ${dir.toUpperCase()}`}
      selectedNode="Banner"
      controls={
        <>
          <ControlGroup label="Type">
            {bannerTypes.map((item) => (
              <Button
                key={item}
                type="button"
                variant={type === item ? "default" : "outline"}
                size="sm"
                onClick={() => setType(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Size">
            {bannerSizes.map((item) => (
              <Button
                key={item}
                type="button"
                variant={size === item ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Color">
            {bannerColors.map((item) => (
              <Button
                key={item}
                type="button"
                variant={color === item ? "default" : "outline"}
                size="sm"
                onClick={() => setColor(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Content">
            {bannerContents.map((item) => (
              <Button
                key={item}
                type="button"
                variant={content === item ? "default" : "outline"}
                size="sm"
                onClick={() => setContent(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Direction">
            {bannerDirections.map((item) => (
              <Button
                key={item}
                type="button"
                variant={dir === item ? "default" : "outline"}
                size="sm"
                onClick={() => setDir(item)}
              >
                {item.toUpperCase()}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Options">
            <Button
              type="button"
              variant={showIcon ? "default" : "outline"}
              size="sm"
              onClick={() => setShowIcon((value) => !value)}
            >
              Icon
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={0.5} max={1.5} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Type", type],
                ["Size", size],
                ["Color", color],
                ["Content", content],
                ["Direction", dir.toUpperCase()],
              ]}
            />
          </PropertySection>
          <PropertySection title="Composition">
            <InspectorPropertyRows
              rows={[
                ["Icon", showIcon ? "Shown" : "Hidden"],
                ["Inline action", type === "slim" || type === "single-action-inline" ? "Shown" : "Hidden"],
                ["Close action", "Shown"],
                ["Input", type === "input" ? "Shown" : "Hidden"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={980} baseHeight={120} direction={dir}>
        <div className="w-[920px]">
          <Banner
            color={color}
            content={content}
            dir={dir}
            showIcon={showIcon}
            size={size}
            type={type}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
