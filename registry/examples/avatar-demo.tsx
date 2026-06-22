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
    <div className="flex flex-col gap-7">
      <div className="grid w-fit grid-cols-5 gap-x-4 gap-y-4">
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

      <div className="flex flex-wrap items-center gap-5 ps-7">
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

      <div className="flex items-center gap-3">
        <AvatarGroup>
          {Array.from({ length: 7 }).map((_, index) => (
            <Avatar key={index} size="md">
              <AvatarImage src={avatarUrl} alt="" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount size="md">+10</AvatarGroupCount>
        </AvatarGroup>
        <Avatar
          aria-label="Add member"
          className="border border-dashed border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] text-[var(--bh-content-subtle)]"
          size="md"
        >
          <PlusIcon aria-hidden="true" className="size-4" />
        </Avatar>
      </div>

      <div className="flex items-center gap-3">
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

      <div className="flex items-center gap-3">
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
