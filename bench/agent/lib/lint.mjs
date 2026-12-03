// Neutral design-system lint for the screens an agent wrote. Every rule applies
// to both conditions the same way, and each one is a thing a design system
// reviewer would send back:
//
//   raw-color           palette classes (bg-blue-500), hex/rgb/hsl literals, raw
//                       colours in style objects instead of the theme's tokens
//   raw-length          arbitrary lengths on height, spacing, type and radius
//                       (h-[38px], text-[13px], style={{ padding: 12 }}); token
//                       references such as gap-[var(--bh-space-md-8)] are fine
//                       and widths are layout, so they are allowed
//   rtl-unsafe          physical left/right utilities and style props (ml-, pr-,
//                       left-, text-left, marginLeft) that do not flip in RTL
//   native-element      <button>, <input>, <select>, <textarea>, <table>,
//                       <dialog>, <progress> when the system ships a component
//   lookalike           a local component named like a design-system export
//                       (a home-made Badge next to the real one)
//   mixed-control-size  sibling controls in one row with different heights
//   missing-label       icon-only buttons with no accessible name
//   form-size           in a task that sets requiredHeight (standalone forms),
//                       a field or button at another height
import { createRequire } from "node:module"
import fs from "node:fs"
import path from "node:path"

import { repoRoot } from "./config.mjs"

const require = createRequire(path.join(repoRoot, "playground", "package.json"))
const ts = require("typescript")

export const RULES = [
  "raw-color",
  "raw-length",
  "rtl-unsafe",
  "native-element",
  "lookalike",
  "mixed-control-size",
  "missing-label",
  "form-size",
]

// Controls that must share the task's required height (standalone forms).
const FORM_SIZE_TAGS = new Set(["Input", "Select", "Button", "Autocomplete", "DatePicker", "InputGroup"])

const PALETTE =
  /^(bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|fill|stroke|from|via|to|divide|placeholder|accent|caret|shadow|decoration)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|[1-9]00|950)(\/\d+)?$/
const BLACK_WHITE = /^(bg|text|border(?:-[xytrblse])?|ring|fill|stroke|from|via|to|divide|outline)-(white|black)(\/\d+)?$/
const ARBITRARY_COLOR = /-\[(?:color:)?(#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\(|oklch\(|oklab\()/
const GEOMETRY_ARBITRARY =
  /^(h|min-h|max-h|size|p|px|py|ps|pe|pt|pb|pl|pr|m|mx|my|ms|me|mt|mb|ml|mr|gap|gap-x|gap-y|space-x|space-y|text|leading|tracking|rounded(?:-[a-z]+)?|border(?:-[a-z]+)?)-\[([^\]]+)\]$/
const RTL_UNSAFE =
  /^(ml|mr|pl|pr|left|right|border-l|border-r|rounded-l|rounded-r|rounded-tl|rounded-tr|rounded-bl|rounded-br|scroll-ml|scroll-mr|scroll-pl|scroll-pr)(-|$)|^(text-left|text-right|float-left|float-right|clear-left|clear-right)$/
const RAW_COLOR_LITERAL = /^(#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8}|rgba?\(.*\)|hsla?\(.*\))$/

const NATIVE_TAGS = new Set(["button", "input", "select", "textarea", "table", "dialog", "progress"])
const CLASS_FUNCTIONS = new Set(["cn", "clsx", "cva", "twMerge", "classNames", "cx"])
const STYLE_COLOR_PROPS = new Set(["color", "background", "backgroundColor", "borderColor", "fill", "stroke", "outlineColor", "borderTopColor", "borderBottomColor"])
const STYLE_GEOMETRY_PROPS = new Set([
  "height", "minHeight", "padding", "paddingTop", "paddingBottom", "paddingInline", "paddingBlock", "paddingInlineStart", "paddingInlineEnd",
  "margin", "marginTop", "marginBottom", "marginInline", "marginBlock", "marginInlineStart", "marginInlineEnd",
  "gap", "rowGap", "columnGap", "fontSize", "lineHeight", "borderRadius", "letterSpacing",
])
const STYLE_PHYSICAL_PROPS = new Set([
  "marginLeft", "marginRight", "paddingLeft", "paddingRight", "left", "right",
  "borderLeft", "borderRight", "borderLeftWidth", "borderRightWidth", "borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius",
])

// Control heights in px: the shared size scale, density, and the default md.
// Read from button.tsx: text xs renders at sm, and the bare `icon` alias is lg.
const SIZE_HEIGHT = {
  xs: 32, sm: 32, md: 36, default: 36, lg: 40, xl: 48, "2xl": 52,
  "icon-xs": 28, "icon-sm": 32, "icon-md": 36, icon: 40, "icon-lg": 40, "icon-xl": 48, "icon-2xl": 52,
}
const DENSITY_HEIGHT = { compact: 32, default: 36, comfortable: 40 }
const CONTROL_TAGS = new Set([
  "Button", "Input", "Select", "SelectTrigger", "DatePicker", "DateRangePicker", "SegmentedControl",
  "ToolbarButton", "ToolbarSelect", "ToolbarSearch", "Autocomplete", "ButtonGroup", "InputGroup", "NativeSelect", "Combobox",
])

export function lintFiles(projectDir, files, { designSystemExports, requiredHeight = null }) {
  const findings = []
  const stats = { files: files.length, lines: 0, dsImports: [], dsElements: 0, jsxElements: 0, tokenRefs: 0 }
  const dsImports = new Set()

  for (const relative of files) {
    const text = fs.readFileSync(path.join(projectDir, relative), "utf8")
    stats.lines += text.split("\n").length
    stats.tokenRefs += (text.match(/var\(--bh-|\bbh-text-/g) ?? []).length
    const source = ts.createSourceFile(relative, text, ts.ScriptTarget.Latest, true, relative.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
    lintSource(source, relative, findings, stats, dsImports, designSystemExports, requiredHeight)
  }

  stats.dsImports = [...dsImports].sort()
  const counts = Object.fromEntries(RULES.map((rule) => [rule, 0]))
  for (const finding of findings) counts[finding.rule] += 1
  return { findings, counts, stats }
}

function lintSource(source, file, findings, stats, dsImports, designSystemExports, requiredHeight) {
  const seenStrings = new Set()
  const localDs = new Set()

  const add = (rule, node, detail) => {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart(source))
    findings.push({ rule, file, line: line + 1, detail })
  }

  // Imports from the installed components.
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue
    const specifier = statement.moduleSpecifier.text
    if (!/components\/ui\//.test(specifier)) continue
    const bindings = statement.importClause?.namedBindings
    if (bindings && ts.isNamedImports(bindings)) {
      for (const element of bindings.elements) {
        localDs.add(element.name.text)
        dsImports.add((element.propertyName ?? element.name).text)
      }
    }
    if (statement.importClause?.name) localDs.add(statement.importClause.name.text)
    if (bindings && ts.isNamespaceImport(bindings)) localDs.add(bindings.name.text)
  }

  const classStrings = (node) => {
    const out = []
    const visit = (child) => {
      if (ts.isStringLiteral(child) || ts.isNoSubstitutionTemplateLiteral(child)) {
        seenStrings.add(child.pos)
        out.push([child, child.text])
      } else if (ts.isTemplateExpression(child)) {
        seenStrings.add(child.pos)
        out.push([child, [child.head.text, ...child.templateSpans.map((span) => span.literal.text)].join(" ")])
        child.templateSpans.forEach((span) => visit(span.expression))
      } else {
        ts.forEachChild(child, visit)
      }
    }
    visit(node)
    return out
  }

  const checkClasses = (node, value) => {
    for (const rawToken of value.split(/\s+/)) {
      if (!rawToken) continue
      const utility = stripVariants(rawToken).replace(/^!/, "").replace(/^-/, "")
      if (PALETTE.test(utility) || BLACK_WHITE.test(utility) || (ARBITRARY_COLOR.test(utility) && !utility.includes("var("))) {
        add("raw-color", node, rawToken)
        continue
      }
      const geometry = utility.match(GEOMETRY_ARBITRARY)
      if (geometry && !geometry[2].includes("var(") && /(^|[^a-z-])-?\d*\.?\d+(px|rem|em)?$|\d(px|rem|em)\b/.test(geometry[2]) && !/^#/.test(geometry[2])) {
        add("raw-length", node, rawToken)
        continue
      }
      if (RTL_UNSAFE.test(utility)) add("rtl-unsafe", node, rawToken)
    }
  }

  const visit = (node) => {
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(source)
      if (/^(className|[a-zA-Z]+ClassName)$/.test(name) && node.initializer) {
        for (const [stringNode, value] of classStrings(node.initializer)) checkClasses(stringNode, value)
      }
      if (name === "style" && node.initializer && ts.isJsxExpression(node.initializer) && node.initializer.expression && ts.isObjectLiteralExpression(node.initializer.expression)) {
        checkStyle(node.initializer.expression)
      }
    }

    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && CLASS_FUNCTIONS.has(node.expression.text)) {
      for (const argument of node.arguments) {
        for (const [stringNode, value] of classStrings(argument)) {
          if (!seenStrings.has(`${stringNode.pos}:done`)) checkClasses(stringNode, value)
          seenStrings.add(`${stringNode.pos}:done`)
        }
      }
    }

    if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && !seenStrings.has(node.pos) && RAW_COLOR_LITERAL.test(node.text.trim())) {
      if (!ts.isImportDeclaration(node.parent) && !isSvgPaint(node, source)) add("raw-color", node, node.text)
    }

    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      stats.jsxElements += 1
      const tag = node.tagName.getText(source)
      const root = tag.split(".")[0]
      if (localDs.has(root)) stats.dsElements += 1
      if (NATIVE_TAGS.has(tag)) {
        const type = attributeText(node, "type")
        if (!(tag === "input" && (type === "hidden" || type === "file"))) add("native-element", node, `<${tag}${type ? ` type="${type}"` : ""}>`)
      }
      checkIconOnly(node, tag)
      if (requiredHeight && FORM_SIZE_TAGS.has(tag)) {
        const exempt = tag === "Button" && (hasAttribute(node, "inline") || attributeText(node, "variant") === "link" || (attributeText(node, "size") ?? "").startsWith("icon"))
        const height = controlHeight(node)
        if (!exempt && height != null && height !== requiredHeight) add("form-size", node, `${tag}:${height} (needs ${requiredHeight})`)
      }
    }

    if (ts.isJsxElement(node)) checkSiblingSizes(node)

    // Local components named like a design-system export.
    const declared = declaredComponentName(node)
    if (declared && designSystemExports.has(declared) && !localDs.has(declared)) add("lookalike", node, declared)

    ts.forEachChild(node, visit)
  }

  const checkStyle = (object) => {
    for (const property of object.properties) {
      if (!ts.isPropertyAssignment(property)) continue
      const name = property.name.getText(source).replace(/['"]/g, "")
      const value = property.initializer
      const text = ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value) ? value.text : null
      if (text != null) seenStrings.add(value.pos)
      if (STYLE_COLOR_PROPS.has(name) && text && !/var\(|^(transparent|currentColor|inherit|none)$/i.test(text)) add("raw-color", property, `${name}: ${text}`)
      if (STYLE_GEOMETRY_PROPS.has(name) && (ts.isNumericLiteral(value) || (text && /\d(px|rem|em)\b/.test(text) && !text.includes("var(")))) add("raw-length", property, `${name}: ${value.getText(source)}`)
      if (STYLE_PHYSICAL_PROPS.has(name)) add("rtl-unsafe", property, name)
      if (name === "textAlign" && text && /^(left|right)$/.test(text)) add("rtl-unsafe", property, `textAlign: ${text}`)
    }
  }

  const checkIconOnly = (node, tag) => {
    const isButton = tag === "Button" || tag === "ToolbarButton" || tag === "button"
    if (!isButton) return
    if (hasAttribute(node, "aria-label") || hasAttribute(node, "aria-labelledby") || hasAttribute(node, "title") || hasAttribute(node, "asChild")) return
    const size = attributeText(node, "size") ?? ""
    const element = ts.isJsxOpeningElement(node) ? node.parent : null
    const childText = element ? element.children.map((child) => (ts.isJsxText(child) ? child.getText(source).trim() : ts.isJsxExpression(child) && child.expression && !ts.isJsxElement(child.expression) && !ts.isJsxSelfClosingElement(child.expression) ? "{expr}" : "")).join("") : ""
    const hasLabelProp = ["label", "children"].some((name) => hasAttribute(node, name))
    const iconOnlyBySize = size.startsWith("icon") || hasAttribute(node, "iconOnly")
    const onlyElements = element && element.children.some((child) => ts.isJsxElement(child) || ts.isJsxSelfClosingElement(child)) && !childText
    if ((iconOnlyBySize && !childText && !hasLabelProp) || (onlyElements && !hasLabelProp && !hasNestedText(element))) add("missing-label", node, `<${tag}${size ? ` size="${size}"` : ""}>`)
  }

  const hasNestedText = (element) => {
    let found = false
    const walk = (child) => {
      if (found) return
      if (ts.isJsxText(child) && child.getText(source).trim()) found = true
      else if (ts.isJsxExpression(child) && child.expression && (ts.isStringLiteral(child.expression) || ts.isIdentifier(child.expression) || ts.isPropertyAccessExpression(child.expression) || ts.isTemplateExpression(child.expression))) found = true
      else if (ts.isJsxSelfClosingElement(child) || ts.isJsxOpeningElement(child)) {
        if (/^(sr-only|span|VisuallyHidden)$/.test(child.tagName.getText(source)) && hasAttribute(child, "className")) found = /sr-only/.test(attributeText(child, "className") ?? "")
      }
      ts.forEachChild(child, walk)
    }
    element.children.forEach(walk)
    return found
  }

  const checkSiblingSizes = (element) => {
    const heights = []
    for (const child of element.children) {
      const opening = ts.isJsxElement(child) ? child.openingElement : ts.isJsxSelfClosingElement(child) ? child : null
      if (!opening) continue
      const tag = opening.tagName.getText(source)
      if (!CONTROL_TAGS.has(tag)) continue
      if (tag === "Button" && (hasAttribute(opening, "inline") || attributeText(opening, "variant") === "link")) continue
      const size = attributeText(opening, "size")
      const density = attributeText(opening, "density")
      const sizeDynamic = hasAttribute(opening, "size") && size == null
      const densityDynamic = hasAttribute(opening, "density") && density == null
      if (sizeDynamic || densityDynamic) continue
      const height = size != null ? SIZE_HEIGHT[size] : density != null ? DENSITY_HEIGHT[density] : 36
      if (height != null) heights.push(`${tag}:${height}`)
    }
    const distinct = new Set(heights.map((item) => item.split(":")[1]))
    if (heights.length >= 2 && distinct.size > 1) add("mixed-control-size", element.openingElement, heights.join(", "))
  }

  visit(source)
}

// fill="#4285F4" on a <path>: brand marks such as the Google logo need their
// own colours, so paint on SVG elements is not counted.
const SVG_TAGS = new Set(["svg", "path", "g", "circle", "rect", "ellipse", "line", "polygon", "polyline", "stop", "linearGradient", "radialGradient", "use", "mask", "clipPath"])
const SVG_PAINT = new Set(["fill", "stroke", "stopColor", "stop-color", "color", "floodColor", "lightingColor"])
function isSvgPaint(node, source) {
  const attribute = node.parent
  if (!ts.isJsxAttribute(attribute) || !SVG_PAINT.has(attribute.name.getText(source))) return false
  const element = attribute.parent?.parent
  return Boolean(element && (ts.isJsxOpeningElement(element) || ts.isJsxSelfClosingElement(element)) && SVG_TAGS.has(element.tagName.getText(source)))
}

function controlHeight(node) {
  const size = attributeText(node, "size")
  const density = attributeText(node, "density")
  if ((hasAttribute(node, "size") && size == null) || (hasAttribute(node, "density") && density == null)) return null
  return size != null ? SIZE_HEIGHT[size] ?? null : density != null ? DENSITY_HEIGHT[density] ?? null : 36
}

function declaredComponentName(node) {
  if (ts.isFunctionDeclaration(node) && node.name && /^[A-Z]/.test(node.name.text)) return node.name.text
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && /^[A-Z]/.test(node.name.text) && node.initializer && (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer) || ts.isCallExpression(node.initializer))) {
    return node.name.text
  }
  return null
}

function attributes(node) {
  return node.attributes?.properties ?? []
}

function hasAttribute(node, name) {
  return attributes(node).some((attribute) => ts.isJsxAttribute(attribute) && attribute.name.getText() === name)
}

// The attribute's string value, or null when it is missing or dynamic.
function attributeText(node, name) {
  const attribute = attributes(node).find((item) => ts.isJsxAttribute(item) && item.name.getText() === name)
  if (!attribute) return null
  const initializer = attribute.initializer
  if (!initializer) return "true"
  if (ts.isStringLiteral(initializer)) return initializer.text
  if (ts.isJsxExpression(initializer) && initializer.expression && (ts.isStringLiteral(initializer.expression) || ts.isNoSubstitutionTemplateLiteral(initializer.expression))) return initializer.expression.text
  return null
}

// "md:hover:text-left" → "text-left"; colons inside [...] are kept.
function stripVariants(token) {
  let depth = 0
  let last = -1
  for (let index = 0; index < token.length; index += 1) {
    const char = token[index]
    if (char === "[") depth += 1
    else if (char === "]") depth -= 1
    else if (char === ":" && depth === 0) last = index
  }
  return token.slice(last + 1)
}
