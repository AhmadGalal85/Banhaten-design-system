import * as React from "react"
import { PlusIcon } from "lucide-react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { Tag } from "@/components/ui/tag"
import {
  tagSizes,
  tagStates,
  tagTokenNames,
  tagTypes,
  type TagSize,
  type TagState,
  type TagType,
} from "./shared/specs"

export function TagPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="tag" className="border-b border-border py-8">
      <ComponentPageHeader
        title="Tag"
        description="Focused inspection page for Tag types, states, sizes, close-button variants, and RTL behavior."
      />

      <RegistryComponentDocs componentId="tag" />
      
      <SectionHeader
        title="Tag"
        description="Simple, dot, flag, avatar, icon, close-button, active, disabled, and RTL tag variants. Hover and focus-visible are native styles."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)]">
        <div className="grid gap-5">
          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Types</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tagTypes.map((type) => (
                <TagPreview
                  key={type.id}
                  dataAudit
                  showCloseButton
                  type={type.id}
                />
              ))}
            </div>
          </div>

          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">States</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tagStates.map((state) => (
                <TagPreview
                  key={state.id}
                  dataAudit
                  state={state.id}
                  type={state.id === "active" ? "dot" : "simple"}
                >
                  {state.label}
                </TagPreview>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Sizes and close button</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tagSizes.map((size) => (
                <React.Fragment key={size.id}>
                  <TagPreview dataAudit size={size.id}>
                    {size.label}
                  </TagPreview>
                  <TagPreview dataAudit showCloseButton size={size.id}>
                    {size.label}
                  </TagPreview>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div dir="rtl" className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">RTL</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <TagPreview dataAudit direction="rtl" showCloseButton>
                ملصق
              </TagPreview>
              <TagPreview dataAudit direction="rtl" showCloseButton type="dot">
                مباشر
              </TagPreview>
              <TagPreview dataAudit direction="rtl" showCloseButton type="flag">
                مصر
              </TagPreview>
              <TagPreview
                dataAudit
                direction="rtl"
                showCloseButton
                state="active"
                type="icon"
              >
                إضافة
              </TagPreview>
            </div>
          </div>
        </div>

              </div>
    </section>
  )
}
function TagPreview({
  children,
  dataAudit = false,
  direction = "ltr",
  showCloseButton = false,
  size = "md",
  state = "default",
  type = "simple",
}: {
  children?: React.ReactNode
  dataAudit?: boolean
  direction?: Direction
  showCloseButton?: boolean
  size?: TagSize
  state?: TagState
  type?: TagType
}) {
  return (
    <Tag
      closeLabel={
        direction === "rtl"
          ? "\u0625\u0632\u0627\u0644\u0629 \u0648\u0633\u0645"
          : "Remove tag"
      }
      data-audit-tag={dataAudit ? true : undefined}
      avatar="AG"
      dir={direction}
      icon={<PlusIcon aria-hidden="true" />}
      showCloseButton={showCloseButton}
      size={size}
      state={state}
      type={type}
    >
      {children ?? (direction === "rtl" ? "\u0645\u0644\u0635\u0642" : "Label")}
    </Tag>
  )
}
