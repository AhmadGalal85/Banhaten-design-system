import {
  BarChart as BarChartIcon,
  BusinessCenter as BusinessCenterIcon,
  CalendarToday as CalendarTodayIcon,
  Flag as FlagIcon,
  Group as GroupIcon,
  Person as PersonIcon,
  Schedule as ScheduleIcon,
  Stacks as StacksIcon,
  SubdirectoryArrowRight as SubdirectoryArrowRightIcon,
  TrendingUp as TrendingUpIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import type { Icon } from "../parts"
import type { ColumnKey } from "./store"

export type ColumnMeta = { label: string; icon: Icon }

/** Every column the table can show, in the reference's order. */
export const columnMeta: Record<ColumnKey, ColumnMeta> = {
  account: { label: "Account", icon: BusinessCenterIcon },
  fit: { label: "Fit score", icon: BarChartIcon },
  stage: { label: "Stage", icon: FlagIcon },
  owner: { label: "Owner", icon: PersonIcon },
  touch: { label: "Last touch", icon: ScheduleIcon },
  arr: { label: "ARR", icon: TrendingUpIcon },
  industry: { label: "Industry", icon: StacksIcon },
  size: { label: "Company size", icon: GroupIcon },
  close: { label: "Close date", icon: CalendarTodayIcon },
  next: { label: "Next step", icon: SubdirectoryArrowRightIcon },
}
