# Feature Landscape: Developer Portfolio

**Domain:** Personal portfolio site for software engineer
**Researched:** 2026-07-28
**Confidence:** HIGH (multiple 2025-2026 sources agree on pattern — ShowProof checklist, Gola Templates, Scrimba, DevPlaybook, TurnKey Staffing, Colorlib)

## Context Constraints

This portfolio is a **static SPA** (Lit + Vite): no server, no API, no runtime backend. Features requiring server-side processing (live GitHub sync, contact forms with spam filtering) are **not feasible in current architecture** — they'd need a proxy service or external integration.

---

## Table Stakes

Features visitors expect. Missing any = portfolio feels incomplete or amateur.

| # | Feature | Current State | Complexity | Notes |
|---|---------|---------------|------------|-------|
| 1 | **Clear positioning statement** (hero headline) | ✅ Implemented — `hero-section.ts:65-68`. Tagline exists but is generic ("De registradores a agentes — construo nas três camadas do software"). Missing: role, years, domain, stack in one concrete sentence. | Low | ShowProof: "must-have #1". Should be under 120 chars, specific, not generic. |
| 2 | **Name + title visible above fold** | ✅ Implemented — `hero-section.ts:65`. Shows "Developer" as h1, not real name. | Low | Fix: use real name (Gustavo Almeida Martins), title (Software Engineer). |
| 3 | **About section** (who you are) | ✅ Implemented — `about-section.ts:36-39`. Short paragraph, placeholder-level. | Low | Needs real bio with specific experience (ParlorHarpia, Moontain.tech). |
| 4 | **Project showcase** (3-6 projects) | ✅ Implemented — `projects-section.ts`. Grid of 3 project cards. | Low | Good count (3 is minimum sweet spot). Need real projects (httpc, tcc-sga, rinhaback). |
| 5 | **Project metadata** (name, description, stack) | ✅ Implemented — `data/projects.ts`. name, description, stack array, link. | Low | Consider adding: role, timeline, problem-solved, live-demo URL. |
| 6 | **Tech stack / skills** (grouped, no bars) | ✅ Implemented — `stack-section.ts` with `data/stack.ts`. Grouped by layer (baixo nível, web, IA agêntica). | Low | Current groupings are thematic. Need alignment with real skills. No percentage bars (correct). |
| 7 | **Contact method** (findable, private) | ⚠️ Partial — `contact-section.ts:54`. Uses `mailto:` link (anti-pattern: exposes email to scrapers). | Low | Best fix for static site: use a contact form service (Formspree, Web3Forms) that posts via HTTP. Otherwise keep mailto but document the trade-off. |
| 8 | **Social links** (GitHub, LinkedIn) | ✅ Implemented — `contact-section.ts:55-62`. GitHub + LinkedIn links. | Low | Need real URLs (gustavoxffff, actual LinkedIn). |
| 9 | **Mobile responsive** | ✅ Implemented — Tailwind responsive + viewport meta. | — | Already validates. |
| 10 | **Fast loading** (Lighthouse Performance 80+) | ✅ Presumed — minimal JS, no heavy deps. | — | Audit recommended for confidence. |
| 11 | **SEO basics** (title, meta description, OG tags) | ✅ Implemented — structured data in index.html, OG/Twitter cards. | — | Needs real data in placeholders. |
| 12 | **Accessibility basics** (skip-link, focus styles) | ✅ Implemented — skip-link, `focus-visible` outlines. | — | Good foundation. |

**Table stakes status:** 9/12 green. Critical gaps: positioning statement (too generic), mailto exposure, project data is placeholder.

---

## Differentiators

Features that elevate a portfolio from "functional" to "memorable." Not expected, but make a strong impression.

| # | Feature | Current State | Complexity | Notes |
|---|---------|---------------|------------|-------|
| D1 | **Deep project case studies** (problem → approach → outcome, with metrics) | ❌ Missing — current project cards have one-line descriptions. | Medium | Highest-impact differentiator for static site. One deep case study beats ten shallow cards. Add a "details" expand or a dedicated write-up per project. |
| D2 | **Project cards with live demo + GitHub link** | ⚠️ Partial — `data/projects.ts` has `link` field but it's `"#"` placeholder. | Low | Replace with real URLs. Demos must be always-on (Vercel/Netlify) — a broken demo link is worse than no link. |
| D3 | **"Now" / currently section** (what you're working on this month) | ❌ Missing | Low | Easy win. Short dated snippet ("Currently (July 2026): Building X; reading Y; open to Z"). Signals active engagement. |
| D4 | **Experience timeline** (selective, impact-focused) | ⚠️ Partial — `about-section.ts` has brief mention but no structured experience section. | Low | 2-4 roles with impact-focused bullets. Not full CV. |
| D5 | **Terminal/CLI aesthetic** (developer vibe) | ⚠️ Partial — `hero-section.ts:69-71` has `$ whoami` + response. | Low | The current terminal touch is light. Could expand: typing animation, command-style navigation. **Risk:** ShowProof warns over-designed portfolios lose engineering credibility — use restraint. |
| D6 | **Bento grid layout** (modular content blocks) | ❌ Missing — current layout is linear vertical sections. | Medium | Populated by Apple + design-forward portfolios. Flexible for showing disparate data. Medium effort to refactor. |
| D7 | **Dark mode with personality** (not just black) | ✅ Implemented — purple/gold/bone color system, dark-only. | — | Current color system (purple, gold, bone, dark bg) is a differentiator. Keep. |
| D8 | **Fade-in scroll animations** | ✅ Implemented — IntersectionObserver + fade transitions. | — | Subtle, non-blocking. Correct execution per ShowProof guidelines. |
| D9 | **Resume/CV download** (ATS-friendly PDF) | ❌ Missing | Low | Simple: link to a PDF in `/public`. Worth adding for recruiters. |
| D10 | **"Uses" page** (tools, editor, hardware) | ❌ Missing | Low | Easy content win. Developers love reading what other devs use. SEO-friendly (`/uses` genre). |
| D11 | **Testimonials / social proof** (quotes from managers/clients) | ❌ Missing | Low | 2-3 quotes. High trust signal. Can be static text in a section. |
| D12 | **Open source contributions** (specific PRs, not just GH link) | ❌ Missing | Low | List 3-5 merged PRs with descriptions. Shows ability to navigate others' codebases. |

**Differentiator count:** 0 fully implemented, 3 partial, 9 missing. Top priority: deep case studies (D1), resume download (D9), "Now" section (D3).

---

## Anti-Features

Features to explicitly NOT build. These hurt credibility more than they help.

| # | Anti-Feature | Why Avoid | Alternative |
|---|--------------|-----------|-------------|
| A1 | **Skill bars with percentages** ("Python 87%") | Made-up metrics. No senior dev or hiring manager finds them useful. Consensus across all 2025-2026 sources. | Grouped skill lists by domain with context ("Production: 3 years"). Already doing this correctly. |
| A2 | **Full CV dumped into page layout** | Portfolio ≠ CV. Too verbose, kills scannability. | Link to downloadable PDF (ATS-friendly) instead. |
| A3 | **Tutorial projects** (weather app, todo app, calculator) | Signal "junior who followed tutorials" not "engineer who ships." Recruiters spot them instantly. | Only real projects (httpc, tcc-sga, rinhaback). Exclude learning projects. |
| A4 | **"Coming soon" placeholders** | Signals portfolio was abandoned mid-build. | Either ship the section or hide it entirely. |
| A5 | **Auto-play animations / scroll-jacking** | ShowProof: "impresses designers, loses engineering jobs." Creates motion sickness on mobile. | Subtle entrance animations only (current fade-in is correct). No scroll hijacking. |
| A6 | **Stock photos of people coding** | Generic template look. Instant credibility loss. | No photos needed. Text + layout is fine for a technical portfolio. |
| A7 | **Generic hobby section** ("I love hiking and reading") | Filler. Doesn't differentiate unless hobby is engineering-relevant (homelab, CTF, open-source). | If relevant, mention in About section. Otherwise skip. |
| A8 | **Multiple color themes / light mode toggle** | Scope creep. Current project has dark-only — keep it. | One consistent dark theme (existing purple/gold/bone system is good). |
| A9 | **Blog / articles section** | Explicitly out of scope per PROJECT.md. Adds content maintenance burden. | Already correctly excluded. |
| A10 | **Visitor analytics** | No backend. Would need third-party JS (GA, Plausible). Violates "no added deps" constraint. | Defer unless explicitly requested. Can use privacy-friendly option (Plausible) via script tag. |

---

## Feature Dependencies

```
D3 ("Now" section)      →  requires manual monthly updates (no tech dependency)
D1 (case studies)       →  requires real project data + write-ups from user
D9 (resume PDF)         →  requires user to generate PDF
D2 (live demo links)    →  requires projects deployed on always-on infra (Vercel/Netlify)
D10 (Uses page)         →  requires user to install section template (Lit component)

A3 (tutorial projects)  →  avoid by only including real projects (httpc, tcc-sga, rinhaback)
A1 (skill bars)         →  already avoided; keep group layout
```

**No hard technical dependencies between table stakes features** — all are independent content swaps within existing components. Differentiators D1-D12 are additive, not blocking each other.

---

## MVP Recommendation (Phase Ordering)

**Phase 1 — Replace placeholder data (table stakes)**
1. Hero: real name + concrete positioning statement (`hero-section.ts`)
2. About: real bio with specific experience (`about-section.ts`)
3. Projects: real projects with working links (`data/projects.ts`)
4. Stack: real skills aligned with actual expertise (`data/stack.ts`)
5. Contact: real GitHub/LinkedIn URLs + replace mailto with form service (`contact-section.ts`)

*Why first:* These are the 4 must-haves from ShowProof checklist. Site is non-functional without real data.

**Phase 2 — Quick differentiators**
1. "Now" section component (low effort, high freshness signal)
2. Resume download link (link to PDF, trivial)
3. Testimonials section (2-3 static quotes)

*Why second:* Highest impact-to-effort ratio. No architectural changes needed.

**Phase 3 — Deep case studies**
1. Pick 1-2 projects for detailed case study format (problem → approach → outcome → metrics)
2. Consider expandable "read more" within project card or separate section

*Why third:* Requires user-generated content (writing). Highest signal value but also highest effort.

**Phase 4 — Polish differentiators**
1. "Uses" page component
2. Bento grid layout exploration (if desired)
3. OSS contributions section

*Why fourth:* Nice-to-haves. Only after all table stakes and high-value differentiators are shipped.

---

## Sources

- **ShowProof, "What to Include in a Developer Portfolio: 2026 Checklist"** (April 2026) — https://showproof.io/guides/what-to-include-in-developer-portfolio/ [HIGH confidence — authoritative checklist structure]
- **ShowProof, "10 Developer Portfolio Mistakes That Cost You Interviews"** (April 2026) — https://showproof.io/guides/developer-portfolio-mistakes/ [HIGH confidence — mistake analysis matches multiple sources]
- **Scrimba, "Common Web Developer Portfolio Mistakes"** (Oct 2022) — https://scrimba.com/articles/web-developer-portfolio-mistakes/ [MEDIUM — older but still cited in 2025 guides]
- **C# Corner, "How to Create a Strong Developer Portfolio in 2025"** (Dec 2025) — https://www.c-sharpcorner.com/article/how-to-create-a-strong-developer-portfolio-in-2025 [MEDIUM — single source but aligns with consensus]
- **DevPlaybook, "Best Developer Portfolio Examples (2026)"** (Mar 2026) — https://devplaybook.cc/blog/best-developer-portfolio-examples-2025/ [MEDIUM — general examples, no original research]
- **GetCraftly, "Developer Portfolio Guide 2026"** (Apr 2026) — https://getcraftly.dev/blog/developer-portfolio-guide-2026 [LOW — marketing content, aligns with consensus]
- **TurnKey Staffing, "Best 15 Web Developer Portfolios"** (May 2026) — https://turnkeystaffing.com/tech-trends/web-developer-portfolios/ [LOW — staffing company blog]
- **Colorlib, "21 Best Developer Portfolio Websites"** (Mar 2026) — https://colorlib.com/wp/developer-portfolios/ [MEDIUM — broad survey, useful for pattern identification]
- **Project constraints:** `.planning/PROJECT.md` — static SPA, no server, no API [HIGH — authoritative project doc]
- **Current implementation:** `src/components/*.ts`, `src/data/*.ts` [HIGH — direct code analysis]
