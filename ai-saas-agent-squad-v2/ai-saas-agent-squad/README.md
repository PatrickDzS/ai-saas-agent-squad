# AI SaaS Agent Squad

Kit completo de **multi-agentes e skills (`SKILL.md`)** para construir SaaS e sites profissionais com IA — organizado para ser facilmente pesquisado, versionado no GitHub e instalado em Claude Code, Codex, Cursor, Gemini CLI e Windsurf.

## O que vem neste repositório

- **9 agentes especializados** (`agents/`) com escopo claro, modelo sugerido e princípio de menor privilégio (revisores são *read-only*, apenas engenheiros/UI/DB escrevem código).
- **8 skills modulares** (`skills/`), incluindo a skill separada **`website-builder`** para sites e landing pages de elite.
- **Playbooks de orquestração** (`workflows/`) e **hard release gates** que impedem subir código sem QA, segurança, LGPD e alinhamento com o projeto.
- **Templates prontos:** `PROJECT_BRIEF.md.template` e `DESIGN.md.template`.
- **Scripts de instalação** (`scripts/`) para instalar os agentes localmente ou puxar as skills originais do GitHub via `npx skills`.

## Fontes e referências pesquisadas no GitHub
- `anthropics/skills` — padrão `SKILL.md` e `frontend-design`
- `vercel-labs/agent-skills` e `vercel-labs/skills` — `web-design-guidelines`, performance Next.js/React e CLI `npx skills`
- `nextlevelbuilder/ui-ux-pro-max-skill` — inteligência de estilos, paletas, tipografia e anti-padrões
- `obra/superpowers` — brainstorming, planos curtos, worktrees, TDD e code review
- `VoltAgent/awesome-claude-code-subagents` — padrão de subagentes `.claude/agents/` e roteamento de ferramentas
- `ageebgee-solutions/claude-agent-sdlc-toolkit` — *hard release gates* (orquestrador não coda, aprovação dupla QA + Produto)
- `andrefelipevsilva/skill-saas-seguro` — checklist brasileiro de 44 pontos para segurança de SaaS e LGPD
- `briiirussell/cybersecurity-skills` — auditoria OWASP Top 10:2025, APIs, dependências e risco de IA
- `stripe/ai` e `supabase/agent-skills` — skills oficiais de pagamentos e banco de dados

## Como instalar no seu projeto

```bash
# 1. Instalar os 9 agentes e 8 skills na pasta .claude/ do seu projeto
chmod +x scripts/*.sh
./scripts/install-local-agents.sh /caminho/do/seu/projeto

# 2. (Opcional) Baixar também as skills oficiais upstream via npx skills
./scripts/install-upstream-skills.sh
```

## Como publicar este repositório no seu GitHub

```bash
git init
git add .
git commit -m "feat: initial ai-saas-agent-squad with 9 agents and 8 skills"
gh repo create ai-saas-agent-squad --public --source=. --remote=origin --push
```
*(Ou crie o repositório vazio no GitHub e rode `git remote add origin <URL>` + `git push -u origin main`.)*
