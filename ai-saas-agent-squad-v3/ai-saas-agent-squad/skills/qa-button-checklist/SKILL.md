---
name: qa-button-checklist
description: Roteiro sistemático para testar todos os botões, links, formulários, posicionamentos e estados de uma aplicação web/SaaS.
---

# QA & Button Verification Checklist
- [ ] **Botões:** cada botão tem ação real, estado `loading`, proteção contra duplo clique e feedback de sucesso/erro.
- [ ] **Navegação:** todos os links do header, sidebar e footer funcionam sem `404`.
- [ ] **Formulários:** campos obrigatórios, formatos inválidos, foco automático no erro e mensagens claras em português.
- [ ] **Layout:** sem corte horizontal, sobreposição ou quebra em `375px`, `768px` e `1440px`.
- [ ] **Estados:** loading skeleton, empty state com CTA e erro de API amigável.
- [ ] **Segurança básica no QA:** acesso sem login redireciona corretamente; Tenant A não vê dados do Tenant B.
- [ ] **Console limpo:** zero erros de JS, warnings de hidratação ou requisições `500`.
