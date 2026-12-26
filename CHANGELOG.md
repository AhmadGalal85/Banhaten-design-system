# Changelog

All notable Banhaten changes are recorded here. Releases follow the policy in `docs/design-system/release-policy.md`.

## Unreleased

### Added

- **Icons**: Banhaten has its own icons, 432 of them, each as an outline and a filled icon. They live in `icons.tsx`, which installs with the first component you add: `import { SearchIcon } from "@/components/ui/icons"`. Filled names end in `FilledIcon`.
- **Input**: `kind="quantity-compact"` is a small quantity stepper for cart lines, table rows and settings rows. It hugs its content, has no dividers, and the number grows with its digits. It comes in the same three sizes as the other kinds.
- **Tooltip**: `trackCursor` on `Tooltip` keeps the tooltip beside the cursor on wide targets: `both`, sideways only (`x`) or up and down only (`y`). The default, `none`, keeps it at the trigger. Opened with the keyboard, it always appears at the trigger.
- `useSlidingIndicator` slides the selected background between items. It installs with the components that use it.
- Motion tokens: `--bh-duration-press`, `--bh-duration-hover`, `--bh-easing-pop` and the `--bh-scale-*` set. Shared classes: `bh-press`, `bh-tooltip-motion`, `bh-page-motion` and `bh-check-motion`.

### Changed

- **Icons**: every component now draws Banhaten icons instead of Google Material Symbols, and no component needs `@nine-thirty-five/material-symbols-react` any more. If your own code does not import that package, you can remove it.
- **Sounds** now have softer taps and gentler notification tones. Slider ticks are shorter and vary with position. Repeated backspaces have the same slight pitch variation as typing.
- **Input**: the number in the `quantity` kind is now centered between the buttons, with equal-width digits. It used to start at the leading edge. Pass `controlClassName="text-start"` to keep the old alignment.
- **Input**: `kind="quantity-2"` now stacks an up and a down arrow at the end of the field, matching Quantity 2 in the Figma library. It used to draw the same minus and plus buttons as `quantity`; use `quantity` to keep them.
- Motion is retuned across every component, with one set of timings: hover colors arrive in 120ms and leave in 200ms, menus, popovers and dialogs open in 250ms and close in 150ms, side panels and toasts open in 350ms and close in 200ms or less, and accordions and chevrons take 250ms. The rules are in `docs/design-system/motion.md`.
- Focus rings now show at once. They used to fade in over 160 to 200ms, and the Input halo used to grow.
- Tokens: `--bh-duration-fast` is 150ms (was 160ms), `--bh-duration-moderate` is 250ms (was 280ms), `--bh-duration-slower` is 500ms (was 560ms), and `--bh-duration-accordion` follows `--bh-duration-moderate` (was 200ms). `--bh-sidebar-motion-duration` and `--bh-sidebar-motion-easing` follow the shared scale.
- **Button**: buttons shrink to 97% while pressed, icon buttons to 95%. Buttons that open a menu, list, popover or hover card, or that have a tooltip, keep their size.
- **Tabs**: the selected tab slides to the new one.
- **Segmented Control**: the selected background slides to the new item.
- **Button Group**: the selected background slides to the new item.
- **Pagination**: the current page slides to the new one, and page buttons shrink slightly while pressed.
- **Checkbox**: the check mark draws in, and unchecking is quicker.
- **Toggle**: the handle goes just past the end when it turns on, then settles.
- **Date Picker**: a new month slides in from the side you moved to, the chevron in the title turns when the month list opens, and days highlight without a fade.
- **Navigation Menu**: moving between menus slides the panel content toward the menu you moved to.
- **Menu**: rows highlight without a fade, so nothing trails behind the pointer.
- **Select**: options highlight without a fade.
- **Tooltip**: opens in 150ms and closes in 80ms. Moving along a row of triggers shows the next one at once.
- **Sidebar**: tree items use one chevron that turns, instead of swapping two icons.
- **Scroll Area**: the scrollbar fades in and out.
- **Slider**: `Scrubber` has a new feel. Pressing grabs the handle without moving the value, and the drag moves it by the distance you drag; a click still goes to the pointer. The fill glides to each step in 200ms and grows 2px while pressed. The handle now shows at rest, just inside the end of the fill, and fades behind the label and value instead of splitting in two. Ticks ahead of the fill always show, and passed ticks show while pressed. Pulling past an end lengthens the whole bar by up to 12px, and the value moves with it (was 8px, and only the background). The side padding is 16px (was 10px).
- **Slider**: `Slider` and `SteppedSlider` glide on clicks, arrow keys and wide steps, and stretch when pulled past an end. New tokens: `--bh-slider-glide-duration` and `--bh-slider-glide-easing`.

### Fixed

- Pressing Escape on an open Select or Menu inside a Modal, Alert Dialog or Slideout closes only the list. It used to close the window too and could leave the page unable to take clicks. The overlay components asked for Radix packages whose releases did not match, so they could not see each other. They now ask for matching releases; if your app has older ones, update all of its `@radix-ui` overlay packages together.
- **Select** and **Menu** inside a Modal, Alert Dialog or Slideout are no longer cut off at its edge. There, the list now opens above the window and scrolls when it is taller than the space it has. On a page it still opens in place.
- **Popover**, **Date Picker**, **Autocomplete**, **Hover Card**, **Context Menu** and **Menubar** no longer open behind a Modal, Alert Dialog or Slideout. To get these fixes, update the window components and the components you use inside them together.
- **Hover Card**: clicking the trigger closes the card and it stays closed. It used to open again after the open delay, because the click also focused the trigger. Keyboard focus and taps still open it.
- **Slider**: dragging any slider after using its arrow keys no longer leaves the focus ring on when you let go.
- **Toast**: the closing motion plays to the end. The toast used to be removed halfway through.
- Hover styles no longer stick after a tap on touch screens.
- **Menu**, **Context Menu** and **Menubar** dividers have 6px above and below instead of 2px, so a highlighted row keeps the same space on every side.
- **Kbd**, **Shortcut**, **Command**, **Menu**, **Context Menu**, **Menubar**, **Tooltip** and **Sidebar** draw ⌘ ⇧ ⌥ ⌃ ↵ ⌫ with Banhaten icons. As text they came from whichever font the system fell back to. Keep writing them as text; the new `ShortcutKeys` from `kbd` does the same in your own elements.

### Removed

- The icon pack explorer on the playground's Icons page, which compared outside icon packs. The page now shows only Banhaten icons.
- **Slider**: the `--bh-scrubber-handle-dodge-opacity`, `--bh-scrubber-handle-height-hover`, `--bh-scrubber-handle-height-active` and `--bh-scrubber-handle-width-active` tokens. The handle is 3×14px in every state; set `--bh-scrubber-handle-height` and `--bh-scrubber-handle-width` to change it.

## 0.15.1 - 2026-12-22

### Fixed

- Accordion badges stay beside the chevron when the title wraps.
- Tabs badges align with the label text and keep consistent spacing in both writing directions.

## 0.15.0 - 2026-12-20

### Added

- `SoundProvider` (beta) adds 21 original Web Audio cues for controls, typing, navigation and notifications. Sound is off by default. Try the controls in Foundation → Sounds, adjust the mix or mute individual cues.
- `Confetti` (beta) celebrates a milestone with a single burst. Choose `sm`, `md`, `lg` or `xl`, then adjust the launch point, colors, counts and motion. Increment `burst` to replay or set `progress` to hold a frame. The effect respects reduced motion and mirrors start and end in RTL.
- CLI: `banhaten init` points coding agents at the usage rules. It adds a short Banhaten section to `AGENTS.md` and an `@.banhaten/USAGE.md` import to `CLAUDE.md`, creating either file if it is missing and leaving one that already mentions `.banhaten/USAGE.md` alone. Without a pointer, agents never read the rules.
- CLI: `banhaten docs` takes several components (`banhaten docs input select date-picker`) and prints each page; `--json` returns an array. Agents used to loop over the command one name at a time. An unknown name no longer costs the other pages: they print, then the command fails naming it, with a hint when it is a file name (`table-elements` → `table`).
- CLI: `banhaten view <component> --file examples/<name>.tsx` and the MCP `get_component_source` tool read a component's examples, such as the collection filter bar recipe. Asking for a file the component does not have now lists the files it does have.
- CLI: `banhaten doctor` warns on `Button size="icon"` (`ambiguous-icon-button-size`): it is the 40px lg square, a step taller than the 36px controls beside it. Use `icon-md` beside md controls or `icon-lg` when 40px is meant. The Button, Tooltip and Command Palette examples now say `icon-lg`.
- **Attribute**: `AttributeItem` and `AttributeLabel` take an `icon`, a 16px icon before the label in `--bh-content-muted` (one step lighter than the label) with 6px before the text. It is decorative (`aria-hidden`). The Figma library's Attributes Item base 1.2 has the matching `Leading icon?` and `Icon` properties.
- `FeaturedIcon` (beta): an icon on a tinted tile for cards, steps, notices and empty states, from the Featured Icon component on the Figma Assets page. `variant` is `circle-light` (the default), `square-white`, `solid-circle` or `solid-square`; `color` is `default`, `brand`, `success`, `info`, `warning` or `danger`; `size` is `sm` (32), `lg` (48) or `xl` (60). It is decorative unless it gets an `aria-label`.
- `StatusDot` (beta): a 6, 8 or 10px status dot centered in a 16, 20 or 24px slot (`size` `sm`, `md`, `lg`) so it lines up with icons, in ten `color`s from the status and accent backgrounds. It is always decorative; the label beside it says the status. It matches the Dot component on the Figma Assets page.
- `Sparkline` (beta): a small trend line for table rows, stat cards and lists, drawn as a smooth curve that never overshoots the data, with a fade underneath (`area`, on by default). `color` is one of the eight chart categorical colors or `neutral`; `width` and `height` default to 96×28. It is decorative unless it gets a `label` or `aria-label`, and it mirrors right to left like the chart time axis.
- `CompanyLogo` (beta): ten fictional company marks (`logo01` to `logo11`, no `logo06`) and a neutral building placeholder (`default`) in five sizes from 16 to 40px, for vendors, customers and workspaces in demos and templates. It is decorative unless it gets an `aria-label`. It matches the Company Icon Placeholder component on the Figma Assets page.
- `PaymentIcon` (beta): Visa, Mastercard, American Express, Apple Pay, PayPal and a generic card on a card-shaped tile, `sm` 34×24, `md` 46×32 or `lg` 58×40. It is a named image by default ("Visa"); pass `aria-hidden` when text beside it names the method. It matches the Payment Icon component on the Figma Assets page.
- `Table` and `DataTable` take `framed` (default `true`). `framed={false}` drops the table's own border and radius so it sits flush inside a Card or panel that already draws the edge, with no nested outline.
- `TooltipContent` takes an `icon` for the large size: a decorative 16px icon before the title (`--bh-tooltip-icon-size`), on-color in the dark style and subtle in the default style. Pass a status color class on the icon for a warning or a lock.
- **Popover**: `PopoverIcon`, a decorative 20px icon beside the heading (`--bh-popover-icon-size`), and `PopoverHeading`, which wraps the title and description, 2px apart, so they fill the row between the icon and the close button. The Popover page shows `PopoverBody` holding other parts: a checklist, a progress bar with a count and a Cancel link, and a usage estimate with a small bar chart.
- `Table` and `DataTable` take `minWidth`, the width in px before the table scrolls sideways (default 960). `minWidth={0}` lets a few columns fit a narrow card or side panel.

- Tokens: `--bh-bg-accent-sky-default`, so sky matches the other accents (`--bh-bg-accent-{color}-default`). Badge, Avatar, Progress, Status Dot, Steps, File Upload and Context Window use it.
- Tokens: a sequential chart ramp for heatmaps and other one-hue scales: `--bh-chart-sequential-empty` and `--bh-chart-sequential-1` to `-4`, from light to strong blue. In dark mode the ramp runs from deep to bright blue, so the strongest step is still the most visible. Before, a heatmap had to borrow background, border and text blues. The Figma library has the matching `chart/sequential/*` variables.
- Tokens: code text styles for IDs, keys and tabular tags, in the body-xs, body-2xs and body-3xs sizes: `.bh-text-code-xs-regular`, `-xs-medium`, `-2xs-regular`, `-2xs-medium`, `-3xs-regular` and `-3xs-medium` (`--bh-text-code-*`), set in `--bh-font-family-mono`. The Figma library adds `Code/code-*` text styles on a new `font-family-mono` variable (Geist Mono).
- Tokens: `--bh-chart-area-opacity` (`var(--bh-opacity-30)`), where an area fill starts before it fades to clear. Area charts and `Sparkline` read it.
- Tokens: every palette step the system uses (306, such as `--bh-violet-400`, `--bh-rose-300` and `--bh-sky-400`) is declared for every theme and color mode. Before, a step existed only in the themes that aliased it, so `var(--bh-violet-400)` was empty in the default gray theme. Each step has one value everywhere, and the token CSS is 0.7 KB smaller because the repeated declarations merged.

### Changed

- `Scrubber` keeps the label and value readable by splitting the handle into two short marks above and below the text. They rejoin as the handle moves clear.
- **Button** takes the Weaver padding: a leading or trailing icon sits 4px closer to the edge than a label, so a button keeps its shape when the icon is removed. A label sits 10, 12, 14 and 16px from the edge on `sm`, `md`, `default`/`lg` and `xl`/`2xl` (it was 12, 12, 16 and 16), and an icon 6, 8, 10 and 12px (new tokens `--bh-button-{sm,md,lg,xl}-icon-inset`). The icon-to-label gap stays 6px on `sm` and 8px elsewhere. Toolbar buttons follow. Pills keep their round-end offsets, so a `md` pill is still 16 / 16 with text and 8 / 16 with a leading icon. Icon-only sizes and the inline Link Button are unchanged. The Figma Button set matches.
- Area charts start their fade at 30% instead of 15% (`--bh-chart-area-opacity`), and flat (non-gradient) area fills are 30% too. `EChartTheme.opacity` has a new `areaFill` for this; `opacity.area` stays 15% for pattern tiles, duotone bars, radar areas and the brush background.
- Icons use Material Symbols Rounded at weight 500 instead of 400: every component, example and template imports from `@nine-thirty-five/material-symbols-react/rounded/500` (and `/rounded/500/filled`). The glyphs are drawn for 24px; at our 20px default the 400 strokes came out thin and, at 150% screen scaling, blurred, worst in the lighter icon colour beside text. Code you copied from earlier examples keeps working with `/rounded`, but mixing the two weights on one screen will look uneven.
- `PopoverDescription`, the Tooltip support text and the small Tooltip label wrap with `text-wrap: pretty`, so a wrapped paragraph never ends on a single word. Browsers without it (Firefox) wrap as before.
- The Blue theme uses the slate neutral ramp, as the Blue mode in the Figma library does: surfaces, borders, dividers and subtle text in `data-theme="blue"` are a cool blue-gray in light and dark mode (for example `--bh-bg-subtle` `#F9FBFC` instead of `#FAFAFA`, `--bh-content-subtle` from slate/800 `#4E596E`), the same neutrals as Teal, Orange and Yellow. Gray, the default theme, keeps its pure grays. Every Blue pairing still passes the contrast audit.
- Page Header has no block padding in either size. The default size used to add 20px above and below the header (16px under 640px); now it hugs its content like `size="comfortable"`, and the page layout sets the space around it, about 24px above and 16 to 24px below. The Figma library's Page Header matches.
- `SidebarMenuSubButton` shows its guide line by default: a 1px subtle line beside each Level 2 row and a short brand dash beside the active one, the `level2-line` look that used to need `showLine`. Pass `showLine={false}` for the plain Level 2 row. The Figma library's Level 2 Sidebar items use the matching "Level2 - Line" variant.
- Form fields fill their container. `Input`, `InputGroup`, `Textarea`, `Select`, `NativeSelect`, `Autocomplete`, `DatePicker` and `DateRangePicker` used to be a fixed 320px (256px for dates), so in a sign-in card or form column they stopped short of a full-width button. Now they fill a block, grid or `flex-col` container. Where the container sizes to its content (a flex row, a popover) they still count as `--bh-input-width`, `--bh-select-width`, `--bh-textarea-width` or `--bh-date-picker-width` wide, through `contain: inline-size` and `contain-intrinsic-inline-size`, instead of shrinking to their placeholder. Fix a width with a class (`className="w-44"`); `flex-1` lets a search field take a row's free space. The width tokens no longer set `width`: replace `[--bh-input-width:100%]` with `w-full` and `[--bh-input-width:224px]` with `w-[224px]`.

### Fixed

- Quantity inputs retain the first step from an empty value in React 18.
- `AppHeaderNav` forwards object and callback refs to the navigation element on React 18 and 19.
- The CLI scans past generated tokens in one pass when checking for CSS overrides during setup, installation and diagnostics.
- Patched the playground build dependencies and the CLI’s version parser. Workspace matching now uses picomatch to retain Node 18.18 support.
- Matched the Gray starting theme and color roles across Figma and React. Increased contrast for enabled placeholders, dark danger actions and dark Blue and Purple links. The playground checks control states on page and raised surfaces.
- The guide and CLI find components by Arabic names. Example links preserve appearance, language and direction. The Code tab includes local media and helpers, flags unreleased dependencies and offers three bilingual starters.
- `InputOTP` accepts Western, Arabic-Indic and Eastern Arabic-Indic digits, preserves them through submission and checks the slot pattern before completion. Focus advances immediately during fast entry. Pass `arabicInputOTPMessages` for Arabic slot names.
- `DatePicker`, `DateRangePicker`, `Calendar` and `RangeCalendar` accept a `locale` for Gregorian dates. Arabic locales also translate weekday names, navigation, presets, time prompts and accessible date labels.
- `Pagination` calculates Arabic captions and summaries from the current page, `totalItems` and `pageSize` or a supplied `pageCount`.
- `Modal` and `ConfirmModal` use clearer Arabic labels for the opt-out checkbox, primary and secondary actions and pending confirmation.
- `Toaster` uses `messages={arabicToastMessages}` for the notification region and close button. RTL alone now leaves the close button in English.
- `Autocomplete` matches Arabic names across common vowel marks, tatweel and alef variants. Pass `arabicAutocompleteMessages` for empty results and remove buttons.
- `DataChart` and `EChart` honour a height class: `className="h-[240px]"` used to be ignored and every chart rendered 288px tall, because the default height lived in unlayered CSS. The 288px default is now a utility class that a caller's `h-*` replaces.
- `Accordion` `default` and `bordered` variants draw their 1px row dividers again. tailwind-merge read the item's border color class as a border width and dropped the width class, so the dividers were 0px.
- Small `Tooltip` text wraps after 240px (`--bh-tooltip-sm-max-width`). It never wrapped before, so a sentence ran out as one long line as wide as the viewport.
- A `PopoverDescription` straight after its `PopoverTitle` sits 2px below it (`--bh-space-xxs-2`), as in `PopoverHeading` and the Figma Popover's Heading frame. It used to get the 10px gap between sections (`--bh-popover-content-gap`), so the description read as a separate block.
- `Popover` and `HoverCard` arrows join the surface cleanly. The arrow was an SVG triangle with a 10% `--bh-popover-border` stroke on all three sides, so a darker line crossed the joint, its edges were darker than the body's 6% ring, and it cast no shadow. It is now a square turned 45deg on the surface's fill with the surface's ring, cut along the edge: 12px wide and 6px deep (`--bh-popover-arrow-depth` is now half of `--bh-popover-arrow-width`). It carries no drop shadow, because a shadow's offset turns with the square and fell up and sideways, a gray smudge around the tip. The gap from the tip to the trigger stays 8px. The `Tooltip` pointer drops its drop shadow for the same reason and keeps the ring.
- `PopoverContent` takes a `container`, the element the popover is portalled into (default `document.body`), as Radix's portal does. The Popover docs keep their open examples in their cards this way, so they no longer lag a frame behind their trigger and shake while the page scrolls.
- `Progress` at 0% no longer paints a dot at the start of the track; the fill keeps its round-cap minimum width only above 0.
- `TabsTrigger` puts an icon on the label line (20px, 4px from the text, like the Figma Tab Item) instead of stacking it above the text.

### Migration

- `Collapsible` remains available in 0.15.0. Use one Accordion item for new disclosures.
- `ProgressSlider` remains available in 0.15.0. Use `Scrubber` from Slider for new controls.
- `Sheet` remains a deprecated alias of Slideout in 0.15.0. Move its parts to the matching Slideout exports.
- `SocialButton` remains available in 0.15.0. Use Button with the provider's logo for new sign-in actions.
- `Kbd` still accepts its deprecated size option and ignores it. The deprecated shortcut style export is retained. Use `kbdVariants` for new code.

The removal dates proposed in 0.14.0 have been deferred. No new removal date has been set.

### Deprecated

- `--bh-bg-accent-sky-base`: use `--bh-bg-accent-sky-default`, which has the same value. It was the only accent background named `-base`. The old name keeps working for at least one minor release.

## 0.14.0 - 2026-11-30

### Added

- `ToolButton` (beta), a compact text button for dense toolbars. It is as tall as a small Button (32px) but puts a label 8px from the edge, an icon 6px and a chevron 4px, about 12px narrower per button than `Button size="sm"`. `pressed` and `onPressedChange` make it a toggle with a brand-tinted on state and `aria-pressed`; `chevron` marks a menu trigger; `iconOnly` hides the label and keeps it as the accessible name. It matches the Tool button component on the AI page of the Figma library. It is separate from Toolbar's `ToolbarButton`, which stays a full-size Button.
- `ModelSelector` (beta): a Tool Button that names the model in use and opens a short menu of models, each with an optional one-word `hint` and a check on the chosen one. Rows without the check keep its place, so the hints line up. `value` / `defaultValue` / `onValueChange`, a `label`, and `children` for extra items such as "More models".
- `ContextMeter` (beta): an 18px ring that shows how full the chat context is, brand under 70%, warning from 70% and danger from 90% (`warningAt`, `dangerAt`). Hovering or focusing it states the number in a tooltip (`tooltip` replaces the text or turns it off). `showValue` adds the percentage. It is a `meter` by default and renders as a button when it gets an `onClick`, for example as a Popover trigger.
- `ContextWindow` (beta): the detail behind a Context Meter, with the percentage, a stacked bar and legend of `segments`, a `note`, and `actions`. `surface="plain"` drops its card for use inside a Popover.
- `UsageCard` (beta): plan limits that reset on a date, one row per limit with a label, what has been used, a small Progress and a hint, plus a `badge` and a `footer`.
- `AgentInput` takes `streaming` and `onStop` (Send becomes Stop while an answer streams, and Enter no longer sends), `voice` (a microphone and a dictation layout with the transcript, a waveform, the elapsed time, cancel and confirm, driven by the host), `toolbarStart` and `toolbarEnd` slots (`toolbarEnd` is where a `ContextMeter` goes), and `toolLabels` (`auto`, `show` or `hide`). Attachments take a `status` of `uploading` or `failed`: an uploading chip shows a spinner and holds Send back, and a failed chip takes a danger icon and border. Files can be dropped on the field, which turns into a drop target with `labels.dropTitle` and `labels.dropHint`. A skill with `pinned: true` shows as a toggle in the toolbar instead of inside the Tools menu, and a model takes a one-word `hint`.
- `TaskList` rows take two more statuses, `failed` and `skipped`, and a `meta` shown at the end of the row, such as how long a task took. `onRetry` shows a retry button on failed rows. `labels` gains `progress(done, total)` for the badge and `retry`.
- `ApprovalPlan` labels gain `progress(done, total)`, the text of the plan's counter badge.
- Icon: Material Symbols `stop` (filled) is used by the Agent Input stop button, and `stop-filled` is in the Figma icon library.
- `AttributeHeader` takes an `action`, one control at the end of the header row, such as `<Button size="sm" variant="outline">Edit</Button>`. An empty `AttributeItem` value (`null`, `undefined`, `false` or blank text) shows an em dash in `--bh-content-muted` and is read out as "Not set"; rename that with `emptyLabel`.
- `MenuItemBadge` takes a `color`: `neutral` (the default, as before), `blue`, `green`, `amber`, `danger`, `purple`, `sky` or `golden`, the light Badge colours, matching the Badge colour property on the Figma Menu item. The Menu docs page has new examples to match the Figma Menu examples: Account, Switch account, Assign to, With shortcuts, Submenu, With switches, Usage and plan, With actions and Right to left, with people's portraits where a person appears. Dropdown, Radio items and Widths stay; the single-part examples they replace (Groups, Caption, With avatar, With badge, Multiline, Call to action, Progress, Button, Disabled) are all covered inside the new ones.
- `HoverCard` has parts for a structured preview: `HoverCardHeader` (an Avatar, the heading and an optional Badge in one row), `HoverCardHeading`, `HoverCardTitle` (14/20 medium, like `PopoverTitle`), `HoverCardSubtitle` and `HoverCardDescription` (13/20 subtle), `HoverCardMeta` with `HoverCardMetaItem` (icon + text rows; the 16px icon is muted, one step quieter than its text) and `HoverCardFooter` for up to two small Link Buttons. `HoverCardContent` takes `size` (`sm` 224, `md` 288, the default, `lg` 384 or `auto`) and `showArrow` (Popover's arrow, off by default). The docs page shows a profile, a profile with Following and Followers as Attribute items, a link preview and a plan, with inline Link Button triggers.
- Link Button has an `xs` size: `<Button inline size="xs" variant="link">` is 16px tall with 12/16 medium text (body-2xs) and a 16px chevron, so a link fits inside a 12/16 line, such as the description of a small Item, without making the row taller. New token `--bh-button-link-xs-height` (16px). `size="xs"` only applies to the inline Link Button; any other button renders it as `sm`. The Figma Link Button set has a matching `size=xs` row.
- `Input` has a clear (×) button for search fields. With `type="search"` it appears at the end of the field as soon as there is a value, and clicking it empties the field, fires `onChange` with an empty value (so controlled fields update), returns focus to the field and calls the new `onClear`. Turn it off with `clearable={false}`, turn it on for any other Input with `clearable`, and rename it with `clearButtonLabel` (default "Clear"). It is hidden while the field is disabled or read-only.
- Three new brand themes, for ten in all: `yellow`, `pink` and `olive`. Set them like the others with `data-theme="yellow"`, `"pink"` or `"olive"`. Yellow is a warm golden yellow (`#F7C407` buttons with dark text, like Orange), Pink is `#D10A60` with white text, and Olive is `#4E6503` with white text in light mode and a lighter `#7CA203` with dark text in dark mode. Each passes the same contrast audit as the other themes in light and dark mode. The Figma library Theme collection has all ten as modes.
- Layout tokens and rules (`docs/design-system/layout.md`, playground Foundation › Layout). A width scale on the 8px grid named like Tailwind's container sizes, `--bh-width-4xs-224` to `--bh-width-3xl-768`; breakpoint tokens matching Tailwind's defaults, `--bh-breakpoint-sm-640` to `--bh-breakpoint-2xl-1536`; and `--bh-layout-*` aliases for grid columns (4 / 8 / 12), margins, gutters, the sidebar and side panel, and the long-text (576), chat thread (768) and page (1280) maximums. Component widths moved onto the scale in the same release (see Changed).
- `AlertDialogContent` takes an `intent` (`danger`, the default, `warning` or `default`) that sets the icon color and the action button together. `danger` gives a Soft Danger action (red text on a light red fill); `warning` and `default` give the primary action, the same rule `ConfirmModal` uses. An `intent` on `AlertDialogIcon` or a `variant` on `AlertDialogAction` still overrides it. `ConfirmModal` passes its intent through.
- `AlertDialogContent` takes `align` (`start`, the default, or `center`), and `AlertDialogFooter` takes `appearance` (`tinted`, the default, or `plain`). Centered dialogs center the icon, title and text and split the footer into equal buttons. A tinted footer gives `AlertDialogCancel` the Secondary style; a plain one keeps Soft.
- `TooltipContent` takes a `container`, the element the tooltip is portalled into (default `document.body`), as Radix's portal does. Use it to keep a tooltip inside a scrolling panel or a shadow root.
- Alert Dialog actions stack on narrow dialogs. Below 384px of dialog width, as on a phone, `AlertDialogFooter` puts the action on top and Cancel under it, both full width, so long or Arabic labels no longer squeeze into one row.
- `ChatMessage` (beta) takes a `name` prop for group threads: the sender name sits above the bubbles in body-2xs medium `--bh-content-subtle`, inset 12px so it starts where the bubble text starts, and the avatar stays level with the last bubble. The Chat Bubble docs page has a "With sender name" example and a Name toggle in the anatomy. The Figma Chat Message set has matching `Show name`, `Name` and `RTL name` properties (off by default), and its Examples boards have the same group-chat row.
- `ChatReactions` (beta), the emoji reaction pill for chat threads, and a `reactions` slot on `ChatBubble`. The pill overlaps the bubble's bottom edge at its inline end (received) or start (sent), shows up to three emoji and then the total count ("👍 4", "😍🙏👏 7", "99+"), takes a brand border and count when one of the reactions is yours, and becomes a button with `onClick`. A 2px ring in the thread background cuts it out of the bubble; it has no shadow. The avatar stays level with a bubble that has reactions. The Chat Bubble docs page has "With reactions" and "Reaction pill" examples. The Figma library has a matching Chat Reactions set (Reacted × RTL; Emoji, Count, Show count) and a Show reactions toggle on Chat Message.

- `AspectRatio` takes a ratio per breakpoint: `ratio={{ base: 1, sm: 4 / 3, md: 16 / 9 }}`, mobile first on Tailwind's default breakpoints. An `img`, `video`, `iframe` or `picture` placed directly inside now fills the box (images and video cropped with `object-fit: cover`, iframes without a border), so media no longer needs `size-full object-cover`. The defaults have zero specificity, so a class on the media, such as `object-contain`, still wins. The Aspect Ratio docs page has new Responsive ratio, Whole image, Video and In a row examples, and a 9:16 ratio.
- `Menubar` has submenus: `MenubarSubTrigger` and `MenubarSubContent`. `MenubarSub` was already exported, but without these two parts a submenu could not be built. `MenubarSubTrigger` is a menu row with a 16px chevron at its end that flips in right to left; it keeps the hover fill while its submenu is open and takes `inset` like `MenubarItem`. `MenubarSubContent` is the same surface as the menu, portalled to `document.body`. It opens 4px beside its menu with its first row level with the row that opened it (`sideOffset` 10, `alignOffset` -6, both overridable). The Menubar docs page has a "Submenus" example.
- `AppHeader` has parts for the logo and the app's sections, matching the new App Header component in the Figma library (Top Bar page): `AppHeaderBrand`, `AppHeaderNav`, `AppHeaderNavItem` (`current`, `icon`, `count`, `collapse`, `asChild`), `AppHeaderNavMore` and `AppHeaderMenuButton`. The current section sits in a grey pill and carries `aria-current="page"`. `AppHeaderAction` takes a `count`, a small 18px count on the icon's top corner, for unread notifications. The header responds to its own width, not the window's: below 1024px, sections marked `collapse` hide and `AppHeaderNavMore` shows a menu for them; below 672px, the sections give way to `AppHeaderMenuButton` when the header has one. Sections that still do not fit never slide under the tools; they wrap out of view and are made inert. The header is a named container, so `@max-4xl/app-header:hidden` hides anything else on a narrow header.

### Changed

- **Agent Input** is redesigned as a toolbar composer, in code and in the Figma library (AI page, Agent input). The text sits on top at 15/24 and one toolbar sits underneath: add, Tools and pinned skills from the start; the model, a slot for a Context Meter, the microphone and Send at the end. What changes for an existing integration:
  - Models leave the add menu. They show in a `ModelSelector` in the toolbar, and their rows are `menuitemradio`. `AgentInputModel.description` is no longer shown; set `hint` for a one-word note (`meta` is used if there is no `hint`).
  - Skills leave the add menu's submenu. They open from a Tools button (`labels.tools`), and the slash palette is unchanged.
  - The add menu holds only photos and files, so the default `labels.addMenu` is now "Add photos or files".
  - Attachment and skill chips keep the small Tag with an icon, the name and a remove button, and line up with the text.
  - Enhance Prompt is an icon button beside Send. Its accessible names (`labels.enhance`, `labels.revert`) are unchanged.
  - Send and the add button are ghost and pill shaped: Send is a round primary button, as in Figma.
  - The frame is 16px round with 12px padding, a `--bh-border-default` outline and `--elevation-01`. Labels fold to icons on their own when the toolbar overflows, so the composer still fits a 384px panel.
  - New registry dependencies: `model-selector` and `tool-button`.
- **Task List** is redesigned, in code and in the Figma library (AI page, Task list). The header shows a checklist icon, the title, and a badge that counts finished tasks ("2 of 5", green when all are done) with a small progress bar underneath. Rows are 32px high and touch, with 20px icons: a circle for pending, a spinner for the active task, a filled check for done. Text is 14/20. What changes for an existing integration:
  - The counter reads "2 of 5" instead of "2/5".
  - Done rows are no longer struck through, and the active row no longer shimmers or gets heavier: it takes `--bh-content-default` while the others stay `--bh-content-subtle`.
  - The header icon no longer turns into a pie or a check. `data-slot="task-list-progress"` is now the bar under the header.
  - `TaskListHeader` shows the progress of `items` in a badge and a bar; with only `count` it shows that value in a badge.
  - Card and well padding is 16px. `--bh-task-list-icon-size` is 20px.
  - Registry dependencies are now `badge`, `button`, `progress`, `rolling-count` and `spinner`; `shimmer-text` is no longer needed.
- **Approval Card** plans show their to-dos with the new Task List header: a "0 of 6" badge and an empty progress bar until the plan is approved.
- **Pie chart** examples show plain pies by default: the Pie, Donut, Padded and Petal examples no longer pass `labels: "inside"`, and a new "Inside labels" example shows the percentage pills as the option. `DataChart` already drew no labels unless `labels` was set. The Figma Chart / Pie set has a matching Show labels property, off by default, and its inside labels are now centred in their pills (also fixed on the Sankey "Inside node labels" variant and the Fund Allocation block).
- **Button** pills get their own side padding, because a round end takes space from a label and pushes an icon off-centre. It applies to `shape="pill"` and to every text Button under the Rounded radius theme (`data-radius="rounded"`). A label side gets 4px more padding on `sm`, `md` and `lg` and 6px more on `xl` and `2xl` (the area the curve removes, averaged over the height). A leading or trailing icon sits as far from the end as from the top (6, 8, 10, 14 and 16px from `sm` to `2xl`), so it is centred in the round end. A `md` pill went from 12 / 12 to 16 / 16 with text only and to 8 / 16 with a leading icon. New tokens `--bh-button-{sm,md,lg,xl}-pill-edge` and `--bh-button-{sm,md,lg,xl,2xl}-pill-icon-inset`; `--bh-button-pill` (0 or 1) switches them on. The default and Sharp radius themes, icon-only sizes and the inline Link Button are unchanged.
- **Attribute** is rebuilt as option A of the Figma Attributes Test page (`7689:12721`), in code and in the Figma library. Inline rows are 36px from `sm` up, whatever the value (text, Badge, Link Button or a 32px Button), and sit 4px apart; `density="compact"` keeps the 36px row with no space between rows. The label column is 128px (`--bh-attribute-label-width`, was 220px) with 16px before the value (was 4px). `AttributeCard` padding is 20px inline and 12px block (was 24 / 24 / 16 / 24), so every label sits 20px inside the border. `AttributeHeader` puts the title (heading-xs semibold, 17/22), the description (body-sm, 14/20) and an optional icon and action in one row with 8px above and below; the icon used to sit above a 20/24 title. When a string value wraps, the label stays on its first line. `density="comfortable"` and the stacked and two-column layouts are unchanged apart from 8px row padding in the stacked layouts. Pass `labelWidth="220px"` to keep the old column.
- An icon next to text now sits one content step lighter than the text, in code and in the Figma library: `--bh-content-default` text gets a `--bh-content-subtle` icon, `subtle` text a `muted` icon, and `--bh-content-accent-{hue}-strong` text an `accent-{hue}-default` icon. Icon-only controls keep the text color, and disabled ones stay `--bh-content-disabled`.
  - Button `secondary`, `soft`, `outline` and `ghost`, and the neutral Link Button: icons beside a label are subtle (icon sizes unchanged).
  - Badge `light` (neutral and every accent colour) and neutral `outline`, leading and trailing icon types: new `--badge-icon-color`.
  - Neutral Alert icon, Command empty-state icon and File Upload icon chip: subtle.
  - Tabs (every style): muted at rest, subtle when selected or hovered, only when the tab holds an icon and text (`data-icon-label`).
  - Button Group items, App Header nav items, Sidebar menu and tree items, Breadcrumbs icons, Task list "more" row: muted beside the subtle resting label, subtle beside the default active or current one. The collapsed Sidebar rail keeps the label color.
  - Select trigger leading icon is muted beside the placeholder (still subtle beside a value); the Input dropdown segment chevron is muted beside its label; a Table cell leading icon is subtle, or muted with `tone="subtle"` (it used to inherit the darker cell color).
  - Not changed, because no lighter content token exists: filled Buttons and Badges, links, inverse Banners, the active Tag, and status helper text. Icons whose next step would be `--bh-content-disabled` (Input add-ons, Sidebar group label, Command and Select search fields) are unchanged too.
- **Breaking:** Item is rebuilt to match the new Item component in the Figma library (page Item).
  - **Sizes:** `size` now changes padding, radius, text and icon size instead of only setting a minimum height, so the three sizes are really different. With a title and a description, `sm` is 52px (padding 10/12, 12/16 text, 16px icon), `md` 70px (14/16, 14/20 text, 20px icon) and `lg` 80px (14/16, 15/24 text, 24px icon), with a 10/12/16px radius. The title was 15/24 at every size.
  - **Surfaces:** the `default` variant has no fill (it was `--bh-bg-default`), `muted` uses `--bh-bg-muted` (was `--bh-bg-neutral-subtle`), and only rows that are links, buttons or labels (`asChild`, `onClick`, `tabIndex` or an interactive `role`) take a hover fill. New `selected` prop: `--bh-bg-brand-subtle` with a `--bh-border-brand-strong` line.
  - **Media:** `ItemMedia` sits on the title line, 10px from the text in `sm` rows and 12px in `md` and `lg`. Its default `icon` variant is now a bare 16/20/24 icon (it was a 40px tinted box); the box is the new `tile` variant (32/40/48 on `--bh-bg-muted`). New `logo` variant (an outlined tile) and `default` variant (no styling, for an Avatar, Checkbox or Radio). `avatar` and `image` follow the 32/40/48 media size.
  - **Group:** `ItemGroup` is now one raised surface with a subtle line, the row radius and a full-width divider between rows, and the rows inside lose their radius (`dividers={false}` for a feed). It takes a `size` that its rows follow. The old plain list with a 4px gap is `variant="plain"`.
  - **New parts:** `ItemHeader`, a muted line above the title, and `ItemFooter`, for a Progress bar or Buttons under the text. `itemGroupVariants` and the `ItemSize` and `ItemMediaVariant` types are exported.
  - **Tokens:** per-size tokens `--bh-item-{sm,md,lg}-padding-x`, `-padding-y`, `-radius`, `-media-gap`, `-content-gap`, `-footer-gap`, `-icon-size`, `-media-size` and `-media-radius` replace `--bh-item-padding-x`, `--bh-item-padding-y`, `--bh-item-radius`, `--bh-item-content-gap`, `--bh-item-icon-size`, `--bh-item-icon-slot-size`, `--bh-item-media-size`, `--bh-item-media-radius` and `--bh-item-min-height-{sm,md,lg}`, which are removed.
- `MenuCaption` text starts at the menu's leading edge (left in left to right, right in right to left), 12px in, where a row without an icon starts its text, as in the Figma Menu item's Caption; it was centred.
- Menu rows touch: `--bh-menu-gap` is 0 (was 4px), like most other systems' menus. This removes the space between rows and between groups in `Menu`, `Menubar` menus, `ContextMenu` and the `NavigationMenu` dropdown; the menu's 6px padding and 36px rows are unchanged, and a five-row menu is 16px shorter.
- `HoverCardContent` uses Popover's surface, so the two floating cards match: padding 12 (was 16), radius 10 (was 12), width 288 by default (was 320) from Popover's width tokens, a max width of the viewport minus 32 (there was none), and 8px collision padding. Content you put in it keeps its own styles; for the old size pass `className="w-[var(--bh-space-18xl-320)] p-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-2xl-12)]"`.
- `AppHeader` is 56px tall (was 72px), matching the new App Header component in the Figma library. Its actions are 36px ghost controls with 20px icons; they were flush 24px icons with a 40px target. An action at the very start or end of the bar still lines its icon or label up with the content edge; actions between other items now take their full 36px. The start and end regions sit 16px apart (was 24px), items in `AppHeaderEnd` 12px apart (was 24px; new token `--bh-app-header-end-gap`), and items in `AppHeaderStart` 24px apart (was 12px). `--bh-app-header-height`, `--bh-app-header-gap`, `--bh-app-header-start-gap` and `--bh-app-header-icon-size` changed value. `AppHeaderStart` still takes Breadcrumbs for a sidebar workspace. The header is now a size container (`@container/app-header`), so it takes its width from its parent and no longer grows to fit its content: inside a parent that shrinks to its content, such as a centered flex row, give that parent a width. Installing `app-header` now also installs `badge`, for the counts.
- **Breaking:** icons are now Material Symbols in the Rounded style (weight 400), in place of Lucide. Every component, example and docs page imports from `@nine-thirty-five/material-symbols-react/rounded`, with filled glyphs from `/rounded/filled`, and no component depends on `lucide-react` any more. The CLI adds the new package the next time you run `banhaten add`; remove `lucide-react` yourself if nothing else in your app uses it. Icons you pass into slots keep working whatever set they come from, but give them a size: a Material icon with no size follows the text size (`1em`), where a Lucide icon was 24px. Material glyphs are filled shapes, so `strokeWidth` does nothing on them and the built-in icons no longer set it. Icons that were filled with `fill-current` (the menu radio dot, the Avatar edit and verified badges) use the filled glyphs instead. The hand-drawn icons in File Upload, Progress, Task List, Command and Close Button are now the matching Material glyphs; Button still needs no icon package. Two of them look different: Task List shows a plain ring for a pending task and around the progress pie, where it had a dashed ring (Material Symbols has no dashed circle), and the Command key in `Command` shortcut chips is a plain ⌘ character again (see the Kbd entry). The icon package asks for Node 22 or newer.
- Toast has a new look, matching the new Toast component in the Figma library (page Toast). Each toast is now a Banhaten card built from library parts; Sonner only queues, stacks, times and swipes them. The card is 384px wide on `--bh-bg-raised` with `--elevation-05` (was a 1px border over the flat `--elevation-component-default` button shadow) and a 12px radius (was 10px). The intent icon uses the same icons and colors as Alert (was Sonner's own icons). The title and description are both 14/20, with the description in `--bh-content-subtle` (was a 13px semibold title and a 12px description). `action` and `cancel` are inline Link Buttons under the text, Primary then Neutral (were Sonner's 24px filled buttons at the end of the row). The close button is the library `CloseButton` (Ghost, `sm`) inside the top-end corner; it was Sonner's 20px round badge hanging off the opposite corner. New: a `loading` intent with `Spinner`, used by `toast.loading` and `toast.promise`; `closeButton` and `icon` options per toast. `richColors` and Sonner's `icons` no longer change anything.
- Alert Dialog has a new look, matching the new Alert Dialog component in the Figma library. The icon moves from beside the title to above it: a 48px Featured Icon circle (was 24px) with a 24px glyph, 16px above the title. Title and text sit 24px from the edges (was 20px), with 8px between them. The footer is a light gray band (`--bh-bg-raised-subtle`, which also shows in dark mode) with a line above it, 16px on every side (was 16px top and bottom, 20px at the sides) and 8px between buttons (was 10px), and its Cancel is a Secondary button (was Soft). On the band, Secondary takes the dialog surface color (`--bh-bg-raised`) so it stands out; its usual fill is the same gray as the band. Pass `appearance="plain"` to `AlertDialogFooter` for a white footer with a Soft Cancel. The neutral icon background moves from `--bh-bg-neutral-subtle` to `--bh-bg-neutral-soft`, matching the Modal featured icon. The docs and examples now show the dialog without an icon by default.
- `ConfirmModal` matches the new Alert Dialog: it is now built from the Alert Dialog header, body and footer parts instead of the Modal ones. It shows no icon by default (`showIcon` defaults to `false`; it was `true`); when shown, the icon is the 48px featured icon above the title. `headerLayout` defaults to `stacked`, `inline` is kept as an alias of it because the icon no longer sits beside the title, and `centered` centers the dialog with equal-width buttons. The footer is the tinted Alert Dialog footer with a Secondary Cancel; pass the new `footerAppearance="plain"` for a white footer with a Soft Cancel. Its buttons now stack full width on narrow dialogs, and `footerLayout` (`basic`, `stretch`, `vertical`, `center`) still sets the wide layout. `showDivider={false}` removes the line above the footer.
- `Modal` has no icon by default, and an icon always sits above the title, as in Alert Dialog and `ConfirmModal`. `showIcon` now defaults to `false` (it was `true`). With `showIcon`, the icon is the 48px featured icon above the title: the default `inline` header becomes `stacked`, and `centered` still centers it. `Modal` no longer puts a 24px icon beside the title. `iconTone` and `icon` set the featured icon's color and glyph. The `ModalHeaderIcon` part still exists for headers you compose yourself, but the examples no longer use it.
- A delete confirmation uses the Soft Danger button, red text on a light red fill, in place of the solid red one. This is the default action for `intent="danger"` on `AlertDialogContent` and `ConfirmModal`; warning and default intents keep the primary button. For the solid red button pass `variant="danger"` to `AlertDialogAction` or `confirmVariant="danger"` to `ConfirmModal`. Cancel follows the action: next to Soft Danger it is an Outline button (border, no fill or shadow) on either footer, because the raised Secondary looked heavier than the flat action. Dialogs with a primary action keep Secondary on the tinted footer and Soft on the plain one.
- The `green` and `teal` themes are easier to tell apart. Green moved from emerald `#047857` to a true green `#07712C`, and Teal moved toward blue-green, from `#0F766E` to cyan `#0E7490`. Both still use white text. Their dark-mode fills now use the 700 stop, because the 600 stops fall below 4.5:1 with white text. If you matched these colors elsewhere in your app, update them.
- The focus halo is 3px instead of 2px, still at 30% opacity on buttons and 40% on everything else. `--bh-focus-ring-width` is now 3px, and every focus ring that follows it grows with it: buttons, inputs, selects, textareas, checkboxes, radios, tags, toggles, badges, slider thumbs, tabs, text links and tab panels. `--elevation-component-focus-ring-sm`, used by checkboxes, link and close buttons and pagination, now follows `--bh-focus-ring-width` too; it used `--bh-border-width-strong`. The 1px focus line is unchanged. Breadcrumbs and underline tabs keep 6px of room for the ring (was 5px), and a tab panel's focus outline sits 4px inside its edge (was 3px). The Figma library matches: every Focus ring layer is a 3px stroke.
- `ChatMessage` (beta) lines up with its bubbles. The avatar sits level with the last bubble instead of the meta line, and the meta line (time, "Seen") is inset 12px so it starts where the bubble text starts. The docs, demos and catalog now pass `Avatar size="lg"` (36px), the height of a one-line bubble, instead of `sm` (24px); pass `size="lg"` in your own threads to match. The Figma Chat Message set matches.
- **Breaking:** every control now defaults to `md` (36px), like Input, Select and Tag already did. `Button`, `ButtonGroup` (and `ToggleGroup`), `Tabs` and `TabsList` defaulted to `lg` (40px). A `<Button>`, button group or tab list without a `size` or `density` is now 4px shorter, so a default button lines up with a default input. Button's `size="default"` and `size="icon"` still mean the 40px `lg` size. The Slideout footer, File Upload browse button and Alert actions pass `size="lg"`, so they look the same as before.
- Size options are listed smallest first everywhere: type unions (`TabsSize`, Button Group sizes), the variant maps for Select, Native Select, Sheet and Alert Dialog, the component catalog and the docs. In the Figma library, every Size dropdown runs smallest first and every component set's default (its top-left variant) is `md` where it has one, matching the code.
- Component widths follow the width scale, in code and in the Figma library. Small changes, most under 32px: Menu 228 → 224 (menu item rows 355 and 402 → 384), Date Picker trigger 260 → 256, Stepped Slider 248 → 256, Sidebar 280 → 288 (user preview 232 → 224), Checkbox Card and Radio Card 338 → 320, Thinking Reasoning 360 → 384, Progress Slider 360 → 384 (md) and 472 → 512 (lg), Card (vertical) 420 → 448, Alert 470 and 500 → 512, File Upload 500 → 512 (small 343 → 320), Activity Feed and Timeline (narrow) 600 → 576, Command 640 → 672, Steps vertical 240 → 256 with 384px items. Modal and Alert Dialog sizes are 448, 576 and 672 (were 440, 560 and 700) and stop 16px from the screen edge instead of 20px. Sheet and Slideout panels are 320, 384 and 512 (were 340, 400 and 500). The mobile Slideout fills its screen instead of a fixed 375px. Card (horizontal), Steps (horizontal) and Timeline (horizontal) fill their container instead of stopping at 1020px, 900px and 1000px.
- Command items are more compact, matching the Figma CommandBar Item: 6px top and bottom padding, 8px sides and an 8px gap between the icon, text and shortcut (was 12px padding and gap). They no longer have a 64px minimum height, so a row with a description is 48px and a single-line row with an icon is 44px. Rows also sit 8px from the sides and bottom of the list (were 12px): `CommandGroup` drops its 4px side and bottom padding, and group headings move to 12px side padding so they stay 20px from the edge.
- Page Header stacks its actions below 768px and compacts below 640px, matching the shared breakpoints. It used one-off 820px and 560px breakpoints. The deprecated `--bh-expanded-breakpoint-xs|sm|md|lg` and `--bh-catalog-showcase-breakpoint-*` variables now point at the matching `--bh-breakpoint-*` token; use those instead.
- `CommandInput` search icon is 18px (was 24px), and the search row is 48px tall (was 60px) with 16px side padding (the end side was 20px).
- `Kbd` is rebuilt like shadcn/ui's Kbd. It has one size: a 20px keycap (20px minimum width, 4px side padding, 6px radius) with body-2xs medium text (12/16) in `--bh-content-subtle` on `--bh-interactive-soft-default`. The border and the button highlight are gone. Keys are plain text, modifiers included: ⌘ ⇧ ⌥ ⌃ are font characters again, not icons, in `Kbd`, `KbdShortcut`, `Shortcut`, `CommandInput`, `CommandItem` and `CommandShortcut`, and `Kbd` no longer depends on `@nine-thirty-five/material-symbols-react`. An icon placed inside a Kbd without its own `size-*` class is drawn at 12px, and inside a `Tooltip` a Kbd takes a see-through fill of the tooltip's text color. New `KbdGroup` lays keys out 4px apart and takes any children, so `<KbdGroup><Kbd>Ctrl</Kbd><span>+</span><Kbd>B</Kbd></KbdGroup>` works. `Shortcut` is now a `Kbd` chip (it was a separate 20px chip with a border), and `KbdShortcut` is a row of them. Migration: `size` on `Kbd` and `KbdShortcut` is deprecated and ignored, so a `size="md"` key is now 20px, not 32px; `shortcutVariants` is deprecated, use `kbdVariants`; both are removed in 0.15.0. A bare `<Kbd>⌘</Kbd>` is read out as the symbol, so give a lone modifier an `aria-label`. The Figma Kbd component and the `shortcut` chip match.
- `Slideout` is now the overlay side panel, with the Figma Slideout's look and Sheet's behaviour. **Breaking:** the static props-based Slideout is gone (see Migration). It opens over the page from a trigger, traps focus, closes on Escape or an outside click, and returns focus. Its parts follow the Sheet pattern: `Slideout`, `SlideoutTrigger`, `SlideoutContent`, `SlideoutHeader`, `SlideoutTitle`, `SlideoutDescription`, `SlideoutBody`, `SlideoutFooter`, `SlideoutClose`, `SlideoutCloseButton`, `SlideoutOverlay`, `SlideoutPortal` and `slideoutContentVariants`. `SlideoutContent` takes `variant`: `floating` (default) sits 8px from the edge with a 12px radius, as in Figma, and `full` sits flush against the edge at full height. It also takes `side` (`start`, `end`, `top` or `bottom`) and `size` (`sm` 320, `md` 384, `lg` 512; `md` is the default). Below 640px a start or end panel fills the screen. The header is 64px with a border, takes an `action` such as an inline link Button, and ends with a 32px close button. The body has 20px padding and scrolls. The footer puts its buttons side by side in equal columns, secondary first and primary last. It is installed with `npx banhaten add slideout` from `@/components/ui/slideout`; the old `components/ui/expanded/Slideout.tsx` and `slideout.css` are gone.
- `Scrubber` works like the sliders in Josh Puckett's DialKit. The handle is hidden at rest and shows while the bar is hovered, focused or pressed (it stays visible on touch screens), and it fades to 10% and shortens when it runs into the label or the value. Ticks (1×8px, `--bh-scrubber-tick-*`) show while you interact: one per step up to 10 steps, otherwise one every 10%, and a click on a bar with more than 10 steps snaps to the nearest 10%. The value can be typed: hover it until it underlines and click, or press Enter on the bar; the new `editableValue` (default `true`) and `valueInputLabel` props control it. Clicks and arrow keys glide the fill (`--bh-scrubber-glide-duration`, `--bh-scrubber-glide-easing`), and dragging past an end stretches the bar by up to 8px; both are off with reduced motion. New `showTicks` prop (default `true`). The bar's background now sits on its track, so the root no longer clips its children.
- `AspectRatio` is now one box sized by the CSS `aspect-ratio` property (**breaking** for code that targets the old wrapper), in place of Radix's sizing wrapper around an absolutely positioned inner box. `className` and `style` now reach the box that has the ratio, so a width class sizes it directly (`className="w-24 shrink-0"` for a thumbnail in a flex row, `h-24 w-auto` to size it from a height) and no wrapper `div` is needed. With `asChild` on an `img` or `video`, the media is the box and is cropped to the ratio. The component no longer depends on `@radix-ui/react-aspect-ratio`. Ratios, the full-width default and the look are unchanged.

### Deprecated

- `Collapsible` (`Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`, `CollapsiblePanel`) is deprecated and will be removed in 0.15.0. It duplicated a one-item Accordion. It keeps working until then; its docs page has moved out of the Components list to the Internal group. Migration: replace `<Collapsible>` with `<Accordion type="single" collapsible>` holding one `AccordionItem`, map `open`/`onOpenChange` to `value`/`onValueChange`, and use `@radix-ui/react-collapsible` directly where you relied on `CollapsiblePanel`.
- `TaskList` and `ThinkingReasoning` no longer depend on the `collapsible` registry item. They use `@radix-ui/react-collapsible` directly with the same height animation and the same `--collapsible-panel-duration` / `--collapsible-panel-easing` hooks, so `npx banhaten add task-list` or `thinking-reasoning` no longer installs Collapsible. Nothing changes in how they look or behave.
- `SocialButton` (`SocialButton`, `arabicSocialButtonMessages`, `socialButtonVariants`, `socialPlatformConfig`) is deprecated and will be removed in 0.15.0, with its `--bh-social-*` and `--elevation-social-button*` tokens. Most design systems leave provider sign-in out, because Google, Apple and others publish their own button rules. It keeps working until then; its docs page has moved out of the Components list to the Internal group, and the Figma library no longer has a Social button component. Migration: use `Button` with the provider's own logo as a leading icon and the provider's wording, for example `<Button variant="secondary"><GoogleLogo /> Continue with Google</Button>`, and follow that provider's brand rules. The Login demo no longer shows social sign-in buttons.
- `Sheet` (`Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody`, `SheetFooter`, `SheetClose`, `SheetCloseButton`, `SheetOverlay`, `SheetPortal`, `sheetContentVariants`) is deprecated and will be removed in 0.15.0. Sheet and Slideout were two components for one panel: Sheet worked but didn't match Figma, and Slideout matched Figma but didn't open. Every Sheet part now forwards to the Slideout part of the same name, so Sheets take the Figma look: a 64px header with a divider and a 32px close button, 20px body padding, and footer buttons side by side in equal columns. `size="default"` maps to `md`. Its docs page has moved out of the Components list to the Internal group. Migration: rename `Sheet*` to `Slideout*`, import from `@/components/ui/slideout`, and rename `size="default"` to `size="md"`.
- `ProgressSlider` (`ProgressSlider`, `progressSliderVariants`) is deprecated and will be removed in 0.15.0, with its `--bh-progress-slider-*` and `--elevation-progress-slider-thumb-focus` tokens. It never had a Figma design and was built wrong: its fill was lighter than its track, its grip hid under the fill above 50%, its ticks didn't sit on values, and its fill grew from the left in right-to-left pages. It keeps working until then; its docs page has moved out of the Components list to the Internal group. Migration: use `Scrubber` from Slider with the same number API, `<Scrubber defaultValue={40} label="Volume" />`; `tone="brand"` stays brand, other tones become neutral, and both sizes become `md`. The research is on the Figma page Progress Slider Testing.

### Removed

- **Breaking:** Tabs no longer has a `brand-pill` variant. It matched `pill` except for a brand-colored outline and label on the active tab, which in the neutral theme read as the same tab with a darker outline. Use `variant="pill"`. The Figma Tab Item set drops its Brand bill style to match.
- Toggle no longer has a handle icon. The `showIcon` prop on `Toggle` and `ToggleField`, which drew a check or an X inside the handle, is gone, along with the `--bh-toggle-icon-size-sm` and `--bh-toggle-icon-size-md` tokens. The Figma Toggle has no icon variant either.

### Fixed

- `ButtonGroup` (and `ToggleGroup` and `SegmentedControl`) dividers now look the same on both sides of a pressed or hovered item. Each divider was a translucent 1px line inside the item after it, so the one before the pressed item was drawn over its grey fill and came out darker, while the one after it sat on white. At 125–175% screen scaling it also spread over two pixels. Dividers are now a start border with the item fill clipped inside it, so every divider sits on the group fill and snaps to one device pixel, like the outer outline. Content-width items are 1px wider.
- The `Calendar` month title no longer cuts off long months. In the 240px calendar the title had 108px for its text, so "September 2026" ended in "…" even in Inter, and "December 2026" did in Geist Sans and Geist Mono. The header now has 4px between the month buttons and the title (was 8px), and the title is inset 6px (was 8px), which gives the text 120px: room for every month in all three fonts. The calendar stays 240px wide, and `DatePicker` and `DateRangePicker` use the same header.
- `AttributeItem truncate` now ends a long value in "…". The value kept its natural width, so the card's edge cut it off without an ellipsis; it now fills its column. A truncated label also gets its ellipsis.
- `Kbd` and `Shortcut` give screen readers their label. A `<kbd>` has no role, so an `aria-label` on it is not allowed and screen readers skip it: an icon-only key was read as nothing, and `⌘K` was read symbol by symbol. Now an `aria-label` you pass to `Kbd`, and the label `Shortcut` builds from its keys ("Command plus K"), becomes hidden text inside the key, and the visible keys are hidden from screen readers. The key looks the same; keep passing `aria-label` as before.
- `HoverCard` opens from the keyboard and on touch. Radix renders the trigger as an `<a>`, and without an `href` that link cannot take focus, so plain text triggers only ever opened for a mouse. A text `HoverCardTrigger` with no `href` and no `asChild` now joins the tab order (`tabIndex={0}`) and shows the small focus ring when focused from the keyboard. A tap focuses it on a phone, so the card opens there too. Triggers with an `href` or `asChild` keep their own focus behaviour. While the card is open, the trigger points `aria-describedby` at it, so a screen reader reads the preview as the trigger's description. Your own `aria-describedby` is kept.
- `Input` ends text that does not fit in "…" instead of cutting it mid-letter, for both the placeholder and a value that is not being edited. With `type="search"` it also hides the browser's own clear button (a blue × in Chrome) and search decoration, so a search field looks like every other Input; Escape still clears the value.
- `Input` and `InputOTP` draw their 1px outline and focus line as a real border, so the line is the same width all the way round at 125%, 150% and 175% screen scaling. It was an inset box-shadow, which browsers do not snap to device pixels: at 150% each side was a dark and a grey pixel, and the line thinned out on the rounded corners. It looks the same at 100% and 200%. The overlay shadow variables `--elevation-input-overlay`, `--elevation-input-focus-overlay` and `--elevation-input-disabled-overlay` are replaced by the line colours `--bh-input-rest-line`, `--bh-input-focus-line` and `--bh-input-soft-line`.
- The same fix for the other controls with a 1px line. `Select` (trigger and menu checkbox), `NativeSelect`, `Textarea`, `InputGroup`, `DatePicker` (trigger, framed title, time value, month and year list), secondary `Button`, the Outlined close button, `ButtonGroup`, `Checkbox` (box and card), `Radio`, `RadioCard` (card and circle) and `Toolbar` (search and select) now draw it as an inset outline (`outline` with a negative `outline-offset`), or as a border for `InputGroup`, which, like `Input`, draws it on a layer above its addons. Each line is one solid device pixel on every side at 125%, 150% and 175%. Sizes, padding, colours, the 3px focus halo and every state look as before, and the lines now also show in Windows High Contrast mode, which hides box-shadows. Their shadows keep only the drop shadow and the halo. Focus now uses the halo-only `--elevation-component-focus-ring` (and `--elevation-component-danger-focus-ring` on Select errors) instead of the line-plus-halo `--elevation-select-focus-ring`, `--elevation-input-focus-ring`, `--elevation-checkbox-focus` and `--elevation-button-secondary-focus`. Those `:root` tokens still exist with their inset line for custom elements, but the components no longer use them. New line colour hooks: `--bh-select-trigger-line`, `--bh-select-trigger-focus-line`, `--bh-select-trigger-soft-line`, `--bh-textarea-line`, `--bh-textarea-focus-line`, `--bh-textarea-disabled-line` and `--bh-input-group-line`.
- Cards, menus and popovers get the same fix. `Card` draws its 1px line as an inset outline. Popover, HoverCard, Menu, ContextMenu, Menubar, both Select menus, the DatePicker panel, Command, the NavigationMenu viewport and the Agent Input slash palette draw their 1px outer ring as an outline through the new `bh-surface-ring` utility. Before, it was the `0px 0px 0px 1px` ring inside the elevation shadow, which at 150% was a full and a partial pixel. Ring colours are unchanged (6% black in light mode, 16% in dark), and popup text keeps ClearType: inside a Radix popper the ring moves to the same `::before` layer as the shadow. New tokens: each level `--elevation-01` to `--elevation-07` has `--elevation-0N-shadow` (the level without its outer ring) and `--elevation-0N-ring` (the ring colour), and `--elevation-menu`, `--elevation-popover`, `--elevation-select-menu` and `--elevation-date-surface` have matching `-shadow` and `-ring` aliases. The existing elevation tokens are unchanged. For your own elevated surface, use `shadow-[var(--elevation-04-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-04-ring)]`.
- Tooltips, modals and toasts get the same ring. `Modal` and `AlertDialog` (elevation 06) and `Toast` (elevation 05) draw their outer ring with `bh-surface-ring`. The default `Tooltip` now draws its shadow and ring on the popper's `::before` layer (`bh-shadow-behind`, like Popover), and its pointer still paints over the ring where they meet. The dark Tooltip still has no ring or shadow. Ring colours and text sharpness are unchanged. The tooltip pointer keeps its ring in the shadow, because its edges are diagonal and can't be pixel-aligned. New hooks: `--bh-tooltip-elevation-shadow`, `--bh-tooltip-ring`, `--elevation-modal-shadow` and `--elevation-modal-ring`.
- The remaining components with a 1px shadow line get the same fix: the `Slider` thumb, stepped thumb and value tooltip, the `Toggle` handle, `Banner` (floating ring, grey outline, and the full-width bottom rule, now a border on an `::after`), the Agent Input field, the approval card and its selected option, the task list card, `FileUpload` (icon tile, file rows and list), `Accordion` items in the cards and boxed styles, `Alert`, `Command`'s shortcut chips and empty-state icon, `Item`, the `Menubar` bar and trigger focus line, `RadioCard`'s payment logo and avatar frames, the `Steps` marker, the `Table` container (a border on its existing overlay) and the selected pill `Tabs` trigger. The `Slideout` already used real borders. `Menubar` now clears the inline `outline: none` that Radix's roving focus sets, so its edge shows. New tokens: `-ring` and `-shadow` companions for `--elevation-slider-thumb`, `--elevation-slider-tooltip` and `--elevation-stepped-slider-thumb`. Two things stay as shadows on purpose: the dark-mode 4% white inner highlight inside the elevation levels, and the deprecated `SocialButton`.
- Keyboard focus lines get the same fix. Everything that drew focus with `--elevation-component-focus-stroke` (1px line just inside plus the halo) now draws an inset outline in the focus colour plus the halo-only `--elevation-component-focus-ring`. This covers the Accordion, Collapsible, Item, ScrollArea and Resizable focus states, App Header links and actions, DatePicker day cells, the chart, heatmap, timeline and Thinking viewports, and the docs navigation. Everything that used `--elevation-component-focus-outline` (1px line just outside, halo beyond it) now draws an outline at offset 0 plus the new halo-only `--elevation-component-focus-outline-halo`. This covers Tabs, Breadcrumbs, Page Header breadcrumbs, Table links, inline citations, Task List, the approval card countdown, Thinking and Agent Input links. The focus line is one solid device pixel at 125–175% and the halo is unchanged. Both old tokens remain for custom elements.
- `ModalHeaderIcon`, the icon beside a Modal title, is 24px, as in the Figma `_Modal Header` (Simple). It drew a 16px glyph inside its 24px slot, so the icon looked small next to the 20px title. A custom icon passed as its child is now sized to 24px too; it had no size rule. With `intent="danger"` or `"warning"` the icon is only colored: the 24px tinted circle behind it is gone, because the Figma header has none and the larger glyph would fill it. For a tinted circle, use the 48px `ModalFeaturedIcon` (`headerLayout="stacked"` or `"centered"`).
- The radio dot stays centred at every display scale. The 6px dot was its own element centred in the 16px circle, which leaves 7.5 device pixels on each side at 150% (and half pixels at 125% and 175%), so the browser snapped it a pixel off centre. `Radio`, `RadioGroupItem`, `RadioField` and the radio in `RadioCard` now draw the dot as part of the circle: a white centre inside a 5px inset ring in the brand colour, or a grey centre inside a light ring when disabled. Sizes, colours and the control shadow are unchanged and still match Figma, and selecting animates the ring closing in where the fill used to fade. The `radio-indicator` slot is kept as an empty layer, so `indicatorClassName` still applies. A radio next to a label with a description also sits level with the label; it was 2px lower because of top padding left over from the old 24px label line.
- `Menubar` menus open below the bar. `MenubarContent` had no offset, so a menu started at its trigger's bottom edge and covered the bar's bottom 4px, border included. It now opens 4px under the bar (`sideOffset` 8) and 4px back from its trigger (`alignOffset` -4), so the first menu lines up with the bar's edge and item text starts where the trigger label starts, in both directions. It also keeps 8px from the screen edge. All three are props you can override. Triggers show the focus ring on keyboard focus, a 1px brand line and the 3px button halo; they only had the hover fill, so focus and hover looked the same. A disabled trigger now reads as disabled. The menu is spaced like Menu and Context Menu, where it had 4px padding and no gap between rows: a 6px inset, rows 4px apart (also inside `MenubarGroup` and `MenubarRadioGroup`), text 12px from the edge, and 2px above and below a separator. `MenubarShortcut` uses Menu's trailing text style, body-2xs regular in `--bh-content-subtle` (was 13px medium in `--bh-content-muted`). The bar draws its edge as an inset ring, like Input, instead of a CSS border, so the edge and the control shadow's bottom line no longer stack into two lines.
- Navigation Menu dropdowns show and stay open. The viewport rendered inside the menu, so any parent that clipped its overflow (a header, a card, the docs preview) cut the dropdown off or hid it. It is now portalled to `document.body`, like Popover and Menu, and placed under the menu: at its start edge, at its end edge in right to left, and across the screen with 8px gutters below 768px. It follows the menu when the page scrolls or resizes. Clicking a trigger that hover had just opened used to close it again, so a click often showed nothing; that click now keeps the menu open and the next click closes it. Keyboard use is unchanged: Tab moves from a trigger into its dropdown and on past the last link. Links placed straight in the list now look like triggers (40px tall, medium weight) instead of dropdown rows, `active` links get the soft fill and brand text, triggers and links show the focus ring, and the viewport draws its shadow on a separate layer so the clip does not soften the text. The dropdown is now spaced like Menu, where it had 16px padding, 12px link padding and 8px gaps: the panel has Menu's 10px radius, background and shadow and a 6px inset, rows are 36px tall with a 6px radius and sit 4px apart, text starts 12px from the edge, and a row with a title and a description is at least 48px with 4px top and bottom. `NavigationMenuContent` lays its links out itself and sizes to them, from Menu's 224px up to 384px, so the examples no longer wrap the links in a `grid gap-2` div.
- `RadioCard` selects when you click it. The selected look came only from the `checked` prop, so an uncontrolled card (or a `defaultChecked` group) checked its hidden radio but never showed it, and a card that a sibling in the same `name` group unchecked kept looking selected. The border, radio dot and focus ring now read the card's own input, so cards that share `inputProps.name` work as a radio group with no state of your own, including arrow keys. Cards show a pointer cursor, and disabled cards a not-allowed cursor. Hover and selection no longer move anything inside the card: Avatar and Company cards stay centred, With Icon keeps a 4px label gap, and RTL uses the same 10px gaps as LTR, where hovering or selecting had re-aligned the content and grown With Icon by 2px. Icon Radio – Left caps its support text at half the row so the label no longer wraps into a narrow column (94px tall, as in Figma, instead of 134px), and keeps its support items in RTL. RTL cards are exact mirrors of LTR. A selected disabled card shows a disabled radio, as Radio does, instead of a brand one. The docs examples and registry demo are live groups.
- `ScrollArea` scrolls when you give it only a maximum height. With `max-h-*` and no height, the box stopped at the maximum but the viewport kept the full height of its content, so the rest was cut off and couldn't be scrolled to. The root is now a flex column and the viewport shrinks to fit it, so the box grows with its content up to the maximum and scrolls from there. Boxes with a fixed height behave as before. The Scroll Area docs page has a new "Max height" example. Its "Short content" example no longer shows a scrollbar; its list was 1px taller than the box. The docs examples and the registry demo use more compact rows: 32px tall with 8px side padding, radius 8 and body-sm medium text whose lines sit 2px apart when a row wraps (54px for two lines), in a list with 14px / 12px padding and a 4px gap, inside a box with a 12px radius.
- Carousel works with the keyboard and screen readers, following the W3C carousel pattern. With focus anywhere inside a carousel, Left and Right arrows move to the previous and next slide (swapped in right to left), or Up and Down when it is vertical; arrows typed in a text field inside a slide are left alone. Each `CarouselItem` is now a "slide" named by its position, such as "2 of 5", and a polite live region announces the new position after each move. It stays quiet while an Embla Autoplay plugin is playing. Two new `messages` keys localize this: `slideRoleDescription` and `slideLabel(current, total)`; `arabicCarouselMessages` includes both. A direct `aria-label` on an item still wins. The carousel also stops listening for Embla's `reInit` event when it unmounts; it used to leave that listener behind.
- Tabs show a hover state on every style. Underline, segment and rounded tabs had none in code, and in the Figma library segment and rounded Hover matched Default while underline Hover drew a 1px line lighter than the divider. Now the label darkens to `--bh-content-default` on hover; segment and rounded tabs also take the `--bh-interactive-ghost-hover` fill that pills use, and underline tabs show a 2px `--bh-border-default` line. Selected and disabled tabs are unchanged. The Figma Tab Item Hover variants match.
- Card actions span the full content width in vertical and mobile cards, in both directions, as in Figma. They were capped at 360px, which left a gap beside the buttons (on the left in right-to-left cards). Only horizontal desktop cards keep the compact 360px action row.
- The light (`default`) Tooltip's pointer outline matches the rest of its edge. The pointer drew its own line in `--bh-border-subtle` (10% black in light mode, a light gray in dark mode), while the body's edge comes from its elevation ring (6% black in light, 16% black in dark), so the pointer looked darker than the body in light mode and lighter in dark mode. The pointer is now a square turned 45° that takes the tooltip's own fill and elevation, so it has the same edge and shadow in every mode and theme. Its tip is unchanged: 6px out from the surface, 12px wide. `--bh-tooltip-border` and the pointer `-depth`, `-half-width`, `-offset` and `-border-*` variables are no longer read.
- The Tooltip docs examples stay next to their buttons while you scroll. They were portalled to the page, so they drew over the sticky header and jumped to the other side of their button near the top or bottom of the window. The always-open examples now render inside their example card with collision flipping off; the On hover example keeps the normal behaviour.
- Danger buttons now get darker when pressed. `--bh-interactive-danger-pressed` used the same red as the default state (red/500 in light, red/600 in dark), so pressing a Danger button looked the same as not pressing it. It is now red/700 in light and red/800 in dark, one step past hover, like the brand pressed color.
- Slider thumbs draw their white ring again, so the thumb is a white disc with a colored center as in Figma (8px ring at the default size, 6px at `sm`, 9px at `lg`). The class read the ring width as a color, so the border was 0px and every thumb showed as a solid colored dot. This dated from 0.1.0.
- Text in floating surfaces is sharp on screens set to 150% scaling or more. This covers Tooltip, Popover, Hover Card, Context Menu, Menubar, Combobox, Autocomplete, Date Picker, Alert Dialog, Sheet and Slideout. Chrome on Windows draws these on their own GPU layer and keeps ClearType there only when it can see that all of the text sits on an opaque background. Three things hid that background, so the text fell back to softer grayscale smoothing:
  - Floating UI's `will-change: transform` on the popper wrapper. The base styles now reset it to `will-change: auto`.
  - The surface's own box-shadow. Inside a popper wrapper, the new `bh-shadow-behind` utility moves the shadow to a `::before` layer. It looks the same in light and dark mode.
  - Text inside a rounded, clipped surface. The new `bh-fill-children` utility repeats the surface background on the direct children.

  Select, Command and Toast needed their own fixes:
  - Select: the Radix menu now sits in the popper wrapper's flow instead of being absolutely positioned inside an empty wrapper. It still opens 8px below the trigger (`sideOffset` is now 8), and Radix can now flip it above the trigger near the bottom of the screen. The payment-card icon isolates its multiply blend, which had turned ClearType off for the whole menu.
  - Command: the search input paints after the list. A focused input's blinking caret gets its own GPU layer, and content painted after it was promoted with it.
  - Toast: the card's children repeat its background (see Changed for the new Toast).

  If you override the shadow of a popup surface, set `--bh-shadow-behind` as well: inside a popup, that variable draws the shadow.
- Pages that show Task List cards, the Agent Input frame or Approval Card now have sharp text everywhere at 150% scaling, not only inside those components. The Overlay-blended copy of the elevation ring (`bh-elevation-overlay`) used `mix-blend-mode: overlay`, and any blend mode on a page makes Chrome on Windows drop ClearType for all of that page's text. The class and its `::before` ring are removed; these surfaces keep their normal elevation shadow, which looks the same on light and dark backgrounds. `--elevation-overlay-ring` stays as a token for parity with Figma.
- Text in rows that scroll sideways stays sharp at 150% scaling. When a row overflows, Chrome gives it its own GPU layer and keeps ClearType only when the scrolling content is opaque, or when it can scroll the row without a layer.
  - Pagination and horizontal Timeline no longer set `overscroll-behavior-inline: contain`, which forced the layer. A trackpad swipe that reaches the end of the row can now carry on to the page.
  - Range Calendar repeats its surface background on its children (`bh-fill-children`).
  - Scroll Area's viewport and underline Tabs paint `--bh-surface-bg`, attached locally so the fill scrolls with the content. The new `bh-scroll-surface` utility does this for any transparent scroller. Set `--bh-surface-bg` to the solid color behind the scroller, usually on the page or card. Unset, it is transparent and nothing changes. In an underline Tabs row that overflows, the baseline now runs to the end of the scrolled content instead of stopping 6px short of the visible edge.
- Approval Card, Agent Input and Thinking Reasoning keep ClearType after their entrance animations. The question track moves with a 2D `translateY` instead of `translate3d` and no longer sets `will-change: transform`, and the chip, pill, notice and thinking animations fill `backwards` instead of `both`, so they stop holding a transform once they end. They look the same when the animation finishes.

### Migration

- Attribute: cards are shorter and the label column narrower. To keep the old look on a card, pass `labelWidth="220px"` to `AttributeList` and set the old padding with a class on `AttributeCard`, such as `px-[var(--bh-space-5xl-24)] pt-[var(--bh-space-5xl-24)] pb-[var(--bh-space-3xl-16)]`. A value of `"-"` you used for "empty" can go: leave the value out and the row shows an em dash.
- Widths: to keep an old width, set the component variable where you use it, for example `[--bh-menu-width:228px]` or `[--bh-sidebar-width:280px]`. Modal and Alert Dialog read `--bh-modal-width` and `--bh-alert-dialog-width`.
- Default size: to keep 40px buttons, button groups or tabs where you didn't pass a size, add `size="lg"` (or `density="comfortable"`) to them. Icon-only buttons already pass an `icon-*` size and don't change.
- Alert Dialog and Modal sizes are `sm`, `md` and `lg`. The middle size was called `default`, though `sm` is the default. `size="default"` still works and renders `md`, so nothing changes on screen; rename it to `md` when convenient. `data-size` now reports `md` for both.
- Alert Dialog actions: `AlertDialogAction` no longer falls back to the label "Confirm", and TypeScript now requires a label. Give it one that names the action, such as "Delete project". The content intent defaults to `danger`, so an action without a `variant` is a destructive one; it is now the Soft Danger button (see the next note). To match a `warning` or `default` icon, move its `intent` to `AlertDialogContent` and drop the action's `variant`.
- Toggle icon: remove `showIcon` from `Toggle` and `ToggleField`. TypeScript flags it; the switch looks the same without it, minus the check or X.
- ConfirmModal icon: it no longer shows an icon unless you pass `showIcon`. To keep an icon, add `showIcon`; it now sits above the title. To keep the old white footer with a Soft Cancel, pass `footerAppearance="plain"`.
- Modal icon: `Modal` no longer shows an icon unless you pass `showIcon`, and the icon sits above the title. To keep an icon, add `showIcon`; `showIcon={false}` is no longer needed.
- Delete buttons in dialogs: a danger `AlertDialogAction` or `ConfirmModal` confirm is now Soft Danger. To keep the solid red button, pass `variant="danger"` or `confirmVariant="danger"`, and give Cancel `variant="secondary"` (on `AlertDialogCancel`, or `cancelButtonProps` on `ConfirmModal`) to keep its old look.
- Slideout: the props-based static `<Slideout title actionLabel primaryActionLabel ...>` is gone. Compose the parts instead: `title` becomes `<SlideoutTitle>`, `actionLabel` and `onAction` become `<SlideoutHeader action={<Button inline size="lg" variant="link">Clear all</Button>}>`, `closeLabel` moves to `SlideoutContent`, `primaryActionLabel` and `secondaryActionLabel` become `<Button size="lg">` and `<Button size="lg" variant="soft">` inside `<SlideoutFooter>`, and `size="small|medium|large"` becomes `sm|md|lg`. Drop `breakpoint`: the panel fills the screen below 640px by itself. To show a panel inside the page layout instead of over it, use Resizable or a page region.
- Aspect Ratio: nothing to change for the usual `<AspectRatio ratio={16 / 9}>` inside a sized parent. The outer `data-radix-aspect-ratio-wrapper` element is gone, so CSS or tests that select it should target `[data-slot="aspect-ratio"]`. Sizing classes passed in `className` now size the whole box instead of the inner one, so a wrapper `div` that only set the width can go. You can uninstall `@radix-ui/react-aspect-ratio` if nothing else uses it.

## 0.13.1 - 2026-11-19

### Fixed

- `banhaten update` replaces the generated token block in place. Before, it moved all of the app's own CSS above the block, so unlayered token overrides written after it, such as `:root { --bh-font-family-arabic: … }` or a `--bh-button-*` height, lost to the generated values after every update. The 0.13.0 Migration steps put an override there and then run `update`, which hit this.
- `banhaten init` and `banhaten update` keep your Arabic font when your CSS sets `--bh-font-family-arabic` outside the token block. They leave its imports where they are, IBM Plex Sans Arabic included, and don't add the Noto Sans Arabic imports. Before, `update` swapped IBM Plex imports for Noto ones, so the 0.13.0 way to stay on IBM Plex Sans Arabic didn't survive an update. `@fontsource/noto-sans-arabic` is still added to `package.json` as a base dependency; nothing imports it.
- `banhaten init`, `update` and `doctor` no longer tell you to move token overrides into `@layer base`, which would make them lose to the unlayered tokens. A page-level rule that sets only custom properties isn't flagged after the token block. Before the block, where it has no effect, `update` warns to move it below the block's end marker and `doctor` reports it as `token-override-before-block`.
- `banhaten migrate sizes` lists every spread on a control whose sizes were renamed, such as `<Button {...props} />`, as a manual follow-up, unless a `size` prop comes after the spread. Before, only inline objects that spelled out `size` were listed, so a size set through a variable was left on the old name and silently rendered at the new, smaller height.

### Migration

Corrections to the 0.13.0 notes:

- Arabic font: `banhaten update` swaps the font imports too, not only `banhaten init`. To stay on IBM Plex Sans Arabic, keep its imports and set `--bh-font-family-arabic: "IBM Plex Sans Arabic"` after the Banhaten token block. From 0.13.1, `init` and `update` keep both.
- Pill slider: `Scrubber` takes one number (`value`, `defaultValue`, `onValueChange(value: number)`), while `Slider` takes `number[]`. Change the state shape when you replace `<Slider variant="pill" />`, for example `value={[40]}` becomes `value={40}`.
- Field messages: `Input`, `Textarea` and `InputOTP` take `message`; `NativeSelect` and `Autocomplete` take `helperText`. On `Input`, `helperText` isn't a prop and reaches the DOM.
- Run `banhaten migrate sizes` again after updating to 0.13.1 to see any spreads it now lists.

## 0.13.0 - 2026-11-19

### Added

- `ChatBubble` and `ChatMessage` (beta), for support and team chat threads: `npx banhaten add chat-bubble`. `ChatMessage` places an optional avatar, a column of bubbles and attachments, and a small meta line such as the time; `from="sent"` moves it to the inline end, so it mirrors in RTL. `ChatBubble` is the neutral received or brand sent surface, 14px / 20px text with a 12px radius. The support chat demo uses them; before, its bubbles were styled paragraphs. The Figma library has matching Chat Bubble and Chat Message components on a new Chat Bubble page.
- `FileUploadPresentation`, Figma's FileUploadPresentation. It lists files that are already attached, read-only, in one bordered box, with a paperclip, the file name and an inline Download link on each row, and a `Divider` between the rows. Each file takes `href` (the action becomes a link) or `onDownload`. It mirrors in RTL and is exported from the File Upload item: `import { FileUploadPresentation } from "@/components/ui/expanded/FileUpload"`. The Slideout profile example uses it for its attachments; before, they were two separate outline Items.

### Changed

- Controls share one size scale, matching the Figma library: `sm` 32px, `md` 36px, `lg` 40px, with `xl` 48px and `2xl` 52px for buttons and `xs` 28px for icon buttons. A size name now means the same height on Input, Select, NativeSelect, InputGroup, InputOTP, Autocomplete, Button, Button Group, Toolbar buttons, SkeletonButton and Tabs, so `<Input size="lg" />` lines up with `<Button size="lg" />`. Before, Input `lg` was 36px while Button `lg` was 48px. Defaults keep their height: Input, Select and InputOTP default to `md` (36px), Button stays `default` (40px, now also called `lg`), Button Group defaults to `lg` (40px), and Tabs defaults to `lg` (40px tabs in a 44px list), so `md` and `sm` tab lists are 36 and 32px like the other controls. `density` maps `compact`, `default` and `comfortable` to `sm`, `md` and `lg`. See Migration.
- The size-named control tokens follow the same scale, for example `--bh-button-xs-height` is now `--bh-button-sm-height` and `--bh-input-comfortable-height` is now `--bh-input-lg-height`. See Migration.
- `.banhaten/USAGE.md` has two new composition rules. Give every field and button in a row the same `size` or `density`, and use `lg` (40px) for every field and the submit button in standalone forms such as sign in or checkout. Wrap each Sidebar section in `SidebarGroup`, so a labeled section such as "Support" keeps its top spacing.
- The default Arabic font is Noto Sans Arabic, matching the Figma library; before, it was IBM Plex Sans Arabic. `--bh-font-family-arabic` now holds `"Noto Sans Arabic"`, the base registry item depends on `@fontsource/noto-sans-arabic`, and `banhaten init` writes its 400–700 Arabic imports. See Migration.
- `Alert` padding is 14px on every side for both layouts, matching the Figma library. Before, compact was 16px and expandable was 20px top and bottom, 16px left and right. Compact alerts are now 52px tall, down from 56px. `--bh-alert-compact-padding`, `--bh-alert-expanded-padding-x` and `--bh-alert-expanded-padding-y` point at `--bh-space-2xl-14`.
- `Alert` titles are 14px / 20px medium (`body-sm` medium), matching the Figma library, and action links are 14px / 20px medium underlined (`body-sm` underline), so title, description and actions share one text size. Before, titles and actions were 15px / 24px. Descriptions stay 14px / 20px regular.
- `ActivityFeed` lines its first text line up with the avatar, matching the Figma library: the content starts 6px lower, so the line's center and the 32px avatar's center both sit 18px from the top. The first line now wraps in narrow containers instead of running under the status dot, and the dot stays on the first line. The feed fills its container up to 600px (`max-width: --bh-activity-feed-compact-width`); before, it was a fixed 600px wide.
- `ActivityFeed` slot items draw the dashed purple placeholder only when `slotContent` is plain text. Real content, such as images or a file list, sits as-is at its own height. Before, every slot was a fixed 76px dashed box. Pass a fixed-height element to keep the old size.
- Catalog Components showcase cards no longer use the control shadow (`--elevation-component-default`, with its dark bottom inset). They are 1px `border-subtle` cards with no shadow, like the Figma library's cards. The unused `--slideout-elevation-surface` variable is gone. The control shadow stays on controls and on the places Figma uses `component/default`: the FileUpload icon tile and file rows, and the active Onboarding Step.
- The `Slideout` header action is a text-only inline link (`Button variant="link" inline`, 14px / 20px medium). It has no padding or hover background and underlines on hover, so its label lines up with the title and sits a plain header gap from the close button. Before, it was a 32px padded ghost button whose gray hover box crowded the close button.
- `Alert` corners are rounder, matching the Figma library: compact alerts use a 12px radius and expandable alerts 16px. Before, they were 8px and 10px. `--bh-alert-compact-radius` now points at `--bh-radius-2xl-12` and `--bh-alert-expanded-radius` at `--bh-radius-3xl-16`.

### Removed

- `Slider` no longer has a `pill` variant. It had no design in the Figma library, drew a 72px bar with a 126px bordered thumb, and didn't match the rest of the slider family. `variant`, `showThumbGrip` and the `SliderVariant` type are gone, along with the `--bh-slider-pill-height`, `--bh-slider-pill-radius`, `--bh-slider-pill-thumb-border-width`, `--bh-slider-pill-thumb-width`, `--bh-slider-pill-track-bg` and `--bh-slider-thumb-grip-width` tokens. See Migration.

### Fixed

- `Menu` no longer declares an unused `MenuCollisionPadding` type. Projects that build with `noUnusedLocals`, the create-vite default, failed to compile as soon as Menu or anything that uses it was installed.
- `Menubar` no longer imports the unused `ChevronRightIcon`, which failed the same builds. The playground build now type-checks every registry file with `noUnusedLocals` and `noUnusedParameters` (`npm --prefix playground run typecheck:registry`), so this can't ship again.
- `Toast` intents are visible. `toast.success`, `toast.danger`, `toast.warning` and `toast.info` show sonner's intent icon in the intent's accent color and set `data-type`; before, every intent looked like a default toast.
- `ChartContainer` axis labels use `--bh-content-muted` again. Recharts 3 moved tick text out of `.recharts-cartesian-axis-tick`, so the old rule stopped matching and every tick label fell back to Recharts' fixed `#666` gray, in dark mode too.
- `Input`, `Textarea`, `InputOTP`, `NativeSelect` and `Autocomplete` show `message` (or `helperText`) in the error state when no `errorMessage` is given, instead of an empty helper row.
- `banhaten init` removes an untouched create-vite starter stylesheet from the CSS file it adopts, keeping the file's own imports, and says so. The starter's unlayered `:root`, `#root` and `body` rules overrode Banhaten's base layer, leaving the app 1126px wide, centered and in system-ui. Other unlayered page-level rules are kept, with a warning.
- `banhaten doctor` reports `unlayered-global-css` for unlayered `:root`, `html`, `body`, `#root`, heading and other page-level rules in the token stylesheet.
- `Slider` makes room for its value text and tooltips. A horizontal slider with `indicator` set now adds a top or bottom margin the height of the indicator, so stacked sliders no longer draw their labels over each other. A range slider's fill no longer paints over the thumbs, and a disabled slider's fill uses the disabled color instead of staying full strength.
- `Progress` with `labelPosition="inline"` or `"none"` has an accessible name. Those positions don't render the label, but the bar still pointed `aria-labelledby` at it, so screen readers announced an unnamed progress bar. A plain-text `label` now becomes the bar's `aria-label` when it isn't shown.
- `Modal`'s built-in footer buttons do something. Before, they had no click handler and didn't close the modal, so a default Modal could only be closed with the X, Escape or a click outside. Both buttons now close it, and new props let you act on them: `onPrimaryAction` and `onSecondaryAction` run on click, `primaryActionProps` and `secondaryActionProps` pass `disabled`, `type` and other button props through, and `closeOnPrimaryAction` and `closeOnSecondaryAction` (both default `true`) keep the modal open. Calling `event.preventDefault()` in a handler also keeps it open, for example when validation fails. These match `ConfirmModal`'s `onConfirm`, `confirmButtonProps` and `closeOnConfirm`.
- A single `Select` shows the picked item's label in its trigger without a `value` display node. Before, the trigger only showed what you passed as `value`, so an uncontrolled Select (`defaultSelectValue`) kept showing its placeholder after a pick, and a controlled one needed both `selectValue` and `value`. `value` still overrides the label when you pass it.
- `ResizablePanelGroup` takes its size from `className`. react-resizable-panels sets an inline `height: 100%` and `width: 100%`, which beat classes such as `h-64`, so a group inside a parent without a fixed height collapsed to its content. The group still fills its parent by default.
- A disabled `Kbd`, `Shortcut` or `KbdShortcut` sets `aria-disabled="true"`, as a disabled `Tag` does. Before, only a `data-disabled` styling hook was set, so assistive tech wasn't told the key was inactive, and contrast checkers measured its faded text as ordinary text and failed it.

### Migration

- Pill slider: replace `<Slider variant="pill" thumbLabel={...} />` with `<Scrubber label="..." />`, which shows the label and value inside a 32px bar. Use `formatValue` for custom value text. Remove `showThumbGrip` from any `Slider`.
- Arabic font: existing projects keep IBM Plex Sans Arabic until they update. Run `banhaten init` again to swap the font imports and install `@fontsource/noto-sans-arabic`, then remove `@fontsource/ibm-plex-sans-arabic` if nothing else uses it. To stay on IBM Plex Sans Arabic, keep its imports and set `--bh-font-family-arabic: "IBM Plex Sans Arabic"` after the Banhaten token block.
- Size names change on the controls below. The names overlap, so an old `sm` still type-checks but renders at the new `sm` height. Rename every `size` value on these components in one pass, not one name at a time:

  | Component | Old → new |
  | --- | --- |
  | Button, InputGroupButton, ToolbarButton, ToolbarIconButton | `xs` → `sm`, `sm` → `md`, `lg` → `xl`, `xl` → `2xl`, `icon-2xs` → `icon-xs`, `icon-xs` → `icon-sm`, `icon-sm` → `icon-md`, `icon-lg` → `icon-xl`, `icon-xl` → `icon-2xl`; `default` and `icon` are unchanged |
  | ButtonGroup, ToggleGroup | `xs` → `sm`, `sm` → `md`, `md` → `lg` |
  | Input, Select, InputOTP, Autocomplete | `md` → `sm`, `lg` → `md`, `comfortable` → `lg` |
  | NativeSelect, InputGroup | `md` → `sm`, `lg` → `md` |
  | SkeletonButton | `sm` → `md`, `lg` → `xl`, `xl` → `2xl` |
  | Tabs, TabsList | `md` → `lg`, `sm` → `md`, `xs` → `sm`; `comfortable` is unchanged |

  Code that passes `density` instead of `size` needs no change. Also update `data-size` selectors in tests and CSS.
- Rename overridden control tokens the same way: `--bh-button-{2xs,xs,sm,md,lg,xl}-*` become `{xs,sm,md,lg,xl,2xl}`, `--bh-button-gap-xs` becomes `--bh-button-gap-sm`, `--bh-button-group-{xs,sm,md}-*` become `{sm,md,lg}`, and `--bh-input-{md,lg,comfortable}-*`, `--bh-select-trigger-*-{md,lg,comfortable}` and `--bh-input-otp-slot-{md,lg,comfortable}-width` become `{sm,md,lg}`.
- `banhaten migrate sizes` renames old control `size` values and overridden size tokens to the shared scale for you. Run `banhaten update` first so the installed components accept the new names, then `banhaten migrate sizes` to preview and `banhaten migrate sizes --write` to apply. It renames each value once, straight from old to new, and only on components imported from your `aliases.ui` path. It leaves the installed component files and the generated token block alone. `size={variable}`, spread props, `buttonVariants(options)`, token names in class strings and `data-size` selectors are listed as manual follow-ups with their file and line. The run is recorded in `.banhaten/installed.json`, so running it again changes nothing, and a project already migrated by hand is detected and left as it is.

## 0.12.0 - 2026-11-17

### Added

- Do and don't pairs for the ten most used components: Button, Badge, Card, Input, Avatar, Select, Progress, Toggle, Segmented Control and Checkbox, three each. A new optional `doDont` field in the registry contract holds them, each grounded in the contract's avoid rules or the installed usage rules. The markdown pages get a generated `## Do and don't` table, and `banhaten docs --json` and the MCP server return them. `docs:check` keeps them in sync.
- Docs for coding agents:
  - `banhaten mcp` starts a Model Context Protocol server on stdio with four read-only tools: `list_components`, `search_components`, `get_component_docs` and `get_component_source`. They return what `list`, `search`, `docs` and `view` print. Register it with `claude mcp add banhaten -- npx banhaten mcp`, or the JSON config in the Registry and CLI guide.
  - The playground serves `/llms.txt`, an index of every guide and component page, and `/llms-full.txt` with all of them in one file. The markdown docs are served at their repo paths under `/docs/`, so their links keep working, and each component page's Copy page button copies its markdown.
  - `.banhaten/USAGE.md` mentions the MCP server.
- Every component's markdown page lists its recent changes, newest first: the CHANGELOG.md entries that open with the component's name or one of its exports, and the entries nested under them. `npm run changes:build` builds `registry/component-changes.json` from the changelog; 49 components have entries so far. The markdown pages get a generated `## Recent changes` block with the latest six. The playground has a Changelog page under Foundation with every release instead of a section on each component page. `docs:normalize` now rebuilds the accessibility status and the changes before normalizing, and `docs:check` fails when either is out of date.
- Every component page shows its accessibility test status, modeled on Carbon's testing table: automated scan, keyboard, roles and names, right to left, and screen reader. `npm run a11y:status` builds it from the test suite (`registry/accessibility-status.json`), so a check reads Tested only when a test case for that component backs it. The axe-core and RTL sweeps cover all 78 pages. 11 components have keyboard tests, 41 test roles, names or states, and none has a recorded screen reader pass yet. The playground shows the table in the Accessibility section, the markdown pages get a generated `## Accessibility status` block, and `docs:check` fails when either drifts from the tests.
- Code and Figma now link to each other. 49 registry contracts set a new optional `figma` field: the component's page in the Banhaten 3.0 library and its main components, named as the layers panel shows them. The markdown status block gets a **Figma** line, and `banhaten docs` prints the page link and returns `figma` in JSON. In the other direction, each linked main component in Figma carries a documentation link to its markdown page. `docs:check` rejects links outside the library file and repeated nodes. The 29 contracts without a Figma counterpart, such as Aspect Ratio, Popover and Toast, leave the field out.
- Keyboard tables for Menu, Select, Tabs, Modal, Command, Date Picker and Slider. A new optional `keyboard` field in the registry contract lists each key, what it does, and where focus is when it applies. Each row was checked against the source or by pressing the key in the playground. The playground shows the table at the top of the Accessibility section, and the markdown pages get a generated `## Keyboard` block. `docs:check` and the docs-consistency e2e keep both in sync with the contract.
- Every component contract now sets `lifecycle` (`stable`, `beta` or `deprecated`) and `since`, the first release that shipped it. The versions come from the registry at each past release. 27 props added after their component carry their own `since`; 21 of them say `unreleased` until the next release. The playground adds "Added in" notes to the API Reference and badges beta and deprecated components beside the title. Markdown pages get a generated status line, and `banhaten docs` and `banhaten list --json` print both fields. `docs:check` rejects a `since` newer than the package or older than its component, and `npm run lifecycle:stamp` replaces `unreleased` at release time. All 78 components start as `stable`.
- Every component now says when to use it and when not to. All 78 registry contracts fill `recommendedFor` and `avoidWhen` (69 were empty). Avoid entries name the better component, such as "Removable or selectable values; use Tag". The two lists appear on each markdown page as a generated `## When to use` block that `banhaten docs` prints too. `docs:check` now requires both lists.

- `Progress` takes a `tone`: `default`, `green`, `golden`, `amber`, `red`, `purple`, `sky` or `neutral`, the eight fills of the Figma progress line. It also exports `progressFillVariants` and the `ProgressTone` type.
- Button's `variant="link"` takes three new props for the Figma Link Button. `inline` drops the button box: 20, 24 or 28px tall (sm, default, lg), no padding, a 2px gap before an optional chevron, and an underline on hover (`--bh-button-link-*` tokens). `linkStyle` is `primary`, `neutral`, `danger` or `white`. `underline` keeps the line at rest. The `ButtonLinkStyle` type is exported.
- `CommandItem` takes `icon` (a 32px tile), `description` (a second line) and `shortcut`. `CommandInput` takes `shortcut`, shown as a key chip at the end of the search row.
- Button takes `size="icon-2xs"` (28px, `--bh-button-2xs-height`) and `shape="pill"`.
- `Calendar` and `RangeCalendar` mark today automatically (`showToday`, on by default; `today` to override it) and take `isDateDisabled`. Both work through `calendarProps` on the pickers too.
- `Progress` takes `status` (loading, completed or error, with Figma's indicator icons), `statusIcon` and `helperTone`.
- `AgentInput` takes `enhanceRing`. The sweeping accent ring around an enhancing prompt is now off by default, as in Figma.
- `Select` supports several values:
  - `multiple`, or `triggerType` set to `"multi-select"` (a one-line summary) or `"tags"` (xs Tag chips with remove buttons).
  - `values`, `defaultValues`, `onValuesChange`, `maxTags` (adds "+N" past the limit), `tagRemoveLabel` and `name`.
  - The new `SelectMultiTrigger`.
  - The menu stays open while you pick, the listbox is `aria-multiselectable`, and Backspace removes the last tag.
  - Single-value Selects are unchanged.
- `CloseButton` (exported from `button`) is the Figma Close Button:
  - `variant` is `ghost`, `white` or `outlined`.
  - `size` is `xs`, `sm`, `md` or `lg`: 16 to 32px, with 12 to 24px icons.
  - `label` sets the accessible name.
- `CheckboxField` (exported from `checkbox`) is the Figma Checkbox Label: a label, an optional description and `controlPosition`, and the whole row toggles.
- Modal:
  - `ModalFeaturedIcon`, a 48px tinted icon in six tones.
  - Headers take `layout`, set from `headerLayout`: `inline`, `stacked` or `centered`. The `icon` and `iconTone` props set the featured icon.
  - Footers take `layout`, set from `footerLayout`: `basic`, `stretch`, `vertical` or `center`.
- Command:
  - `CommandFooter` and `CommandFooterHint` give a 48px hint bar.
  - `CommandEmpty` takes `icon`, `title` and `description`.
- Smaller additions:
  - Tabs `variant="pill"` and `"brand-pill"`.
  - Accordion triggers take `icon` and `badge`, and `variant="boxed"` is an alias for `cards`.
  - Breadcrumb items take `avatar`, and the overflow shows as a "…" chip.
  - EmptyState takes `illustration`.
  - `ContentDivider`.
  - Steps take `color` and `indicator="dot-sm" | "dot-lg"`.
  - `AttributeList layout="end"` and `AttributeItem valueAlign="end"`.
  - Input takes `hasLabelInformationIcon`.
- DatePicker `appearance="select"` reads like a Select field: the date as day, short month and year (“15 Nov 2026”) with a trailing chevron and no calendar icon, as in the ATS360 form frames. `appearance="field"` reads like a text Input: day, long month and year (“1 December 2026”) and no icon, as in the ATS360 requisition and job frames. `formatValue` replaces the trigger text with your own format, and `formatCalendarFullDate` formats a date either way, with a short or long month.

### Changed

- Demos show the ten illustrated portraits wherever a person appears, as the Figma library does: Avatar groups and trigger buttons, Activity Feed rows, Table avatar cells and stacks, Select and Menu avatar items, Tag avatars, Textarea tags, the Breadcrumbs avatar item, the Sidebar user, Slideout people, and the playground demos and templates. Stacks and lists show different people, alternating men and women. The npm package now ships all ten (`registry/assets/avatars/avatar-01.jpg` to `avatar-10.jpg`, about 110 KB) because the examples use them; it shipped only `avatar-01.jpg`. The playground's last photo avatar, the 2.4 MB `public/sidebar/avatar.png`, is removed.
- Demo content follows one Banha cast, the same as the Figma library. Every person is one of ten people with their own portrait, in English and Arabic: Ahmed Galal (the main user), Menna Hassan, Malek Adel, Laila Mansour, Wesam Tarek, Salma Nabil, Naguib Fawzy, Zeina Farouk, Seif Mahmoud and Farida Mostafa. `playground/src/lib/portraits.ts` exports the cast and `castPortrait(name)`, so a name always shows the same face. Places move to Banha, Qalyubia (Farid Nada Street, Atrib, Banha station) and nearby Cairo and Alexandria, prices are in Egyptian pounds (EGP, ج.م), and the sample company is Atrib Labs instead of Acme.
- Every demo tells a small Banha story, the same one its Figma page tells: trains from Banha station, the Friday market, Tell Atrib, Banha University, Sham El-Nessim, Atrib Labs' leave and payroll, and made-up local businesses such as Nile Shipping, Atrib Clinics and Qalyubia Fresh. This covers the playground component pages, registry examples, demo entries, landing widgets, templates and the code snippets in the markdown docs. Placeholder copy such as Label, Item 1, Lorem ipsum, file-name.pdf and July 2050 is gone. Right-to-left demos carry the same story in Arabic. Fixed dates sit in early 2027 (the Date Picker opens on March 2027, the range demos on February and March 2027), and the work week runs Sunday to Thursday. `CatalogComponentsShowcase` shows the same projects, files and people. Values, keys and ids are unchanged.
- `SidebarHeaderWorkspaceSwitch` defaults `label` to `Atrib Labs`, the sample company in the Figma library; it was `Acme Inc`.
- `ChartBlock` formats amounts in Egyptian pounds (`EGP 27B`, `EGP 920,000`), and its sample series and descriptions read in EGP instead of USD. Its sample blocks tell Banha stories too: `latency` is Ticket Queue Wait at Banha station, `portfolio` is Pharmacy Branch Sales, `benchmark` is Course Enrollment and `payouts` is Overtime Pay, as on the Figma Charts page, and the other blocks get local series and descriptions. Block ids and data are unchanged.
- The playground no longer has the internal Visual QA pages: the 49 background test scenes, the Background Tests index and the Missing items page are deleted, along with their catalog generator, gap promotion report and policy, the background browser tests and the `test:backgrounds`, `check:background-catalog` and `report:gap-promotions` scripts. The other internal pages (AI Lab, Component Matrix, Test Lab, Theme Lab) stay.
- Focus rings are 2px everywhere and a step stronger, matching the Figma library. The translucent halo around a focused control was 4px on buttons, icon buttons, social buttons, inputs, selects, textareas, badges and the slider handle, and 3px on tags and toggles; it is now 2px, at 30% opacity on buttons (was 20%) and 40% on everything else (was 30%). Danger and Soft Danger buttons use the regular focus ring instead of a red one, so focus never reads as an error. The red `--elevation-button-danger-focus` now only marks an `aria-invalid` button. `--bh-focus-ring-width` is now 2px, and `--elevation-component-focus-ring-md`, `--bh-tag-focus-ring-width`, `--bh-textarea-focus-ring-width` and `--bh-badge-focus-ring-width` follow it. Controls keep their 1px focus border. The solid focus outlines drawn with the same width (Table, Breadcrumbs, Page Header, File Upload, Divider and chart blocks) are 2px too. Soft Danger's focus border uses `--bh-border-danger-strong`, as in Figma; it used `--bh-interactive-danger-default`, a darker red in dark mode. The Density and Elevation guide has a new Focus section with the rules and tokens.
- Every focus ring is now the same 1px line and 2px halo, and none is clipped or hidden:
  - **Radio and the slider thumb** drew the halo inside the control, where it barely showed. It is outside now, as in Figma. `--elevation-radio-focus` and `--elevation-slider-thumb-focus` change value.
  - **Tabs, Breadcrumbs, Page Header crumbs, chart block tiles, table links and the table checkbox** drew a 2px solid outline with a 2px gap, which the scrolling tab row and breadcrumb bar clipped. They use the shared ring. Segment and pill tabs draw it inside the tab, and underline tabs draw it around the label. The underline tab row and the breadcrumb bar keep 5px of room at each end, given back with a negative margin, so nothing moves; the underline divider is now a background sized to the tabs.
  - **Date Picker**'s field showed the button halo, because Popover's trigger class won over its own. It shows the field ring.
  - **Accordion, Collapsible, Item, App Header actions, Scroll Area, Resizable panels, Table, Timeline, Activity Heatmap and the AI components** get the 1px line with the halo. Radio Card adds the halo to its brand border.
  - **File Upload, Divider and Slideout** no longer draw a second outline over their Buttons.
  - **No gap between the line and the halo.** Table's scroll wrap and the playground's search and filter fields drew the focus line inside their own 1px border, so the pale border showed as a gap. They now turn the border the focus color and add the halo. Input and Input Group also draw the focus line on a layer above their addons, because a filled addon such as Input Group's Apply button covered it.
  - New tokens: `--elevation-component-focus-outline` (the line and halo just outside the box, for text links and tabs) and `--elevation-component-focus-ring-inset` (the halo inside the edge, for tab panels).
  - The playground's sidebar, header, table of contents, disclosures and Markdown links use the same ring instead of the browser's default black outline.
  - The Button page's Interaction states matrix shows its Hover, Pressed and Focused columns again. They had looked like Default since Button dropped its documentation-only `data-state` classes in June. The playground now copies the component's own `:hover`, `:active` and `:focus-visible` rules onto a `data-force-state` attribute, so Button carries no extra classes.
- Component pages are less than half as long, and they follow a new order: Preview, Installation, Examples, API Reference and Accessibility. Changes moved to a Changelog page under Foundation that lists every release. Pages show titles only: no description under the page title, no section descriptions and no subtitles on example cards. Readers get the live component, its install line and its examples first.
  - Removed: the Usage section (a copy of the whole example file), Composition (generic notes and a second install block), the Live Variants matrix, the Anatomy inspector, the When to use and Do and don't sections (the markdown pages, `banhaten docs` and the MCP server keep both), and the Accessibility Contract boilerplate.
  - API Reference shows props and supported values. TypeScript types, the token list, contract details and RTL rules sit in collapsed panels below the table. TypeScript types no longer start with a stray `import` line.
  - Accessibility combines the keyboard table and the test status in one section.
  - The page header drops the lifecycle, tier, since and Figma rows. A Copy page button beside the title copies the page as Markdown for pasting into an AI chat. A badge appears only for a beta or deprecated component.
  - The sidebar's page links sit flush, with no gap between their highlight boxes.
  - Code blocks look like shadcn's: Geist Mono at 14px on a 26px line, syntax colors from the accent content tokens (lighter shades in dark mode keep every color at 4.5:1), line numbers on multi-line snippets, a 16px radius on standalone blocks such as Installation, and a plain copy icon. Inside example cards and the TypeScript types panel the code fills the card instead of sitting in a second box. They also use thin scrollbars that follow the app theme instead of the operating system's, and the registry examples show Arabic text as written instead of `\u` escapes.
- Components now match their Figma library sets:
  - **Select** triggers are as tall as Input: 32, 36 and 40px (`--bh-select-trigger-height-*`). They were 4px shorter.
  - **Soft fields** (Input, InputOTP, Autocomplete, InputGroup) draw only their fill, with no outline or shadow. In the error state they keep a 1px danger border.
  - **InputGroup** buttons fill the group's height, so a group with a button stays 32 or 36px instead of growing to 44px.
  - **Calendar** selected days and range ends use the brand color with inverse text (`--bh-date-day-selected-bg`, `-color`), and hovered days use the brand subtle fill. In the Gray theme the selected day was a lighter gray.
  - **RangeCalendar** fits its months: 496px for two months, 656px with presets, instead of scrolling inside a 240px box.
  - **FileUpload** rows are 72 and 56px tall with 32px action buttons, and their progress bar is the shared `Progress` with `tone="green"`.
  - **Banner**: the brand fill uses `--bh-bg-brand-default` instead of the lighter `--bh-bg-brand-bold`. Full-width single-action and input banners have 80px side padding (16px below 640px).
  - **Command** is up to 640px wide with a 16px radius. The search row is 60px tall, items are 64px, and `CommandShortcut` renders as a key chip.
  - **Pagination**: the numeric layout's caption and controls are 10px apart (`--bh-pagination-numeric-gap`), so it fits one 560px row instead of wrapping.
  - **Breadcrumbs**: icon-only items are 20px with no hover fill, and raised trails are 44px tall.
  - **Accordion**'s default size has 68px rows, 20px padding on every side, 24px icons and a 17/28 semibold title. `sm` is 48px and `lg` 76px.
  - **Table** avatars are 24px in small rows and 40px in large rows, in avatar-and-text, avatar-only and stack cells, and the stack's count and add circles match.
  - **Approval card** key caps use the small shortcut (20px), so options are 30px tall, and the command block uses Inter instead of a monospace font.
  - **Recharts tooltip** (`ChartTooltipContent`): 8/12 padding, a 1px subtle border, no shadow, sized to its content, and "Series: value" rows without color swatches.
- A second pass aligned the smaller differences with Figma:
  - **Input**:
    - Add-ons use 12px padding (`--bh-input-addon-padding-x`) and 14/20 medium text.
    - Button segment labels use the default text color, and leading icons are `content/subtle`.
    - InputGroup inputs pad 12px at the start.
    - Field rows have a 6px label gap.
    - Native Select values start 12px in.
  - **Select**:
    - Menu items are 36px rows with a 32px highlight (`--bh-select-item-min-height`) and 20px icon media.
    - All trigger icons dim when the trigger is disabled.
  - **Calendar**: the header is 36px. Date picker triggers inset their value 40px.
  - **Slider**: the tooltip is 28px tall.
  - **File Upload**:
    - The dropzone is 172px tall and uses the secondary hover fill.
    - Error rows are flat (`component/default` elevation) with a 24px danger "Try again" link.
  - **Radio**:
    - Checked radios have no ring and take the hover fill.
    - Invalid radios show the danger ring.
    - The dot uses `--bh-bg-default`.
    - The label-to-description gap is 4px, and trailing labels sit 12px from the control.
  - **Toggle**: trailing labels sit 12px from the switch.
  - **Tag**:
    - xs tags use 16px media and 4px padding with a close button.
    - The xs active border is 1px, and a disabled tag's close button dims.
  - **Badge**: sm, xs and default icons are 12px with 2px label padding, and lg flags are 20px.
  - **Button Group**: items fit their content (`itemWidth` now defaults to `"content"`), and the fill is `--bh-interactive-secondary-default`.
  - **Social Button**: buttons fit their label instead of using fixed widths.
  - **Modal**: the header has 60px end padding, and `ModalActions` buttons are 10px apart.
  - **Tabs**:
    - Segment and rounded tabs are 4px shorter at sm (36/32) and xs (32/28).
    - The underline divider sits inside the 56/48px row.
  - **Pagination**: Previous and Next use 13/20 text, 12px padding and a 6px gap (`--bh-pagination-control-*`).
  - **Breadcrumbs**: raised trails use a 4px gap, and links hover to `content/muted`.
  - **Empty State**:
    - 20px block padding with a 20px gap.
    - Actions default to `size="sm"` with an 8px gap.
  - **Sheet**: `start` and `end` sheets float 8px from the edge with a 12px radius at 340, 400 and 500px wide.
  - **Accordion**: the `cards` style uses a 10px radius, the default background and `component/default` elevation.
  - **Context Menu**: 6px padding, 36px items 4px apart, and 6px around separators.
  - **Alert** action links are 24px tall, Banners lose their 2px of extra border height, and the content divider button renders as Button soft sm.
  - **Table**:
    - Headers use body-sm medium (14/20) on `--bh-table-header-bg` at every size.
    - Selected rows use `--bh-table-row-bg-selected` (the hover gray) instead of the brand tint.
  - **Avatar**:
    - `shape="rounded"` follows the size: 6, 8 or 10px.
    - Image avatars get a 1px `--bh-avatar-image-border` hairline.
    - Groups overlap 6, 8 or 10px by size, and group counts are medium weight.
  - **Sidebar**: the body has 10px inline padding (`--bh-sidebar-padding`).
  - **Attribute**: values are regular weight, and default rows are 12px on mobile.
  - **Timeline**:
    - Default markers are a 16px ring in a 20px slot.
    - Leading dates use a fixed 75px column (`--bh-timeline-leading-date-width`), so markers line up across items.
  - **AI and charts**:
    - The Agent input notice's dismiss icon is 20px.
    - Citation marks no longer make cited lines taller.
    - Chart legends sit 4px from their swatch.
    - `ChartLegendContent` uses regular body-xs labels in the default color with rounded-square swatches.
    - Pie and radial slice labels are regular weight.

- Comfortable Table cells have 12px inline padding instead of 8px (`--bh-table-comfortable-cell-padding-x`), matching the `sm` and `lg` cells and Table item 1.2 in Figma. The first and last columns no longer sit 8px from the table edge when there is no checkbox column, and columns are 24px apart instead of 16px.
- Table checkbox cells have 12px padding at the start and none at the end (`.ds-table__cell--selection`), matching the Table item 1.2 checkbox cell in Figma. The checkbox sits 12px from the table edge, and the documented selection column is 36px wide instead of 42px.
- The expanded Table's action cells use 12px inline padding instead of 8px. The documented action column is now 52px wide instead of 44px, so its 28px button keeps 12px on each side.

- Focus rings match the Figma library again. Since 0.4.0 every focused control drew a solid 4px ring in the brand's focus color, which in the Gray theme is near-black. Each ring is now the focus color at reduced opacity, sized as in Figma:
  - **Fields** (Input, Autocomplete, Select, Native Select, Input Group, date fields, Textarea): a 1px focus-color border and a 4px outside ring at 30%. The white gap between the field and the ring is gone. Textarea's ring now sits outside the field instead of 3px inside it.
  - **Buttons and Social Button**: a 4px ring at 20% (Button) or 30% (Social Button); danger buttons use the danger focus color.
  - **Link buttons, close buttons, Checkbox and Pagination**: a 2px ring at 30%. Checkbox also gets a 1px focus-color border.
  - **Radio**: a 2px inside ring at 30% under its 1px brand border. **Toggle and Tag**: a 3px ring at 30%. **Slider thumb**: a 4px inside ring at 30%.
  - **Sidebar items** keep their solid focus border, plus a 1px solid outer line instead of the 4px halo.
  - New tokens: `--elevation-component-focus-ring-sm` (2px), `--elevation-component-focus-ring-md` (3px), `--elevation-radio-focus` and `--elevation-sidebar-item-focus`. `--elevation-component-focus-ring`, `--elevation-component-focus-stroke` and their danger versions, `--elevation-button-focus`, `--elevation-button-danger-focus`, `--elevation-checkbox-focus`, `--elevation-pagination-focus` and `--elevation-slider-thumb-focus` change value.
- **Accessibility note:** fields still meet WCAG AA through the 1px focus-color border (at least 3:1 on white in every brand theme). Buttons rely on the 20% ring alone, which is below 3:1. This follows Figma.
- Sidebar `size="comfortable"` rounds hover, focus and active rows to 8px, the radius of the row itself, as in its library frame; they were 6px. Other sizes keep 6px.

### Fixed

- `AvatarStatus` matches the Figma Avatar status dot:
  - It sits on the avatar's edge. The dot's center is about 38° below the inline-end side of a circle, and near the corner of a rounded square. Before, it was pushed into the corner of the avatar's box, so on circles it sat inside the face.
  - Its ring shows again, cut from the surface color. `cn()` merged the ring width away as a second border color, so the dot had no ring at all.
  - Ring widths follow Figma per size: 1, 1.3, 1.8, 2.5, 3 and 4px from tiny to xlarge.
  - New tokens hold the values: `--bh-avatar-status-ring-{tiny,xsmall,small,medium,large,xlarge}` for the rings, and `--bh-avatar-status-{x,y}-{circular,rounded}` for the center point. `--bh-avatar-status-ring-default` and `--bh-avatar-status-ring-thin` stay for compatibility.
- `AvatarAction` matches the Figma call to action, in the same style as the status dot:
  - The badge's center sits on the avatar's edge, about 48° above the inline-end side of a circle, and near the corner of a rounded square. It used to be pushed a quarter of its size past the box corner.
  - Each badge has a ring cut from the surface color, 0.9 to 2.1px across the Figma sizes. The verified badge keeps its own outline instead.
  - The edit badge is Figma's blue (`--bh-bg-accent-blue-default`). It was the brand color, which is black in the default theme.
  - The edit icon is a filled pencil sized like Figma's, remove uses `--bh-bg-danger-default`, and icons use `--bh-content-on-color`.
  - New tokens: `--bh-avatar-action-ring-{tiny..4xl}` and `--bh-avatar-action-{x,y}-{circular,rounded}`.
- Slider follows an inherited `dir="rtl"`. It passed direction to Radix only from its own `dir` prop, so inside an RTL page the fill grew from the left and ArrowLeft lowered the value. It now resolves the inherited direction, as SteppedSlider and Scrubber already did.
- Calendar arrow keys follow reading direction. In an RTL calendar, ArrowLeft moved to the previous day, which sits to the right. It now moves to the next day, and ArrowRight to the previous one. `getCalendarKeyboardTarget` takes an optional `direction`.
- A checked Radio shows its center dot again. The dot's `peer-checked:` rule could never match, because the dot sits inside the control rather than next to the input, so checked and unchecked radios looked the same apart from the fill. Disabled checked radios now show the disabled dot too.
- A selected Radio Card shows its 2px brand border. `--elevation-radio-card` was resolved once at `:root`, so the selected, focused and disabled borders set on the card never reached it. The card now re-declares the token on itself, as Checkbox and Input already do.
- Default Attribute lists show the label column beside the value on desktop again. Since June a token pointed at itself, so labels always stacked above values.
- Slim Banners with a link are 48px tall again (the link had rendered as a 36px button), input Banners no longer wrap at wide widths, and Slideout footers use standard Buttons.
- Outline Apple and X social buttons draw their logos in `--bh-content-default`, so they stay visible in dark mode.
- Soft buttons get Figma's 1px top highlight in dark mode (`--elevation-button-soft`). Outlined Social Buttons use `--bh-bg-default`, and the Google border uses `--bh-border-default`.
- AvatarStatus and AvatarAction follow their Avatar's size when `size` is omitted.
- Selected Autocomplete tags are xs at every size. Sidebar's active fill uses `--bh-interactive-ghost-active` with a 6px radius on the collapsed rail. Approval card's auto-approve label uses the body-2xs line height.
- Soft Select and Native Select show their red border in the error state. The soft style's `shadow-none` used to remove it. Soft disabled triggers use `--bh-select-trigger-bg-soft-disabled`.
- Toasts use the Banhaten font, 10px radius and elevation. Sonner's own styles used to win, so toasts rendered in the system font with sonner's radius and shadow.
- A slim or inline-action Banner with a close button reserves room for it, so the link no longer runs under the close icon.
- Button Group keeps the dividers on both sides of the selected item, as the Figma Button Group Item 1.2 does. The 0.8.0 change that hid them is reverted for ButtonGroup, ToggleGroup and SegmentedControl.
- The Autocomplete menu lines up with its field. It was anchored to the inner text box, so it started after the search icon (34px in on a default field), ended short of the field's other edge, and cut off option labels. It's now anchored to the whole field, in both LTR and RTL, so it has the field's width and edges. Updating `autocomplete` picks this up.

### Migration

- Button no longer has the `success` and `warning` variants, which the Figma Button set never had. A Button with either variant now renders without a fill. Use `default`, `secondary` or another Figma style, and show status with Alert, Badge or a toast intent. `banhaten doctor` reports each one as `removed-button-variant`. ConfirmModal with `intent="warning"` now confirms with the primary button, matching the Figma Modal footer's primary and danger treatments; its warning icon still carries the tone. The tokens that only those variants used are gone too: `--bh-interactive-success-default`, `-hover` and `-pressed`, `--bh-interactive-warning-default`, `-hover` and `-pressed`, `--bh-content-on-success` and `--bh-content-on-warning`.
- Several components change size to match Figma. Check fixed-height or fixed-width containers around them:
  - Select fields grow 4px.
  - InputGroups with a button shrink by 8px. Review any margin or height set on the button through `className`.
  - Accordion rows grow from 52 to 68px, and the default variant gains 20px side padding.
  - Command palettes widen from 384 to 640px.
  - Large table rows show 40px avatars instead of 32.
  - Recharts tooltips get narrower and lose their swatches.
- Soft fields lose their outline. If you relied on it, use the default variant.
- The second Figma pass changes these sizes:
  - Select and Autocomplete menu items grow 4px, and so do Field rows and the calendar.
  - Sm and xs segment and rounded tabs shrink 4px.
  - Default `start` and `end` sheets shrink from 448 to 400px.
  - Button Group items and Social Buttons get narrower. Pass `itemWidth="fixed"` or a width class to keep the old widths.
  - xs tags with media and sm icon badges shrink by 8px.
- Selected table rows lose the brand tint. Small rounded avatars look squarer.
- Empty State actions are 36px. Pass `size: "default"` to keep 40px buttons.
- Calendars show a today marker. Pass `showToday={false}` to hide it.
- Pass `enhanceRing` to `AgentInput` to keep the animated ring.
- A status dot inside an Avatar with no `size` now follows the Avatar instead of always being medium. Pass `size="medium"` to keep 14px.
- Inline Attribute lists switch to two columns from 640px. Pass a smaller `labelWidth` in narrow cards.
- Large Autocompletes show xs tags. Pass `tagSize="md"` to keep 28px tags.
- `CommandEmpty` is taller, at least 260px including the list padding.
- Breadcrumbs `overflowLabel` is now for screen readers only.
- Slideout's secondary footer button is `soft`.
- `RangeCalendar` no longer has a fixed width, so a `className` width now sets it.
- Plain `variant="link"` keeps its button box. Add `inline` to get the Figma link.
- With `CommandItem description`, pass shortcuts through the `shortcut` prop. A `CommandShortcut` child would land in the title column.
- If you pass `width: 44` for an `actions` column, change it to `52`. The table uses fixed layout and clips cell overflow, so a 44px column now cuts off the action button.
- If you pass `width: 42` for a `selection` column, change it to `36`. At 42 the column is 6px wider than in Figma, so the checkbox sits 3px further in and the next column starts 6px later.
- Comfortable tables show slightly less text in narrow columns. Check columns with fixed widths.
- Figma: after the library is published, accept the library update. Table item 1.2 and Table header item cells use 12px, the checkbox cells are 36px with 12px toward the table edge and none toward the next column (mirrored in RTL), and the Table Example actions column is 52px.

## 0.11.0 - 2026-11-12

### Added

- `SteppedSlider` picks one of a fixed set of steps, such as an effort level, matching the Stepped slider set in Figma. It draws a 248px, 24px-tall track with a mark for each step and a white notch thumb, and accepts optional `startLabel` and `endLabel` text. `markerStep` draws one mark as a dash for a default or recommended step, and `showGrip` adds a dot to the thumb. Values run from 1 to `steps`.
- `Scrubber` adjusts one value in place, such as brightness, matching the Scrubber set in Figma. The label and value sit inside a 32px (`md`) or 28px (`sm`) bar, the fill grows from the start, and a thin handle marks the value. It has `neutral` and `brand` tones, Figma's hover and pressed states, `formatValue` for the value text, and `showValue` and `showHandle` to hide either.
- Both export from `components/slider.tsx`, follow the inherited direction, and come with `--bh-stepped-slider-*`, `--bh-scrubber-*` and `--elevation-stepped-slider-thumb*` tokens. Updating `slider` installs them; nothing changes for `Slider`.
- An Overlay ring for elevation:
  - **Figma:** `elevation/01–07` gain an Overlay-blended copy of their outline ring, bound to the new `shadow/drop-ring-overlay` variable (6% black in Light, 0% in Dark). On colored backgrounds the ring now takes the background's hue instead of reading as gray. Light and dark backgrounds look the same as before.
  - **Code:** the matching `--elevation-overlay-ring` token and the `bh-elevation-overlay` class draw that ring on a blended `::before` layer. The task list card, the agent input frame and the approval card use it. The approval card's entrance animation no longer holds its end transform once it finishes; a held transform would stop the ring from blending.
  - **Not for floating surfaces:** popovers, menus, tooltips, modals and thumbs keep their plain elevation. A browser can't blend them with the page behind them, so the class would double their ring. See "Overlay ring" in `docs/design-system/density-and-elevation.md`.
- `getAvatarInitials(name)` returns avatar initials: first and last name ("Ahmed Galal" → AG), one letter for a single name, and one letter for Arabic names.

### Changed

- New avatar images: ten illustrated portraits, five men and five women, replace the photo avatars. They are `assets/avatars/avatar-01.jpg` to `avatar-10.jpg` (256×256), alternating man and woman so consecutive avatars in a stack are different people, and they match the `Avatar/Male/01–05` and `Avatar/Female/01–05` image styles in Figma. The registry `avatar-01.jpg` and Activity Feed's default `activity-feed-avatar.png` now show the first portrait; updating `avatar` or `activity-feed` replaces those files. The 25 other photo avatars (`avatar-11` to `avatar-35`) are removed from the playground assets.
- Avatar initials appear only from `md` (32px) up. At `2xs`, `xs` and `sm`, an `AvatarFallback` with text shows the user icon; the text stays available to screen readers. Fallbacks with your own elements are unchanged.
- `AvatarFallback` shows two letters at most and one letter for Arabic text, and turns a name with a space into initials.
- Initials follow the type scale: 13px at `md`, 14px at `lg`, 15px at `xl`, 17px at `2xl`, 20px at `3xl` and 24px at `4xl`, all semibold. They were 12 / 14 / 14 / 14 / 15 / 15px. `--bh-avatar-fallback-font-size-md` through `-4xl` now alias the body-xs, body-sm, body-md, heading-xs, heading-sm and heading-md sizes.
- Below `md`, `AvatarGroupCount` sits as body-2xs semibold text in `content/subtle`, 6px after the stack, instead of in a circle.
- The expanded Table group count at `lg` keeps 12px text by reading `--bh-text-body-2xs-semibold-font-size` directly.
- Button padding has two steps and no longer depends on icons. Content sits 16px from the edge on `default`, `lg` and `xl` and 12px on `sm` and `xs`, whether a side starts with text or an icon, matching the Button set in Figma.
  - `--bh-button-lg-padding-x` and `--bh-button-md-padding-x` are now 16px; they were 12 and 10.
  - `--bh-button-sm-padding-x` and `--bh-button-xs-padding-x` are now 12px; they were 8 and 6.
  - `--bh-button-label-padding-x` and `--bh-button-icon-offset` are now 0; they were 4px and −2px.
  - `--bh-button-gap` is now 8px and `--bh-button-gap-xs` 6px; they were 4 and 2. The space between an icon and its label stays the same.
  - Text-only buttons look the same at `lg`, `xl` and `sm` and grow 4px at `default` and `xs`. A side that starts with an icon moves out by 6px at `lg`, `xl` and `sm` and 8px at `default` and `xs`. The old −2px offset pulled icons in.
  - Toolbar buttons and the expanded Page Header actions read the same tokens and change with them.

### Fixed

- Alert descriptions meet WCAG AA text contrast. Danger, success, warning and info descriptions now use the strong status color (`--bh-content-{status}-strong`, `--bh-content-brand-strong` for info), the same color as the title, which stays semibold. The default status colors measured below 4.5:1 on their tinted backgrounds: warning 3.58 and success 3.64 in light mode, danger 3.99 in dark mode, and info 4.35 and 4.29 in the dark blue and purple themes. The strong colors measure 5.0:1 or more in all seven themes, light and dark. This closes the warning Alert known issue from 0.8.0. In Figma, the RTL Alert variants used the default color and now match the LTR ones.
- Figma: the RTL variants of Avatar group stacked 1.2 put the add button and the "+N" count on the left of the stack, and each avatar overlaps the one before it, matching `AvatarGroup` in RTL.
- The `AvatarGroupCount` circle uses the opaque `--bh-bg-dim` background instead of the translucent `--bh-bg-neutral-subtle`, so the avatar it overlaps no longer shows through behind the count. This matches the Figma group.
- `AvatarFallback` and `AvatarIcon` without their own `size` now follow the size of the `Avatar` around them. Before, they used the `xl` text and icon size at every avatar size.

### Migration

- If you relied on initials at `2xs`, `xs` or `sm`, use `md` or larger, or render your own element inside `AvatarFallback`.
- Figma: after the library is published, accept the library update. The Avatar set shows the icon at 2xs–sm and the new initials sizes.
- Buttons at `default` and `xs` are 4px wider, and buttons with icons are wider at every size. Check rows of buttons that sit in a fixed width.
- If a theme overrides `--bh-button-label-padding-x` or `--bh-button-icon-offset`, that value now adds to the new edge padding. Remove the override, or set it to 0, to get the 16px and 12px edges.
- Figma: after the library is published, accept the library update. The Button set uses the same 16px and 12px edges, with and without icons.

## 0.10.0 - 2026-11-11

### Added

- `--bh-text-button-sm-*` tokens and the `.bh-text-button-sm` utility (body-xs medium, 13/20) for `xs` and `sm` buttons.
- `--bh-text-body-sm-underline-*` tokens and the `.bh-text-body-sm-underline` utility (14/20 medium, underlined), matching the new `Body/body-sm/underline` Figma style.

### Changed

- Control text moves from body-md (15/24) to body-sm (14/20). Body-md stays the base for reading text: paragraphs, descriptions, alert and banner text, card and modal body, empty states, steps, timeline and activity feed.
  - Default, `lg` and `xl` buttons, button groups and social buttons now use 14/20.
  - `xs` and `sm` buttons and button groups use 13/20.
  - Also on 14/20: input, input group, input OTP, textarea and select values; native select; select, menu and command items; tabs; `lg` tags; pagination; table cells (now `sm`, `lg` and `comfortable` alike); toolbar; app header actions; sidebar items (default and comfortable); checkbox, radio and toggle labels and cards; the modal's checkbox label; attribute labels and values; breadcrumbs; file upload text; date picker text.
  - Control heights do not change. Buttons, inputs, selects and menu items keep their height tokens (for example, menu items stay 36px), so only the text gets smaller.
- `--bh-input-leading-symbol-font-size` is now `14px`, matching the input value text.

### Migration

- Run `npx banhaten@0.10.0 diff` before `npx banhaten@0.10.0 update`. If you edited a Banhaten file, the update stops without writing; review the diff, then move product changes into a wrapper or re-run with `--force`.
- Updating the token block changes every button size, since buttons read `--bh-text-button-*`. Other controls change when their component files are updated.
- If you set a control's text with `--bh-text-body-md-*` in your own code, switch it to `--bh-text-body-sm-*` to match.
- Figma: after the library is published, accept the library update. Instances where text was set to `Body/body-md` by hand keep that override; reset it to the component's style.

## 0.9.0 - 2026-11-08

### Changed

- Menus, select menus, popovers, date surfaces, tooltips, modals, alert dialogs and the slider tooltip no longer draw a 1px border on top of their elevation shadow. The elevation ring already draws the edge, so they showed two outlines. `--elevation-menu`, `--elevation-popover`, `--elevation-select-menu` and `--elevation-date-surface` are now plain aliases of `--elevation-04`. The `--bh-*-border` color tokens for these surfaces remain but no longer render. The Figma library components match.

### Migration

- Run `npx banhaten@0.9.0 diff` before `npx banhaten@0.9.0 update`. The update refreshes the token block and every unmodified component file. If you edited a Banhaten file, the update stops without writing; review the diff, then move product changes into a wrapper or re-run with `--force`.
- Updating the token block alone removes the second outline from menus, select menus, popovers, and the date picker. Modal, Alert Dialog, Tooltip, and Slider also need their component files updated; until then they keep the old border, and nothing breaks.
- Overrides of `--bh-menu-border`, `--bh-popover-border`, `--bh-select-menu-border`, `--bh-date-surface-border`, `--bh-modal-border`, `--bh-alert-dialog-border`, and `--bh-tooltip-border` no longer have a visible effect. To color the edge of one of these surfaces, override its elevation alias instead, for example `--elevation-menu: 0 0 0 1px <color>, var(--elevation-04)`.
- Figma: after the library is published, accept the library update. Frames that used the removed `Shadow/xs`–`Shadow/xl` styles directly, outside a component, keep a detached copy of the old shadow; switch them to `elevation/02`–`elevation/06`. Elevated layers need Clip content turned on (see Elevation in Figma in `docs/design-system/density-and-elevation.md`).

## 0.8.0 - 2026-11-08

### Added

- AgentInput `notices` slot with `AgentInputNotice` and `AgentInputNoticeLink`: strips that tuck under the composer's top edge, such as "Get notified when the agent replies" with a Notify button or "Reasoning XL is currently unavailable" with a Learn more link. `tone="muted"` or `"subtle"`, an optional trailing action, and a dismiss button. They match the Agent Input Notices section in the AI (from code) Figma page.

### Fixed

- Button Group hides the dividers on both sides of the selected item.
- Sidebar compiles with React 18's supported type definitions and keeps collapsed controls inert in both React 18 and React 19.

### Known issues

- Warning Alert descriptions can fail the automated browser text-contrast check. This behavior predates 0.8.0; this release does not change Alert colors. Contrast remediation requires a reviewed design decision under the release policy.

## 0.7.0 - 2026-11-02

### Added

- A Component demos catalog at `#demos` with 23 interactive compositions, paired light and dark previews, Arabic RTL switching, and each entry's source code. Colocated metadata and example files register demos automatically.
- DatePicker `appearance="select"` reads like a Select field: the date as day, short month and year (“15 Nov 2026”) with a trailing chevron and no calendar icon, as in the ATS360 form frames. `appearance="field"` reads like a text Input: day, long month and year (“1 December 2026”) and no icon, as in the ATS360 requisition and job frames. `formatValue` replaces the trigger text with your own format, and `formatCalendarFullDate` formats a date either way, with a short or long month.

### Changed

- Sidebar `size="comfortable"` rounds hover, focus and active rows to 8px, the radius of the row itself, as in its library frame; they were 6px. Other sizes keep 6px.
- `ChartBlock` no longer renders the "Illustrative data" footer or its expandable data table, matching the Charts 3.0 Figma blocks.
- Market Share, Monthly Budget, and Cache Tiers list rows show the amount as text and its share in a neutral `Badge` (“$27B” then “27%”), not one “$27B · 27%” string. Chart now lists `badge` as a registry dependency.

## 0.6.0 - 2026-10-28

### Added

- Sidebar `size="comfortable"` on `SidebarProvider` for application shells with 40px navigation rows. While expanded it uses 40px rows 8px apart, body-md labels, 16px shell padding, a 24px section gap, a heading-md brand, and 20px group labels. The collapsed rail and the default size are unchanged.
- `SidebarHeaderBrand` accepts `subtitle` for a stacked module line and `logo={false}` for a text-only brand.
- `SidebarFooterUser variant="card"` renders the signed-in user as an inset tinted block. Every footer variant accepts `avatar={false}` and `trailingIcon={false}`, and `SidebarFooter divider={false}` drops the top rule.
- Sidebar tokens `--bh-sidebar-group-label-content`, `--bh-sidebar-user-card-bg`, `--bh-sidebar-user-card-bg-hover`, and seven `--bh-sidebar-comfortable-*` dimensions.
- `AppHeader`, the workspace bar above page content in a sidebar shell, with `AppHeaderStart`, `AppHeaderEnd`, `AppHeaderSearch`, and `AppHeaderAction`. The bar is 72px with 24px padding and gaps. Actions are flush with their 24px icon or label at rest and keep a 40px pointer target; `size="sm"` text actions reserve 32px for a language code.
- Breadcrumbs `size="sm"` for a 14/20 trail with a 12px separator, and the `--bh-breadcrumbs-current-content` token for the current item color. App Header sets it to its subtle location color.
- Table `size="comfortable"` follows Table item 1.2: 44px headers in body-sm medium on the table-header fill, 64px rows with 8px cells and body-md text, no row dividers, and a 12px radius. `sm` and `lg` are unchanged.
- The owned table elements take the same spec through `TableRoot size="comfortable"`, and the new `TableContainer` frames them with a 12px radius and a border drawn inside the edge. Without a size they stay unstyled.
- Line + subline table cells from Table item 1.2 (`hasCaption`): `text`, `brandLogoText`, `payment`, and `image` items accept `caption`, as `avatarText` already did. The caption is body-2xs in `content/subtle` directly under the label, so the pair fills 40px of a 56px `lg` row. DataTable search also matches captions.
- `TableCellText` gives owned `TableCell`s the same line + subline content, with `caption`, a `leading` icon or avatar 6px before the text, and `tone` and `weight` for the label. Long labels and captions end in an ellipsis inside the cell. Table tokens `--bh-table-caption-content` and `--bh-table-cell-text-gap`.
- `TableCellLink`, a flush text action for a cell label that opens a record. It keeps the cell text style, underlines on hover and focus, and draws its focus ring outside the clipped text. It renders a button, or its child with `asChild`. Table now lists `@radix-ui/react-slot` as a direct dependency.

- PageHeader `size="comfortable"` for the page heading inside an app shell whose header carries the breadcrumbs.
  - No block padding; 8px between title and description, 24px between copy and actions, 12px between actions.
  - 40px action Buttons with a 160px minimum width (176px for primary Buttons), and no icon or tabs unless passed.
  - New tokens `--bh-page-header-comfortable-action-min-width` and `--bh-page-header-comfortable-primary-action-min-width`.
  - `actions` also accepts your own nodes, `description` accepts inline content, and `children` add supporting content, such as a status badge, under the description.
- Button renders `data-variant` with its variant (`default` for primary), so containers can style actions by variant.
- Tabs `size="comfortable"` for view navigation in an app page: underline tabs 48px tall and 8px apart, the active indicator drawn inside the tab, and no divider under the row. Segment and rounded tabs render it like `md`.
- Card and CardSurface `size="comfortable"` for panels in an app shell: the same surface and 1px inset edge with a 12px radius (`--bh-card-comfortable-radius`) instead of the library card's 16px. Both render `data-size`.
- Alert `icon` replaces the status icon, and `descriptionColor="default"` sets the description in `content/default`, as the ATS360 frames do.
- Menu `MenuRadioGroup` and `MenuRadioItem` for menus that set one value, such as a display time zone: items are `menuitemradio` with `aria-checked`, the chosen one shows a trailing check, and choosing one calls the group's `onValueChange`. They also render in `MenuPreview`.

### Changed

- Attribute `density="comfortable"` is now the app-shell detail row: no row padding, rows 16px apart, a body-sm label in a 176px column (`--bh-attribute-comfortable-label-width`) and 16px before the value, aligned to the top. It rendered like `default` before.
- Alert descriptions use the status colour from the library (`content/{status}/default`) instead of the strong title colour, and an expandable Alert with a description now uses the expanded layout without actions, as the library allows with Actions Links off. Before, it fell back to the compact layout and hid the description.
- Input `md` and `lg` text starts 12px from the field edge, as in the library Input frame: 8px content padding plus a 4px value inset, with trailing icons 8px from the edge. It was 10px in `lg` and 8px in `md`. New tokens `--bh-input-content-padding-x` and `--bh-input-value-inset`; `comfortable` is unchanged.
- Input and Select docs explain the 320px default width, the library frame width, and how to make a field fill its form column.
- Table `lg` rows use body-md (15/24) text, as the Figma `lg` cells do; `sm` keeps body-sm.
- Table `avatarText` names, and the labels of `brandLogoText`, `payment`, `image`, and `file` items, use medium weight, as in Figma; `avatarText` names were semibold. The `avatarText` caption moves from `content/default` with a 1px gap to `content/subtle` with no gap.
- Badge draws its border inside the side padding, as the library's inside stroke does, so a badge is its label plus 8px (12px at `lg`) on each side. Each side padding subtracts the border width (1px, or `--bh-badge-outline-border-width` for `outline`); badges were 2px wider than the library, and outline badges 3px. Heights are unchanged.
- Sidebar `size="comfortable"` draws the expanded rail's 1px stroke inside on all four sides, an outline inset by its width in `--bh-sidebar-border`, instead of an end border, as the ATS360 shell frames do. It takes no width and stays visible above the header and footer fills; the collapsed rail keeps the end border.

## 0.5.0 - 2026-10-16

### Added

- ECharts-backed `DataChart`, `EChart`, and `ChartBlock` APIs with eight chart families, 18 example blocks, token-driven themes, and interactive legends, tooltips, and brush controls. Existing Recharts wrappers remain supported.
- AI conversation components built only from Banhaten primitives and tokens: `ThinkingState`, `ThinkingReasoning`, `StreamingText` with a `useTypewriter` hook for local reveals, `InlineCitations` composed from `CitationProse` and `CitationMark`, `TaskList` with `TaskListRoot`, `TaskListHeader`, `TaskListItems`, and `TaskListPreview` parts for static and folded lists, `AgentInput`, and the approval cards (`ApprovalQuestions`, `ApprovalCommand`, `ApprovalPlan`) with the `ApprovalFrame` shell they share for custom decisions, each with registry metadata, documentation, examples, playground pages, and tests.
- `ShimmerText` for labels of work in progress and `RollingCount` for counts that roll each changed digit into place, general-purpose components the AI conversation components build on, each with registry metadata, documentation, examples, playground pages, and tests.
- Foundation motion tokens `--bh-duration-moderate`, `--bh-duration-slow`, `--bh-duration-slower`, and `--bh-easing-emphasized`; component tokens for the reasoning block, streaming caret, citation marks, agent input, shimmer text, and task list; and a `--bh-font-family-mono` family for command blocks.
- Shared hooks installed with the base files: `use-motion-end` runs script work after the CSS motion it waits for instead of after copied timings, `use-controllable-state` backs controlled and uncontrolled props, `use-reduced-motion` follows the user's motion setting, and `use-listbox-navigation` gives Autocomplete and the Agent Input skill palette one keyboard model.
- `CollapsiblePanel`, an unstyled Collapsible part that animates its height open and closed, and `asChild` support on `CollapsibleTrigger` for components with their own disclosure design.
- Registry file entries accept `"internal": true`. An internal module installs and compiles with its component, but its exports stay out of the supported import contract, so a large component can be split into modules without publishing them.

### Changed

- Autocomplete moves the active option to the first enabled match when filtering removes the one that was active, instead of leaving no option active.
- Input quantity steppers now update values using native number-input constraints and change events; button and dropdown compositions expose native action props.
- Public depth tokens use the `--elevation-*` namespace, with seven numbered steps and semantic component aliases. Token graphs rebind at nested theme boundaries.
- Sidebar collapse uses staged transitions and dedicated motion tokens.

### Fixed

- CLI writes detect concurrent edits before replacing consumer files.
- Checked indicators retain contrast in dark themes; label-less Selects receive accessible names; Input exposes required semantics; Toolbar defaults to group semantics.
- Breadcrumbs, keyboard shortcuts, Page Header, Tabs, and Table improve content direction, overflow handling, and pagination sizing.
- Packed-artifact validation invokes npm directly through Node on Windows, avoiding the `spawn EINVAL` failure from launching `npm.cmd`.
- Refreshed dependency resolutions for runtime and playground security fixes; Windows token-security fixtures use directory junctions, and browser tests include the Windows autofill workaround.

### Migration

- Replace `--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`, `--shadow-2xl`, and `--shadow-3xl` with `--elevation-01` through `--elevation-07`, respectively. Rename semantic `--shadow-*` references and overrides to their corresponding `--elevation-*` names; the old token names are no longer published.
- Run `npx banhaten@0.5.0 diff` before `npx banhaten@0.5.0 update`. Review customized component files and token overrides before using `--force`.
- Updating `chart` adds an `echarts` dependency alongside `recharts`; run the package-manager install command printed by the CLI. Existing Recharts compositions continue to work.
- Quantity Input now renders a number input with working steppers. Review custom click handlers to avoid applying a second increment, and call `preventDefault()` in a stepper handler when overriding the built-in step.

## 0.4.0 - 2026-08-22

### Added

- A Figma-aligned Sidebar composition with brand and workspace headers, header and group actions, menu badges, nested and tree navigation, user footers, rail tooltips, controlled state, and documented expanded, collapsed, LTR, and RTL variants.
- `Shortcut`, a compact combined keyboard-chord primitive for inputs and constrained action rows, alongside the existing separated-keycap `KbdShortcut` API.
- A Test Lab V2 playground with scenario navigation, a focused inspector, state-comparison boards, responsive previews, and browser coverage for the new QA workflow.
- Noto Sans Arabic as the default Arabic playground font, with the previous Arabic font options retained.

### Changed

- The default brand theme is now monochrome `gray`; `blue` remains available as an explicit alternate theme.
- Elevation now publishes the complete seven-level Figma scale as `--elevation-01` through `--elevation-07`, with dedicated reviewed light and dark values and updated token documentation.
- Shared icon and icon-slot geometry is tokenized across controls, navigation, feedback, and data-display components for more consistent alignment.
- Sidebar defaults now use a 280px expanded shell and a 48px collapsed rail, with logical placement and spacing throughout.
- Button now publishes `success`, `warning`, and `link` as canonical variants across its catalog, documentation, examples, and playground.

### Fixed

- `MenuItem.onSelect` now exposes Radix's `(event: Event) => void` contract without intersecting React's unrelated DOM selection handler, so explicit annotations and prevent-default multi-select flows compile correctly.
- Sidebar focus, tooltip, collapse, nesting, active-state, narrow-layout, and RTL behavior across both controlled and uncontrolled compositions.
- Component icon sizing, spacing, and state styling across Alert, Avatar, Button Group, Date Picker, Input, Item, Menu, Pagination, Select, Tag, Toolbar, and expanded compositions.
- Playground token enforcement now uses explicit Banhaten shadow variables in every Test Lab surface.

### Migration

- To retain the previous blue default, set `data-theme="blue"` on the themed root; roots without `data-theme` now resolve to gray.
- Review custom Sidebar shells before updating because the canonical expanded and collapsed widths and the recommended header, menu, and footer composition have changed. Run `npx banhaten diff sidebar` before `npx banhaten update sidebar`, and use `--force` only after reviewing local generated-file changes.
- Button's `destructive` and `soft-destructive` values remain accepted as deprecated compatibility aliases; migrate to `danger` and `soft-danger`, respectively.

## 0.3.0 - 2026-08-21

### Added

- `ActivityHeatmap`, a token-only expanded component with five intensity levels, accessible summary semantics, responsive overflow, inherited RTL behavior, registry metadata, documentation, and an installable example.
- Public `CardSurface`, semantic table-element exports, and `ProgressSteps` APIs for owned product composition without bypassing Banhaten primitives.
- An AST-backed component-ownership gate plus route-wide accessibility, inherited-RTL containment, and deterministic visual-regression coverage for every component page.

### Changed

- Expanded components and all 38 audited playground backgrounds now compose Banhaten-owned controls; Alert, Page Header, and Slideout declare their new Button and Breadcrumbs registry dependencies.
- Direction inheritance, narrow-layout containment, focus behavior, and machine-readable RTL contracts were completed across the 68-component catalog.
- Elevation and color-mode sources were consolidated around shared semantic effects, and the canonical contrast audit was expanded to 910 passing scenarios.
- Page Header accepts `headingLevel`; Timeline labels and captions accept React nodes; horizontal timelines are keyboard-scrollable and standalone `TimelineItem` semantics are now caller-controlled.

### Fixed

- ARIA ownership, naming, focus, landmark, and relationship defects across Date Picker, Select, Command, Tabs, Field, Table, Menu, Carousel, Sidebar, Slideout, Timeline, and composed documentation examples.
- Contrast failures across component states and themes, including focus indicators, selected states, badges, tags, alerts, banners, toggles, social buttons, and tables.
- Inherited-RTL and 324px containment defects in activity, navigation, form, data-display, and expanded layout components.

### Migration

- `SidebarInset` now renders a neutral `div` instead of an implicit `main`. When the inset is the page landmark, render your own `<main>` through `<SidebarInset asChild><main>...</main></SidebarInset>`.
- `Slideout` is an explicitly named presentational region. Use `Sheet` or `Modal` when the experience requires a portal, overlay, focus trap, Escape dismissal, and focus return.
- A standalone `TimelineItem` no longer assumes `role="listitem"`; use it inside `Timeline` or pass an explicit role when composing your own list.
- Run `npx banhaten diff` before `npx banhaten update`, then review locally customized generated files before using `--force`.

## 0.2.0 - 2026-08-08

### Added

- Canonical JSON-driven token generation and strict component token enforcement.
- Color Contrast documentation covering every audited theme, mode, foreground, and background scenario.
- Item and Toggle Group primitives, inherited direction context, Arabic font installation, and named categorical chart tokens.
- Receipt-backed CLI drift protection, unified diffs, and isolated compilation for every registry component.
- Documentation search, token search/copy, stable component and pattern separation, and dedicated lab navigation.
- `SegmentedControl` and `KbdShortcut` primitives with accessibility, RTL, registry metadata, examples, and tests.
- Semantic `compact`, `default`, and `comfortable` density across Button, Input, Select, DatePicker, ButtonGroup, SegmentedControl, and Toolbar controls.
- Canonical collection-filter, results-toolbar, and control-density recipes with accessibility and visual-regression coverage.
- Install-time coding-agent guidance, a read-only `banhaten doctor` adoption audit, and recurring-gap promotion reporting.

### Changed

- Production components no longer invent demo content, fake actions, or fixed sample dates.
- Input and Select no longer invent optional leading, information, or trailing icons when those props are omitted; explicit flags retain the previous built-in adornments.
- Registry component metadata now publishes machine-readable prop types, rendered defaults, and descriptions for optional visual slots.
- Registry component token metadata is generated from source references.
- Pagination, OTP, Carousel, Alert, and Toast direction behavior now resolves from explicit props, provider context, or the nearest document boundary.
- The default appearance keeps blue brand roles but now composes all neutral surfaces, borders, content, and interaction roles from the reviewed gray ramp in light and dark modes.
- Registry metadata now declares capability defaults, recommended uses, avoid guidance, recipes, and deprecated props instead of inferring defaults from array order.
- Toolbar controls default to the shared 36px density; use `density="comfortable"` for the previous 40px toolbar height.

### Fixed

- Undefined token references, raw component values, inaccessible progress semantics, no-op controls, and the Arabic Pagination “Previous” label.
- Documentation section anchors, narrow Input preview overflow, Popover arrow sizing, Slideout icon geometry, and playground bundle chunking.
- High-severity playground advisories in Nano ID, PostCSS, and Undici through patched lockfile versions.

### Migration

- Prefer `density` over legacy component-specific sizes when controls share a row. Legacy size props continue to work.
- Replace Input `hasLeadingIcon` and `hasInformationIcon` with explicit `leadingIcon`/`trailingIcon`, or use `showAtSign`/`showInfo` for those exact affordances. The legacy flags remain supported for this deprecation window.
- Replace single-glyph Input shortcuts with `shortcutKeys={["Mod", "K"]}` or `KbdShortcut` for platform-aware keycaps.
- Run `npx banhaten init` to install `.banhaten/USAGE.md`, then run `npx banhaten doctor` and `npx banhaten diff` before updating consumer components.

## 0.1.3

- Pre-launch registry and documentation baseline.
