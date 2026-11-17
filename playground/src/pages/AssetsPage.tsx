/// <reference types="vite/client" />

import * as React from "react"
import {
  CheckIcon,
  CircleDotIcon,
  CopyIcon,
  ImageIcon,
  PaletteIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import assetsManifest from "../assets/image-assets.json"
import {
  ComponentPageHeader,
  SectionHeader,
  SummaryChip,
} from "./shared/inspector"

type AssetKind = "art" | "avatar" | "nature"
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

type AssetItem = AssetRecord & {
  url: string
}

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

const assetUrls = {
  ...avatarAssetUrls,
  ...imageAssetUrls,
}

const assets = (assetsManifest.assets as AssetRecord[]).map((asset) => ({
  ...asset,
  url: assetUrls[`../${asset.path}`] || "",
}))

const assetFilters: {
  icon: React.ElementType
  id: AssetFilter
  label: string
}[] = [
  { id: "all", label: "All", icon: ImageIcon },
  { id: "avatar", label: "Avatars", icon: CircleDotIcon },
  { id: "art", label: "Art", icon: PaletteIcon },
  { id: "nature", label: "Nature", icon: SunIcon },
]

const totalBytes = assets.reduce((total, asset) => total + asset.bytes, 0)

const assetCounts = assets.reduce(
  (counts, asset) => ({
    ...counts,
    [asset.type]: counts[asset.type] + 1,
  }),
  { art: 0, avatar: 0, nature: 0 } satisfies Record<AssetKind, number>
)

export function AssetsPage() {
  const [activeFilter, setActiveFilter] = React.useState<AssetFilter>("all")
  const [query, setQuery] = React.useState("")
  const [copiedAssetId, setCopiedAssetId] = React.useState<string | null>(null)

  const filteredAssets = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return assets.filter((asset) => {
      const matchesFilter =
        activeFilter === "all" || asset.type === activeFilter
      const matchesQuery =
        !normalizedQuery ||
        `${asset.id} ${asset.type} ${asset.path} ${asset.source}`
          .toLowerCase()
          .includes(normalizedQuery)

      return matchesFilter && matchesQuery
    })
  }, [activeFilter, query])

  const copyAssetPath = React.useCallback(async (asset: AssetItem) => {
    try {
      await window.navigator.clipboard?.writeText(asset.path)
      setCopiedAssetId(asset.id)
      window.setTimeout(() => setCopiedAssetId(null), 1400)
    } catch {
      setCopiedAssetId(null)
    }
  }, [])

  return (
    <section id="assets" className="pb-8">
      <ComponentPageHeader
        title="Assets"
        description="Optimized avatars, art, and nature imagery available for Banhaten component examples and product surfaces."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Assets" value={String(assets.length)} />
        <SummaryChip label="Avatars" value={String(assetCounts.avatar)} />
        <SummaryChip label="Art" value={String(assetCounts.art)} />
        <SummaryChip label="Nature" value={String(assetCounts.nature)} />
        <SummaryChip
          label="Optimized"
          tone="success"
          value={formatBytes(totalBytes)}
        />
      </div>

      <SectionHeader
        title="Asset Library"
        description="Browse the compressed files that were generated into the playground and mirrored in the registry."
      />

      <div className="mt-5 grid gap-4">
        <div className="grid gap-3 rounded-md border border-border bg-card p-4 lg:grid-cols-[minmax(0,1fr)_auto]">
          <label className="relative min-w-0">
            <span className="sr-only">Search assets</span>
            <SearchIcon
              aria-hidden="true"
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              className="h-10 w-full rounded-md border border-border bg-background ps-9 pe-3 text-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-[var(--bh-border-brand-strong)] focus:shadow-[var(--elevation-button-secondary-focus)]"
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Search by id, type, or path"
              type="search"
              value={query}
            />
          </label>

          <div className="flex flex-wrap gap-1.5">
            {assetFilters.map((filter) => {
              const Icon = filter.icon
              const isActive = activeFilter === filter.id
              const count =
                filter.id === "all" ? assets.length : assetCounts[filter.id]

              return (
                <Button
                  key={filter.id}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  size="md"
                  type="button"
                  variant={isActive ? "default" : "outline"}
                >
                  <Icon data-icon="inline-start" />
                  {filter.label}
                  <span className="ms-1 rounded-sm bg-background/20 px-1 text-[11px]">
                    {count}
                  </span>
                </Button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>
            Showing{" "}
            <span className="font-medium text-foreground">
              {filteredAssets.length}
            </span>{" "}
            of {assets.length} assets
          </p>
          <p className="truncate">
            Manifest:{" "}
            <span className="font-medium text-foreground">
              playground/src/assets/image-assets.json
            </span>
          </p>
        </div>

        {filteredAssets.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filteredAssets.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                copied={copiedAssetId === asset.id}
                onCopy={() => copyAssetPath(asset)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-border bg-card p-8 text-center">
            <ImageIcon
              aria-hidden="true"
              className="mx-auto size-8 text-muted-foreground"
            />
            <h3 className="mt-3 text-sm font-semibold">No assets found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different search term or asset type.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function AssetCard({
  asset,
  copied,
  onCopy,
}: {
  asset: AssetItem
  copied: boolean
  onCopy: () => void
}) {
  const isAvatar = asset.type === "avatar"

  return (
    <article
      className="group min-w-0 overflow-hidden rounded-md border border-border bg-card"
      data-asset-card={asset.id}
    >
      <div
        className={cn(
          "grid bg-muted/40",
          isAvatar
            ? "min-h-40 place-items-center p-6"
            : "aspect-[3/4] overflow-hidden"
        )}
      >
        <img
          alt={`${asset.id} ${asset.type} asset`}
          className={cn(
            "bg-background object-cover",
            isAvatar
              ? "size-24 rounded-full border border-border shadow-[var(--elevation-02)]"
              : "size-full transition-transform duration-300 group-hover:scale-[1.02]"
          )}
          height={asset.height}
          loading="lazy"
          src={asset.url}
          width={asset.width}
        />
      </div>

      <div className="grid gap-3 p-4">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold">{asset.id}</h3>
            <p className="mt-1 truncate text-xs text-muted-foreground">
              {asset.width}x{asset.height} / {formatBytes(asset.bytes)}
            </p>
          </div>
          <AssetTypeBadge type={asset.type} />
        </div>

        <Button
          className="justify-start"
          onClick={onCopy}
          size="md"
          type="button"
          variant={copied ? "secondary" : "outline"}
        >
          {copied ? (
            <CheckIcon data-icon="inline-start" />
          ) : (
            <CopyIcon data-icon="inline-start" />
          )}
          <span className="min-w-0 truncate text-start">{asset.path}</span>
        </Button>
      </div>
    </article>
  )
}

function AssetTypeBadge({ type }: { type: AssetKind }) {
  if (type === "avatar") {
    return (
      <Badge badgeStyle="light" color="blue" type="dot">
        Avatar
      </Badge>
    )
  }

  if (type === "nature") {
    return (
      <Badge badgeStyle="light" color="green" type="dot">
        Nature
      </Badge>
    )
  }

  return (
    <Badge badgeStyle="light" color="purple" type="dot">
      Art
    </Badge>
  )
}

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  }

  if (bytes >= 1024) {
    return `${Math.round(bytes / 1024)} KB`
  }

  return `${bytes} B`
}
