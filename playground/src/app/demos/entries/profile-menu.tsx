import * as React from "react"
import {
  ChevronRight as ChevronRightIcon,
  CreditCard as CreditCardIcon,
  Logout as LogoutIcon,
  NotificationsOff as NotificationsOffIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Translate as TranslateIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { KbdShortcut } from "@/components/ui/kbd"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuItemSwitch,
  MenuItemText,
  MenuItemTitle,
  MenuLabel,
  MenuPortal,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/menu"

import { portraits } from "../../../lib/portraits"
import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    billing: "Billing",
    dnd: "Pause notifications",
    hint: "Select the avatar to open the account menu",
    initials: "AG",
    language: "Language",
    name: "Ahmed Galal",
    profile: "Your profile",
    settings: "Settings",
    signIn: "Sign back in",
    signOut: "Sign out",
    signedOut: "You have been signed out.",
    trigger: "Open account menu",
  },
  rtl: {
    billing: "الفوترة",
    dnd: "إيقاف الإشعارات مؤقتاً",
    hint: "اضغط على الصورة الرمزية لفتح قائمة الحساب",
    initials: "أ ج",
    language: "اللغة",
    name: "أحمد جلال",
    profile: "ملفك الشخصي",
    settings: "الإعدادات",
    signIn: "تسجيل الدخول مجدداً",
    signOut: "تسجيل الخروج",
    signedOut: "تم تسجيل خروجك.",
    trigger: "فتح قائمة الحساب",
  },
} as const

const links = [
  { icon: PersonIcon, id: "profile", keys: ["Mod", "P"] },
  { icon: CreditCardIcon, id: "billing", keys: ["Mod", "B"] },
  { icon: SettingsIcon, id: "settings", keys: ["Mod", ","] },
] as const

const languages = [
  { id: "en", label: "English" },
  { id: "ar", label: "العربية" },
]

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [paused, setPaused] = React.useState(false)
  const [language, setLanguage] = React.useState(direction === "rtl" ? "ar" : "en")
  const [signedOut, setSignedOut] = React.useState(false)
  const [themeClass, setThemeClass] = React.useState<string>()

  return (
    <div
      ref={(node) => setThemeClass(node?.closest(".dark") ? "dark" : undefined)}
      className="flex min-h-[var(--bh-space-16xl-256)] flex-col items-center gap-[var(--bh-space-xl-12)]"
    >
      {signedOut ? (
        <>
          <p className="m-0 text-sm text-muted-foreground" dir={direction}>
            {text.signedOut}
          </p>
          <Button onClick={() => setSignedOut(false)} size="md" variant="outline">
            {text.signIn}
          </Button>
        </>
      ) : (
        <>
          <Menu dir={direction}>
            <MenuTrigger asChild>
              <Button
                aria-label={text.trigger}
                shape="pill"
                size="icon-md"
                variant="ghost"
              >
                <Avatar size="lg">
                  <AvatarImage alt="" src={portraits[0]} />
                  <AvatarFallback dir={direction}>{text.initials}</AvatarFallback>
                </Avatar>
              </Button>
            </MenuTrigger>
            <MenuPortal>
              <MenuContent
                align="center"
                aria-label={text.trigger}
                className={themeClass}
                sideOffset={6}
                width="auto"
              >
                <MenuLabel className="h-auto w-[var(--bh-space-17xl-288)] gap-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]">
                  <Avatar size="lg">
                    <AvatarImage alt="" src={portraits[0]} />
                    <AvatarFallback dir={direction}>{text.initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-1 flex-col text-start">
                    <span className="truncate text-sm font-medium text-foreground">
                      {text.name}
                    </span>
                    <span className="truncate text-xs text-muted-foreground" dir="ltr">
                      ahmed@ahmedgalal.com
                    </span>
                  </span>
                </MenuLabel>
                <MenuSeparator />
                {links.map(({ icon: Icon, id, keys }) => (
                  <MenuItem key={id}>
                    <MenuItemIcon>
                      <Icon />
                    </MenuItemIcon>
                    <MenuItemText>
                      <MenuItemTitle>{text[id]}</MenuItemTitle>
                    </MenuItemText>
                    <KbdShortcut keys={keys} />
                  </MenuItem>
                ))}
                <MenuItem
                  onSelect={(event: Event) => {
                    event.preventDefault()
                    setPaused((value) => !value)
                  }}
                >
                  <MenuItemIcon>
                    <NotificationsOffIcon />
                  </MenuItemIcon>
                  <MenuItemText>
                    <MenuItemTitle>{text.dnd}</MenuItemTitle>
                  </MenuItemText>
                  <MenuItemSwitch active={paused} />
                </MenuItem>
                <MenuSub>
                  <MenuSubTrigger>
                    <MenuItemIcon>
                      <TranslateIcon />
                    </MenuItemIcon>
                    <MenuItemText>
                      <MenuItemTitle>{text.language}</MenuItemTitle>
                    </MenuItemText>
                    <MenuItemIcon position="trailing">
                      <ChevronRightIcon data-rtl-flip="true" />
                    </MenuItemIcon>
                  </MenuSubTrigger>
                  <MenuSubContent className={themeClass}>
                    <MenuRadioGroup onValueChange={setLanguage} value={language}>
                      {languages.map((item) => (
                        <MenuRadioItem key={item.id} value={item.id}>
                          {item.label}
                        </MenuRadioItem>
                      ))}
                    </MenuRadioGroup>
                  </MenuSubContent>
                </MenuSub>
                <MenuSeparator />
                <MenuItem onSelect={() => setSignedOut(true)}>
                  <MenuItemIcon className="text-[var(--bh-content-danger-default)]">
                    <LogoutIcon />
                  </MenuItemIcon>
                  <MenuItemText>
                    <MenuItemTitle className="text-[var(--bh-content-danger-default)]">
                      {text.signOut}
                    </MenuItemTitle>
                  </MenuItemText>
                </MenuItem>
              </MenuContent>
            </MenuPortal>
          </Menu>
          <p className="m-0 text-sm text-muted-foreground" dir={direction}>
            {text.hint}
          </p>
        </>
      )}
    </div>
  )
}
