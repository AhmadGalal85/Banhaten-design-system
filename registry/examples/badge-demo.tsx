import {
  ArrowOutward as ArrowOutwardIcon,
  Bookmark as BookmarkIcon,
  ChevronRight as ChevronRightIcon,
  Verified as VerifiedIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Badge>Badge</Badge>
      <Badge badgeStyle="outline">Outline</Badge>
      <Badge badgeStyle="solid" color="blue">
        Blue
      </Badge>
      <Badge badgeStyle="solid" color="green">
        Approved
      </Badge>
      <Badge badgeStyle="solid" color="amber">
        Warning
      </Badge>
      <Badge badgeStyle="solid" color="danger">
        Danger
      </Badge>
      <Badge color="purple" type="dot">
        Live
      </Badge>
      <Badge color="rose" showNumber>
        2
      </Badge>
      <Badge color="green" type="leading-icon">
        <VerifiedIcon data-icon="inline-start" />
        Verified
      </Badge>
      <Badge badgeStyle="outline" color="neutral" type="trailing-icon">
        Bookmark
        <BookmarkIcon data-icon="inline-end" />
      </Badge>
      <Badge color="sky" type="leading-icon">
        <Spinner data-icon="inline-start" />
        Syncing
      </Badge>
      <Badge asChild badgeStyle="outline" color="blue" type="trailing-icon">
        <a href="#badge">
          Open
          <ArrowOutwardIcon data-icon="inline-end" data-rtl-flip="true" />
        </a>
      </Badge>
      <Badge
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
    </div>
  )
}
