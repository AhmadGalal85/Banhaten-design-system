// "Sign in" demo (playground/src/app/demos/entries/login.tsx). Run after helpers.js and sheet.js.
;(() => {
const D = window.__D

const COPY = {
  ltr: { emailLabel: "Work email", forgot: "Forgot password?", or: "or", passwordLabel: "Password", remember: "Remember me for 30 days", show: "Show", signIn: "Sign in", subtitle: "Welcome back. Enter your details to open your workspace.", title: "Sign in to Banhaten", google: "Sign in with Google", apple: "Sign in with Apple" },
  rtl: { emailLabel: "البريد الإلكتروني للعمل", forgot: "نسيت كلمة المرور؟", or: "أو", passwordLabel: "كلمة المرور", remember: "تذكرني لمدة 30 يوماً", show: "إظهار", signIn: "تسجيل الدخول", subtitle: "مرحباً بعودتك. أدخل بياناتك لفتح مساحة العمل.", title: "تسجيل الدخول إلى بنهاتن", google: "تسجيل الدخول عبر Google", apple: "تسجيل الدخول عبر Apple" },
}
const S = { button: "138:2724", input: "465:7062", checkbox: "167:5503", divider: "165:3111", social: "165:12884" }
const NO_ICONS = { "has Leading icon": false, "Has trailing icon": false }

D.demos = D.demos || {}
D.demos.login = () =>
  D.sheet("Sign in", COPY, async ({ frame, rtl, RTL, align, c }) => {
    const card = D.card(frame, 384)
    const head = D.frame("Header", { gap: "space/xs-4" })
    card.appendChild(head)
    D.stretch(head)
    for (const [chars, style, color, name] of [[c.title, "Heading/heading-xs/semibold", "content/default", "Title"], [c.subtitle, "Body/body-md (base)/regular", "content/subtle", "Subtitle"]]) {
      const t = await D.text(chars, style, color, { align, name })
      head.appendChild(t)
      D.stretch(t)
    }
    const field = async (label, value, state = "Filled") => {
      const i = await D.inst(S.input, { Type: "Default", State: state, Style: "Default", Size: "lg", RTL }, { ...NO_ICONS, "Has helper text": false })
      card.appendChild(i)
      D.stretch(i)
      D.labelProps(i, { isRequired: true, isOptional: false, hasInformationIcon: false })
      await D.setText(i, "Label", label)
      await D.setText(i, "Value", value)
    }
    await field(c.emailLabel, "sara.whitfield@banhaten.com")
    await field(c.passwordLabel, "••••••••••••••••")

    const row = D.row(card, "Remember and forgot", { justify: "SPACE_BETWEEN" })
    const check = await D.inst(S.checkbox, { checkLocation: "Leading", hasSupportText: "False", RTL })
    row.appendChild(check)
    await D.setText(check, "Label", c.remember)
    const box = check.findOne((n) => n.type === "INSTANCE" && /Checkbox/.test(n.name) && n.componentProperties.Check)
    if (box) box.setProperties({ Check: "True" })
    const forgot = await D.text(c.forgot, "Body/body-sm/medium", "content/accent/blue/default", { name: "Forgot password" })
    row.appendChild(forgot)

    const signIn = await D.inst(S.button, { style: "Primary", state: "Default", size: "lg (48)", RTL }, { "Show leading icon": false, "Show trailing icon": false, [rtl ? "AR label" : "label"]: c.signIn })
    card.appendChild(signIn)
    D.stretch(signIn)

    const or = D.row(card, "Divider", { gap: "space/xl-12" })
    const line = async () => {
      const d = await D.inst(S.divider, { Direction: "Horizontal", Type: "Solid" })
      or.appendChild(d)
      D.stretch(d)
    }
    await line()
    or.appendChild(await D.text(c.or, "Body/body-sm/regular", "content/subtle", { name: "or" }))
    await line()

    for (const platform of ["Google", "Apple"]) {
      const s = await D.inst(S.social, { Type: "Default", Style: "Outlined", State: "Default", Platform: platform, RTL: rtl ? "True" : "false" })
      card.appendChild(s)
      D.stretch(s)
    }
  })
})()
