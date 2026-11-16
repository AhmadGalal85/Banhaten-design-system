import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"

const baseCode = `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"

export function NavigationMenuBase() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Places</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-2">
              <NavigationMenuLink href="#navigation-menu">
                Banha University
              </NavigationMenuLink>
              <NavigationMenuLink href="#navigation-menu">
                Tell Atrib ruins
              </NavigationMenuLink>
              <NavigationMenuLink href="#navigation-menu">
                Nile corniche
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  )
}`

const linksOnlyCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Places</NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink active href="#navigation-menu">
        Food
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Trains</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`

const multiMenuCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Places</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Banha University</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Tell Atrib ruins</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Food</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Koshary spots</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Friday market</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Trains</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`

const richContentCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Outings</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-1">
          <NavigationMenuLink href="#navigation-menu">
            <span className="block font-medium">Tell Atrib ruins</span>
            <span className="block text-[var(--bh-content-subtle)]">
              Ancient Athribis, on the city's northeast edge.
            </span>
          </NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">
            <span className="block font-medium">Al-Qanater gardens</span>
            <span className="block text-[var(--bh-content-subtle)]">
              Gardens by the Nile barrages, for a day out.
            </span>
          </NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`

const indicatorCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Trains</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">To Cairo</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">To Alexandria</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Food</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Koshary</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Fiteer</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuIndicator />
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`

const statesCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink active href="#navigation-menu">
        Current page
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Enabled</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Friday market</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger disabled>Coming soon</NavigationMenuTrigger>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`

const rtlCode = `<div dir="rtl" className="flex justify-end">
  <NavigationMenu dir="rtl">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>الأماكن</NavigationMenuTrigger>
        <NavigationMenuContent dir="rtl">
          <div className="grid gap-2">
            <NavigationMenuLink href="#navigation-menu">جامعة بنها</NavigationMenuLink>
            <NavigationMenuLink href="#navigation-menu">آثار تل أتريب</NavigationMenuLink>
            <NavigationMenuLink href="#navigation-menu">كورنيش النيل</NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="#navigation-menu">القطارات</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuViewport />
  </NavigationMenu>
</div>`

export function NavigationMenuPage() {
  return (
    <ComponentDocPage
      componentId="navigation-menu"
      title="Navigation Menu"
      description="Radix NavigationMenu-backed top navigation: plain links, single and multiple dropdown menus, rich two-line content, the arrow indicator and viewport, active and disabled states, and an RTL navigation bar."
      base={{
        children: (
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Places</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-2">
                    <NavigationMenuLink href="#navigation-menu">
                      Banha University
                    </NavigationMenuLink>
                    <NavigationMenuLink href="#navigation-menu">
                      Tell Atrib ruins
                    </NavigationMenuLink>
                    <NavigationMenuLink href="#navigation-menu">
                      Nile corniche
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuViewport />
          </NavigationMenu>
        ),
        code: baseCode,
        description:
          "One trigger, its dropdown content, and the viewport that animates between menus. Hover or focus the trigger to open it.",
      }}
      alternatives={navigationMenuAlternatives}
    />
  )
}

const navigationMenuAlternatives: DocAlternative[] = [
  {
    id: "links-only",
    title: "Links only",
    description:
      "A flat navigation bar with no dropdowns. `active` marks the current page so it can be styled from the data attribute.",
    code: linksOnlyCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">
              Places
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink active href="#navigation-menu">
              Food
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">
              Trains
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  },
  {
    id: "multiple-menus",
    title: "Multiple menus",
    description:
      "Two dropdowns plus a plain link share one viewport, so moving between triggers keeps a single animated surface.",
    code: multiMenuCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Places</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">
                  Banha University
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">
                  Tell Atrib ruins
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Food</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">
                  Koshary spots
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">
                  Friday market
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">
              Trains
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
    ),
  },
  {
    id: "rich-content",
    title: "Rich content",
    description:
      "Links can hold a title and a supporting line; the link padding token keeps both rows inside one hit target.",
    code: richContentCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Outings</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-1">
                <NavigationMenuLink href="#navigation-menu">
                  <span className="block font-medium">Tell Atrib ruins</span>
                  <span className="block text-[var(--bh-content-subtle)]">
                    Ancient Athribis, on the city's northeast edge.
                  </span>
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">
                  <span className="block font-medium">Al-Qanater gardens</span>
                  <span className="block text-[var(--bh-content-subtle)]">
                    Gardens by the Nile barrages, for a day out.
                  </span>
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
    ),
  },
  {
    id: "indicator",
    title: "Indicator",
    description:
      "`NavigationMenuIndicator` renders the rotated arrow that tracks the open trigger above the viewport surface.",
    code: indicatorCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Trains</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">
                  To Cairo
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">
                  To Alexandria
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Food</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">
                  Koshary
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">
                  Fiteer
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuIndicator />
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
    ),
  },
  {
    id: "states",
    title: "Active and disabled",
    description:
      "An active link, an enabled trigger, and a disabled trigger side by side; the disabled trigger drops to the disabled content token and never opens.",
    code: statesCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink active href="#navigation-menu">
              Current page
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Enabled</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">
                  Friday market
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger disabled>Coming soon</NavigationMenuTrigger>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic navigation mirrors trigger order, chevron placement, link padding, and viewport alignment from the direction alone.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex justify-end">
        <NavigationMenu dir="rtl">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>الأماكن</NavigationMenuTrigger>
              <NavigationMenuContent dir="rtl">
                <div className="grid gap-2">
                  <NavigationMenuLink href="#navigation-menu">
                    جامعة بنها
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#navigation-menu">
                    آثار تل أتريب
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#navigation-menu">
                    كورنيش النيل
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#navigation-menu">
                القطارات
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuViewport />
        </NavigationMenu>
      </div>
    ),
  },
]
