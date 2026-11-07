// Builds the "Project settings form" demo (playground/src/app/demos/entries/field.tsx)
// from Banhaten 3.0 library instances. Requires helpers.js first.
// Defines D.buildField(dir, mode) -> frame.
;(() => {
const D = window.__D

const COPY = {
  ltr: {
    cancel: "Cancel",
    descriptionLabel: "Description",
    descriptionPlaceholder: "What is this project for?",
    legend: "Project settings",
    nameHelp: "Shown in the sidebar and on invoices.",
    nameLabel: "Project name",
    nameValue: "Banhaten Console",
    optional: "(optional)",
    publicHelp: "Anyone with the link can view it.",
    publicLabel: "Make project public",
    save: "Save changes",
    urlError: "This URL is already taken.",
    urlLabel: "Project URL",
  },
  rtl: {
    cancel: "إلغاء",
    descriptionLabel: "الوصف",
    descriptionPlaceholder: "ما الغرض من هذا المشروع؟",
    legend: "إعدادات المشروع",
    nameHelp: "يظهر في الشريط الجانبي وعلى الفواتير.",
    nameLabel: "اسم المشروع",
    nameValue: "لوحة بنهاتن",
    optional: "(اختياري)",
    publicHelp: "يمكن لأي شخص لديه الرابط عرضه.",
    publicLabel: "اجعل المشروع عاماً",
    save: "حفظ التغييرات",
    urlError: "هذا الرابط مستخدم بالفعل.",
    urlLabel: "رابط المشروع",
  },
}

const SETS = { button: "138:2724", input: "465:7062", textarea: "204:38558", toggle: "175:23443" }
const NO_ICONS = { "has Leading icon": false, "Has trailing icon": false }
const fillWidth = (n) => {
  n.layoutSizingHorizontal = "FILL"
}

D.buildField = async (dir, mode) => {
  const rtl = dir === "rtl"
  const c = COPY[dir]
  const RTL = rtl ? "True" : "False"
  const align = rtl ? "RIGHT" : "LEFT"
  const page = figma.currentPage

  const frame = D.frame(`Project settings form / ${dir.toUpperCase()} / ${mode}`, { align: "CENTER", pad: "space/7xl-40" })
  page.appendChild(frame)
  frame.resize(600, frame.height)
  D.fill(frame, "bg/default")
  D.mode(frame, mode)

  const card = D.frame("Card surface", { gap: "space/3xl-16", pad: "space/5xl-24" })
  frame.appendChild(card)
  card.resize(448, card.height)
  card.layoutSizingHorizontal = "FIXED"
  D.fill(card, "bg/default")
  D.stroke(card, "border/default")
  D.radius(card, "radius/2xl-12")

  const legend = await D.text(c.legend, "Body/body-md (base)/semibold", "content/default", { align, name: "Legend" })
  card.appendChild(legend)
  fillWidth(legend)

  const input = async (state, label, value, helper) => {
    const i = await D.inst(SETS.input, { Type: "Default", State: state, Style: "Default", Size: "lg", RTL }, NO_ICONS)
    card.appendChild(i)
    fillWidth(i)
    D.labelProps(i, { isRequired: true, isOptional: false, hasInformationIcon: false })
    await D.setText(i, "Label", label)
    await D.setText(i, "Value", value)
    await D.setText(i, "Text", helper, "Helper Text")
    return i
  }
  const name = await input("Filled", c.nameLabel, c.nameValue, c.nameHelp)
  const url = await input("Error", c.urlLabel, "banhaten", c.urlError)

  const desc = await D.inst(SETS.textarea, { Type: "Default", State: "Placeholder", "Has error": "False", RTL }, { "Has helper text": false })
  card.appendChild(desc)
  fillWidth(desc)
  D.labelProps(desc, { isRequired: false, isOptional: true, hasInformationIcon: false })
  await D.setText(desc, "Label", c.descriptionLabel)
  await D.setText(desc, "Optional", c.optional)
  await D.setText(desc, "Text", c.descriptionPlaceholder, "Textarea")

  const toggle = await D.inst(SETS.toggle, { Type: "Toogle Leading + Text", Size: "lg", RTL })
  card.appendChild(toggle)
  fillWidth(toggle)
  await D.setText(toggle, "Label", c.publicLabel)
  await D.setText(toggle, "Supporting text", c.publicHelp)

  const row = D.frame("Actions", { dir: "HORIZONTAL", main: "FIXED", gap: "space/md-8", justify: rtl ? "MIN" : "MAX" })
  card.appendChild(row)
  fillWidth(row)
  const button = (style, label) =>
    D.inst(SETS.button, { style, state: "Default", size: "sm (36)", RTL }, { "Show leading icon": false, "Show trailing icon": false, [rtl ? "AR label" : "label"]: label })
  const cancel = await button("Outline", c.cancel)
  const save = await button("Primary", c.save)
  for (const b of rtl ? [save, cancel] : [cancel, save]) row.appendChild(b)

  return frame
}
})()
