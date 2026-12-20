---
name: auth-security
description: Boas práticas de autenticação, sessões vs JWT, cookies seguros, RBAC, validação e higiene de segredos.
---

# Auth & Security
- Sessões server-side em cookies `HttpOnly`, `Secure`, `SameSite=Lax` para SaaS web.
- Nunca guarde JWT/tokens sensíveis em `localStorage`.
- Valide RBAC + ownership do tenant em todo endpoint privado.
- Valide entradas com Zod/Pydantic e nunca exponha `service_role` no cliente.
