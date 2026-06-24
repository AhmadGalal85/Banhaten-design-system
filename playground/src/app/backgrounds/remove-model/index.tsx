import { AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { ModalSurface } from "@/components/ui/modal"
import {
  React,
  Avatar,
  AvatarFallback,
  Button,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type RemoveModelCopy = {
  cancel: string
  description: string
  disableInstead: string
  removeAnyway: string
  title: string
  usageIntro: string
  usageName: string
}

const ltrCopy: RemoveModelCopy = {
  cancel: "Cancel",
  description: "This will remove DeepSeek for your team",
  disableInstead: "Disable instead",
  removeAnyway: "Remove anyway",
  title: "Remove Model",
  usageIntro: "Used 2d ago by",
  usageName: "Ludvig and 2 others",
}

const rtlCopy: RemoveModelCopy = {
  cancel: "\u0625\u0644\u063a\u0627\u0621",
  description:
    "\u0633\u064a\u0624\u062f\u064a \u0647\u0630\u0627 \u0625\u0644\u0649 \u0625\u0632\u0627\u0644\u0629 DeepSeek \u0644\u0641\u0631\u064a\u0642\u0643",
  disableInstead:
    "\u062a\u0639\u0637\u064a\u0644 \u0628\u062f\u0644\u0627 \u0645\u0646 \u0630\u0644\u0643",
  removeAnyway:
    "\u0625\u0632\u0627\u0644\u0629 \u0639\u0644\u0649 \u0623\u064a \u062d\u0627\u0644",
  title: "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062c",
  usageIntro:
    "\u0627\u0633\u062a\u062e\u062f\u0645 \u0645\u0646\u0630 \u064a\u0648\u0645\u064a\u0646 \u0628\u0648\u0627\u0633\u0637\u0629",
  usageName:
    "\u0644\u0648\u062f\u0641\u064a\u063a \u0648 2 \u0622\u062e\u0631\u064a\u0646",
}

const usageAvatars = [
  {
    alt: "Ludvig profile",
    fallback: "L",
    src: "/references/remove-model-avatar-ludvig.png",
  },
  {
    alt: "Assistant provider mark",
    fallback: "*",
    src: "/references/remove-model-avatar-star.png",
  },
  {
    alt: "DeepSeek provider mark",
    fallback: "D",
    src: "/references/remove-model-avatar-orb.png",
  },
]

export function RemoveModelBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? rtlCopy.title : "Remove Model Background"}
      className={cn("remove-model-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <div className="remove-model-dialog-position">
        <ModalSurface
          aria-describedby="remove-model-description"
          aria-labelledby="remove-model-title"
          aria-modal="true"
          className="remove-model-dialog remove-model-gap"
          data-gap="component"
          data-gap-id="remove-model-modal-anatomy"
          data-gap-severity="approximation"
          role="alertdialog"
          size="lg"
        >
          <div className="remove-model-content">
            <header className="remove-model-header">
              <h2 id="remove-model-title">{copy.title}</h2>
              <p id="remove-model-description">{copy.description}</p>
            </header>

            <section
              aria-label={copy.usageIntro}
              className="remove-model-usage remove-model-gap"
              data-gap="component"
              data-gap-id="remove-model-usage-summary"
              data-gap-severity="approximation"
            >
              <span>{copy.usageIntro}</span>
              <AvatarGroup
                aria-label="Recent users and providers"
                className="remove-model-avatar-group remove-model-gap"
                data-gap="image asset"
                data-gap-id="remove-model-provider-assets"
                data-gap-severity="approximation"
              >
                {usageAvatars.map((avatar) => (
                  <Avatar
                    className="remove-model-avatar"
                    key={avatar.src}
                    size="lg"
                  >
                    <AvatarImage alt={avatar.alt} src={avatar.src} />
                    <AvatarFallback size="lg">{avatar.fallback}</AvatarFallback>
                  </Avatar>
                ))}
              </AvatarGroup>
              <span>{copy.usageName}</span>
            </section>

            <footer className="remove-model-footer">
              <Button size="lg" type="button" variant="ghost">
                {copy.disableInstead}
              </Button>
              <div className="remove-model-primary-actions">
                <Button size="lg" type="button" variant="outline">
                  {copy.cancel}
                </Button>
                <Button
                  className="remove-model-gap"
                  data-gap="component"
                  data-gap-id="remove-model-destructive-outline-action"
                  size="lg"
                  type="button"
                  variant="soft-danger"
                >
                  {copy.removeAnyway}
                </Button>
              </div>
            </footer>
          </div>
        </ModalSurface>
      </div>
    </div>
  )
}

export function RemoveModelRtlBackground() {
  return <RemoveModelBackground rtl />
}
