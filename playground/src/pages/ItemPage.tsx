import {
  ChevronRightIcon,
  FileTextIcon,
  FolderIcon,
  ShieldIcon,
  UserIcon,
} from "lucide-react"

import { castPortrait } from "../lib/portraits"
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

const mennaPortrait = castPortrait("Menna")
const natureImageUrl = new URL("../assets/images/nature-04.jpg", import.meta.url).href

const itemSurfaces = [
  { id: "default", label: "Default" },
  { id: "muted", label: "Muted" },
  { id: "outline", label: "Outline" },
] as const

const itemSizes = [
  { id: "sm", label: "sm" },
  { id: "md", label: "md" },
  { id: "lg", label: "lg" },
] as const

const captionClass = "text-sm text-[var(--bh-content-subtle)]"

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

export function ItemPage() {
  return (
    <ComponentDocPage
      componentId="item"
      title="Item"
      description="A flexible row for lists, settings, search results and files."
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
            size={selection.size as "sm" | "md" | "lg"}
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
    title: "Variants",
    code: `<div className="grid w-full max-w-md gap-4">
  {[
    { id: "default", label: "Default" },
    { id: "muted", label: "Muted" },
    { id: "outline", label: "Outline" },
  ].map((surface) => (
    <div key={surface.id} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{surface.label}</p>
      <Item variant={surface.id}>
        <ItemMedia>
          <FileTextIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Launch checklist</ItemTitle>
          <ItemDescription>Updated five minutes ago</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  ))}
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-4">
        {itemSurfaces.map((surface) => (
          <div key={surface.id} className="grid gap-2">
            <p className={captionClass}>{surface.label}</p>
            <Item variant={surface.id}>
              <ItemMedia>
                <FileTextIcon aria-hidden="true" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Launch checklist</ItemTitle>
                <ItemDescription>Updated five minutes ago</ItemDescription>
              </ItemContent>
            </Item>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full max-w-md gap-4">
  {["sm", "md", "lg"].map((size) => (
    <div key={size} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{size}</p>
      <Item size={size} variant="outline">
        <ItemMedia>
          <FileTextIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Launch checklist</ItemTitle>
        </ItemContent>
      </Item>
    </div>
  ))}
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-4">
        {itemSizes.map((size) => (
          <div key={size.id} className="grid gap-2">
            <p className={captionClass}>{size.label}</p>
            <Item size={size.id} variant="outline">
              <ItemMedia>
                <FileTextIcon aria-hidden="true" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Launch checklist</ItemTitle>
              </ItemContent>
            </Item>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "media",
    title: "With icon",
    code: `<Item variant="outline">
  <ItemMedia variant="icon">
    <FolderIcon aria-hidden="true" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Brand assets</ItemTitle>
    <ItemDescription>24 files, updated yesterday</ItemDescription>
  </ItemContent>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item variant="outline">
          <ItemMedia variant="icon">
            <FolderIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Brand assets</ItemTitle>
            <ItemDescription>24 files, updated yesterday</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "avatar",
    title: "With avatar",
    code: `<Item variant="outline">
  <ItemMedia variant="avatar">
    <img alt="" src="/avatars/avatar-02.jpg" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Menna Hassan</ItemTitle>
    <ItemDescription>Engineering manager</ItemDescription>
  </ItemContent>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item variant="outline">
          <ItemMedia variant="avatar">
            <img alt="" src={mennaPortrait} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Menna Hassan</ItemTitle>
            <ItemDescription>Engineering manager</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "image",
    title: "With image",
    code: `const natureImageUrl = new URL("../assets/images/nature-04.jpg", import.meta.url).href

<Item variant="outline">
  <ItemMedia variant="image">
    <img alt="" src={natureImageUrl} />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Nile corniche walk</ItemTitle>
    <ItemDescription>Saturday, 7:00 AM</ItemDescription>
  </ItemContent>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item variant="outline">
          <ItemMedia variant="image">
            <img alt="" src={natureImageUrl} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Nile corniche walk</ItemTitle>
            <ItemDescription>Saturday, 7:00 AM</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "content",
    title: "Title only",
    code: `<Item variant="outline">
  <ItemMedia>
    <FileTextIcon aria-hidden="true" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Launch checklist</ItemTitle>
  </ItemContent>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item variant="outline">
          <ItemMedia>
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Launch checklist</ItemTitle>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "long-text",
    title: "Long text",
    code: `<Item variant="outline">
  <ItemMedia>
    <FileTextIcon aria-hidden="true" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Weekend market opening checklist</ItemTitle>
    <ItemDescription>
      Each stall opens from the same printed list, from fruit crates to
      price boards.
    </ItemDescription>
  </ItemContent>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item variant="outline">
          <ItemMedia>
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Weekend market opening checklist</ItemTitle>
            <ItemDescription>
              Each stall opens from the same printed list, from fruit crates to
              price boards.
            </ItemDescription>
          </ItemContent>
        </Item>
      </div>
    ),
  },
  {
    id: "actions",
    title: "With actions",
    code: `<ItemGroup aria-label="Shared folders" className="w-full max-w-md">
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
      <Button aria-label="Open Design tokens" size="icon-md" variant="ghost">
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
      <Button size="md" variant="ghost">
        Rename
      </Button>
      <Button size="md" variant="outline">
        Share
      </Button>
    </ItemActions>
  </Item>
</ItemGroup>`,
    children: (
      <ItemGroup aria-label="Shared folders" className="w-full max-w-md">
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
            <Button aria-label="Open Design tokens" size="icon-md" variant="ghost">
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
            <Button size="md" variant="ghost">
              Rename
            </Button>
            <Button size="md" variant="outline">
              Share
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    ),
  },
  {
    id: "grouping",
    title: "Group with separators",
    code: `<ItemGroup aria-label="Recent documents" className="w-full max-w-md">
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
</ItemGroup>`,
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
    id: "as-child",
    title: "As a link",
    code: `<Item asChild variant="outline">
  <a href="#item">
    <ItemMedia>
      <FileTextIcon aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Launch checklist</ItemTitle>
      <ItemDescription>Updated five minutes ago</ItemDescription>
    </ItemContent>
    <ItemActions>
      <ChevronRightIcon
        aria-hidden="true"
        data-rtl-flip="true"
        className="size-[var(--bh-item-icon-size)] text-[var(--bh-content-subtle)]"
      />
    </ItemActions>
  </a>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item asChild variant="outline">
          <a href="#item">
            <ItemMedia>
              <FileTextIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Launch checklist</ItemTitle>
              <ItemDescription>Updated five minutes ago</ItemDescription>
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
      </div>
    ),
  },
  {
    id: "as-button",
    title: "As a button",
    code: `<Item asChild variant="muted">
  <button type="button">
    <ItemMedia variant="avatar">
      <img alt="" src="/avatars/avatar-02.jpg" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Switch account</ItemTitle>
      <ItemDescription>menna@banhaten.com</ItemDescription>
    </ItemContent>
  </button>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item asChild variant="muted">
          <button type="button">
            <ItemMedia variant="avatar">
              <img alt="" src={mennaPortrait} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Switch account</ItemTitle>
              <ItemDescription>menna@banhaten.com</ItemDescription>
            </ItemContent>
          </button>
        </Item>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<Item disabled variant="outline">
  <ItemMedia>
    <ShieldIcon aria-hidden="true" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Single sign-on</ItemTitle>
    <ItemDescription>Available on the business plan</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Badge badgeStyle="outline">Locked</Badge>
  </ItemActions>
</Item>`,
    children: (
      <div className="w-full max-w-md">
        <Item disabled variant="outline">
          <ItemMedia>
            <ShieldIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Single sign-on</ItemTitle>
            <ItemDescription>Available on the business plan</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge badgeStyle="outline">Locked</Badge>
          </ItemActions>
        </Item>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="w-full max-w-md">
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
        <Button aria-label="فتح خطة الإطلاق" size="icon-md" variant="ghost">
          <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </ItemActions>
    </Item>
    <ItemSeparator />
    <Item role="listitem" variant="muted">
      <ItemMedia variant="avatar">
        <img alt="" src="/avatars/avatar-02.jpg" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>منة حسن</ItemTitle>
        <ItemDescription>مديرة الهندسة</ItemDescription>
      </ItemContent>
    </Item>
  </ItemGroup>
</div>`,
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
              <Button aria-label="فتح خطة الإطلاق" size="icon-md" variant="ghost">
                <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
              </Button>
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item role="listitem" variant="muted">
            <ItemMedia variant="avatar">
              <img alt="" src={mennaPortrait} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>منة حسن</ItemTitle>
              <ItemDescription>مديرة الهندسة</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </div>
    ),
  },
]
