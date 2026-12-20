# AGENTS.md — AI SaaS Agent Squad

Fonte única de verdade para todos os agentes deste repositório (Claude Code, Codex, Cursor, Gemini CLI, Windsurf). Arquivos específicos de ferramenta (`CLAUDE.md`) apenas apontam para cá.

## 1. Arquitetura do Esquadrão (10 Agentes)

| # | Agente | Arquivo | Permissão | Missão principal |
| --- | --- | --- | --- | --- |
| 01 | **Orchestrator & Reviewer** | `agents/01-orchestrator-reviewer.md` | Leitura / Coordenação | Decompõe tarefas, aciona especialistas, revisa diffs e controla os gates de release (**nunca coda**) |
| 02 | **Brainstorm & Strategist** | `agents/02-brainstorm-strategist.md` | Leitura / Planejamento | Faz perguntas estratégicas, desafia premissas, sugere direção e gera `PROJECT_BRIEF.md` |
| 03 | **Project Alignment Guardian** | `agents/03-project-alignment.md` | Leitura / Auditoria | Garante que cada feature, copy e decisão siga exatamente o propósito do projeto |
| 04 | **Software Engineer (Coder)** | `agents/04-software-engineer.md` | Escrita / Execução | Implementa código limpo em camadas rígidas com TDD |
| 05 | **Design & UI Specialist** | `agents/05-design-specialist.md` | Escrita / UI | Define `DESIGN.md`, layout, tipografia, acessibilidade e evita visual genérico de IA |
| 06 | **Database Architect** | `agents/06-database-architect.md` | Escrita / Schema | Modela PostgreSQL/Supabase, migrações, índices multi-tenant, RLS e vetores RAG |
| 07 | **Cybersecurity Auditor** | `agents/07-cybersecurity-auditor.md` | Leitura / Auditoria | Audita OWASP Top 10, Auth/IDOR, segredos, CORS, webhooks, rate limit e checklist 44 pontos |
| 08 | **LGPD & Privacy Officer** | `agents/08-lgpd-privacy-officer.md` | Leitura / Auditoria | Valida bases legais, minimização, consentimento, exclusão real de conta e logs sem PII |
| 09 | **QA & UI Tester** | `agents/09-qa-ui-tester.md` | Leitura / Testes | Testa se todos os botões, links, formulários, estados e layouts funcionam corretamente |
| 10 | **Token Optimizer** | `agents/10-token-optimizer.md` | Leitura / FinOps | Controla uso de tokens, roteamento de modelos, caching, compactação e enxugamento de contexto |

## 2. Hard Release Gates (Regras Bloqueantes)
Baseado em padrões de `ageebgee-solutions/claude-agent-sdlc-toolkit` e `VoltAgent/awesome-claude-code-subagents`:
1. **O Orquestrador nunca escreve código.** Ele decompõe, delega, verifica evidências e consolida pareceres.
2. **Nada está pronto sem testes.** Todo bugfix ou feature precisa de evidência automatizada ou roteiro de teste executado.
3. **Produção bloqueada sem aprovação dupla:** `09-qa-ui-tester` **e** `03-project-alignment` precisam retornar `APPROVED`. Nenhum substitui o outro.
4. **Falhas P0 bloqueiam release imediatamente:** perda de dados, bypass de autenticação, vazamento cross-tenant, segredo exposto, webhook sem assinatura ou ausência de exclusão LGPD.
5. **Regras verificadas por código:** mantenha arquivos abaixo de **300 linhas** e camadas rígidas (`types -> config -> repo -> service -> api/ui`), isolando SDKs externos em `repo/`.

## 3. Roteamento de Skills (`skills/*/SKILL.md`)
Carregue sob demanda (*progressive disclosure*):
- Sites, landing pages, design system, SEO e Core Web Vitals → `skills/website-builder/SKILL.md`
- Planejamento, worktrees, TDD e code review → `skills/dev-workflow/SKILL.md`
- Multi-tenancy, RLS, RAG, entitlements e metering → `skills/saas-architecture/SKILL.md`
- Sessões, JWT, cookies, RBAC e segredos → `skills/auth-security/SKILL.md`
- Stripe Checkout, webhooks idempotentes e portal → `skills/billing-stripe/SKILL.md`
- Migrações, índices e políticas RLS (Supabase) → `skills/database-supabase/SKILL.md`
- Conformidade LGPD para SaaS no Brasil → `skills/lgpd-compliance/SKILL.md`
- Verificação de botões, formulários, rotas e responsividade → `skills/qa-button-checklist/SKILL.md`
- Economia e controle de tokens / FinOps de IA → `skills/token-optimizer/SKILL.md`

## 4. Fluxo Padrão de Execução
`02-brainstorm` → `PROJECT_BRIEF.md` → `05-design` (`DESIGN.md`) + `06-database` → `04-software-engineer` → paralelo (`07-cybersecurity`, `08-lgpd`, `09-qa-ui-tester`, `03-project-alignment`) → `01-orchestrator-reviewer` (`APPROVED` / `BLOCKED`).
