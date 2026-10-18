import { BellIcon } from "lucide-react"

import {
  AppHeader,
  AppHeaderAction,
  AppHeaderEnd,
  AppHeaderSearch,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Input } from "@/components/ui/input"

export function AppHeaderDemo() {
  return (
    <AppHeader>
      <AppHeaderStart>
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={[{ label: "Recruiting", href: "#overview" }, { label: "Overview" }]}
          size="sm"
        />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
          <Input
            aria-label="Search workspace"
            hasHelperText={false}
            hasLabel={false}
            placeholder="Search workspace"
            type="search"
          />
        </AppHeaderSearch>
        <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
        <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
          EN
        </AppHeaderAction>
      </AppHeaderEnd>
    </AppHeader>
  )
}
