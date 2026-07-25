import {
  ChevronRightIcon,
  FileTextIcon,
  FolderIcon,
  ShieldIcon,
  UserIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

const itemPhotoUrl = new URL("../assets/avatars/avatar-03.jpg", import.meta.url)
  .href

const itemSurfaces = [
  {
    id: "default",
    label: "Default",
    caption: "Transparent row on the page background",
  },
  { id: "muted", label: "Muted", caption: "Subtle neutral fill" },
  { id: "outline", label: "Outline", caption: "Raised fill with a hairline" },
] as const

const itemSizes = [
  { id: "sm", label: "sm", token: "--bh-item-min-height-sm" },
  { id: "md", label: "md", token: "--bh-item-min-height-md" },
  { id: "lg", label: "lg", token: "--bh-item-min-height-lg" },
] as const

const baseCode = `import { FileTextIcon } from "lucide-react"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

export function ItemBase() {
  return (
    <Item>
      <ItemMedia>
        <FileTextIcon aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Launch checklist</ItemTitle>
        <ItemDescription>Updated five minutes ago</ItemDescription>
      </ItemContent>
    </Item>
  )
}`

const variantsCode = `<ItemGroup aria-label="Item surfaces">
  <Item role="listitem" variant="default">
    <ItemMedia>
      <FileTextIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Default</ItemTitle>
      <ItemDescription>Transparent row on the page background</ItemDescription>
    </ItemContent>
  </Item>
  <Item role="listitem" variant="muted">
    {/* ... */}
  </Item>
  <Item role="listitem" variant="outline">
    {/* ... */}
  </Item>
</ItemGroup>`

const sizesCode = `<ItemGroup aria-label="Item sizes">
  <Item role="listitem" size="sm" variant="outline">
    <ItemMedia>
      <FileTextIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Size sm</ItemTitle>
      <ItemDescription>--bh-item-min-height-sm</ItemDescription>
    </ItemContent>
  </Item>
  <Item role="listitem" size="md" variant="outline">
    {/* ... */}
  </Item>
  <Item role="listitem" size="lg" variant="outline">
    {/* ... */}
  </Item>
</ItemGroup>`

const mediaCode = `<ItemGroup aria-label="Media variants">
  <Item role="listitem" variant="outline">
    <ItemMedia variant="icon">
      <FolderIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Icon media</ItemTitle>
      <ItemDescription>Rounded neutral tile, subtle content color</ItemDescription>
    </ItemContent>
  </Item>
  <Item role="listitem" variant="outline">
    <ItemMedia variant="avatar">
      <UserIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Avatar media</ItemTitle>
      <ItemDescription>Full radius, on-color content</ItemDescription>
    </ItemContent>
  </Item>
  <Item role="listitem" variant="outline">
    <ItemMedia variant="image">
      <img src={itemPhotoUrl} alt="" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Image media</ItemTitle>
      <ItemDescription>Cover-cropped inside the media radius</ItemDescription>
    </ItemContent>
  </Item>
</ItemGroup>`

const actionsCode = `<ItemGroup aria-label="Rows with actions">
  <Item role="listitem" variant="outline">
    <ItemMedia>
      <FolderIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Design tokens</ItemTitle>
      <ItemDescription>12 files, updated today</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Badge badgeStyle="light" color="green">
        Synced
      </Badge>
      <Button aria-label="Open Design tokens" size="icon-sm" variant="ghost">
        <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
      </Button>
    </ItemActions>
  </Item>
  <Item role="listitem" variant="outline">
    <ItemMedia>
      <ShieldIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Access policy</ItemTitle>
      <ItemDescription>Two reviewers required</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Button size="sm" variant="ghost">
        Rename
      </Button>
      <Button size="sm" variant="outline">
        Share
      </Button>
    </ItemActions>
  </Item>
</ItemGroup>`

const groupingCode = `<ItemGroup aria-label="Recent documents">
  <Item role="listitem">
    <ItemMedia>
      <FileTextIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Launch checklist</ItemTitle>
      <ItemDescription>Updated five minutes ago</ItemDescription>
    </ItemContent>
  </Item>
  <ItemSeparator />
  <Item role="listitem">
    {/* ... */}
  </Item>
  <ItemSeparator />
  <Item role="listitem">
    {/* ... */}
  </Item>
</ItemGroup>`

const contentCode = `<div className="grid gap-[var(--bh-item-group-gap)]">
  {/* Title only */}
  <Item variant="outline">
    <ItemMedia>
      <FileTextIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Title only</ItemTitle>
    </ItemContent>
  </Item>

  {/* Long copy wraps because Item and ItemContent are min-w-0 */}
  <Item variant="outline">
    <ItemMedia>
      <FileTextIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Quarterly infrastructure migration runbook</ItemTitle>
      <ItemDescription>
        Every environment, including the archived staging cluster, is rebuilt
        from the same tokenized configuration.
      </ItemDescription>
    </ItemContent>
  </Item>

  {/* ItemTitle and ItemDescription set dir="auto" for mixed copy */}
  <Item variant="outline">
    <ItemMedia>
      <FileTextIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>خطة الإطلاق</ItemTitle>
      <ItemDescription>Updated five minutes ago</ItemDescription>
    </ItemContent>
  </Item>
</div>`

const asChildCode = `<div className="grid gap-[var(--bh-item-group-gap)]">
  <Item asChild variant="outline">
    <a href="#item">
      <ItemMedia>
        <FileTextIcon aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Open the launch checklist</ItemTitle>
        <ItemDescription>Renders as an anchor, keeps the row surface</ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon
          aria-hidden="true"
          data-rtl-flip="true"
          className="size-[var(--bh-item-icon-size)] text-[var(--bh-content-subtle)]"
        />
      </ItemActions>
    </a>
  </Item>

  <Item asChild variant="muted">
    <button type="button">
      <ItemMedia variant="avatar">
        <UserIcon aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Switch account</ItemTitle>
        <ItemDescription>Focus-visible uses the shared button focus shadow</ItemDescription>
      </ItemContent>
    </button>
  </Item>
</div>`

const disabledCode = `<ItemGroup aria-label="Disabled semantics">
  <Item role="listitem" variant="outline">
    <ItemMedia>
      <ShieldIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Audit log export</ItemTitle>
      <ItemDescription>Available on your plan</ItemDescription>
    </ItemContent>
  </Item>
  <Item disabled role="listitem" variant="outline">
    <ItemMedia>
      <ShieldIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>SCIM provisioning</ItemTitle>
      <ItemDescription>Requires the enterprise plan</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Badge badgeStyle="outline">Locked</Badge>
    </ItemActions>
  </Item>
</ItemGroup>`

const rtlCode = `<div dir="rtl">
  <ItemGroup aria-label="المستندات الأخيرة">
    <Item role="listitem" variant="outline">
      <ItemMedia>
        <FileTextIcon aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>خطة الإطلاق</ItemTitle>
        <ItemDescription>تم التحديث منذ خمس دقائق</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Badge badgeStyle="light" color="green" dir="rtl">
          متزامن
        </Badge>
        <Button aria-label="فتح خطة الإطلاق" size="icon-sm" variant="ghost">
          <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </ItemActions>
    </Item>
    <ItemSeparator />
    <Item role="listitem" variant="muted">
      <ItemMedia variant="avatar">
        <UserIcon aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>الإعدادات العامة</ItemTitle>
        <ItemDescription>إدارة الصلاحيات والوصول</ItemDescription>
      </ItemContent>
    </Item>
  </ItemGroup>
</div>`

export function ItemPage() {
  return (
    <ComponentDocPage
      componentId="item"
      title="Item"
      description="A content-neutral Banhaten row primitive for lists, settings, results, files, and compact summaries, with three surfaces, three sizes, media, copy, actions, grouping, asChild composition, disabled semantics, and RTL-safe layout."
      base={{
        children: (
          <div className="w-full max-w-md">
            <Item>
              <ItemMedia>
                <FileTextIcon aria-hidden="true" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Launch checklist</ItemTitle>
                <ItemDescription>Updated five minutes ago</ItemDescription>
              </ItemContent>
            </Item>
          </div>
        ),
        code: baseCode,
        description:
          "The default row: icon media, title, and description at the md size on a transparent surface. Every alternative below varies one axis of this same row.",
      }}
      anatomy={{
        description:
          "Rows are the three sizes and the min-height token behind each one. Scrub the surface variant, and add the media slot to see how the 40px media box changes the measured height, gap, and icon column.",
        options: [
          {
            id: "size",
            label: "Size",
            values: itemSizes.map((size) => ({
              id: size.id,
              label: size.label,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: itemSurfaces.map((surface) => ({
              id: surface.id,
              label: surface.label,
            })),
          },
          {
            id: "media",
            label: "Media",
            values: [
              { id: "none", label: "none" },
              { id: "icon", label: "icon" },
              { id: "avatar", label: "avatar" },
            ],
          },
        ],
        render: (selection) => (
          <Item
            size={selection.size as "lg" | "md" | "sm"}
            variant={selection.variant as "default" | "muted" | "outline"}
          >
            {selection.media !== "none" && (
              <ItemMedia
                data-anatomy-label="icon"
                variant={selection.media as "avatar" | "icon"}
              >
                {selection.media === "avatar" ? (
                  <UserIcon aria-hidden="true" />
                ) : (
                  <FileTextIcon aria-hidden="true" />
                )}
              </ItemMedia>
            )}
            <ItemContent>
              <ItemTitle>Item</ItemTitle>
            </ItemContent>
          </Item>
        ),
      }}
      alternatives={itemAlternatives}
    />
  )
}

const itemAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Surfaces",
    description:
      "Default, muted, and outline. Only the background, hover fill, and hairline change; padding, radius, and type stay identical.",
    code: variantsCode,
    children: (
      <ItemGroup aria-label="Item surfaces" className="w-full max-w-md">
        {itemSurfaces.map((surface) => (
          <Item
            key={surface.id}
            role="listitem"
            variant={surface.id}
          >
            <ItemMedia>
              <FileTextIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{surface.label}</ItemTitle>
              <ItemDescription>{surface.caption}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Small, medium, and large set the row min-height only, so a row grows past it whenever its content is taller.",
    code: sizesCode,
    children: (
      <ItemGroup aria-label="Item sizes" className="w-full max-w-md">
        {itemSizes.map((size) => (
          <Item
            key={size.id}
            role="listitem"
            size={size.id}
            variant="outline"
          >
            <ItemMedia>
              <FileTextIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Size {size.label}</ItemTitle>
              <ItemDescription>{size.token}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    ),
  },
  {
    id: "media",
    title: "Media",
    description:
      "The media slot is a fixed 40px box in three shapes: a neutral icon tile, a full-radius avatar, and a cover-cropped image.",
    code: mediaCode,
    children: (
      <ItemGroup aria-label="Media variants" className="w-full max-w-md">
        <Item role="listitem" variant="outline">
          <ItemMedia variant="icon">
            <FolderIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Icon media</ItemTitle>
            <ItemDescription>
              Rounded neutral tile, subtle content color
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item role="listitem" variant="outline">
          <ItemMedia variant="avatar">
            <UserIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Avatar media</ItemTitle>
            <ItemDescription>Full radius, on-color content</ItemDescription>
          </ItemContent>
        </Item>
        <Item role="listitem" variant="outline">
          <ItemMedia variant="image">
            <img src={itemPhotoUrl} alt="" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Image media</ItemTitle>
            <ItemDescription>
              Cover-cropped inside the media radius
            </ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "actions",
    title: "Actions",
    description:
      "ItemActions pins trailing affordances to the inline end edge and never shrinks, so long titles wrap instead of pushing the controls out.",
    code: actionsCode,
    children: (
      <ItemGroup aria-label="Rows with actions" className="w-full max-w-md">
        <Item role="listitem" variant="outline">
          <ItemMedia>
            <FolderIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Design tokens</ItemTitle>
            <ItemDescription>12 files, updated today</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge badgeStyle="light" color="green">
              Synced
            </Badge>
            <Button
              aria-label="Open Design tokens"
              size="icon-sm"
              variant="ghost"
            >
              <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
            </Button>
          </ItemActions>
        </Item>
        <Item role="listitem" variant="outline">
          <ItemMedia>
            <ShieldIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Access policy</ItemTitle>
            <ItemDescription>Two reviewers required</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="ghost">
              Rename
            </Button>
            <Button size="sm" variant="outline">
              Share
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "grouping",
    title: "Grouping and separators",
    description:
      "ItemGroup is a role=list container with a tokenized gap; ItemSeparator draws a hairline between rows and stays out of the accessibility tree.",
    code: groupingCode,
    children: (
      <ItemGroup aria-label="Recent documents" className="w-full max-w-md">
        <Item role="listitem">
          <ItemMedia>
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Launch checklist</ItemTitle>
            <ItemDescription>Updated five minutes ago</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item role="listitem">
          <ItemMedia>
            <FolderIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Brand assets</ItemTitle>
            <ItemDescription>Updated yesterday</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item role="listitem">
          <ItemMedia>
            <ShieldIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Access policy</ItemTitle>
            <ItemDescription>Updated last week</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "content",
    title: "Content",
    description:
      "The description is optional, long copy wraps because the row and its content column are min-w-0, and both text slots use dir=\"auto\" for mixed Arabic and English.",
    code: contentCode,
    children: (
      <div className="grid w-full max-w-md gap-[var(--bh-item-group-gap)]">
        <Item variant="outline">
          <ItemMedia>
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Title only</ItemTitle>
          </ItemContent>
        </Item>
        <Item variant="outline">
          <ItemMedia>
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Quarterly infrastructure migration runbook</ItemTitle>
            <ItemDescription>
              Every environment, including the archived staging cluster, is
              rebuilt from the same tokenized configuration.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline">
          <ItemMedia>
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>خطة الإطلاق</ItemTitle>
            <ItemDescription>Updated five minutes ago</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "as-child",
    title: "asChild composition",
    description:
      "asChild swaps the row root for an anchor or a button while keeping the surface, padding, and the shared focus shadow.",
    code: asChildCode,
    children: (
      <div className="grid w-full max-w-md gap-[var(--bh-item-group-gap)]">
        <Item asChild variant="outline">
          <a href="#item">
            <ItemMedia>
              <FileTextIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Open the launch checklist</ItemTitle>
              <ItemDescription>
                Renders as an anchor, keeps the row surface
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon
                aria-hidden="true"
                data-rtl-flip="true"
                className="size-[var(--bh-item-icon-size)] text-[var(--bh-content-subtle)]"
              />
            </ItemActions>
          </a>
        </Item>
        <Item asChild variant="muted">
          <button type="button">
            <ItemMedia variant="avatar">
              <UserIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Switch account</ItemTitle>
              <ItemDescription>
                Focus-visible uses the shared button focus shadow
              </ItemDescription>
            </ItemContent>
          </button>
        </Item>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    description:
      "The disabled prop sets aria-disabled, drops content to the disabled token, and removes pointer events without changing the layout.",
    code: disabledCode,
    children: (
      <ItemGroup aria-label="Disabled semantics" className="w-full max-w-md">
        <Item role="listitem" variant="outline">
          <ItemMedia>
            <ShieldIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Audit log export</ItemTitle>
            <ItemDescription>Available on your plan</ItemDescription>
          </ItemContent>
        </Item>
        <Item disabled role="listitem" variant="outline">
          <ItemMedia>
            <ShieldIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>SCIM provisioning</ItemTitle>
            <ItemDescription>Requires the enterprise plan</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge badgeStyle="outline">Locked</Badge>
          </ItemActions>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors media, content, and actions through logical flex order, and the trailing chevron flips because it is marked data-rtl-flip.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full max-w-md">
        <ItemGroup aria-label="المستندات الأخيرة">
          <Item role="listitem" variant="outline">
            <ItemMedia>
              <FileTextIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>خطة الإطلاق</ItemTitle>
              <ItemDescription>تم التحديث منذ خمس دقائق</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge badgeStyle="light" color="green" dir="rtl">
                متزامن
              </Badge>
              <Button
                aria-label="فتح خطة الإطلاق"
                size="icon-sm"
                variant="ghost"
              >
                <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
              </Button>
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item role="listitem" variant="muted">
            <ItemMedia variant="avatar">
              <UserIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>الإعدادات العامة</ItemTitle>
              <ItemDescription>إدارة الصلاحيات والوصول</ItemDescription>
            </ItemContent>
          </Item>
          <ItemSeparator />
          <Item role="listitem" variant="outline">
            <ItemMedia>
              <ShieldIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Access policy</ItemTitle>
              <ItemDescription>سياسة الوصول المشتركة</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </div>
    ),
  },
]
