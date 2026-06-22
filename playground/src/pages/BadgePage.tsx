import * as React from "react"
import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  BookmarkIcon,
  ChevronRightIcon,
} from "lucide-react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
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
                        <Badge
                          data-audit-badge
                          data-audit-split-action
                          asChild
                          color="blue"
                          splitAction
                          type="trailing-icon"
                        >
                          <a href="#badge">
                            In progress
                            <ChevronRightIcon
                              aria-hidden="true"
                              data-icon="inline-end"
                              data-rtl-flip="true"
                            />
                          </a>
                        </Badge>
                        <Badge
                          data-audit-badge
                          data-audit-split-action
                          asChild
                          color="green"
                          size="lg"
                          splitAction
                          type="trailing-icon"
                        >
                          <a href="#badge">
                            Completed
                            <ChevronRightIcon
                              aria-hidden="true"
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
                        <Badge
                          data-audit-badge
                          badgeStyle="solid"
                          color="blue"
                          dir="rtl"
                        >
                          نشط
                        </Badge>
                        <Badge
                          data-audit-badge
                          badgeStyle="solid"
                          color="green"
                          dir="rtl"
                          type="leading-icon"
                        >
                          <BadgeCheckIcon data-icon="inline-start" />
                          متحقق
                        </Badge>
                        <Badge data-audit-badge color="amber" dir="rtl">
                          قيد المراجعة
                        </Badge>
                        <Badge data-audit-badge badgeStyle="outline" dir="rtl">
                          English status
                        </Badge>
                        <Badge
                          data-audit-badge
                          asChild
                          badgeStyle="outline"
                          color="blue"
                          dir="rtl"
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
                        <Badge
                          data-audit-badge
                          data-audit-split-action
                          asChild
                          color="amber"
                          dir="rtl"
                          splitAction
                          type="trailing-icon"
                        >
                          <a href="#badge">
                            قيد المراجعة
                            <ChevronRightIcon
                              aria-hidden="true"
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
