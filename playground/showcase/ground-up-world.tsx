import * as React from "react"
import {
  BookmarkIcon,
  CalendarMonthIcon,
  ConfirmationNumberIcon,
  EcoIcon,
  LocationOnIcon,
  NotificationsIcon,
  ScheduleIcon,
  SearchIcon,
} from "@/components/ui/icons"

import { getExample } from "@/app/examples/catalog"
import { ExampleCanvas } from "@/app/examples/example-frame"
import type { ExampleCategoryId } from "@/app/examples/types"
import {
  AppHeader, AppHeaderAction, AppHeaderBrand, AppHeaderEnd, AppHeaderNav, AppHeaderNavItem, AppHeaderStart,
} from "@/components/ui/app-header"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, type ControlDensity } from "@/components/ui/button"
import { CardMedia, CardSurface } from "@/components/ui/card"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { portraits } from "@/landing/portraits"

const photo = (id: string) => new URL(`../src/assets/images/nature-${id}.jpg`, import.meta.url).href
const photos = [photo("17"), photo("09"), photo("12")]

/** Finished screens around the page, by column. */
const wall: { side: string; tiles: [category: ExampleCategoryId, id: string][] }[] = [
  { side: "gu-above", tiles: [["details", "order-detail"]] },
  { side: "gu-below", tiles: [["ai", "agent-run-approval"]] },
  { side: "gu-left", tiles: [["dashboards", "clinic-dashboard"], ["dashboards", "schedule"], ["settings", "profile-settings"]] },
  { side: "gu-right", tiles: [["dashboards", "store-overview"], ["dashboards", "accounts-table"], ["dashboards", "weekly-ai-usage-report"]] },
  { side: "gu-phones", tiles: [["mobile", "gym-membership-picker"], ["mobile", "virtual-travel-card"], ["mobile", "pharmacy-delivery-tracker"]] },
  { side: "gu-cards", tiles: [["elements", "concert-ticket-card"], ["elements", "savings-goals-widget"], ["elements", "delivery-slot-picker"], ["elements", "weekly-grocery-budget"], ["elements", "order-tracking-card"]] },
]

const Wall = React.memo(function Wall() {
  return wall.map(({ side, tiles }) => (
    <div className={`gu-tiles ${side}`} key={side}>
      {tiles.map(([category, id], order) => {
        const meta = getExample(category, id)
        return meta ? (
          <div key={id} className="gu-tile" data-at="system" data-order={order} data-frame={meta.frame}>
            <ExampleCanvas meta={meta} bare />
          </div>
        ) : null
      })}
    </div>
  ))
})

/**
 * The finished screen, always laid out in full. The stage hides what has not been decided yet, so
 * every part appears exactly where it ends up. `data-at` names the step a part comes in with and
 * `data-gu` names the parts that get measured.
 */
export const World = React.memo(function World({ density, showWall }: { density: ControlDensity; showWall: boolean }) {
  return (
    <>
      {showWall ? <Wall /> : null}
      {/* The word and icon before they belong to a button. They sit exactly behind the real ones. */}
      <div className="gu-loose" aria-hidden>
        <span data-loose="serif">Book</span>
        <span data-loose="word">Book</span>
        <ConfirmationNumberIcon data-loose="icon" />
      </div>
      <div className="gu-page" data-gu="page">
        <div className="gu-backdrop" data-at="page" />
        <AppHeader className="relative rounded-t-[inherit]" data-at="page">
          <AppHeaderStart>
            <AppHeaderBrand><EcoIcon aria-hidden className="size-6 text-[var(--bh-content-brand-default)]" />Banha Flower House</AppHeaderBrand>
            <AppHeaderNav aria-label="Sections">
              {["Workshops", "Flowers", "Visit us"].map((name, i) => <AppHeaderNavItem current={!i} key={name}>{name}</AppHeaderNavItem>)}
            </AppHeaderNav>
          </AppHeaderStart>
          <AppHeaderEnd>
            <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
            <AppHeaderAction aria-label="Notifications" icon={<NotificationsIcon />} />
            <Avatar size="md"><AvatarImage alt="" src={portraits[0]} /><AvatarFallback>AG</AvatarFallback></Avatar>
          </AppHeaderEnd>
        </AppHeader>

        <div className="gu-body" data-gu="body">
          <div className="gu-columns" aria-hidden>{Array.from({ length: 12 }, (_, i) => <i data-gu="column" key={i} />)}</div>

          <div className="gu-story">
            <div className="gu-photos" data-at="page" data-order="1">
              {photos.map(src => <CardMedia key={src} imageSrc={src} className="rounded-[var(--bh-radius-2xl-12)]" />)}
            </div>
            <div className="flex items-start justify-between gap-[var(--bh-space-5xl-24)]" data-at="page" data-order="2">
              <div className="grid gap-[var(--bh-space-xs-4)]">
                <h2 className="m-0 bh-text-heading-lg-semibold">Spring bouquet workshop</h2>
                <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">Two and a half hours, twelve kinds of flowers and one bouquet to take home.</p>
              </div>
              <AvatarGroup>
                {[1, 3, 6, 8].map(i => <Avatar key={i} size="md"><AvatarImage alt="" src={portraits[i]} /><AvatarFallback>B</AvatarFallback></Avatar>)}
              </AvatarGroup>
            </div>
            <ItemGroup className="grid grid-cols-3 flex-none" dividers={false} data-at="page" data-order="3">
              {([
                [ScheduleIcon, "10:00 to 12:30", "Doors open at 9:45"],
                [LocationOnIcon, "Corniche Street", "Beside the footbridge"],
                [EcoIcon, "Menna Hassan", "Florist for nine years"],
              ] as const).map(([Icon, title, text]) => (
                <Item key={title}>
                  <ItemMedia><Icon /></ItemMedia>
                  <ItemContent><ItemTitle>{title}</ItemTitle><ItemDescription>{text}</ItemDescription></ItemContent>
                </Item>
              ))}
            </ItemGroup>
            <p className="m-0 max-w-[var(--bh-layout-prose-max)] bh-text-body-md-regular" data-at="page" data-order="4">
              Start with the stems, learn why the vase matters, then build a bouquet that lasts the week. Tools, flowers and coffee are included.
            </p>
          </div>

          <div className="gu-booking">
            <div className="gu-card" data-gu="card">
              <CardSurface className="absolute inset-0 w-full" data-at="card" data-gu="surface" />
              <div className="relative grid gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-4xl-20)]" data-gu="content">
                <div className="flex items-center justify-between" data-at="card" data-order="1">
                  <h3 className="m-0 bh-text-heading-xs-semibold">Reserve your seats</h3>
                  <Badge color="green" size="lg">4 left</Badge>
                </div>
                <div className="grid gap-[var(--bh-space-3xl-16)]">
                  <div data-gu="day" data-at="controls" data-order="2">
                    <Select className="w-full" density={density} hasHelperText={false} label="Day" leadingIcon={<CalendarMonthIcon />} value="Saturday, 9 January">
                      <SelectMenuItem label="Saturday, 9 January" selected />
                    </Select>
                  </div>
                  <div data-gu="seats" data-at="controls" data-order="1">
                    <Input className="w-full" defaultValue="2" density={density} kind="quantity" label="Seats" quantityLabel="seats" />
                  </div>
                </div>
                <Divider className="w-full" data-at="card" data-order="2" />
                <div className="flex items-center justify-between">
                  <div className="grid" data-at="card" data-order="2">
                    <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">2 seats</span>
                    <span className="bh-text-body-md-semibold">EGP 900</span>
                  </div>
                  <div className="flex items-center gap-[var(--bh-space-md-8)]">
                    <Button aria-label="Save" data-at="controls" data-gu="save" density={density} size="icon-md" variant="secondary"><BookmarkIcon aria-hidden /></Button>
                    <span className="gu-book"><Button data-gu="book" density={density}><ConfirmationNumberIcon aria-hidden />Book</Button></span>
                  </div>
                </div>
              </div>
            </div>
            <ItemGroup data-at="page" data-order="3">
              <Item><ItemContent><ItemTitle>Free to cancel</ItemTitle><ItemDescription>Up to two days before the workshop.</ItemDescription></ItemContent></Item>
              <Item><ItemContent><ItemTitle>Bring a friend</ItemTitle><ItemDescription>Seats booked together are side by side.</ItemDescription></ItemContent></Item>
            </ItemGroup>
          </div>
        </div>
      </div>
    </>
  )
})
