<!-- GSD:project-start source:PROJECT.md -->

## Project

**Portfólio — Gustavo Almeida Martins**

Portfólio técnico pessoal construído com Lit e Vite, exibindo perfil profissional, stack técnica e projetos reais de Gustavo Almeida Martins — software engineer especializado em Python, FastAPI, automação e agentes de IA.

**Core Value:** Apresentar o trabalho e as competências de Gustavo de forma clara e técnica para recrutadores e clientes.

### Constraints

- **Stack**: Lit 3, Vite 8, TypeScript 6, Tailwind v4, PostCSS — manter sem adicionar dependências
- **Static SPA**: sem servidor, sem API, sem roteamento — todo conteúdo embarcado no build
- **Shadow DOM**: estilos de componentes não vazam — estilos globais apenas em index.css
- **ES Modules**: `"type": "module"` no package.json

<!-- GSD:project-end -->

<!-- GSD:stack-start source:codebase/STACK.md -->

## Technology Stack

## Languages

- **TypeScript** ^6.0.3 — primary language for all source code in `src/`

## Runtime

- **Node.js** — build-time only (Vite dev server and bundler)
- **Browser** — runtime target; `tsconfig.json` targets ES2021 with DOM libs

## Frameworks

- **Lit** ^3.3.2 — web component framework for building custom elements (`src/example.ts`)
- **Vite** ^8.0.12 (dev) — dev server and production bundler; no custom `vite.config.*` (uses defaults)
- **Tailwind CSS** ^4.3.1 — utility-first CSS; integrated via `@tailwindcss/postcss` (Tailwind v4 zero-config PostCSS plugin)
- **PostCSS** ^8.5.15 — CSS processing pipeline (required by Tailwind v4)

## Dependencies

### Production

| Package | Version | Purpose |
|---------|---------|---------|
| `lit` | 3.3.3 | Web component framework (LitElement, html, css, decorators) |
| `tailwindcss` | 4.3.1 | Utility CSS classes |
| `@tailwindcss/postcss` | 4.3.1 | Tailwind v4 PostCSS integration (replaces `tailwind.config.*`) |
| `postcss` | 8.5.15 | CSS transformer (required by Tailwind) |
| `typescript` | 6.0.3 | Type checking and compilation |

### Development

| Package | Version | Purpose |
|---------|---------|---------|
| `vite` | 8.0.16 | Dev server (`pnpm dev`) and production build (`pnpm build`) |

## Configuration

- `tsconfig.json` — TypeScript config; ES2021 target, ESNext modules, bundler resolution, `experimentalDecorators: true`, `useDefineForClassFields: false` (required for Lit decorators)
- `package.json` — project manifest; ESM (`"type": "module"`)
- `pnpm-lock.yaml` — lockfile (pnpm v9.0 format)
- No `vite.config.*` — Vite runs with defaults (SPA mode, serves `index.html` at root)
- No `tailwind.config.*` — Tailwind v4 uses zero-config PostCSS plugin
- No `postcss.config.*` — PostCSS configured implicitly via Vite's `@tailwindcss/postcss` integration
- No `.env` files present

## Build & Scripts

| Command | Action |
|---------|--------|
| `pnpm dev` | Start Vite dev server |
| `pnpm build` | Production build to `dist/` |
| `pnpm preview` | Preview production build locally |

## Platform Requirements

- **Development:** Node.js (LTS recommended), pnpm
- **Production:** Static file hosting (output is `dist/` — pure HTML/CSS/JS, no server needed)

<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

## Style

- **Formatter:** None configured. Code uses 2-space indentation (TypeScript) and 4-space indentation (HTML/CSS). Adopt a formatter (Prettier or Biome) to enforce consistency.
- **Quotes:** Double quotes in TypeScript — `import { LitElement, html, css } from "lit";` (`src/example.ts:1`)
- **Semicolons:** Always present at end of statements
- **Trailing commas:** Not used in current code
- **CSS:** Global styles in `src/index.css` use 4-space indentation

## Naming

- **Files:** lowercase kebab-case — `example.ts`, `index.css`
- **Custom elements:** lowercase kebab-case with hyphens — `@customElement("example-element")` (`src/example.ts:4`)
- **Classes:** PascalCase — `ExampleElement` (`src/example.ts:5`)
- **Properties:** camelCase — `count: number = 0` (`src/example.ts:9`)
- **Methods:** camelCase — `increment()` (`src/example.ts:20`)

## Patterns

- **Lit component structure:** Class extends `LitElement`, uses `@customElement` decorator, static `style` property, `render()` method returning `html` template literal (`src/example.ts:4-23`)
- **Decorator imports:** Imported from `lit/decorators.js` — `customElement`, `property` (`src/example.ts:2`)
- **Template literals:** Use `html` tagged template for markup, `css` tagged template for styles (`src/example.ts:6,12`)
- **Event binding:** Inline arrow functions in templates — `@click=${() => this.increment()}` (`src/example.ts:15`)
- **No barrel files:** Single-file components, no `index.ts` re-exports
- **TypeScript strict mode:** Enabled in `tsconfig.json` with `strict: true`
- **ESM only:** `"type": "module"` in `package.json`, `"module": "ESNext"` in tsconfig

## Error Handling

- **Not implemented.** No error boundaries, try/catch blocks, or error callbacks exist. For a static portfolio site, errors will be caught at the browser console level. Consider adding basic error handling for async operations if added later.

## Component Patterns

- **Single-file components:** Each Lit component lives in its own `.ts` file in `src/`
- **Static styles:** Use `static style = css\`\`` for component-scoped CSS (Shadow DOM) (`src/example.ts:6`)
- **Reactive properties:** Use `@property()` decorator for reactive state (`src/example.ts:8-9`)
- **No state management library:** Component-local state only. If shared state needed later, use Lit's `ReactiveController` pattern or a lightweight store.
- **Template structure:** `render()` returns a single `html` template with semantic HTML elements

## Import Organization

## File Structure Conventions

- **Components:** `src/{component-name}.ts` — one component per file
- **Styles:** `src/index.css` for global styles; component styles in static `style` property
- **Assets:** `public/` for static assets (SVG icons, favicon)
- **Entry point:** `index.html` at project root, loads `src/example.js` as module script

## Build & Dev

- **Dev server:** `pnpm dev` → Vite dev server
- **Build:** `pnpm build` → Vite production build
- **Package manager:** pnpm (lockfile present: `pnpm-lock.yaml`)
- **No lint or format scripts** configured in `package.json`

<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

## Pattern

- **Web Components (Lit)** — Custom elements with Shadow DOM, declarative rendering via `html` template literals, scoped styles via `css` template literals
- **Static SPA** — No server-side rendering, no routing; single HTML entry point loads all JS modules

## Layers

```

```

## Data Flow

### Component Mount & Render

### User Interaction

### Build Pipeline (dev)

## Abstractions

- **`LitElement`** — Base class for all components; provides Shadow DOM, lifecycle, reactivity
- **`@customElement` decorator** — Registers a class as a custom HTML element with a given tag name
- **`@property` decorator** — Declares a reactive property; triggers re-render on mutation
- **`html` / `css` tagged templates** — Lit's template literal functions for safe HTML and scoped CSS

## Entry Points

| Entry Point | Location | Purpose |
|---|---|---|
| HTML shell | `index.html` | Loads styles, scripts, contains root `<example-element>` |
| Component module | `src/example.ts` | Defines and registers the Lit custom element |
| Global styles | `src/index.css` | Resets, body layout, color scheme |

## Component Registration Pattern

```typescript

```

- Each component gets its own file in `src/`
- Tag names use kebab-case (e.g., `example-element`)
- Class names use PascalCase matching the tag (e.g., `ExampleElement`)
- Component file name matches the class name in kebab-case (e.g., `example-element.ts` → `ExampleElement`)
- Styles are always scoped via Shadow DOM (`static style = css\`\``)

## Styling Architecture

## Architectural Constraints

- **No routing** — Single-page, single-view static site; no client-side router needed
- **No API calls** — Static portfolio; all content is hardcoded in components
- **No state management library** — Local component state via `@property` decorators
- **ES Modules** — `"type": "module"` in `package.json`; all imports use ESM syntax
- **Shadow DOM** — Component styles are encapsulated; global CSS does not penetrate
- **Build-time TS** — TypeScript compiled to JS by Vite (esbuild); no runtime TS

## Anti-Patterns to Avoid

| Anti-Pattern | Why It's Wrong | Correct Approach |
|---|---|---|
| Inline styles on elements | Breaks Shadow DOM encapsulation | Use `static style = css\`\`` in component |
| Direct DOM manipulation (`document.querySelector`) | Bypasses Lit's reactivity | Use `@property` + reactive render |
| Global CSS targeting component internals | Shadow DOM blocks it anyway | Use scoped `static style` |
| Mixing `@property` and `@state` incorrectly | `@property` = public API; `@state` = internal | Use `@property()` for attributes, `@state()` for internal |

## Error Handling

- **No global error boundary** — Individual component errors surface in console
- **Pattern:** Let Lit's built-in error handling catch render failures; add try/catch only for async operations if introduced later

## Cross-Cutting Concerns

- **Styling:** Tailwind v4 utility classes in templates + scoped Shadow DOM styles
- **Accessibility:** No ARIA patterns yet; add `role`, `aria-*` as components grow
- **Responsiveness:** Tailwind responsive prefixes; body uses `min-height: 100svh`
- **Theming:** `color-scheme: light dark` in `src/index.css:2`; expand with CSS custom properties as needed

<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:

- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
