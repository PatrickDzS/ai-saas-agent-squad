# Playbook — Construindo um Novo SaaS com o Esquadrão

1. **Descoberta:** chame `02-brainstorm-strategist` → responda às perguntas → gere `PROJECT_BRIEF.md`.
2. **Design & Dados (paralelo):**
   - `05-design-specialist` gera `DESIGN.md` usando `skills/website-builder/SKILL.md`.
   - `06-database-architect` modela tabelas, índices e políticas RLS.
3. **Implementação:** `04-software-engineer` constrói em branches/worktrees com TDD.
4. **Revisão paralela (obrigatória antes do release):**
   - `07-cybersecurity-auditor` (OWASP + checklist 44 pontos)
   - `08-lgpd-privacy-officer` (conformidade LGPD)
   - `09-qa-ui-tester` (botões, links, formulários e responsividade)
   - `03-project-alignment` (fidelidade ao `PROJECT_BRIEF.md`)
5. **Gate Final:** `01-orchestrator-reviewer` consolida todos os pareceres e emite `APPROVED` ou `BLOCKED`.
