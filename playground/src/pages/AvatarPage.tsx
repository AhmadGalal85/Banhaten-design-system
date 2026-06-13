import * as React from "react"
import {
  MailIcon,
  PlusIcon,
} from "lucide-react"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { avatarSizes } from "./shared/specs"

const avatarUrl = new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href

export function AvatarPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="avatar" className="border-b border-border py-8">
                <ComponentPageHeader
                  title="Avatar"
                  description="Focused inspection page for avatar sizes, fallback typography, badges, grouped overlap, and RTL behavior."
                />

      <RegistryComponentDocs componentId="avatar" />
                <AvatarZoomInspector tokens={tokens} />
    
                <SectionHeader
                  title="Avatar"
                  description="Image, fallback, badge, grouped users, count indicators, size scale, and RTL-safe overlap."
                />
    
                <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Image And Fallback</h3>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <Avatar data-audit-avatar>
                        <AvatarImage src={avatarUrl} alt="Profile portrait" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <Avatar data-audit-avatar>
                        <AvatarImage src="/missing-avatar.png" alt="Missing image" />
                        <AvatarFallback>ER</AvatarFallback>
                      </Avatar>
                      <Avatar data-audit-avatar>
                        <AvatarFallback>LR</AvatarFallback>
                      </Avatar>
                      <Avatar data-audit-avatar>
                        <AvatarFallback>أح</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
    
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Badges</h3>
                    <div className="mt-4 flex flex-wrap items-center gap-5">
                      <Avatar data-audit-avatar>
                        <AvatarImage src={avatarUrl} alt="Profile portrait" />
                        <AvatarFallback>CN</AvatarFallback>
                        <AvatarBadge />
                      </Avatar>
                      <Avatar data-audit-avatar>
                        <AvatarFallback>AW</AvatarFallback>
                        <AvatarBadge className="bg-success" />
                      </Avatar>
                      <Avatar data-audit-avatar>
                        <AvatarFallback>BR</AvatarFallback>
                        <AvatarBadge className="bg-warning" />
                      </Avatar>
                      <Avatar data-audit-avatar>
                        <AvatarFallback>DL</AvatarFallback>
                        <AvatarBadge className="bg-destructive" />
                      </Avatar>
                      <Avatar data-audit-avatar>
                        <AvatarFallback>PP</AvatarFallback>
                        <AvatarBadge className="size-5 bg-primary">
                          <PlusIcon className="size-3" />
                        </AvatarBadge>
                      </Avatar>
                    </div>
                  </div>
                </div>
    
                <div className="mt-5 grid gap-5 xl:grid-cols-3">
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Sizes</h3>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      {avatarSizes.map((size) => (
                        <Avatar
                          key={size.id}
                          data-audit-avatar
                          size={size.id}
                        >
                          <AvatarFallback size={size.id}>
                            {size.id === "xl" ? "XL" : size.label.slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
    
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Group</h3>
                    <AvatarGroup className="mt-4">
                      <Avatar>
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>LR</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>ER</AvatarFallback>
                      </Avatar>
                      <AvatarGroupCount>+3</AvatarGroupCount>
                    </AvatarGroup>
                  </div>
    
                  <div dir="rtl" className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">RTL Group</h3>
                    <AvatarGroup className="mt-4">
                      <Avatar>
                        <AvatarFallback>ح</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>ن</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>م</AvatarFallback>
                      </Avatar>
                      <AvatarGroupCount>+٣</AvatarGroupCount>
                    </AvatarGroup>
                  </div>
                </div>
    
                <div className="mt-5 rounded-md border border-border bg-card p-4">
                  <h3 className="text-sm font-semibold">Trigger Composition</h3>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button variant="outline">
                      <Avatar className="size-6">
                        <AvatarFallback className="text-xs">AG</AvatarFallback>
                      </Avatar>
                      Account
                    </Button>
                    <Button variant="secondary">
                      <MailIcon data-icon="inline-start" />
                      Message
                      <Avatar className="size-6">
                        <AvatarFallback className="text-xs">ER</AvatarFallback>
                      </Avatar>
                    </Button>
                  </div>
                </div>
              </section>
  )
}

function AvatarZoomInspector({ tokens }: { tokens: Record<string, string> }) {
  const [size, setSize] = React.useState(avatarSizes[1].id)
  const [zoom, setZoom] = React.useState(2.2)
  const selectedSize = avatarSizes.find((item) => item.id === size) || avatarSizes[1]

  return (
    <ComponentInspector
      id="avatar-inspector"
      description="Inspect one avatar size at a larger scale with fallback typography, badge placement, badge shadow, and radius."
      canvasTitle="Avatar Canvas"
      canvasSummary={`${selectedSize.label} / ${selectedSize.expectedSize}`}
      selectedNode="Avatar"
      controls={
        <>
          <ControlGroup label="Size">
            {avatarSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={4} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Size", selectedSize.label],
                ["Fallback", "AG"],
                ["Badge", "Shown"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Avatar size", selectedSize.expectedSize],
                ["Radius", tokens["--radius"] || "9999px"],
                ["Badge shadow", tokens["--shadow-avatar-badge"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Fallback font", selectedSize.fallbackFont],
                ["Muted fill", tokens["--muted"] || "-"],
                ["Muted text", tokens["--muted-foreground"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={160} baseHeight={120}>
        <Avatar data-audit-avatar data-size={size} size={size}>
          <AvatarFallback size={size}>AG</AvatarFallback>
          <AvatarBadge />
        </Avatar>
      </ZoomStage>
    </ComponentInspector>
  )
}
