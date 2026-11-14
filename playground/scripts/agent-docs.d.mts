import type { Plugin } from "vite"

/** The served URL of a component's markdown page, such as /docs/design-system/components/button.md. */
export function componentDocPath(componentId: string): string

/** Every agent-facing file, keyed by URL path: llms.txt, llms-full.txt, /docs/**.md and /CHANGELOG.md. */
export function collectAgentDocs(root?: string): Map<string, string>

/** Serves the agent docs in dev and emits them into dist on build. */
export function agentDocsPlugin(): Plugin
