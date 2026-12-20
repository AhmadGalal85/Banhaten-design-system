# Components

Design-system components use semantic props and tokens. Appearance presets may change their visual treatment, but they should not change component APIs.

## Component Catalog

- [Accordion](./accordion.md): Radix-backed disclosure primitive with variants, size scale, animation, and RTL-safe text alignment.
- [Activity Feed](./activity-feed.md): vertical activity timeline with avatars, status dots, captions or slot content, actions, and RTL support.
- [Activity Heatmap](./activity-heatmap.md): token-only seven-day activity grid with five intensity levels, responsive overflow, and RTL support.
- [Alert](./alert.md): compact and expandable contextual feedback with semantic status colors, action links, close control, and RTL support.
- [Alert Dialog](./alert-dialog.md): Radix AlertDialog-backed confirmation surface for destructive or consequential actions with semantic intent styling.
- [App Header](./app-header.md): workspace bar above page content with a location region, search landmark, and flush icon or text actions with 40px targets.
- [Aspect Ratio](./aspect-ratio.md): Radix AspectRatio wrapper for fixed-format media, previews, and product surfaces.
- [Attribute](./attribute.md): semantic key-value description lists with alignment variants, density, bordered rows, rich value slots, and RTL support.
- [Autocomplete](./autocomplete.md): searchable combobox field composed from Input, Select menu rows, and Tag chips for single or multiple selection.
- [Avatar](./avatar.md): user avatar primitive with image, fallback, status, action overlays, groups, and RTL-safe overlap.
- [Badge](./badge.md): compact status and metadata primitive with semantic colors, icons, dots, flags, counts, and RTL support.
- [Banner](./banner.md): announcement and notice strip with slim, action, inline-action, input, color, size, content, and RTL variants.
- [Button](./button.md): semantic action primitive with variants, text and icon sizes, loading composition, link composition, and Arabic/RTL-safe icon behavior.
- [Button Group](./button-group.md): connected action groups with text and icon-only modes, md/sm/xs sizes, RTL widths, dividers, native interaction styling, and active/disabled states.
- [Breadcrumbs](./breadcrumbs.md): hierarchical page navigation with slash or chevron separators, raised or inline styles, and RTL support.
- [Card](./card.md): token-built content surface with image placements, footer actions, desktop/mobile spacing, and RTL-safe copy.
- [Carousel](./carousel.md): Embla-backed carousel with content, item, previous, and next controls.
- [Catalog Components](./catalog-components.md): expanded catalog showcase bundle for breadcrumbs, dividers, tags, file upload states, and table previews.
- [Chat Bubble](./chat-bubble.md): ChatMessage and ChatBubble for support and team chat threads, with received and sent sides, avatar, meta line, and RTL mirroring.
- [Chart](./chart.md): Recharts wrapper with Banhaten chart tokens, responsive container, tooltip content, and legend content.
- [Checkbox](./checkbox.md): Radix checkbox primitive plus checkbox-card composition with selected, disabled, hover, and RTL states.
- [Collapsible](./collapsible.md): deprecated, removal planned for 0.15.0; use a one-item Accordion.
- [Command](./command.md): cmdk-backed command menu with search, groups, shortcuts, separators, and empty state.
- [Company Logo](./company-logo.md): ten fictional company marks and a neutral placeholder for vendors, customers, and workspaces.
- [Confetti](./confetti.md) celebrates a milestone with a replayable burst of paper and streamers in four intensities.
- [Context Menu](./context-menu.md): Radix ContextMenu-backed right-click menu with labels, separators, submenus, checks, radios, and shortcuts.
- [Date Picker](./date-picker.md): calendar and range-picker suite with presets, open states, triggers, time rows, and RTL support.
- [Divider](./divider.md): horizontal and vertical separator with solid or dotted rules.
- [Empty State](./empty-state.md): no-results and first-run state with a neutral icon halo, title, supporting copy, actions, and RTL support.
- [File Upload](./file-upload.md): drag-and-drop upload target with queued file rows, status feedback, and LTR/RTL size variants.
- [Featured Icon](./featured-icon.md): an icon on a tinted circle or square tile in six colors and three sizes, for cards, steps, notices, and empty states.
- [Field](./field.md): accessible form-row composition for labels, controls, descriptions, errors, grouped fields, and validation state.
- [Hover Card](./hover-card.md): Radix HoverCard-backed preview surface for rich hover and focus context.
- [Icons](./icons.md): expanded icon explorer for pack review, semantic mapping, shortlist comparison, and Iconify inspection.
- [Input](./input.md): text-entry field with labels, helper and error text, add-ons, tags, shortcuts, adornments, and RTL states.
- [Input Group](./input-group.md): grouped input shell for protocol add-ons, inline actions, prefixes, suffixes, and compact rows.
- [Input OTP](./input-otp.md): one-time-code field with grouped slots, paste distribution, masked values, hidden form value, and RTL keyboard behavior.
- [Item](./item.md): composable list and action row with media, content, title, description, actions, separators, variants, sizes, and token-only styling.
- [Kbd](./kbd.md): keyboard hint primitive for shortcuts, command rows, and form help text.
- [Label](./label.md): Radix-backed accessible label primitive with required, optional, tone, disabled, and RTL-safe text behavior.
- [Menu](./menu.md): Radix DropdownMenu-backed command surface with rich item slots, submenus, progress rows, labels, captions, and RTL layout.
- [Menubar](./menubar.md): Radix Menubar-backed application menu with keyboard navigation and menu item slots.
- [Modal](./modal.md): Radix Dialog-backed modal surface with size variants, header/body/footer slots, ConfirmModal guardrails, Button actions, Checkbox opt-out, and RTL support.
- [Native Select](./native-select.md): tokenized native select field for platform forms, mobile fallback, and lightweight option sets.
- [Navigation Menu](./navigation-menu.md): Radix NavigationMenu-backed top navigation with trigger, content, link, viewport, and indicator parts.
- [Onboarding Step List Item](./onboarding-step-list-item.md): vertical progress-list row with finished, active, and inactive states plus RTL support.
- [Page Header](./page-header.md): page hierarchy, title metadata, actions, description, and local tabs.
- [Payment Icon](./payment-icon.md): Visa, Mastercard, American Express, Apple Pay, PayPal, and generic card marks, named for screen readers by default.
- [Pagination](./pagination.md): numeric, simple, and summary pagination layouts with soft or ghost styling, captions, RTL layout, and explicit localized messages.
- [Popover](./popover.md): contextual overlay primitive with click, focus, hover, positioning, arrows, close affordance, and RTL-safe composition.
- [Progress](./progress.md): read-only progress meter with value fill, labels, helper text, indicator, spinner, and RTL support.
- [Progress Slider](./progress-slider.md): deprecated, removal planned for 0.15.0; use Scrubber from Slider.
- [Radio Card](./radio-card.md): rich single-choice option card with Figma content types, active/disabled states, and explicit RTL variants.
- [Radio Group](./radio-group.md): native-input radio group with labels, descriptions, errors, controlled/uncontrolled values, and RTL-safe field rows.
- [Select](./select.md): Radix Select-backed field and menu item system with item media, selection styles, validation states, and RTL layout.
- [Segmented Control](./segmented-control.md): content-width single or multiple selection control with semantic density, an optional label segment, keyboard navigation, and RTL support.
- [Resizable](./resizable.md): react-resizable-panels-backed split pane primitive with tokenized resize handle.
- [Rolling Count](./rolling-count.md): tabular figures that roll each changed digit into place like an odometer while assistive technology reads the plain value.
- [Sheet](./sheet.md): deprecated, removal planned for 0.15.0; use Slideout.
- [Shimmer Text](./shimmer-text.md): text with a brightness sweep in reading direction for labels of work in progress.
- [Sidebar](./sidebar.md): composable app sidebar with collapse state, grouped menu items, logical placement, and sidebar tokens.
- [Slideout](./slideout.md): overlay side panel from the Figma Slideout, floating or full, with a header action, scrolling body, stacked footer actions, and RTL support.
- [Scroll Area](./scroll-area.md): Radix ScrollArea wrapper with tokenized viewport, scrollbar, thumb, and corner styling.
- [Slider](./slider.md): accessible value and range control with single, range, multi-thumb, vertical, ticked, pill, tone, size, disabled, and RTL variants.
- [Sounds](./sounds.md) adds optional, locally synthesized interaction feedback to Banhaten controls.
- [Skeleton](./skeleton.md): token-built loading placeholders for text, avatars, actions, forms, cards, lists, tables, shimmer motion, and RTL surfaces.
- [Social Button](./social-button.md): deprecated, removal planned for 0.15.0; use Button with the provider's logo.
- [Sparkline](./sparkline.md): a small trend line with an area fade in a chart series color, for table rows and stat cards.
- [Spinner](./spinner.md): compact steady and dynamic loading spinners with inherited color and tokenized sizing.
- [Status Dot](./status-dot.md): a small colored dot in an icon-sized slot, before a label that says the status.
- [Steps](./steps.md): horizontal and vertical progress indicators with icon or number markers, item-level slots/actions, and RTL support.
- [Table](./table.md): composable table and data-table workflow with selectable rows, sortable headers, search, filters, pagination, row states, RTL support, and reusable cell item variants.
- [Tabs](./tabs.md): Radix Tabs-backed local navigation with underline, segmented, and rounded treatments across LTR and RTL.
- [Textarea](./textarea.md): multiline field with labels, helper and error text, default and tags modes, placeholder, filled, disabled, and RTL states.
- [Timeline](./timeline.md): vertical and horizontal progress/event sequences with default or icon markers, states, dates, captions, and RTL support.
- [Toast](./toast.md): Sonner-style feedback primitive with semantic intents, action support, Banhaten token styling, and logical RTL placement.
- [Tag](./tag.md): compact metadata, filter, and removable-selection chip with type, state, size, close-button, and RTL variants.
- [Toggle](./toggle.md): switch-style boolean control with sm/md sizes, optional handle icons, labeled leading/trailing rows, supporting text, and RTL support.
- [Toolbar](./toolbar.md): filter and action toolbar with search, select triggers, icon buttons, chips, summaries, desktop/mobile styles, and RTL support.
- [Tooltip](./tooltip.md): Radix Tooltip-backed help surface with dark/default variants, pointer positions, shortcut/close slots, and RTL support.
- [Typography](./typography.md): documentation for existing `.bh-text-*` token utility classes.

## AI Conversation

Components for agent conversations: thinking states, streaming responses, citations, task progress, the prompt composer, and human-in-the-loop approvals. They compose the core components above, including Rolling Count and Shimmer Text, and move on the shared `--bh-duration-*` and `--bh-easing-*` foundation tokens.

- [Agent Input](./agent-input.md): AI prompt composer with the text on top and one toolbar underneath: add, Tools, pinned skills, model selector, dictation, and send or stop, plus attachment chips, a slash-command skill palette, prompt enhancement, and notices.
- [Approval Card](./approval-card.md): human-in-the-loop decision cards for questions, shell command approval, and plan sign-off with an opt-in auto-approve countdown.
- [Inline Citations](./inline-citations.md): prose with linked superscript citation chips, hover reference names, and a compact source list.
- [Streaming Text](./streaming-text.md): token-by-token text reveal with a slim caret that stays solid while streaming and blinks when complete.
- [Task List](./task-list.md): collapsible agent progress tracker with a counter badge, a progress bar, and pending, active, done, failed, and skipped rows.
- [Tool Button](./tool-button.md): compact text button for dense toolbars, with toggle and menu-trigger forms.
- [Model Selector](./model-selector.md): compact trigger and short menu for choosing a model.
- [Context Meter](./context-meter.md): ring that shows how full the chat context is.
- [Context Window](./context-window.md): what fills the chat context, when it compacts, and what to do.
- [Usage Card](./usage-card.md): plan limits that reset on a date.
- [Thinking Reasoning](./thinking-reasoning.md): animated, collapsible reasoning block that reveals sentences as they arrive and folds into a Thought for Ns summary.
- [Thinking State](./thinking-state.md): shimmering status label for the pre-response beat.
