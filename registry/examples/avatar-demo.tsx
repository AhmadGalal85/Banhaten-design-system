import {
  Avatar,
  AvatarAction,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarIcon,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"

const avatarUrl = new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href

const statusColumns = [
  "available",
  "available",
  "busy",
  "away",
  "blocked",
] as const

const secondaryStatusColumns = [
  "offline",
  "available",
  "busy",
  "away",
  "blocked",
] as const

export function AvatarDemo() {
  return (
    <div className="flex flex-col gap-[calc(var(--bh-space-5xl-24)_+_var(--bh-space-xs-4))]">
      <div className="grid w-fit grid-cols-5 gap-x-[var(--bh-space-3xl-16)] gap-y-[var(--bh-space-3xl-16)]">
        {statusColumns.map((status, index) => (
          <Avatar key={`icon-${status}-${index}`} size="2xl">
            <AvatarIcon />
            {index === 0 ? <AvatarAction type="edit" size="medium" /> : null}
            <AvatarStatus status={status} size="small" />
          </Avatar>
        ))}

        {secondaryStatusColumns.map((status) => (
          <Avatar key={`initials-${status}`} size="2xl">
            <AvatarFallback>AG</AvatarFallback>
            <AvatarStatus status={status} size="small" />
          </Avatar>
        ))}

        {secondaryStatusColumns.map((status) => (
          <Avatar key={`image-${status}`} size="2xl">
            <AvatarImage src={avatarUrl} alt="Profile portrait" />
            <AvatarFallback>AG</AvatarFallback>
            <AvatarStatus status={status} size="small" />
          </Avatar>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-4xl-20)] ps-[calc(var(--bh-space-5xl-24)_+_var(--bh-space-xs-4))]">
        <Avatar size="2xl">
          <AvatarImage src={avatarUrl} alt="Profile portrait" />
          <AvatarFallback>AG</AvatarFallback>
          <AvatarAction type="edit" size="medium" />
        </Avatar>
        <Avatar size="2xl">
          <AvatarImage src={avatarUrl} alt="Profile portrait" />
          <AvatarFallback>AG</AvatarFallback>
          <AvatarAction type="remove" size="medium" />
        </Avatar>
        <Avatar size="2xl">
          <AvatarImage src={avatarUrl} alt="Profile portrait" />
          <AvatarFallback>AG</AvatarFallback>
          <AvatarAction type="verified" size="medium" />
        </Avatar>
      </div>

      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <AvatarGroup>
          {Array.from({ length: 7 }).map((_, index) => (
            <Avatar key={index} size="md">
              <AvatarImage src={avatarUrl} alt="" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount size="md">+10</AvatarGroupCount>
        </AvatarGroup>
        <Button
          aria-label="Add member"
          className="size-[var(--bh-avatar-size-md)] rounded-[var(--bh-radius-full)] border-dashed"
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <PlusIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
        </Button>
      </div>

      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Avatar size="xl">
          <AvatarImage src={avatarUrl} alt="John Doe" />
          <AvatarFallback>JD</AvatarFallback>
          <AvatarStatus status="available" size="small" />
        </Avatar>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--bh-content-default)]">
            John Doe
          </p>
          <p className="text-sm text-[var(--bh-content-subtle)]">
            johndoe@example.com
          </p>
        </div>
      </div>

      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Avatar size="md">
          <AvatarImage src={avatarUrl} alt="John Doe" />
          <AvatarFallback>JD</AvatarFallback>
          <AvatarStatus status="available" size="tiny" />
        </Avatar>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--bh-content-default)]">
            John Doe
          </p>
          <p className="text-xs text-[var(--bh-content-subtle)]">
            johndoe@example.com
          </p>
        </div>
      </div>
    </div>
  )
}
