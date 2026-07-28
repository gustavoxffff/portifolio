# Portfólio — Gustavo Almeida Martins

## What This Is

Portfólio técnico pessoal construído com Lit e Vite, exibindo perfil profissional, stack técnica e projetos reais de Gustavo Almeida Martins — software engineer especializado em Python, FastAPI, automação e agentes de IA.

## Core Value

Apresentar o trabalho e as competências de Gustavo de forma clara e técnica para recrutadores e clientes.

## Requirements

### Validated

- ✓ Componentes Lit com Shadow DOM, propriedades reativas e estilos escopados — implemented
- ✓ Seção hero com nome e tagline — implemented (needs real data)
- ✓ Seção "sobre" com texto biográfico — implemented (placeholder data)
- ✓ Seção de projetos com grid e cards — implemented (placeholder data)
- ✓ Seção de stack técnica categorizada por camadas — implemented (placeholder data)
- ✓ Seção de contato com links — implemented (placeholder data)
- ✓ Barra visual separadora entre seções (layer-bar) — implemented
- ✓ Animações de fade-in via IntersectionObserver — implemented
- ✓ Tema escuro com cores personalizadas (CSS custom properties + Tailwind v4) — implemented
- ✓ SEO meta tags, Open Graph, Twitter Cards, Schema.org structured data — implemented
- ✓ Skip-link de acessibilidade — implemented
- ✓ Design responsivo com Tailwind — implemented

### Active

- [ ] Hero section: nome real (Gustavo Almeida Martins), título (Software Engineer | Python | FastAPI | PostgreSQL), tagline, localização (São Paulo, SP)
- [ ] About section: bio real com experiência — ParlorHarpia (automação + IA) e Moontain.tech (agentes autônomos, pipelines)
- [ ] Projetos: substituir placeholders por httpc (C), tcc-sga (FastAPI + React), rinhaback (Java/Spring)
- [ ] Stack técnica: alinhar com skills reais (bash, docker, FastAPI, Java, Spring, PostgreSQL, Redis, Linux, Git, Python, C)
- [ ] Contato: links reais para GitHub (gustavoxffff) e LinkedIn
- [ ] Structured data no index.html: dados reais no lugar de placeholders
- [ ] Ícone e metadados atualizados

### Out of Scope

- Blog ou seção de artigos — fora do escopo do portfólio
- Modo claro — apenas tema escuro
- Multilíngue — português apenas
- Roteamento SPA — página única sem navegação interna

## Context

Projeto existente construído com Lit 3 + Vite 8 + TypeScript 6 + Tailwind v4 + PostCSS. Estrutura de componentes Lit com Shadow DOM, decorators `@customElement` e `@property`. Dados atualmente em arquivos TypeScript (projects.ts, stack.ts) com conteúdo placeholder. Portfólio single-page com seções verticais.

## Constraints

- **Stack**: Lit 3, Vite 8, TypeScript 6, Tailwind v4, PostCSS — manter sem adicionar dependências
- **Static SPA**: sem servidor, sem API, sem roteamento — todo conteúdo embarcado no build
- **Shadow DOM**: estilos de componentes não vazam — estilos globais apenas em index.css
- **ES Modules**: `"type": "module"` no package.json

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Lit + Vite | Framework escolhido antes deste projeto; mantido | — Pending |
| Dados em TS estáticos | Portfólio sem backend; conteúdo embarcado no build | — Pending |
| Shadow DOM | Isolamento de estilos por componente | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-07-28 after initialization*
