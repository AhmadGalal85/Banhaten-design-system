/// <reference types="vite/client" />

import * as React from "react"

import { Badge } from "@/components/ui/badge"

import changelogSource from "../../../CHANGELOG.md?raw"
import { DocsSection, InlineMarkdown } from "../pages/shared/docs"
import { ComponentPageHeader } from "../pages/shared/inspector"

type ChangeItem = { children: ChangeItem[]; text: string }
type ChangeGroup = { items: ChangeItem[]; type: string }
type Release = { date?: string; groups: ChangeGroup[]; id: string; version: string }

const typeColors: Record<string, "green" | "blue" | "amber" | "danger" | "neutral"> = {
  Added: "green",
  Changed: "blue",
  Fixed: "amber",
  Migration: "danger",
}

/**
 * Reads CHANGELOG.md: `## <version> - <date>` releases, `### <type>` groups and
 * `- ` entries nested by two spaces. Component pages no longer list changes;
 * this page is the one place to read them.
 */
function parseChangelog(source: string): Release[] {
  const releases: Release[] = []
  let group: ChangeGroup | undefined
  let stack: { indent: number; item: ChangeItem }[] = []

  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    const release = line.match(/^## (.+?)(?:\s+-\s+(\d{4}-\d{2}-\d{2}))?\s*$/)
    if (release) {
      const version = release[1].trim()
      releases.push({
        date: release[2],
        groups: [],
        id: `changelog-${version.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        version,
      })
      group = undefined
      stack = []
      continue
    }
    const current = releases[releases.length - 1]
    if (!current) continue

    const heading = line.match(/^### (.+)$/)
    if (heading) {
      group = { items: [], type: heading[1].trim() }
      current.groups.push(group)
      stack = []
      continue
    }

    const entry = line.match(/^(\s*)- (.*)$/)
    if (entry) {
      if (!group) {
        group = { items: [], type: "" }
        current.groups.push(group)
      }
      const indent = entry[1].length
      const item: ChangeItem = { children: [], text: entry[2] }
      while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop()
      if (stack.length) stack[stack.length - 1].item.children.push(item)
      else group.items.push(item)
      stack.push({ indent, item })
      continue
    }

    // A wrapped line continues the entry above it.
    if (line.trim() && stack.length) {
      stack[stack.length - 1].item.text += ` ${line.trim()}`
    }
  }

  return releases
}

const releases = parseChangelog(changelogSource)
/** Dated releases only; "Unreleased" is not one yet. */
export const releaseCount = releases.filter((release) => release.date).length

function ChangeList({ items, nested = false }: { items: ChangeItem[]; nested?: boolean }) {
  return (
    <ul
      className={
        nested
          ? "mt-2 grid list-disc gap-1.5 ps-5"
          : "grid list-disc gap-3 ps-5 marker:text-muted-foreground"
      }
    >
      {items.map((item, index) => (
        <li className="text-sm leading-6 text-muted-foreground" dir="auto" key={index}>
          <InlineMarkdown text={item.text} />
          {item.children.length > 0 && <ChangeList items={item.children} nested />}
        </li>
      ))}
    </ul>
  )
}

export function ChangelogPage() {
  return (
    <section id="changelog">
      <ComponentPageHeader title="Changelog" />
      {releases.map((release) => (
        <DocsSection
          id={release.id}
          key={release.id}
          title={
            release.version === "Unreleased"
              ? "Next release"
              : release.date
                ? `${release.version} · ${release.date}`
                : release.version
          }
        >
          <div className="grid gap-6" data-changelog-release={release.version}>
            {release.groups.map((group, index) => (
              <div className="grid gap-3" key={`${group.type}-${index}`}>
                {group.type && (
                  <span>
                    <Badge color={typeColors[group.type] ?? "neutral"}>{group.type}</Badge>
                  </span>
                )}
                <ChangeList items={group.items} />
              </div>
            ))}
          </div>
        </DocsSection>
      ))}
    </section>
  )
}
