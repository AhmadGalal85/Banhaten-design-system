import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Slideout,
  type SlideoutBreakpoint,
  type SlideoutSize,
} from "@/banban-components/Slideout"
import {
  SlideoutFiltersExample,
  SlideoutPaymentDetailExample,
  SlideoutPaymentFormExample,
  SlideoutUserProfileExample,
} from "./slideout-examples"
import {
  PropertySection,
  SectionHeader,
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

function getSlideoutChromeProps(rtl: boolean) {
  return rtl
    ? {
        actionLabel: "\u0625\u062c\u0631\u0627\u0621",
        closeLabel: "\u0625\u063a\u0644\u0627\u0642",
        primaryActionLabel: "\u062a\u0637\u0628\u064a\u0642",
        secondaryActionLabel: "\u0625\u0644\u063a\u0627\u0621",
        title: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646",
      }
    : {
        actionLabel: "Action",
        closeLabel: "Close",
        primaryActionLabel: "Apply",
        secondaryActionLabel: "Cancel",
        title: "Heading",
      }
}

export default function SlideoutPage() {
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
      children: <SlideoutFiltersExample dir="rtl" />,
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
      children: <SlideoutPaymentDetailExample dir="rtl" />,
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
      children: <SlideoutUserProfileExample dir="rtl" />,
    },
  ]

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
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
                  {...getSlideoutChromeProps(example.rtl)}
                  breakpoint={example.breakpoint}
                  dir={example.rtl ? "rtl" : "ltr"}
                  footer={example.footer}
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
function renderSlideoutContent(content: SlideoutContent, rtl: boolean) {
  const dir = rtl ? "rtl" : "ltr"

  if (content === "profile") return <SlideoutUserProfileExample dir={dir} />
  if (content === "payment-detail") return <SlideoutPaymentDetailExample dir={dir} />
  if (content === "payment-form") return <SlideoutPaymentFormExample dir={dir} />

  return <SlideoutFiltersExample dir={dir} />
}

function getSlideoutContentLabel(content: SlideoutContent) {
  return slideoutContentOptions.find((item) => item.id === content)?.label || content
}
