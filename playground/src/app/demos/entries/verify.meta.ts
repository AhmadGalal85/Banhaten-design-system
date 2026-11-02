import type { DemoMeta } from "../types"

export const meta: DemoMeta = {
  components: ["Card", "InputOTP", "Button"],
  description:
    "A phone verification card with a six digit code input, a resend action with a countdown label, and a verify button that enables once every digit is entered.",
  id: "verify",
  order: 120,
  title: "Verify your phone",
}
