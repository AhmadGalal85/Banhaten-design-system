import * as React from "react"

import {
  Slideout,
  type SlideoutBreakpoint,
  type SlideoutSize,
} from "@/banban-components/Slideout"
import { Button } from "@/components/ui/button"
import {
  SlideoutFiltersExample,
  SlideoutPaymentDetailExample,
  SlideoutPaymentFormExample,
  SlideoutUserProfileExample,
} from "./slideout-examples"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const slideoutSizes: SlideoutSize[] = ["small", "medium", "large"]
const slideoutBreakpoints: SlideoutBreakpoint[] = ["desktop", "mobile"]

type SlideoutPanel = "filters" | "payment" | "profile"

// Each slotted panel gets a heading, header action and primary action that fit it.
const slideoutChrome = {
  ltr: {
    filters: { actionLabel: "Clear all", primaryActionLabel: "Apply", title: "Filters" },
    payment: { actionLabel: "Share", primaryActionLabel: "Done", title: "Payment" },
    profile: { actionLabel: "Edit", primaryActionLabel: "Done", title: "Profile" },
  },
  rtl: {
    filters: { actionLabel: "مسح الكل", primaryActionLabel: "تطبيق", title: "عوامل التصفية" },
    payment: { actionLabel: "مشاركة", primaryActionLabel: "تم", title: "الدفعة" },
    profile: { actionLabel: "تعديل", primaryActionLabel: "تم", title: "الملف الشخصي" },
  },
} as const

function getSlideoutChromeProps(rtl: boolean, panel: SlideoutPanel = "filters") {
  return rtl
    ? {
        ...slideoutChrome.rtl[panel],
        closeLabel: "إغلاق",
        secondaryActionLabel: "إلغاء",
      }
    : {
        ...slideoutChrome.ltr[panel],
        closeLabel: "Close",
        secondaryActionLabel: "Cancel",
      }
}

// Writes a panel's code with its chrome props spelled out, so it matches the preview.
function panelCode({
  body,
  extra = [],
  panel = "filters",
  rtl = false,
  breakpoint = "desktop",
  size = "small",
}: {
  body: string
  extra?: string[]
  panel?: SlideoutPanel
  rtl?: boolean
  breakpoint?: SlideoutBreakpoint
  size?: SlideoutSize | string
}) {
  const chrome = getSlideoutChromeProps(rtl, panel)
  const props = [
    `actionLabel="${chrome.actionLabel}"`,
    `breakpoint="${breakpoint}"`,
    `closeLabel="${chrome.closeLabel}"`,
    `dir="${rtl ? "rtl" : "ltr"}"`,
    ...extra,
    `primaryActionLabel="${chrome.primaryActionLabel}"`,
    `secondaryActionLabel="${chrome.secondaryActionLabel}"`,
    size.startsWith("{") ? `size=${size}` : `size="${size}"`,
    `title="${chrome.title}"`,
  ]
  return `<Slideout
  ${props.join("\n  ")}
>
  ${body}
</Slideout>`
}

const baseCode = `import { Slideout } from "@/banban-components/Slideout"

export function SlideoutBase() {
  return (
    <Slideout
      actionLabel="Clear all"
      closeLabel="Close"
      primaryActionLabel="Apply"
      secondaryActionLabel="Cancel"
      title="Filters"
    >
      <p>Showing all client tasks</p>
    </Slideout>
  )
}`

const filtersCode = panelCode({ body: "<SlideoutFiltersExample />" })

const profileCode = panelCode({
  body: "<SlideoutUserProfileExample />",
  panel: "profile",
  size: "medium",
})

const paymentDetailCode = panelCode({
  body: "<SlideoutPaymentDetailExample />",
  panel: "payment",
  size: "large",
})

const mobileCode = panelCode({
  body: "<SlideoutPaymentFormExample />",
  breakpoint: "mobile",
  panel: "payment",
  size: "large",
})

const sizesCode = `<div className="flex flex-wrap items-start justify-center gap-8">
  {["small", "medium", "large"].map((size) => (
${panelCode({ body: "<p>Showing all client tasks</p>", extra: ["key={size}"], size: "{size}" })
  .split("\n")
  .map((line) => `    ${line}`)
  .join("\n")}
  ))}
</div>`

const withoutHeaderActionCode = panelCode({
  body: "<p>Showing all client tasks</p>",
  extra: ["headerAction={false}"],
})

const withoutFooterCode = panelCode({
  body: "<p>Showing all client tasks</p>",
  extra: ["footer={false}"],
})

const primaryOnlyCode = panelCode({
  body: "<p>Showing all client tasks</p>",
  extra: ["secondaryAction={false}"],
})

const dismissibleCode = `const [open, setOpen] = React.useState(true)

return open ? (
  <Slideout
    actionLabel="Clear all"
    breakpoint="desktop"
    closeLabel="Close"
    dir="ltr"
    onClose={() => setOpen(false)}
    onPrimaryAction={() => setOpen(false)}
    onSecondaryAction={() => setOpen(false)}
    primaryActionLabel="Apply"
    secondaryActionLabel="Cancel"
    size="small"
    title="Filters"
  >
    <p>Showing all client tasks</p>
  </Slideout>
) : (
  <Button onClick={() => setOpen(true)} size="sm" variant="outline">
    Show filters
  </Button>
)`

const rtlCode = panelCode({
  body: `<SlideoutUserProfileExample dir="rtl" />`,
  panel: "profile",
  rtl: true,
  size: "medium",
})

export default function SlideoutPage() {
  return (
    <ComponentDocPage
      componentId="slideout"
      title="Slideout"
      description="A side panel for details, filters or forms next to the page content."
      base={{
        children: (
          <SlideoutFrame>
            <Slideout
              {...getSlideoutChromeProps(false)}
              breakpoint="desktop"
              dir="ltr"
              size="small"
            >
              <p>Showing all client tasks</p>
            </Slideout>
          </SlideoutFrame>
        ),
        code: baseCode,
        description:
          "A small desktop panel with the default header action, close affordance, and both footer actions. Every alternative below varies one axis of this component.",
      }}
      anatomy={{
        description:
          "Measured from the live panel. Rows are the three panel widths; the breakpoint toggle re-measures the same panel, where mobile drops the outer gutter and squares off the panel radius.",
        options: [
          {
            id: "size",
            label: "Size",
            values: slideoutSizes.map((size) => ({ id: size, label: size })),
          },
          {
            id: "breakpoint",
            label: "Breakpoint",
            values: slideoutBreakpoints.map((breakpoint) => ({
              id: breakpoint,
              label: breakpoint,
            })),
          },
        ],
        render: (selection) => (
          <Slideout
            {...getSlideoutChromeProps(false)}
            breakpoint={selection.breakpoint as SlideoutBreakpoint}
            dir="ltr"
            size={selection.size as SlideoutSize}
          >
            <p>Showing all client tasks</p>
          </Slideout>
        ),
      }}
      alternatives={slideoutAlternatives}
    />
  )
}

/**
 * Docs only: the panel grows to fit its content and never gets wider than the
 * preview, so no example scrolls. In an app it keeps its fixed height and its
 * body scrolls.
 */
function SlideoutFrame({
  children,
  label,
}: {
  children: React.ReactNode
  label?: string
}) {
  return (
    <figure className="m-0 grid min-w-0 max-w-full justify-items-center gap-3 [&_.ds-slideout]:!h-auto [&_.ds-slideout]:!max-w-full">
      {label && (
        <figcaption className="text-sm font-medium text-[var(--bh-content-subtle)]">
          {label}
        </figcaption>
      )}
      {children}
    </figure>
  )
}

/** Panels at their real widths, wrapping to the next line when they don't fit. */
function SlideoutRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full min-w-0 flex-wrap items-start justify-center gap-8">
      {children}
    </div>
  )
}

function DismissibleExample() {
  const [open, setOpen] = React.useState(true)

  return open ? (
    <SlideoutFrame>
      <Slideout
        {...getSlideoutChromeProps(false)}
        breakpoint="desktop"
        dir="ltr"
        onClose={() => setOpen(false)}
        onPrimaryAction={() => setOpen(false)}
        onSecondaryAction={() => setOpen(false)}
        size="small"
      >
        <p>Showing all client tasks</p>
      </Slideout>
    </SlideoutFrame>
  ) : (
    <Button onClick={() => setOpen(true)} size="sm" variant="outline">
      Show filters
    </Button>
  )
}

const slideoutAlternatives: DocAlternative[] = [
  {
    id: "desktop",
    title: "Filters",
    code: filtersCode,
    children: (
      <SlideoutFrame>
        <Slideout
          {...getSlideoutChromeProps(false)}
          breakpoint="desktop"
          dir="ltr"
          size="small"
        >
          <SlideoutFiltersExample />
        </Slideout>
      </SlideoutFrame>
    ),
  },
  {
    id: "profile",
    title: "Profile",
    code: profileCode,
    children: (
      <SlideoutFrame>
        <Slideout
          {...getSlideoutChromeProps(false, "profile")}
          breakpoint="desktop"
          dir="ltr"
          size="medium"
        >
          <SlideoutUserProfileExample />
        </Slideout>
      </SlideoutFrame>
    ),
  },
  {
    id: "payment-details",
    title: "Payment details",
    code: paymentDetailCode,
    children: (
      <SlideoutFrame>
        <Slideout
          {...getSlideoutChromeProps(false, "payment")}
          breakpoint="desktop"
          dir="ltr"
          size="large"
        >
          <SlideoutPaymentDetailExample />
        </Slideout>
      </SlideoutFrame>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <SlideoutRow>
        {slideoutSizes.map((size) => (
          <SlideoutFrame key={size} label={size}>
            <Slideout
              {...getSlideoutChromeProps(false)}
              breakpoint="desktop"
              dir="ltr"
              size={size}
            >
              <p>Showing all client tasks</p>
            </Slideout>
          </SlideoutFrame>
        ))}
      </SlideoutRow>
    ),
  },
  {
    id: "mobile",
    title: "Mobile",
    code: mobileCode,
    children: (
      <SlideoutFrame>
        {/* A phone-width screen: the mobile panel fills whatever screen it sits in. */}
        <div className="w-full max-w-[var(--bh-width-sm-384)]">
          <Slideout
            {...getSlideoutChromeProps(false, "payment")}
            breakpoint="mobile"
            dir="ltr"
            size="large"
          >
            <SlideoutPaymentFormExample />
          </Slideout>
        </div>
      </SlideoutFrame>
    ),
  },
  {
    id: "chrome",
    title: "Without header action",
    code: withoutHeaderActionCode,
    children: (
      <SlideoutFrame>
        <Slideout
          {...getSlideoutChromeProps(false)}
          breakpoint="desktop"
          dir="ltr"
          headerAction={false}
          size="small"
        >
          <p>Showing all client tasks</p>
        </Slideout>
      </SlideoutFrame>
    ),
  },
  {
    id: "without-footer",
    title: "Without footer",
    code: withoutFooterCode,
    children: (
      <SlideoutFrame>
        <Slideout
          {...getSlideoutChromeProps(false)}
          breakpoint="desktop"
          dir="ltr"
          footer={false}
          size="small"
        >
          <p>Showing all client tasks</p>
        </Slideout>
      </SlideoutFrame>
    ),
  },
  {
    id: "primary-only",
    title: "Primary action only",
    code: primaryOnlyCode,
    children: (
      <SlideoutFrame>
        <Slideout
          {...getSlideoutChromeProps(false)}
          breakpoint="desktop"
          dir="ltr"
          secondaryAction={false}
          size="small"
        >
          <p>Showing all client tasks</p>
        </Slideout>
      </SlideoutFrame>
    ),
  },
  {
    id: "dismissible",
    title: "Dismissible",
    code: dismissibleCode,
    children: <DismissibleExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <SlideoutFrame>
        <Slideout
          {...getSlideoutChromeProps(true, "profile")}
          breakpoint="desktop"
          dir="rtl"
          size="medium"
        >
          <SlideoutUserProfileExample dir="rtl" />
        </Slideout>
      </SlideoutFrame>
    ),
  },
]
