import {
  BarChartIcon,
  CalendarTodayIcon,
  FlagIcon,
  GroupIcon,
  LayersIcon,
  PersonIcon,
  ScheduleIcon,
  SubdirectoryArrowRightIcon,
  TrendingUpIcon,
  WorkIcon,
} from "@/components/ui/icons"

import type { Icon } from "../parts"
import type { ColumnKey } from "./store"

export type ColumnMeta = { label: string; icon: Icon }

/** Every column the table can show, in the reference's order. */
export const columnMeta: Record<ColumnKey, ColumnMeta> = {
  account: { label: "Account", icon: WorkIcon },
  fit: { label: "Fit score", icon: BarChartIcon },
  stage: { label: "Stage", icon: FlagIcon },
  owner: { label: "Owner", icon: PersonIcon },
  touch: { label: "Last touch", icon: ScheduleIcon },
  arr: { label: "ARR", icon: TrendingUpIcon },
  industry: { label: "Industry", icon: LayersIcon },
  size: { label: "Company size", icon: GroupIcon },
  close: { label: "Close date", icon: CalendarTodayIcon },
  next: { label: "Next step", icon: SubdirectoryArrowRightIcon },
}
