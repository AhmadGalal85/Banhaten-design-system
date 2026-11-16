import * as React from "react"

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
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"
import { DemoCard } from "./shared"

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

const desktopCode = `<div className="grid gap-5 xl:grid-cols-2">
  <Slideout
    {...getSlideoutChromeProps(false)}
    breakpoint="desktop"
    dir="ltr"
    size="small"
  >
    <SlideoutFiltersExample />
  </Slideout>

  <Slideout
    {...getSlideoutChromeProps(false, "profile")}
    breakpoint="desktop"
    dir="ltr"
    size="medium"
  >
    <SlideoutUserProfileExample />
  </Slideout>
</div>`

const mobileCode = `<Slideout
  {...getSlideoutChromeProps(false, "payment")}
  breakpoint="mobile"
  dir="ltr"
  size="large"
>
  <SlideoutPaymentFormExample />
</Slideout>`

const sizesCode = `{["small", "medium", "large"].map((size) => (
  <Slideout
    key={size}
    {...getSlideoutChromeProps(false)}
    breakpoint="desktop"
    dir="ltr"
    size={size}
  >
    <p>Showing all client tasks</p>
  </Slideout>
))}`

const chromeCode = `<Slideout
  breakpoint="desktop"
  closeLabel="Close"
  dir="ltr"
  headerAction={false}
  primaryActionLabel="Apply"
  secondaryActionLabel="Cancel"
  size="small"
  title="Filters"
>
  <p>No header action</p>
</Slideout>

<Slideout
  actionLabel="Clear all"
  breakpoint="desktop"
  closeLabel="Close"
  dir="ltr"
  footer={false}
  primaryActionLabel="Apply"
  secondaryActionLabel="Cancel"
  size="small"
  title="Filters"
>
  <p>No footer</p>
</Slideout>

<Slideout
  actionLabel="Clear all"
  breakpoint="desktop"
  closeLabel="Close"
  dir="ltr"
  primaryActionLabel="Apply"
  secondaryAction={false}
  secondaryActionLabel="Cancel"
  size="small"
  title="Filters"
>
  <p>Primary action only</p>
</Slideout>`

const rtlCode = `<Slideout
  {...getSlideoutChromeProps(true)}
  breakpoint="desktop"
  dir="rtl"
  size="small"
>
  <SlideoutFiltersExample dir="rtl" />
</Slideout>

<Slideout
  {...getSlideoutChromeProps(true, "payment")}
  breakpoint="desktop"
  dir="rtl"
  size="large"
>
  <SlideoutPaymentDetailExample dir="rtl" />
</Slideout>

<Slideout
  {...getSlideoutChromeProps(true, "profile")}
  breakpoint="mobile"
  dir="rtl"
  size="medium"
>
  <SlideoutUserProfileExample dir="rtl" />
</Slideout>`

export default function SlideoutPage() {
  return (
    <ComponentDocPage
      componentId="slideout"
      title="Slideout"
      description="Presentational side-panel surface with desktop and mobile breakpoints, three panel widths, owned header and footer actions, slotted filter, profile and payment content, and full RTL coverage. Use Sheet or Modal when the panel must behave as an overlay."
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
 * The panel is a fixed-height surface, so every preview gets the same scroll
 * frame the matrix used before this page moved to the shared shell.
 */
function SlideoutFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-h-[760px] overflow-auto rounded-md bg-background p-3">
      {children}
    </div>
  )
}

const slideoutAlternatives: DocAlternative[] = [
  {
    id: "desktop",
    title: "Desktop panels",
    description:
      "Small panel holding the filter stack and medium panel holding the user profile, both at the desktop breakpoint with header and footer actions.",
    code: desktopCode,
    children: (
      <div className="grid gap-5 xl:grid-cols-2">
        <DemoCard title="Desktop filters">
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
        </DemoCard>

        <DemoCard title="Desktop profile">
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
        </DemoCard>
      </div>
    ),
  },
  {
    id: "mobile",
    title: "Mobile panel",
    description:
      "The mobile breakpoint drops the outer gutter and the panel radius so the surface can sit flush against the viewport edge.",
    code: mobileCode,
    children: (
      <DemoCard title="Mobile payment form">
        <SlideoutFrame>
          <Slideout
            {...getSlideoutChromeProps(false, "payment")}
            breakpoint="mobile"
            dir="ltr"
            size="large"
          >
            <SlideoutPaymentFormExample />
          </Slideout>
        </SlideoutFrame>
      </DemoCard>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Small, medium, and large panel widths side by side with identical chrome, so only the panel width token changes.",
    code: sizesCode,
    children: (
      <div className="grid gap-5 xl:grid-cols-2 2xl:grid-cols-3">
        {slideoutSizes.map((size) => (
          <DemoCard key={size} title={size}>
            <SlideoutFrame>
              <Slideout
                {...getSlideoutChromeProps(false)}
                breakpoint="desktop"
                dir="ltr"
                size={size}
              >
                <p>Showing all client tasks</p>
              </Slideout>
            </SlideoutFrame>
          </DemoCard>
        ))}
      </div>
    ),
  },
  {
    id: "chrome",
    title: "Header and footer chrome",
    description:
      "`headerAction`, `footer`, and `secondaryAction` each remove one control without changing the panel geometry.",
    code: chromeCode,
    children: (
      <div className="grid gap-5 xl:grid-cols-2 2xl:grid-cols-3">
        <DemoCard title="No header action">
          <SlideoutFrame>
            <Slideout
              breakpoint="desktop"
              closeLabel="Close"
              dir="ltr"
              headerAction={false}
              primaryActionLabel="Apply"
              secondaryActionLabel="Cancel"
              size="small"
              title="Filters"
            >
              <p>No header action</p>
            </Slideout>
          </SlideoutFrame>
        </DemoCard>

        <DemoCard title="No footer">
          <SlideoutFrame>
            <Slideout
              actionLabel="Clear all"
              breakpoint="desktop"
              closeLabel="Close"
              dir="ltr"
              footer={false}
              primaryActionLabel="Apply"
              secondaryActionLabel="Cancel"
              size="small"
              title="Filters"
            >
              <p>No footer</p>
            </Slideout>
          </SlideoutFrame>
        </DemoCard>

        <DemoCard title="Primary action only">
          <SlideoutFrame>
            <Slideout
              actionLabel="Clear all"
              breakpoint="desktop"
              closeLabel="Close"
              dir="ltr"
              primaryActionLabel="Apply"
              secondaryAction={false}
              secondaryActionLabel="Cancel"
              size="small"
              title="Filters"
            >
              <p>Primary action only</p>
            </Slideout>
          </SlideoutFrame>
        </DemoCard>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic chrome and slotted content across both breakpoints: the close button, header action, footer buttons, and every slotted row mirror without a per-locale override.",
    code: rtlCode,
    children: (
      <div className="grid gap-5 xl:grid-cols-2">
        <DemoCard title="Desktop filters RTL">
          <SlideoutFrame>
            <Slideout
              {...getSlideoutChromeProps(true)}
              breakpoint="desktop"
              dir="rtl"
              size="small"
            >
              <SlideoutFiltersExample dir="rtl" />
            </Slideout>
          </SlideoutFrame>
        </DemoCard>

        <DemoCard title="Desktop payment RTL">
          <SlideoutFrame>
            <Slideout
              {...getSlideoutChromeProps(true, "payment")}
              breakpoint="desktop"
              dir="rtl"
              size="large"
            >
              <SlideoutPaymentDetailExample dir="rtl" />
            </Slideout>
          </SlideoutFrame>
        </DemoCard>

        <DemoCard title="Mobile profile RTL">
          <SlideoutFrame>
            <Slideout
              {...getSlideoutChromeProps(true, "profile")}
              breakpoint="mobile"
              dir="rtl"
              size="medium"
            >
              <SlideoutUserProfileExample dir="rtl" />
            </Slideout>
          </SlideoutFrame>
        </DemoCard>
      </div>
    ),
  },
]
