<div align="center">

# 🤖 AI SaaS Agent Squad

**Um time completo de 10 especialistas em IA para planejar, desenhar, programar, auditar e lançar SaaS e sites profissionais — funcionando em qualquer modelo, inclusive no plano gratuito e em máquinas locais modestas.**

[![Licença: MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue.svg)](./LICENSE)
[![Agentes](https://img.shields.io/badge/Agentes-10_Especialistas-2ea44f.svg)](#-os-10-agentes)
[![Skills](https://img.shields.io/badge/Skills-10_M%C3%B3dulos-6f42c1.svg)](#-as-10-skills)
[![Modelos](https://img.shields.io/badge/Modelos-100%25_Agn%C3%B3stico-f59e0b.svg)](#-agente-10-economia-de-tokens-free-tier--local-leve)
[![Compatibilidade](https://img.shields.io/badge/OpenCode%20|%20Hermes%20|%20Claude%20|%20Cursor%20|%20Codex-Compat%C3%ADvel-0ea5e9.svg)](#-como-instalar-passo-a-passo)

[Entender em 30s](#-o-que-é-este-projeto) • [Os 10 Agentes](#-os-10-agentes) • [Economia de Tokens](#-agente-10-economia-de-tokens-free-tier--local-leve) • [Como Instalar](#-como-instalar-passo-a-passo) • [Primeiro Uso](#-primeiro-uso-em-3-passos)

</div>

---

## 💡 O que é este projeto?

Quando você pede para **uma única IA** fazer tudo ao mesmo tempo — pensar na ideia, desenhar a tela, criar o banco de dados, programar, cuidar da segurança e testar — ela costuma se perder, gerar código com visual genérico, esquecer regras de segurança e **gastar sua cota de tokens muito rápido**.

O **AI SaaS Agent Squad** resolve isso dividindo o trabalho em uma **equipe organizada de 10 arquivos de instrução**, no padrão aberto **`AGENTS.md` + `SKILL.md`**:

* **Agente (`agents/`):** é o *profissional* (ex.: Programador, Designer, Auditor de Segurança, Testador de QA). Cada um sabe exatamente o que pode e o que **não** pode fazer.
* **Skill (`skills/`):** é o *manual técnico* carregado só quando necessário (ex.: pagamentos com Stripe, banco Supabase, LGPD, construção de sites). Isso economiza memória e tokens.
* **Release Gate (Portão de Qualidade):** regra que **bloqueia** o lançamento se algo essencial faltar (botão quebrado, falha de segurança, vazamento de chave ou falta de adequação à LGPD).

> **Não fica preso a nenhuma empresa.** Os agentes usam níveis genéricos (`model_tier: fast | balanced | reasoning`), funcionando tanto em APIs pagas quanto em planos gratuitos ou modelos locais.

---

## 🔄 Como o time trabalha junto

```mermaid
flowchart LR
    A["💡 02. Brainstorm<br/>(PROJECT_BRIEF.md)"] --> B["🎨 05. Design<br/>(DESIGN.md)"]
    A --> C["🗄️ 06. Banco de Dados<br/>(Schema & RLS)"]
    B --> D["💻 04. Engenharia<br/>(Código + TDD)"]
    C --> D
    D --> E["🔍 Revisão em Paralelo<br/>07. Segurança • 08. LGPD<br/>09. QA • 03. Alinhamento"]
    E --> F{"🚦 01. Orquestrador<br/>(APPROVED / BLOCKED)"}
    T["⚡ 10. Token Optimizer<br/>(Free-Tier & Local Leve)"] -.-> A
    T -.-> D
    T -.-> E
```

1. **Planejar:** o `02-brainstorm-strategist` faz as perguntas certas e gera o `PROJECT_BRIEF.md`.
2. **Projetar:** o `05-design-specialist` define o visual (`DESIGN.md`) e o `06-database-architect` modela o banco.
3. **Construir:** o `04-software-engineer` programa em camadas limpas e com testes.
4. **Revisar:** segurança, LGPD, QA e alinhamento auditam o trabalho (sem alterar código à força).
5. **Aprovar:** o `01-orchestrator-reviewer` só libera o projeto quando **QA** e **Alinhamento** aprovam juntos e não há falha crítica (`P0`).
6. **Economizar:** o `10-token-optimizer` acompanha tudo para não estourar cota de API nem travar sua GPU/CPU.

---

## 👥 Os 10 Agentes

Cada agente segue o princípio do **menor privilégio**: revisores e auditores são *somente leitura* — apenas os agentes de Engenharia, Design e Banco escrevem código.

| # | Agente | Permissão | O que ele faz (em resumo) |
| :-: | :--- | :---: | :--- |
| **01** | **Orchestrator & Reviewer** | 👀 Leitura | Divide tarefas, chama especialistas e controla o gate final (**nunca coda**). |
| **02** | **Brainstorm & Strategist** | 👀 Leitura | Questiona premissas, ajuda a definir o escopo e gera o `PROJECT_BRIEF.md`. |
| **03** | **Project Alignment Guardian** | 👀 Leitura | Garante que cada tela e funcionalidade siga o objetivo real do projeto. |
| **04** | **Software Engineer (Coder)** | ✏️ Escrita | Escreve código limpo, modular (arquivos `< 300` linhas) e com TDD. |
| **05** | **Design & UI Specialist** | ✏️ Escrita | Cria `DESIGN.md`, layout, tipografia, acessibilidade e evita visual genérico de IA. |
| **06** | **Database Architect** | ✏️ Escrita | Modela PostgreSQL/Supabase, migrações, índices multi-tenant, RLS e vetores RAG. |
| **07** | **Cybersecurity Auditor** | 👀 Leitura | Checa OWASP Top 10, Auth/IDOR, segredos, CORS, webhooks e checklist de 44 pontos. |
| **08** | **LGPD & Privacy Officer** | 👀 Leitura | Verifica bases legais, consentimento, exclusão real de conta e logs sem dados pessoais. |
| **09** | **QA & UI Tester** | 👀 Leitura | Testa botões, links, formulários, estados de erro e layout no celular e desktop. |
| **10** | **Token Optimizer** | 👀 Leitura | Identifica o modelo ativo, reduz gasto de tokens e ativa modos Free-Tier e Local Leve. |

---

## 🧩 As 10 Skills

As skills ficam em `skills/<nome>/SKILL.md` e são carregadas **sob demanda** (*progressive disclosure*):

| Skill | Quando usar |
| :--- | :--- |
| **`website-builder`** | Sites, landing pages, `DESIGN.md`, SEO, acessibilidade e Core Web Vitals. |
| **`dev-workflow`** | Planejamento curto, git worktrees, TDD e revisão de código. |
| **`saas-architecture`** | Multi-tenancy, RLS, RAG, controle de planos (*entitlements*) e medição de uso. |
| **`auth-security`** | Login, sessões, JWT, cookies seguros, RBAC e proteção de segredos. |
| **`billing-stripe`** | Checkout Stripe, webhooks idempotentes e portal do cliente. |
| **`database-supabase`** | Migrações, índices e políticas RLS no Supabase/PostgreSQL. |
| **`lgpd-compliance`** | Adequação à LGPD para SaaS no Brasil. |
| **`qa-button-checklist`** | Checklist prático para testar botões, rotas, formulários e responsividade. |
| **`observability-evals`** | Logs estruturados sem PII, acompanhamento de custos de IA e *evals*. |
| **`token-optimizer`** | Etapa 0 do modelo ativo, **Modo Free-Tier** e **Modo Local Leve**. |

---

## ⚡ Agente 10: Economia de Tokens (Free-Tier & Local Leve)

Quem usa **plano gratuito** esbarra rápido em limites de requisição (`HTTP 429`). Quem roda **IA local** costuma sofrer com falta de VRAM e lentidão. O `10-token-optimizer` resolve os dois cenários:

| Passo / Modo | Como funciona na prática |
| :--- | :--- |
| **Etapa 0 (Diagnóstico)** | Antes de agir, identifica o modelo em uso e verifica como ele cobra entrada, saída, *reasoning*/pensamento, cache e limites do plano gratuito. |
| **Modo Free-Tier** | Executa agentes **em sequência** (em vez de disparar vários ao mesmo tempo), agrupa leituras, usa `grep` e diffs mínimos, respeita `Retry-After` e ajuda a alternar entre provedores gratuitos sem violar os termos de uso. |
| **Modo Local Leve** | Mantém **1 único modelo carregado** (`Q4_K_M`, 7B–14B) trocando o papel por prompt, fixa o contexto (`num_ctx`) entre `8k–16k`, ativa **Flash Attention** com KV cache quantizado (`q8_0` ou `q4_0`) e mantém o `AGENTS.md` enxuto (`< 200` linhas). |

---

## 🚀 Como instalar (passo a passo)

Primeiro, baixe o repositório para o seu computador:

```bash
git clone https://github.com/PatrickDzS/ai-saas-agent-squad.git
cd ai-saas-agent-squad
```

Depois, escolha a opção da ferramenta que você usa:

### Opção 1 — Padrão Universal (OpenCode, Cursor, Codex, Gemini CLI, Windsurf)

Copie as skills e o `AGENTS.md` para a pasta do seu projeto:

```bash
mkdir -p /caminho/do/seu/projeto/.agents/skills
cp -r skills/* /caminho/do/seu/projeto/.agents/skills/
cp AGENTS.md /caminho/do/seu/projeto/AGENTS.md
```

*No **OpenCode**, você também pode usar `.opencode/skills/<nome>/SKILL.md` (ele já lê `.agents/skills/` e `.claude/skills/`). Mantenha o nome da pasta igual ao campo `name:` no `SKILL.md`.*

### Opção 2 — Claude Code (script automático)

```bash
chmod +x scripts/*.sh
./scripts/install-local-agents.sh /caminho/do/seu/projeto
```

*(Opcional)* Para baixar também as skills oficiais de terceiros via `npx skills`:

```bash
./scripts/install-upstream-skills.sh
```

### Opção 3 — Hermes Agent (global)

```bash
mkdir -p ~/.hermes/skills/saas-squad
cp -r skills/* ~/.hermes/skills/saas-squad/
```

Depois, as skills aparecem em `skills_list()` e podem ser chamadas com `/nome-da-skill`. Se preferir escopo por projeto, aponte `skills.external_dirs` no `config.yaml` para `.agents/skills`.

### Opção 4 — Usar sem instalar nada

Mesmo no chat do navegador (sem CLI), basta anexar ou colar o conteúdo de `AGENTS.md` + o arquivo do agente desejado (ex.: `agents/02-brainstorm-strategist.md` ou `agents/10-token-optimizer.md`) e pedir para a IA seguir aquelas instruções.

---

## 🎯 Primeiro uso em 3 passos

1. **Comece pelo brainstorm:** peça para usar o `02-brainstorm-strategist` e descreva sua ideia em 2 ou 3 frases. Ele vai te entrevistar e gerar o `PROJECT_BRIEF.md`.
2. **Ative o modo econômico (se precisar):** peça para o `10-token-optimizer` rodar a **Etapa 0** e informar se você está no **Modo Free-Tier** ou **Modo Local Leve**.
3. **Avance por etapas até o gate:** siga a ordem **Design/Banco → Código → Revisões (`07`, `08`, `09`, `03`) → Aprovação (`01`)**.

---

## 📂 Estrutura do repositório

```text
ai-saas-agent-squad/
├── AGENTS.md                        # Fonte única de verdade para qualquer agente
├── CLAUDE.md                        # Ponteiro para o AGENTS.md (Claude Code)
├── PROJECT_BRIEF.md.template        # Modelo de briefing do produto
├── DESIGN.md.template               # Modelo de identidade visual
├── agents/                          # Os 10 agentes especializados (01 a 10)
├── skills/                          # As 10 skills modulares (SKILL.md)
├── workflows/                       # Playbooks de novo SaaS e release gate
├── templates/qa-playwright/         # Teste E2E de botões, rotas e responsividade
├── scripts/                         # Instalação local, upstream e validador Python
├── .github/workflows/validate.yml   # CI automático (estrutura + segredos)
└── .gitleaks.toml                   # Detecção de chaves expostas
```

### Validação local

Para conferir se todos os agentes, skills e arquivos obrigatórios estão íntegros:

```bash
python3 scripts/validate_squad.py
```

---

## 📚 Fontes e referências

Este kit reúne e adapta boas práticas de projetos abertos da comunidade:

* [`anthropics/skills`](https://github.com/anthropics/skills) — padrão `SKILL.md` e `frontend-design`
* [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) e [`vercel-labs/skills`](https://github.com/vercel-labs/skills) — guidelines web, performance Next.js/React e CLI `npx skills`
* [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — estilos, paletas, tipografia e anti-padrões
* [`obra/superpowers`](https://github.com/obra/superpowers) — brainstorming, worktrees, TDD e revisão de código
* [`VoltAgent/awesome-claude-code-subagents`](https://github.com/VoltAgent/awesome-claude-code-subagents) — padrão de subagentes e roteamento
* [`ageebgee-solutions/claude-agent-sdlc-toolkit`](https://github.com/ageebgee-solutions/claude-agent-sdlc-toolkit) — *hard release gates* e dupla aprovação
* [`andrefelipevsilva/skill-saas-seguro`](https://github.com/andrefelipevsilva/skill-saas-seguro) — checklist brasileiro de 44 pontos (SaaS e LGPD)
* [`briiirussell/cybersecurity-skills`](https://github.com/briiirussell/cybersecurity-skills) — OWASP Top 10, APIs e segurança de IA
* [`stripe/ai`](https://github.com/stripe/ai) e [`supabase/agent-skills`](https://github.com/supabase/agent-skills) — pagamentos e banco de dados

---

## 📄 Licença

Distribuído sob a **Licença MIT** — veja o arquivo [LICENSE](./LICENSE) para detalhes. Você pode usar, adaptar e compartilhar livremente.