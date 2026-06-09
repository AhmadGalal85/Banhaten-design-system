import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Slideout,
  SlideoutFiltersExample,
  SlideoutPaymentDetailExample,
  SlideoutPaymentFormExample,
  SlideoutUserProfileExample,
  type SlideoutBreakpoint,
  type SlideoutSize,
} from "@/banban-components/Slideout"
import {
  ComponentInspector,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "../../playground/shared"
import { DemoCard } from "./shared"

type SlideoutContent = "filters" | "profile" | "payment-detail" | "payment-form"

const slideoutSizes: SlideoutSize[] = ["small", "medium", "large"]
const slideoutBreakpoints: SlideoutBreakpoint[] = ["desktop", "mobile"]
const slideoutContentOptions: { id: SlideoutContent; label: string }[] = [
  { id: "filters", label: "Filters" },
  { id: "profile", label: "Profile" },
  { id: "payment-detail", label: "Payment detail" },
  { id: "payment-form", label: "Payment form" },
]

export function SlideoutPage() {
  const examples: Array<{
    breakpoint: SlideoutBreakpoint
    children: React.ReactNode
    footer?: boolean
    rtl: boolean
    size: SlideoutSize
    title: string
  }> = [
    {
      title: "Desktop filters",
      size: "small",
      breakpoint: "desktop",
      rtl: false,
      children: <SlideoutFiltersExample />,
    },
    {
      title: "Desktop filters RTL",
      size: "small",
      breakpoint: "desktop",
      rtl: true,
      children: <SlideoutFiltersExample rtl />,
    },
    {
      title: "Desktop profile",
      size: "medium",
      breakpoint: "desktop",
      rtl: false,
      children: <SlideoutUserProfileExample />,
    },
    {
      title: "Desktop payment",
      size: "large",
      breakpoint: "desktop",
      rtl: true,
      children: <SlideoutPaymentDetailExample rtl />,
    },
    {
      title: "Mobile payment form",
      size: "large",
      breakpoint: "mobile",
      rtl: false,
      children: <SlideoutPaymentFormExample />,
    },
    {
      title: "Mobile profile RTL",
      size: "medium",
      breakpoint: "mobile",
      rtl: true,
      children: <SlideoutUserProfileExample rtl />,
    },
  ]

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <SlideoutInspector />

      <section>
        <SectionHeader
          title="Slideout Matrix"
          description="Desktop and mobile panels with header actions, footer actions, slotted content, and RTL coverage."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {examples.map((example) => (
            <DemoCard key={example.title} title={example.title}>
              <div className="max-h-[760px] overflow-auto rounded-md bg-background p-3">
                <Slideout
                  breakpoint={example.breakpoint}
                  footer={example.footer}
                  rtl={example.rtl}
                  size={example.size}
                >
                  {example.children}
                </Slideout>
              </div>
            </DemoCard>
          ))}
        </div>
      </section>
    </div>
  )
}

function SlideoutInspector() {
  const [size, setSize] = React.useState<SlideoutSize>("small")
  const [breakpoint, setBreakpoint] =
    React.useState<SlideoutBreakpoint>("desktop")
  const [content, setContent] = React.useState<SlideoutContent>("filters")
  const [rtl, setRtl] = React.useState(false)
  const [footer, setFooter] = React.useState(true)
  const [zoom, setZoom] = React.useState(0.9)

  return (
    <ComponentInspector
      id="slideout-inspector"
      description="Inspect one Slideout with size, breakpoint, slotted content, footer, and direction controls."
      canvasTitle="Slideout Canvas"
      canvasSummary={`${size} / ${breakpoint} / ${content} / ${rtl ? "RTL" : "LTR"}`}
      selectedNode="Slideout"
      controls={
        <>
          <ControlGroup label="Size">
            {slideoutSizes.map((item) => (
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
          <ControlGroup label="Breakpoint">
            {slideoutBreakpoints.map((item) => (
              <Button
                key={item}
                type="button"
                variant={breakpoint === item ? "default" : "outline"}
                size="sm"
                onClick={() => setBreakpoint(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Content">
            {slideoutContentOptions.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={content === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setContent(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Options">
            <Button
              type="button"
              variant={rtl ? "default" : "outline"}
              size="sm"
              onClick={() => setRtl((value) => !value)}
            >
              RTL
            </Button>
            <Button
              type="button"
              variant={footer ? "default" : "outline"}
              size="sm"
              onClick={() => setFooter((value) => !value)}
            >
              Footer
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
                ["Size", size],
                ["Breakpoint", breakpoint],
                ["Content", content],
                ["Direction", rtl ? "RTL" : "LTR"],
                ["Footer", footer ? "Shown" : "Hidden"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Slots">
            <InspectorPropertyRows
              rows={[
                ["Header action", "Shown"],
                ["Close action", "Shown"],
                ["Body", getSlideoutContentLabel(content)],
                ["Secondary action", footer ? "Shown" : "Hidden"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        baseWidth={breakpoint === "mobile" ? 390 : 560}
        baseHeight={720}
        direction={rtl ? "rtl" : "ltr"}
      >
        <div className="max-h-[700px] overflow-hidden">
          <Slideout
            breakpoint={breakpoint}
            footer={footer}
            rtl={rtl}
            size={size}
          >
            {renderSlideoutContent(content, rtl)}
          </Slideout>
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}

function renderSlideoutContent(content: SlideoutContent, rtl: boolean) {
  if (content === "profile") return <SlideoutUserProfileExample rtl={rtl} />
  if (content === "payment-detail") return <SlideoutPaymentDetailExample rtl={rtl} />
  if (content === "payment-form") return <SlideoutPaymentFormExample rtl={rtl} />

  return <SlideoutFiltersExample rtl={rtl} />
}

function getSlideoutContentLabel(content: SlideoutContent) {
  return slideoutContentOptions.find((item) => item.id === content)?.label || content
}
