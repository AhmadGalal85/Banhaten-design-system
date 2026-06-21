import {
  Button,
  Checkbox,
  ChevronLeftIcon,
  ChevronRightIcon,
  Input,
  MailIcon,
  Select,
  SelectMenuItem,
  UserIcon,
  UserCheckIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type LoginCardCopy = {
  title: string
  subtitle: string
  nameLabel: string
  nameValue: string
  emailLabel: string
  emailValue: string
  phoneLabel: string
  phoneValue: string
  phonePrefix: string
  workspaceLabel: string
  workspaceValue: string
  workspacePersonal: string
  workspaceCompany: string
  remember: string
  cta: string
}

const loginCardCopy = {
  ltr: {
    title: "Welcome back",
    subtitle: "Check form rhythm against Banhaten spacing.",
    nameLabel: "Full name",
    nameValue: "Maya Hassan",
    emailLabel: "Email address",
    emailValue: "maya@banhaten.design",
    phoneLabel: "Phone number",
    phoneValue: "50 123 4567",
    phonePrefix: "+971",
    workspaceLabel: "Workspace",
    workspaceValue: "Design system team",
    workspacePersonal: "Personal workspace",
    workspaceCompany: "Design system team",
    remember: "Remember this device for future sign-ins",
    cta: "Continue",
  },
  rtl: {
    title: "مرحبا بعودتك",
    subtitle: "اختبر إيقاع النموذج مع شبكة القياس.",
    nameLabel: "الاسم الكامل",
    nameValue: "مايا حسن",
    emailLabel: "البريد الإلكتروني",
    emailValue: "maya@banhaten.design",
    phoneLabel: "رقم الهاتف",
    phoneValue: "50 123 4567",
    phonePrefix: "+971",
    workspaceLabel: "مساحة العمل",
    workspaceValue: "فريق نظام التصميم",
    workspacePersonal: "مساحة شخصية",
    workspaceCompany: "فريق نظام التصميم",
    remember: "تذكر هذا الجهاز لعمليات الدخول القادمة",
    cta: "متابعة",
  },
} satisfies Record<"ltr" | "rtl", LoginCardCopy>

export function LoginCardBackground({ rtl = false }: BackgroundImplementationProps) {
  return <LoginCardScene rtl={rtl} />
}

export function LoginCardRtlBackground() {
  return <LoginCardScene rtl />
}

function LoginCardScene({ rtl = false }: BackgroundImplementationProps) {
  const copy = loginCardCopy[rtl ? "rtl" : "ltr"]
  const NextIcon = rtl ? ChevronLeftIcon : ChevronRightIcon

  return (
    <div
      aria-label="Login Card Rhythm Background"
      className={cn("login-card-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section className="login-card-stage">
        <form
          aria-label={copy.title}
          className="login-card-panel"
          data-gap="layout/composition pattern"
          data-gap-id="login-card-page-composition"
          data-gap-severity="approximation"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="login-card-header">
            <div className="login-card-heading-stack">
              <h2>{copy.title}</h2>
              <p>{copy.subtitle}</p>
            </div>
          </div>

          <div className="login-card-fields">
            <Input
              hasInformationIcon={false}
              id="login-card-name"
              isRequired
              label={copy.nameLabel}
              leadingIcon={<UserIcon className="login-card-field-icon" />}
              readOnly
              state="filled"
              value={copy.nameValue}
            />
            <Input
              hasInformationIcon={false}
              id="login-card-email"
              isRequired
              label={copy.emailLabel}
              leadingIcon={<MailIcon className="login-card-field-icon" />}
              readOnly
              state="filled"
              type="email"
              value={copy.emailValue}
            />
            <Input
              hasInformationIcon={false}
              id="login-card-phone"
              inlineLeadingAddon={copy.phonePrefix}
              isRequired
              kind="inline-add-on"
              label={copy.phoneLabel}
              readOnly
              state="filled"
              value={copy.phoneValue}
            />
            <Select
              hasInformationIcon={false}
              hasLeadingIcon
              hasTrailingIcon={false}
              label={copy.workspaceLabel}
              leadingIcon={<UserCheckIcon className="login-card-field-icon" />}
              state="filled"
              triggerId="login-card-workspace"
              value={copy.workspaceValue}
            >
              <SelectMenuItem label={copy.workspaceCompany} selected />
              <SelectMenuItem label={copy.workspacePersonal} />
            </Select>
          </div>

          <div className="login-card-consent">
            <Checkbox aria-label={copy.remember} defaultChecked id="login-card-remember" />
            <span>{copy.remember}</span>
          </div>

          <div className="login-card-actions">
            <Button className="login-card-primary-action" type="submit">
              {copy.cta}
              <NextIcon aria-hidden="true" className="login-card-action-icon" data-icon="inline-end" />
            </Button>
          </div>
        </form>
      </section>
    </div>
  )
}
