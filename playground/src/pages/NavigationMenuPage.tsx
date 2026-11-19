import * as React from "react"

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
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-2">
              <NavigationMenuLink href="#navigation-menu">
                Invoices
              </NavigationMenuLink>
              <NavigationMenuLink href="#navigation-menu">
                Payroll
              </NavigationMenuLink>
              <NavigationMenuLink href="#navigation-menu">
                Reports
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
      <NavigationMenuLink href="#navigation-menu">Products</NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Pricing</NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Help</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`

const activeCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Products</NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink active href="#navigation-menu">Pricing</NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Help</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`

const multiMenuCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Guides</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Blog</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#navigation-menu">Help</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`

const richContentCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-1">
          <NavigationMenuLink href="#navigation-menu">
            <span className="block font-medium">Guides</span>
            <span className="block text-[var(--bh-content-subtle)]">
              Step-by-step help for common tasks.
            </span>
          </NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">
            <span className="block font-medium">Events</span>
            <span className="block text-[var(--bh-content-subtle)]">
              Monthly meetups in Banha and Cairo.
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
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Guides</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Blog</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuIndicator />
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`

const disabledCode = `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid gap-2">
          <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
          <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger disabled>Coming soon</NavigationMenuTrigger>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`

const controlledCode = `const [menu, setMenu] = React.useState("")

return (
  <div className="grid gap-3">
    <NavigationMenu value={menu} onValueChange={setMenu}>
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-2">
              <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
              <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-2">
              <NavigationMenuLink href="#navigation-menu">Guides</NavigationMenuLink>
              <NavigationMenuLink href="#navigation-menu">Blog</NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Open menu: {menu || "none"}
    </p>
  </div>
)`

const rtlCode = `<div dir="rtl" className="flex justify-end">
  <NavigationMenu dir="rtl">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>المنتجات</NavigationMenuTrigger>
        <NavigationMenuContent dir="rtl">
          <div className="grid gap-2">
            <NavigationMenuLink href="#navigation-menu">الفواتير</NavigationMenuLink>
            <NavigationMenuLink href="#navigation-menu">الرواتب</NavigationMenuLink>
            <NavigationMenuLink href="#navigation-menu">التقارير</NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="#navigation-menu">الأسعار</NavigationMenuLink>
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
      description="The main links of a site, with dropdowns for their sub-pages."
      base={{
        children: (
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-2">
                    <NavigationMenuLink href="#navigation-menu">
                      Invoices
                    </NavigationMenuLink>
                    <NavigationMenuLink href="#navigation-menu">
                      Payroll
                    </NavigationMenuLink>
                    <NavigationMenuLink href="#navigation-menu">
                      Reports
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [menu, setMenu] = React.useState("")

  return (
    <div className="grid gap-3">
      <NavigationMenu value={menu} onValueChange={setMenu}>
        <NavigationMenuList>
          <NavigationMenuItem value="products">
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="resources">
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">Guides</NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">Blog</NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Open menu: {menu || "none"}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const navigationMenuAlternatives: DocAlternative[] = [
  {
    id: "links-only",
    title: "Links only",
    code: linksOnlyCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">Products</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">Help</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  },
  {
    id: "active",
    title: "Active link",
    code: activeCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">Products</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink active href="#navigation-menu">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">Help</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  },
  {
    id: "multiple-menus",
    title: "Multiple menus",
    code: multiMenuCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">Guides</NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">Blog</NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#navigation-menu">Help</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
    ),
  },
  {
    id: "rich-content",
    title: "With descriptions",
    code: richContentCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-1">
                <NavigationMenuLink href="#navigation-menu">
                  <span className="block font-medium">Guides</span>
                  <span className="block text-[var(--bh-content-subtle)]">
                    Step-by-step help for common tasks.
                  </span>
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">
                  <span className="block font-medium">Events</span>
                  <span className="block text-[var(--bh-content-subtle)]">
                    Monthly meetups in Banha and Cairo.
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
    code: indicatorCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">Guides</NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">Blog</NavigationMenuLink>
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
    title: "Disabled",
    code: disabledCode,
    children: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-2">
                <NavigationMenuLink href="#navigation-menu">Invoices</NavigationMenuLink>
                <NavigationMenuLink href="#navigation-menu">Payroll</NavigationMenuLink>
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
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex justify-end">
        <NavigationMenu dir="rtl">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>المنتجات</NavigationMenuTrigger>
              <NavigationMenuContent dir="rtl">
                <div className="grid gap-2">
                  <NavigationMenuLink href="#navigation-menu">الفواتير</NavigationMenuLink>
                  <NavigationMenuLink href="#navigation-menu">الرواتب</NavigationMenuLink>
                  <NavigationMenuLink href="#navigation-menu">التقارير</NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#navigation-menu">الأسعار</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuViewport />
        </NavigationMenu>
      </div>
    ),
  },
]
