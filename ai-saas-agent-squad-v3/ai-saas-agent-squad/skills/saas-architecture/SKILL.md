---
name: saas-architecture
description: Arquitetura multi-tenant para SaaS com IA: isolamento RLS, RAG/vetores por tenant, entitlements, metering idempotente e rate limiting.
---

# SaaS Architecture
- `tenant_id` sempre extraído da sessão no servidor.
- PostgreSQL RLS ativa em todas as tabelas multi-tenant.
- Vetores RAG isolados por coleção/namespace ou filtro imposto no SDK.
- Cache (Redis) prefixado com `tenant:{id}:...`.
- 3 camadas de billing: assinatura (Stripe) + entitlements (banco) + usage metering (`event_id` único).
- Rate limit e orçamento de tokens por tenant (`429` + `Retry-After`).
