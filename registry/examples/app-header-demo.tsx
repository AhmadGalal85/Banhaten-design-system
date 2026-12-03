import {
  Notifications as NotificationsIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  AppHeader,
  AppHeaderAction,
  AppHeaderBrand,
  AppHeaderEnd,
  AppHeaderMenuButton,
  AppHeaderNav,
  AppHeaderNavItem,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectMenuItem } from "@/components/ui/select"

const sections = ["Overview", "Employees", "Payroll", "Time off", "Reports"]

// The Banhaten mark on the brand color, so it follows the theme. Swap it for your own logo.
function BanhatenMark() {
  return (
    <span className="inline-flex size-[var(--bh-space-6xl-32)] items-center justify-center rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-brand-default)] text-[var(--bh-content-on-brand)]">
      <svg aria-hidden="true" className="size-full" fill="currentColor" viewBox="0 0 28 28">
        <path d="M14 10.69 10.69 7.39 14 4.08l3.31 3.31L14 10.69Z" />
        <path d="M20.61 10.69h-3.3v-3.3h3.3v3.3Z" />
        <path d="m20.61 17.31 3.31-3.31-3.31-3.31L17.31 14l3.3 3.31Z" />
        <path d="M17.31 20.61h3.3v-3.3h-3.3v3.3Z" />
        <path d="M10.69 20.61 14 23.92l3.31-3.31L14 17.31l-3.31 3.3Z" />
        <path d="M7.39 17.31v3.3h3.3v-3.3h-3.3Z" />
        <path d="M7.39 10.69 10.69 14l-3.3 3.31L4.08 14l3.31-3.31Z" />
        <path d="M7.39 10.69v-3.3h3.3v3.3h-3.3Z" />
      </svg>
    </span>
  )
}

export function AppHeaderDemo() {
  return (
    <AppHeader>
      <AppHeaderStart>
        <AppHeaderMenuButton aria-label="Open menu" />
        <AppHeaderBrand asChild>
          <a aria-label="Banhaten home" href="#overview">
            <BanhatenMark />
          </a>
        </AppHeaderBrand>
        <AppHeaderNav aria-label="Sections">
          {sections.map((section, index) => (
            <AppHeaderNavItem
              current={index === 0}
              href={`#${section.toLowerCase().replace(" ", "-")}`}
              key={section}
            >
              {section}
            </AppHeaderNavItem>
          ))}
        </AppHeaderNav>
      </AppHeaderStart>
      <AppHeaderEnd>
        <Select
          aria-label="Account"
          className="[--bh-select-width:var(--bh-space-14xl-192)] @max-4xl/app-header:hidden"
          hasHelperText={false}
          hasLabel={false}
          value="Account 9282013"
        >
          <SelectMenuItem itemType="default" label="Account 9282013" selected />
          <SelectMenuItem itemType="default" label="Account 4410027" />
        </Select>
        <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
        <AppHeaderAction
          aria-label="Notifications, 3 unread"
          count={3}
          icon={<NotificationsIcon />}
        />
        <Avatar aria-label="Ahmed Galal" size="md">
          <AvatarImage
            alt=""
            src={new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href}
          />
          <AvatarFallback size="md">AG</AvatarFallback>
        </Avatar>
      </AppHeaderEnd>
    </AppHeader>
  )
}
