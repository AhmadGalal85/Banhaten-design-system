# Support Matrix

| Area | Launch baseline |
| --- | --- |
| React | 18.2.x and 19.x; packed registry sources compile against both compatibility floors in CI |
| React DOM | 18.2.x and 19.x; kept on the same major as React |
| Tailwind CSS | 4.x |
| Node | Published CLI and registry: 18.18 or newer, with packed-artifact CI on 18.18.0, 20, and 22; the private playground build toolchain runs on Node 22 |
| TypeScript | Bundler-style module resolution; copied source is TypeScript/TSX |
| Browsers | Current stable Chrome/Edge, Firefox, and Safari; previous major versions are best-effort until they are included in automated release testing |
| Direction | Inherited LTR and RTL; explicit component overrides where documented |
| Fonts | Inter for Latin and IBM Plex Sans Arabic for Arabic, installed by the CLI |
| Package managers | npm, pnpm, Yarn, and Bun install hints |
| Tooling | Vite configured automatically when detected; framework-neutral source installation otherwise |

Internet Explorer and browsers without modern CSS custom properties, logical properties, or ES2022 support are not supported. Consumer applications remain responsible for their framework’s SSR, CSP, and browser-transpilation configuration.

Release verification builds and extracts the real npm tarball, derives its
required registry file and example closure from the packed index, executes the
packed CLI from outside the repository, and installs every registry component
into a clean fixture. React compatibility jobs then compile that packed source
against exact React 18.2 and React 19 floors instead of relying only on the
playground lockfile.
