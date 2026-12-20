# AI SaaS Agent Squad

[License: MIT](https://www.google.com/search?q=LICENSE)

Kit completo de **multi-agentes e skills (`SKILL.md`)** para construir SaaS e sites profissionais com IA — organizado para ser facilmente pesquisado, versionado no GitHub e instalado em Claude Code, Codex, Cursor, Gemini CLI e Windsurf.

## O que vem neste repositório

* **10 agentes especializados** (`agents/`) com escopo claro, modelo sugerido e princípio de menor privilégio (revisores são *read-only*, apenas engenheiros/UI/DB escrevem código).

* **10 skills modulares** (`skills/`), incluindo a skill separada **`website-builder`** para sites/landing pages de elite e **`observability-evals`** para logs sem PII, custos de IA e *evals*, e **`token-optimizer`** (Agente 10) para economia de tokens e roteamento de modelos.

* **Playbooks de orquestração** (`workflows/`) e **hard release gates** que impedem subir código sem QA, segurança, LGPD e alinhamento com o projeto.

* **CI e segurança determinística:** `.github/workflows/validate.yml` (validação automática de frontmatter e *secret scan*), `.gitleaks.toml` (chaves Supabase, Stripe, OpenAI e Google/Gemini) e `scripts/validate_squad.py`.

* **Template de QA E2E:** `templates/qa-playwright/qa-buttons-and-routes.spec.ts` para checar botões, links, console limpo e responsividade (`375px` e `1440px`).

* **Templates prontos:** `PROJECT_BRIEF.md.template` e `DESIGN.md.template`.

* **Scripts de instalação** (`scripts/`) para instalar os agentes localmente ou puxar as skills originais do GitHub via `npx skills`.

## Fontes e referências pesquisadas no GitHub

* `anthropics/skills` — padrão `SKILL.md` e `frontend-design`

* `vercel-labs/agent-skills` e `vercel-labs/skills` — `web-design-guidelines`, performance Next.js/React e CLI `npx skills`

* `nextlevelbuilder/ui-ux-pro-max-skill` — inteligência de estilos, paletas, tipografia e anti-padrões

* `obra/superpowers` — brainstorming, planos curtos, worktrees, TDD e code review

* `VoltAgent/awesome-claude-code-subagents` — padrão de subagentes `.claude/agents/` e roteamento de ferramentas

* `ageebgee-solutions/claude-agent-sdlc-toolkit` — *hard release gates* (orquestrador não coda, aprovação dupla QA + Produto)

* `andrefelipevsilva/skill-saas-seguro` — checklist brasileiro de 44 pontos para segurança de SaaS e LGPD

* `briiirussell/cybersecurity-skills` — auditoria OWASP Top 10:2025, APIs, dependências e risco de IA

* `stripe/ai` e `supabase/agent-skills` — skills oficiais de pagamentos e banco de dados

## Como instalar no seu projeto

```
# 1. Instalar os 10 agentes e 10 skills na pasta .claude/ do seu projeto
chmod +x scripts/*.sh
./scripts/install-local-agents.sh /caminho/do/seu/projeto

# 2. (Opcional) Baixar também as skills oficiais upstream via npx skills
./scripts/install-upstream-skills.sh

```

## Validação local

```
python3 scripts/validate_squad.py

```

## Como publicar este repositório no seu GitHub

```
git init
git add .
git commit -m "feat: ai-saas-agent-squad with 10 agents, 10 skills, CI, gitleaks, MIT license and Playwright QA"
git branch -M main
git remote add origin https://github.com/PatrickDzS/ai-saas-agent-squad.git
git push -u origin main

```

## Como usar em outros agentes (OpenCode, Hermes, Codex, Cursor…)

O padrão **`AGENTS.md` + `skills/<nome>/SKILL.md`** é portável: basta copiar a pasta de skills para o diretório que cada ferramenta escaneia.

| Agente | Escopo do projeto | Escopo global | Como acionar |
| --- | --- | --- | --- |
| **OpenCode** | `.opencode/skills/<nome>/SKILL.md` *(também lê `.claude/skills/` e `.agents/skills/`)* | `~/.config/opencode/skills/` | Automático ou via `@nome-da-skill` |
| **Hermes Agent** | `skills.external_dirs` no `config.yaml` *(apontando para `.agents/skills`)* | `~/.hermes/skills/<categoria>/<nome>/SKILL.md` | Aparece em `skills_list()` e via `/nome-da-skill` |
| **Claude Code** | `.claude/skills/` e `.claude/agents/` | `~/.claude/skills/` e `~/.claude/agents/` | `CLAUDE.md` apontando para `AGENTS.md` |
| **Cursor / Codex / Gemini CLI / Windsurf** | `.agents/skills/` + `AGENTS.md` na raiz | `~/.agents/skills/` | Automático pela raiz do projeto |

```bash
# Padrão universal (OpenCode, Codex, Cursor, Gemini CLI e compatíveis)
mkdir -p .agents/skills
cp -r /caminho/ai-saas-agent-squad/skills/* .agents/skills/
cp /caminho/ai-saas-agent-squad/AGENTS.md ./AGENTS.md

# Hermes Agent (global, disponível em qualquer sessão)
mkdir -p ~/.hermes/skills/saas-squad
cp -r /caminho/ai-saas-agent-squad/skills/* ~/.hermes/skills/saas-squad/
```

No **OpenCode**, mantenha o nome da pasta idêntico ao campo `name:` (minúsculas e hífen) no `SKILL.md` e, se quiser controlar acesso por skill, use `allow` / `ask` / `deny` em `opencode.json`.

## Licença

Este projeto está licenciado sob a **Licença MIT** — veja o arquivo [LICENSE](https://www.google.com/search?q=LICENSE) para detalhes.