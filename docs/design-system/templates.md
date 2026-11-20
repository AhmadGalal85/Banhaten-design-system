# Templates

Templates are Banhaten's composition tier: reusable page, flow, and widget starting points assembled from the existing token and component contracts. They sit above Components and Patterns, and below product-specific implementation.

The live catalog is available at `#templates` in the playground. It uses a text-first, single-column directory so full application screens are not compressed into competing thumbnails. Search, category, and type filters lead to a dedicated hash route for each template, where one design is shown at full content width with previous/next navigation, composition notes, and starter-code copying. Templates are examples rather than stable registry packages; product data, routing, validation, and domain behavior remain application-owned.

## Component demos

Demos sit between Components and Templates. The `#demos` page shows each composition in light and dark side by side, with an LTR/RTL switch and the entry file's own source on the Code tab. A demo is two files in `playground/src/app/demos/entries/`: `<id>.meta.ts` (title, description, components used, order, optional `wide` to stack the frames) and `<id>.tsx` exporting `Demo({ direction })` with its copy kept in an `ltr`/`rtl` object. The catalog picks entries up by file name, so adding a demo needs no registration.

## Tier boundaries

| Tier | Purpose | Examples |
| --- | --- | --- |
| Tokens | Visual decisions and modes | Color, type, spacing, radius, elevation |
| Components | Reusable interaction primitives | Button, Input, Table, Modal, Chart |
| Patterns | Repeated task-level combinations | Page Header, File Upload, Empty State, Steps |
| Demos | Components composed the way a product screen uses them | Project settings form, team members table, delete confirmation |
| Templates | Page, flow, and widget starting points | Checkout, analytics dashboard, exchange-rate widget |
| Lab | Screenshot-driven visual and quality experiments | Background tests and comparison workspaces |

Templates do not introduce a second visual language. Every surface, border, state, radius, type style, spacing decision, and shadow resolves through Banhaten's semantic tokens or an existing component contract.

## Research basis

The catalog uses the breadth and taxonomy of established libraries as research inputs, without copying their styling or exact layouts:

- [shadcn/ui Blocks](https://ui.shadcn.com/blocks) separates larger dashboard, authentication, and sidebar compositions from individual components.
- [Tailwind Plus Application UI](https://tailwindcss.com/plus/ui-blocks/application-ui), [Ecommerce](https://tailwindcss.com/plus/ui-blocks/ecommerce), and marketing collections cover task-specific sections and screens.
- [Material UI Templates](https://mui.com/material-ui/getting-started/templates/) includes sign-in, checkout, CRUD, dashboard, and marketing starting points.
- [Carbon Patterns](https://carbondesignsystem.com/patterns/overview/) defines patterns as reusable combinations that help users complete goals and flows.
- [Shopify App Home patterns](https://shopify.dev/docs/api/app-home/patterns) distinguishes full-page templates from smaller compositions.
- [Ant Design](https://ant.design/docs/spec/overview/) demonstrates both base components and business-oriented examples.

## Catalog inventory

| Category | Type | Included templates |
| --- | --- | --- |
| Authentication | Flow | Centered sign in, Split sign in, Create account, Invite acceptance, Password recovery, Two-step verification |
| Dashboards | Page | Executive overview, Product analytics, Sales pulse, Support operations, Infrastructure health, Team workload |
| Finance | Flow | Wallet overview, Send money, Foreign exchange quote, Crypto portfolio, Card controls, Savings plan |
| Commerce | Page | Storefront overview, Product detail, Catalog manager, Cart summary, Checkout flow, Order tracking |
| Data | Page | Resource index, Resource detail, Data source browser, Import mapping, Audit log, Approval queue |
| Collaboration | Page | Team directory, Activity center, Shared inbox, Conversation detail, Project board, Meeting agenda |
| Operations | Page | Shipment tracking, Schedule planner, Incident response, Hiring pipeline, Benefits enrollment, Room planner |
| Settings & Admin | Page | Profile settings, Security settings, Billing settings, Notification preferences, Workspace members, Integrations hub |
| Marketing & Content | Page | Campaign overview, Email composer, Editorial calendar, Content library, Launch checklist, Customer story |
| Widgets | Widget | Metric comparison, Conversion funnel, Task progress, Exchange rate, Server status, Recent transactions |

Total: 60 templates across 10 categories.

## Quality contract

- A template must remain legible in LTR and RTL and in light and dark modes.
- The catalog must show template names and descriptions as a directory; full template canvases appear only on their dedicated pages.
- Template chrome and previews use Banhaten tokens; raw colors, bespoke shadows, and copied external CSS are not allowed.
- Inputs and other form controls inherit Banhaten's default `md` size (36px). Compact controls are reserved for genuinely constrained desktop tables and toolbars, never as a way to squeeze a template into its preview.
- Product imagery must come from a real owned asset. Icons use the supported icon family.
- Visible controls in the gallery's main journey work: search, filters, pagination, preview, close, mode selection, and copy.
- Repeated composition friction is recorded in the [template gap audit](./template-gap-audit.md) before a new component or pattern is proposed.

## Promotion path

A template can become an installable `registry:block` only after it has a stable public composition API, realistic data and empty/loading/error states, accessibility and direction tests, documentation, and evidence of reuse in more than one product context. Until then, the catalog remains an exploration and adoption aid rather than generated source ownership.
