/// <reference types="vite/client" />

import * as React from "react"

import { cn } from "@/lib/utils"
import assetsManifest from "../assets/image-assets.json"
import {
  EmptyResult,
  FoundationCanvas,
  FoundationSection,
  FoundationToolbar,
  TokenPopover,
  matchesQuery,
} from "../app/foundation-kit"
import { ComponentPageHeader } from "./shared/inspector"

type AssetKind = "avatar" | "art" | "nature"
type AssetFilter = "all" | AssetKind

type AssetRecord = {
  bytes: number
  height: number
  id: string
  path: string
  source: string
  type: AssetKind
  width: number
}

type AssetItem = AssetRecord & { url: string }

const avatarAssetUrls = import.meta.glob("../assets/avatars/*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>

const imageAssetUrls = import.meta.glob("../assets/images/*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>

const assetUrls = { ...avatarAssetUrls, ...imageAssetUrls }

const assets: AssetItem[] = (assetsManifest.assets as AssetRecord[]).map((asset) => ({
  ...asset,
  url: assetUrls[`../${asset.path}`] || "",
}))

const assetKinds: {
  id: AssetKind
  title: string
  description: string
}[] = [
  {
    id: "avatar",
    title: "Avatars",
    description: "Ten illustrated portraits for people in examples. Use them instead of photos of real people.",
  },
  {
    id: "art",
    title: "Art",
    description: "Illustrated scenes for covers, empty states, and marketing cards.",
  },
  {
    id: "nature",
    title: "Nature",
    description: "Landscapes and plants for calm backgrounds and placeholder media.",
  },
]

const totalBytes = assets.reduce((total, asset) => total + asset.bytes, 0)
const assetCounts = assets.reduce(
  (counts, asset) => ({ ...counts, [asset.type]: counts[asset.type] + 1 }),
  { art: 0, avatar: 0, nature: 0 } satisfies Record<AssetKind, number>
)

export function AssetsPage() {
  const [rawQuery, setRawQuery] = React.useState("")
  const [filter, setFilter] = React.useState<AssetFilter>("all")
  const query = rawQuery.trim().toLowerCase()
  const matches = assets.filter((asset) =>
    matchesQuery(query, asset.id, asset.type, asset.path, asset.source, `${asset.width}x${asset.height}`)
  )
  const sections = assetKinds
    .filter((kind) => filter === "all" || filter === kind.id)
    .map((kind) => ({ ...kind, assets: matches.filter((asset) => asset.type === kind.id) }))
    .filter((kind) => kind.assets.length > 0)

  return (
    <section id="assets" className="@container/page pb-8">
      <ComponentPageHeader
        title="Assets"
        description="Portraits and images for examples and product screens, compressed and ready to use."
      />
      <FoundationToolbar
        count={sections.reduce((count, kind) => count + kind.assets.length, 0)}
        filter={filter}
        filterLabel="Asset type"
        filterOptions={[
          { value: "all", label: `All ${assets.length}` },
          ...assetKinds.map((kind) => ({ value: kind.id, label: `${kind.title} ${assetCounts[kind.id]}` })),
        ]}
        note={`${formatBytes(totalBytes)} in total. Click an image for its size, source, and file path.`}
        placeholder="Search by name, type, or path"
        query={rawQuery}
        total={assets.length}
        unit="assets"
        onFilterChange={setFilter}
        onQueryChange={setRawQuery}
      />

      {sections.length === 0 && <EmptyResult query={rawQuery} />}

      {sections.map((kind) => (
        <FoundationSection
          key={kind.id}
          id={`assets-${kind.id}`}
          title={kind.title}
          description={kind.description}
        >
          <FoundationCanvas>
            <div
              className={cn(
                "grid gap-x-3 gap-y-4",
                kind.id === "avatar"
                  ? "grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))]"
                  : "grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]"
              )}
            >
              {kind.assets.map((asset) => (
                <AssetTile key={asset.id} asset={asset} />
              ))}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      ))}
    </section>
  )
}

function AssetTile({ asset }: { asset: AssetItem }) {
  const isAvatar = asset.type === "avatar"

  return (
    <TokenPopover
      label={`${asset.id} details`}
      details={{
        title: asset.id,
        rows: [
          ["Size", `${asset.width} × ${asset.height}`],
          ["File", formatBytes(asset.bytes)],
          ["Source", asset.source],
        ],
        copyLabel: `Copy path for ${asset.id}`,
        copyValue: asset.path,
        cssVar: asset.path,
        preview: (
          <span className="flex justify-center rounded-lg bg-[var(--bh-bg-subtle)] p-3">
            <img
              alt=""
              className={cn(
                "object-cover",
                isAvatar ? "size-24 rounded-full" : "max-h-56 w-auto rounded-md"
              )}
              height={asset.height}
              src={asset.url}
              width={asset.width}
            />
          </span>
        ),
      }}
    >
      <span className="grid gap-1.5" data-asset-card={asset.id}>
        <span
          className={cn(
            "relative block overflow-hidden bg-[var(--bh-bg-subtle)]",
            "after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--bh-border-subtle)] after:transition-shadow after:content-[''] group-hover/token:after:shadow-[inset_0_0_0_1px_var(--bh-border-strong)]",
            isAvatar ? "aspect-square rounded-full" : "aspect-[3/4] rounded-lg"
          )}
        >
          <img
            alt={`${asset.id} ${asset.type}`}
            className="size-full object-cover transition-transform duration-300 group-hover/token:scale-[1.02]"
            decoding="async"
            height={asset.height}
            loading="lazy"
            src={asset.url}
            width={asset.width}
          />
        </span>
        <span className={cn("grid", isAvatar && "justify-items-center text-center")}>
          <span className="truncate text-xs font-medium">{asset.id}</span>
          <span className="truncate text-xs tabular-nums text-muted-foreground">
            {formatBytes(asset.bytes)}
          </span>
        </span>
      </span>
    </TokenPopover>
  )
}

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`
  return `${bytes} B`
}
