import * as React from "react"
import { act, render, screen, waitFor } from "@testing-library/react"
import { hydrateRoot, type Root } from "react-dom/client"
import { renderToString } from "react-dom/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import {
  Alert,
  arabicAlertMessages,
} from "@/components/ui/alert"
import {
  arabicCarouselMessages,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  arabicConfirmModalMessages,
  arabicModalMessages,
  ConfirmModal,
  Modal,
} from "@/components/ui/modal"
import {
  arabicPaginationMessages,
  Pagination,
} from "@/components/ui/pagination"
import {
  arabicSocialButtonMessages,
  SocialButton,
} from "@/components/ui/social-button"
import {
  arabicCommandBarMessages,
  CommandBar,
} from "@/banban-components/CommandBar"
import {
  DirectionProvider,
  useResolvedDirection,
} from "@/hooks/use-direction"

let originalDocumentDirection: string | null

beforeEach(() => {
  originalDocumentDirection = document.documentElement.getAttribute("dir")
  document.documentElement.removeAttribute("dir")
})

afterEach(() => {
  if (originalDocumentDirection === null) {
    document.documentElement.removeAttribute("dir")
  } else {
    document.documentElement.setAttribute("dir", originalDocumentDirection)
  }
})

describe("direction resolution", () => {
  it("hydrates an unprovided tree with a stable LTR snapshot before syncing RTL", async () => {
    document.documentElement.setAttribute("dir", "rtl")
    const serverMarkup = renderToString(<DirectionProbe />)

    expect(serverMarkup).toContain('data-direction="ltr"')
    expect(serverMarkup).toContain("server-ltr")

    const container = document.createElement("div")
    container.innerHTML = serverMarkup
    document.body.append(container)
    const recoverableErrors: unknown[] = []
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined)
    let root: Root | undefined

    try {
      await act(async () => {
        root = hydrateRoot(container, <DirectionProbe />, {
          onRecoverableError: (error) => recoverableErrors.push(error),
        })
      })

      await waitFor(() => {
        expect(container.querySelector("[data-direction='rtl']")).toHaveTextContent(
          "client-rtl"
        )
      })

      expect(recoverableErrors).toEqual([])
      expect(
        consoleError.mock.calls.filter(([message]) =>
          /hydration|did not match|server rendered/i.test(String(message))
        )
      ).toEqual([])
    } finally {
      if (root) {
        await act(async () => root?.unmount())
      }
      consoleError.mockRestore()
      container.remove()
    }
  })

  it("uses an explicit provider as the server and hydration snapshot", async () => {
    const tree = (
      <DirectionProvider dir="rtl">
        <DirectionProbe />
      </DirectionProvider>
    )
    const serverMarkup = renderToString(tree)

    expect(serverMarkup).toContain('data-direction="rtl"')
    expect(serverMarkup).toContain("client-rtl")

    const container = document.createElement("div")
    container.innerHTML = serverMarkup
    document.body.append(container)
    const recoverableErrors: unknown[] = []
    let root: Root | undefined

    try {
      await act(async () => {
        root = hydrateRoot(container, tree, {
          onRecoverableError: (error) => recoverableErrors.push(error),
        })
      })

      expect(container.querySelector("[data-direction='rtl']")).toBeInTheDocument()
      expect(recoverableErrors).toEqual([])
    } finally {
      if (root) {
        await act(async () => root?.unmount())
      }
      container.remove()
    }
  })

  it("shares one observer and reacts to nested and document direction changes", async () => {
    const NativeMutationObserver = window.MutationObserver
    let observerCount = 0
    let disconnectCount = 0
    let activeObserverCount = 0
    let maxActiveObserverCount = 0

    class CountingMutationObserver implements MutationObserver {
      private readonly observer: MutationObserver
      private disconnected = false
      private directionObserver = false

      constructor(callback: MutationCallback) {
        this.observer = new NativeMutationObserver(callback)
      }

      disconnect() {
        if (this.disconnected) return
        this.disconnected = true
        if (this.directionObserver) {
          disconnectCount += 1
          activeObserverCount -= 1
        }
        this.observer.disconnect()
      }

      observe(target: Node, options?: MutationObserverInit) {
        if (
          !this.directionObserver &&
          options?.attributeFilter?.length === 1 &&
          options.attributeFilter[0] === "dir"
        ) {
          this.directionObserver = true
          observerCount += 1
          activeObserverCount += 1
          maxActiveObserverCount = Math.max(
            maxActiveObserverCount,
            activeObserverCount
          )
        }
        this.observer.observe(target, options)
      }

      takeRecords() {
        return this.observer.takeRecords()
      }
    }

    Object.defineProperty(window, "MutationObserver", {
      configurable: true,
      value: CountingMutationObserver,
      writable: true,
    })

    try {
      const view = render(
        <div data-testid="direction-boundary" dir="rtl">
          <DirectionProbe testId="probe-one" />
          <DirectionProbe testId="probe-two" />
          <DirectionProbe testId="probe-three" />
        </div>
      )

      await waitFor(() => {
        expect(screen.getByTestId("probe-one")).toHaveAttribute("dir", "rtl")
        expect(screen.getByTestId("probe-two")).toHaveAttribute("dir", "rtl")
        expect(screen.getByTestId("probe-three")).toHaveAttribute("dir", "rtl")
      })
      expect(observerCount).toBeGreaterThanOrEqual(1)
      expect(maxActiveObserverCount).toBe(1)
      expect(activeObserverCount).toBe(1)

      screen.getByTestId("direction-boundary").setAttribute("dir", "ltr")
      await waitFor(() => {
        expect(screen.getByTestId("probe-one")).toHaveAttribute("dir", "ltr")
        expect(screen.getByTestId("probe-two")).toHaveAttribute("dir", "ltr")
        expect(screen.getByTestId("probe-three")).toHaveAttribute("dir", "ltr")
      })

      screen.getByTestId("direction-boundary").removeAttribute("dir")
      document.documentElement.setAttribute("dir", "rtl")
      await waitFor(() => {
        expect(screen.getByTestId("probe-one")).toHaveAttribute("dir", "rtl")
      })

      view.unmount()
      expect(disconnectCount).toBe(observerCount)
      expect(activeObserverCount).toBe(0)
    } finally {
      Object.defineProperty(window, "MutationObserver", {
        configurable: true,
        value: NativeMutationObserver,
        writable: true,
      })
    }
  })
})

describe("direction and localization boundaries", () => {
  it("keeps English defaults under RTL, including Hebrew-compatible surfaces", async () => {
    const { container } = render(
      <DirectionProvider dir="rtl">
        <Alert onClose={() => undefined} title="התראה" />
        <Carousel>
          <CarouselContent>
            <CarouselItem>שקופית</CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <Pagination type="simple" />
        <CommandBar type="no-result" />
        <SocialButton platform="google" />
      </DirectionProvider>
    )

    await waitFor(() => {
      expect(screen.getByRole("navigation", { name: "Pagination" })).toHaveAttribute(
        "dir",
        "rtl"
      )
    })
    expect(screen.getByRole("button", { name: "Close alert" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Previous slide" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Next slide" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Previous page" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Next page" })).toBeInTheDocument()
    expect(screen.getByRole("region", { name: "Command bar" })).toHaveAttribute(
      "dir",
      "rtl"
    )
    expect(screen.getByRole("button", { name: "Sign in with Google" })).toHaveAttribute(
      "dir",
      "rtl"
    )
    expect(container.textContent).not.toMatch(/[\u0600-\u06ff]/)
  })

  it("selects Arabic only through explicit component message catalogs", () => {
    render(
      <div dir="ltr">
        <Alert
          messages={arabicAlertMessages}
          onClose={() => undefined}
          title="تنبيه"
        />
        <Carousel messages={arabicCarouselMessages}>
          <CarouselContent>
            <CarouselItem>شريحة</CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <Pagination messages={arabicPaginationMessages} type="numeric" />
        <CommandBar messages={arabicCommandBarMessages} type="no-result" />
        <SocialButton
          messages={arabicSocialButtonMessages}
          platform="google"
        />
      </div>
    )

    expect(screen.getByRole("button", { name: "إغلاق التنبيه" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "الشريحة السابقة" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "الشريحة التالية" })).toBeInTheDocument()
    expect(screen.getByRole("navigation", { name: "الترقيم" })).toHaveAttribute(
      "dir",
      "ltr"
    )
    expect(screen.getByRole("button", { name: "الصفحة 1" })).toBeInTheDocument()
    expect(
      screen.getByRole("separator", { name: "صفحات إضافية" })
    ).toBeInTheDocument()
    expect(screen.getByRole("region", { name: "شريط الأوامر" })).toHaveAttribute(
      "dir",
      "ltr"
    )
    expect(screen.getByRole("button", { name: "تسجيل الدخول بجوجل" })).toBeInTheDocument()
  })

  it("keeps modal direction separate from modal and confirmation messages", async () => {
    // Both components must be opened explicitly: neither opens itself.
    const modalView = render(
      <DirectionProvider dir="rtl">
        <Modal defaultOpen title="عنوان المشروع" />
      </DirectionProvider>
    )

    expect(await screen.findByRole("dialog")).toHaveAttribute("dir", "rtl")
    // The heading is the caller's content, never a placeholder baked into the
    // component. Asserting a passed-in title is what keeps it that way.
    expect(
      screen.getByRole("heading", { name: "عنوان المشروع" })
    ).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Close modal" })).toBeInTheDocument()
    modalView.unmount()

    render(
      <ConfirmModal
        defaultOpen
        dir="ltr"
        messages={arabicConfirmModalMessages}
        showCloseButton
        title="تأكيد الحذف"
      />
    )

    expect(await screen.findByRole("alertdialog")).toHaveAttribute("dir", "ltr")
    expect(screen.getByRole("heading", { name: "تأكيد الحذف" })).toBeInTheDocument()
    // Chrome labels still come from the message catalog; only content moved out.
    expect(screen.getByRole("button", { name: "إغلاق النموذج" })).toBeInTheDocument()
    expect(arabicModalMessages.closeLabel).toBe("إغلاق النموذج")
  })

  it("does not open a modal that was never asked to open", () => {
    render(<Modal title="Unopened" />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    render(<ConfirmModal title="Unopened confirm" />)
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
  })
})

function DirectionProbe({ testId = "direction-probe" }: { testId?: string }) {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const direction = useResolvedDirection(undefined, rootRef)

  return (
    <div
      data-direction={direction}
      data-testid={testId}
      dir={direction}
      ref={rootRef}
    >
      {direction === "rtl" ? (
        <span>client-rtl</span>
      ) : (
        <strong>server-ltr</strong>
      )}
    </div>
  )
}
