import { RocketIcon } from "lucide-react"

import {
  Banner,
  type BannerColor,
  type BannerContent,
  type BannerSize,
  type BannerType,
} from "@/banban-components/Banner"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"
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

const bannerCopy = {
  actionLabel: "Get alerts",
  ariaLabel: "Announcement banner",
  closeLabel: "Dismiss banner",
  description: "Trains from Banha run 20 minutes late.",
  inputAriaLabel: "Email address",
  inputPlaceholder: "ahmed@ahmedgalal.com",
  linkLabel: "Live times",
  title: "Delays on the Cairo line",
}

// Colors and Content tell their own stories, as on the Figma Banner page.
const marketBannerCopy = {
  ...bannerCopy,
  actionLabel: "Directions",
  description: "Fresh from Moshtohor Farms until noon.",
  title: "The Friday market is open",
}

const payrollBannerCopy = {
  ...bannerCopy,
  actionLabel: "View payroll",
  description: "Late entries move to December.",
  title: "Payroll closes on Thursday",
}

const rtlBannerCopy = {
  actionLabel: "فعّل التنبيهات",
  ariaLabel: "شريط إعلان",
  closeLabel: "إغلاق",
  description: "القطارات من بنها متأخرة نحو 20 دقيقة.",
  inputAriaLabel: "البريد الإلكتروني",
  inputPlaceholder: "ahmed@ahmedgalal.com",
  linkLabel: "عرض المواعيد",
  title: "تأخير على خط القاهرة",
}

const baseCode = `import { Banner } from "@/components/ui/expanded/Banner"

export function BannerBase() {
  return (
    <Banner
      ariaLabel="Announcement banner"
      closeLabel="Dismiss banner"
      linkLabel="Live times"
      title="Delays on the Cairo line"
    />
  )
}`

const typesCode = `<div className="grid w-full gap-4">
  <Banner {...bannerCopy} type="slim" />
  <Banner {...bannerCopy} type="single-action-inline" />
  <Banner {...bannerCopy} type="single-action" />
  <Banner {...bannerCopy} type="input" />
</div>`

const sizesCode = `<div className="grid w-full gap-4">
  <Banner {...bannerCopy} size="floating" type="single-action" />
  <Banner {...bannerCopy} size="full-width" type="single-action" />
</div>`

const colorsCode = `<div className="grid w-full gap-4">
  <Banner {...marketBannerCopy} color="brand" type="single-action-inline" />
  <Banner {...marketBannerCopy} color="grey" type="single-action-inline" />
  <Banner {...marketBannerCopy} color="brand-light" type="single-action-inline" />
</div>`

const contentCode = `<div className="grid w-full gap-4">
  <Banner {...payrollBannerCopy} content="title" type="single-action" />
  <Banner {...payrollBannerCopy} content="title-description" type="single-action" />
</div>`

const iconsCode = `<div className="grid w-full gap-4">
  <Banner {...bannerCopy} type="single-action-inline" />
  <Banner
    {...bannerCopy}
    color="grey"
    icon={
      <RocketIcon
        aria-hidden="true"
        className="ds-banner__icon"
        strokeWidth="var(--bh-icon-stroke-210)"
      />
    }
    type="single-action-inline"
  />
  <Banner
    {...bannerCopy}
    color="brand-light"
    showIcon={false}
    type="single-action-inline"
  />
</div>`

const rtlCode = `<div dir="rtl" className="grid w-full gap-4">
  <Banner {...rtlBannerCopy} dir="rtl" type="slim" />
  <Banner
    {...rtlBannerCopy}
    content="title-description"
    dir="rtl"
    type="single-action-inline"
  />
  <Banner {...rtlBannerCopy} color="grey" dir="rtl" type="single-action" />
  <Banner {...rtlBannerCopy} color="brand-light" dir="rtl" type="input" />
</div>`

const matrixCode = `const bannerTypes: BannerType[] = ["slim", "single-action-inline", "single-action", "input"]
const bannerSizes: BannerSize[] = ["floating", "full-width"]
const bannerColors: BannerColor[] = ["brand", "grey", "brand-light"]
const bannerContents: BannerContent[] = ["title", "title-description"]

<MatrixFrame label="Banner matrix">
  {bannerSizes.map((size) =>
    bannerColors.map((color) =>
      bannerContents.map((content) =>
        bannerTypes.map((type) => (
          <Banner
            {...bannerCopy}
            color={color}
            content={content}
            key={\`\${size}-\${color}-\${content}-\${type}\`}
            size={size}
            type={type}
          />
        )),
      ),
    ),
  )}
</MatrixFrame>`

function BannerMatrix({ dir = "ltr" }: { dir?: "ltr" | "rtl" }) {
  const copy = dir === "rtl" ? rtlBannerCopy : bannerCopy

  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      {bannerSizes.map((size) => (
        <section className="grid gap-[var(--bh-space-4xl-20)]" key={size}>
          <h3 className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] text-[var(--bh-content-subtle)]">
            {size}
          </h3>
          {bannerColors.map((color) => (
            <div className="grid gap-[var(--bh-space-xl-12)]" key={color}>
              {bannerContents.map((content) =>
                bannerTypes.map((type) => (
                  <Banner
                    {...copy}
                    color={color}
                    content={content}
                    dir={dir}
                    key={`${size}-${color}-${content}-${type}`}
                    showInlineAction={!(type === "slim" && color === "brand-light")}
                    size={size}
                    type={type}
                  />
                )),
              )}
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

export default function BannerPage() {
  return (
    <ComponentDocPage
      componentId="banner"
      title="Banner"
      description="Full-bleed announcement surface: slim, inline-action, single-action, and input types across floating and full-width sizes, three brand colors, title and description content, and bilingual RTL layout."
      base={{
        children: (
          <Banner
            ariaLabel="Announcement banner"
            closeLabel="Dismiss banner"
            linkLabel="Live times"
            title="Delays on the Cairo line"
          />
        ),
        code: baseCode,
        description:
          "A floating brand banner carrying a title, an inline link, and a dismiss control. Everything below varies one axis of this component.",
      }}
      anatomy={{
        options: [
          {
            id: "type",
            label: "Type",
            values: bannerTypes.map((type) => ({ id: type, label: type })),
          },
          {
            id: "size",
            label: "Size",
            values: bannerSizes.map((size) => ({ id: size, label: size })),
          },
          {
            id: "color",
            label: "Color",
            values: bannerColors.map((color) => ({ id: color, label: color })),
          },
          {
            id: "content",
            label: "Content",
            values: bannerContents.map((content) => ({
              id: content,
              label: content,
            })),
          },
        ],
        render: (selection) => (
          <Banner
            actionLabel="Get alerts"
            ariaLabel="Banner anatomy"
            closeLabel="Dismiss banner"
            color={selection.color as BannerColor}
            content={selection.content as BannerContent}
            description="20 minutes late"
            inputAriaLabel="Email address"
            inputPlaceholder="Email"
            linkLabel="Live times"
            size={selection.size as BannerSize}
            title="Train delayed"
            type={selection.type as BannerType}
          />
        ),
      }}
      alternatives={bannerAlternatives}
    />
  )
}

const bannerAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Types",
    description:
      "Slim keeps a link affordance inline, single-action-inline promotes it to a button, single-action moves the button into a trailing group, and input pairs a field with the action.",
    code: typesCode,
    children: (
      <div className="grid w-full gap-4">
        {bannerTypes.map((type) => (
          <Banner key={type} {...bannerCopy} type={type} />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Floating rounds its corners and picks up the component shadow; full-width squares off so the banner can sit flush against an app frame.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-4">
        {bannerSizes.map((size) => (
          <Banner
            key={size}
            {...bannerCopy}
            size={size}
            type="single-action"
          />
        ))}
      </div>
    ),
  },
  {
    id: "colors",
    title: "Colors",
    description:
      "Brand inverts the content color on a solid brand surface, grey adds a subtle border on a muted surface, and brand-light tints the surface while keeping default content.",
    code: colorsCode,
    children: (
      <div className="grid w-full gap-4">
        {bannerColors.map((color) => (
          <Banner
            key={color}
            {...marketBannerCopy}
            color={color}
            type="single-action-inline"
          />
        ))}
      </div>
    ),
  },
  {
    id: "content",
    title: "Content",
    description:
      "Title renders a single message line; title-description splits the message into a semibold title and a regular description joined by a middot separator.",
    code: contentCode,
    children: (
      <div className="grid w-full gap-4">
        {bannerContents.map((content) => (
          <Banner
            key={content}
            {...payrollBannerCopy}
            content={content}
            type="single-action"
          />
        ))}
      </div>
    ),
  },
  {
    id: "icons",
    title: "Icons",
    description:
      "The leading megaphone is the default, `icon` swaps in any glyph that inherits the banner content color, and `showIcon={false}` removes the slot entirely.",
    code: iconsCode,
    children: (
      <div className="grid w-full gap-4">
        <Banner {...bannerCopy} type="single-action-inline" />
        <Banner
          {...bannerCopy}
          color="grey"
          icon={
            <RocketIcon
              aria-hidden="true"
              className="ds-banner__icon"
              strokeWidth="var(--bh-icon-stroke-210)"
            />
          }
          type="single-action-inline"
        />
        <Banner
          {...bannerCopy}
          color="brand-light"
          showIcon={false}
          type="single-action-inline"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic copy mirrors the icon side, the inline action, the input group, and the dismiss control with no per-locale overrides.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-4">
        <Banner {...rtlBannerCopy} dir="rtl" type="slim" />
        <Banner
          {...rtlBannerCopy}
          content="title-description"
          dir="rtl"
          type="single-action-inline"
        />
        <Banner {...rtlBannerCopy} color="grey" dir="rtl" type="single-action" />
        <Banner
          {...rtlBannerCopy}
          color="brand-light"
          dir="rtl"
          type="input"
        />
      </div>
    ),
  },
  {
    id: "matrix",
    title: "Variant matrix",
    description:
      "Every combination of the exported BannerType, BannerSize, BannerColor, and BannerContent unions, rendered in both directions. Adding a member to any union adds a row here automatically.",
    code: matrixCode,
    children: (
      <div className="grid w-full min-w-0 gap-[var(--bh-space-8xl-48)]">
        <MatrixFrame label="Banner matrix">
          <BannerMatrix />
        </MatrixFrame>
        <MatrixFrame label="Banner matrix (RTL)">
          <BannerMatrix dir="rtl" />
        </MatrixFrame>
      </div>
    ),
  },
]
