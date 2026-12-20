# Contribuindo para o AI SaaS Agent Squad

## Como adicionar um novo agente
1. Crie `agents/XX-nome-do-agente.md` (em `kebab-case`).
2. Inclua o frontmatter YAML obrigatório:
   - `name`: identificador único
   - `description`: quando o agente deve ser acionado
   - `tools`: princípio de menor privilégio (*read-only* para auditores/revisores)
   - `model_tier`: `fast`, `balanced` ou `reasoning` (agnóstico de provedor)
3. Referencie o novo agente em `AGENTS.md`.

## Como adicionar uma nova skill
1. Crie `skills/<nome>/SKILL.md`.
2. Inclua frontmatter YAML com `name` e `description`.
3. Mantenha o texto enxuto, objetivo e com checklist acionável.

## Validação local antes de abrir PR
```bash
python3 scripts/validate_squad.py
```
