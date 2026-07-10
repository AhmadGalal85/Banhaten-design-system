# Roadmap

The roadmap separates launch requirements from product-specific expansion. Items below are not stable APIs until they move into Components or Patterns with registry source, tokens, docs, and tests.

| Candidate | Current direction | Gate before promotion |
| --- | --- | --- |
| Drawer naming/API | Evaluate whether Sheet and Slideout already cover the use cases | Distinct semantics and migration value |
| Attachment/file item | Compose Item, File Upload, Progress, and actions first | Repeated product demand and a stable data model |
| Hijri calendar | Keep calendar formatting in the product layer for launch | Calendar-system adapter, locale rules, keyboard QA, and date-library decision |
| Compact density mode | Use supported component sizes | Named token mode, target-size guardrails, and full matrix QA |
| Additional Arabic fonts | IBM Plex Sans Arabic is the installed default | Licensing, loading cost, fallback metrics, and typography review |
| Framework adapters | Source installation remains framework-neutral | Maintained SSR/CSP tests and clear ownership |

Feature requests should describe the user problem, why existing primitives do not compose cleanly, accessibility requirements, direction/localization impact, and the proposed token contract.
