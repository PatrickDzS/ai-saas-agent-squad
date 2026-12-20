---
name: observability-evals
description: Boas práticas de observabilidade, logs estruturados sem PII, rastreamento de custo/tokens por tenant e evals automatizados para SaaS com IA.
---

# Observability & AI Evals

- **Logs estruturados (JSON):** inclua `request_id`, `tenant_id`, rota, status HTTP e latência; **mascare** senhas, tokens, CPF, e-mails e prompts sensíveis antes de logar.
- **Métricas de IA por tenant:** registre modelo usado, tokens de entrada/saída, latência e custo estimado em toda chamada LLM (base para alertas e billing).
- **Alertas de orçamento:** dispare aviso em 80% da cota mensal do tenant e bloqueie/limite (`429`) em 100% para evitar *runaway bill*.
- **Evals de regressão:** mantenha um conjunto mínimo de casos reais (perguntas/entradas + critérios esperados) e rode antes de trocar modelo ou prompt principal.
- **Monitoramento de erros:** integre Sentry (ou equivalente) separando erros de backend, frontend e falhas de webhook.
