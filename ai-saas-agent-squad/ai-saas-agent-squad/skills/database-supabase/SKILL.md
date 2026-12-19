---
name: database-supabase
description: Boas práticas para PostgreSQL e Supabase: RLS, índices compostos, migrações versionadas e segurança de chaves.
---

# Database & Supabase
- RLS obrigatória em todas as tabelas em `public`.
- Índices multi-tenant começam por `tenant_id`.
- Migrações sempre versionadas em repositório.
- `anon/publishable` no cliente; `service_role` apenas no backend (`repo/`).
