import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  getAvatarInitials,
} from "@/components/ui/avatar"

function fallbackOf(container: HTMLElement) {
  const fallback = container.querySelector('[data-slot="avatar-fallback"]')
  if (!fallback) throw new Error("Avatar fallback did not render")
  return fallback as HTMLElement
}

describe("Avatar initials", () => {
  it.each(["2xs", "xs", "sm"] as const)(
    "shows the user icon instead of initials at %s",
    (size) => {
      const { container } = render(
        <Avatar size={size}>
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
      )
      const fallback = fallbackOf(container)

      expect(fallback).toHaveAttribute("data-content", "icon")
      expect(fallback.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
      expect(fallback.querySelector(".sr-only")).toHaveTextContent("AG")
    }
  )

  it.each(["md", "lg", "xl", "2xl", "3xl", "4xl"] as const)(
    "shows initials from md up at %s",
    (size) => {
      const { container } = render(
        <Avatar size={size}>
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
      )
      const fallback = fallbackOf(container)

      expect(fallback).toHaveAttribute("data-content", "initials")
      expect(fallback).toHaveTextContent("AG")
      expect(fallback.querySelector("svg")).toBeNull()
    }
  )

  it("follows the fallback's own size when one is passed", () => {
    const { container } = render(
      <Avatar size="lg">
        <AvatarFallback size="sm">AG</AvatarFallback>
      </Avatar>
    )

    expect(fallbackOf(container)).toHaveAttribute("data-content", "icon")
  })

  it("leaves custom fallback content alone", () => {
    const { container } = render(
      <Avatar size="xs">
        <AvatarFallback>
          <span data-testid="custom-mark" />
        </AvatarFallback>
      </Avatar>
    )

    expect(fallbackOf(container)).toHaveAttribute("data-content", "custom")
    expect(screen.getByTestId("custom-mark")).toBeInTheDocument()
  })

  it("keeps two letters at most and one for Arabic", () => {
    const { container: latin } = render(
      <Avatar size="md">
        <AvatarFallback>ABC</AvatarFallback>
      </Avatar>
    )
    const { container: name } = render(
      <Avatar size="md">
        <AvatarFallback>Ahmed Galal</AvatarFallback>
      </Avatar>
    )
    const { container: arabic } = render(
      <Avatar size="md">
        <AvatarFallback>نس</AvatarFallback>
      </Avatar>
    )

    expect(fallbackOf(latin)).toHaveTextContent(/^AB$/)
    expect(fallbackOf(name)).toHaveTextContent(/^AG$/)
    expect(fallbackOf(arabic)).toHaveTextContent(/^ن$/)
  })
})

describe("getAvatarInitials", () => {
  it("takes the first and last name", () => {
    expect(getAvatarInitials("Ahmed Galal")).toBe("AG")
    expect(getAvatarInitials("nora bint saleh")).toBe("NS")
  })

  it("gives one letter for a single name", () => {
    expect(getAvatarInitials("Omar")).toBe("O")
  })

  it("gives one letter for an Arabic name", () => {
    expect(getAvatarInitials("نورة صالح")).toBe("ن")
  })

  it("returns an empty string for an empty name", () => {
    expect(getAvatarInitials("   ")).toBe("")
  })
})

describe("AvatarGroupCount", () => {
  it.each(["2xs", "xs", "sm"] as const)(
    "sits as text after the stack at %s",
    (size) => {
      render(
        <AvatarGroup>
          <Avatar size={size}>
            <AvatarFallback>NS</AvatarFallback>
          </Avatar>
          <AvatarGroupCount size={size}>+12</AvatarGroupCount>
        </AvatarGroup>
      )

      const count = screen.getByText("+12").parentElement
      expect(count).toHaveAttribute("data-placement", "outside")
      expect(count?.className).not.toContain("ring-")
    }
  )

  it("stays inside a circle from md up", () => {
    render(<AvatarGroupCount size="md">+12</AvatarGroupCount>)

    const count = screen.getByText("+12").parentElement
    expect(count).toHaveAttribute("data-placement", "inside")
    // Opaque, so the avatar it overlaps does not show through.
    expect(count?.className).toContain("bg-[var(--bh-bg-dim)]")
  })
})
