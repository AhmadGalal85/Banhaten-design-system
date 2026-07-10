# Support Matrix

| Area | Launch baseline |
| --- | --- |
| React | 18.2 and 19 |
| React DOM | 18.2 and 19 |
| Tailwind CSS | 4.x |
| Node | 18.18 or newer |
| TypeScript | Bundler-style module resolution; copied source is TypeScript/TSX |
| Browsers | Current stable Chrome/Edge, Firefox, and Safari; previous major versions are best-effort until they are included in automated release testing |
| Direction | Inherited LTR and RTL; explicit component overrides where documented |
| Fonts | Inter for Latin and IBM Plex Sans Arabic for Arabic, installed by the CLI |
| Package managers | npm, pnpm, Yarn, and Bun install hints |
| Tooling | Vite configured automatically when detected; framework-neutral source installation otherwise |

Internet Explorer and browsers without modern CSS custom properties, logical properties, or ES2022 support are not supported. Consumer applications remain responsible for their framework’s SSR, CSP, and browser-transpilation configuration.
