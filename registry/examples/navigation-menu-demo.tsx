import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"

export function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Places</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-[var(--bh-space-md-8)]">
              <NavigationMenuLink href="#">Banha University</NavigationMenuLink>
              <NavigationMenuLink href="#">Tell Atrib ruins</NavigationMenuLink>
              <NavigationMenuLink href="#">Nile corniche</NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  )
}
