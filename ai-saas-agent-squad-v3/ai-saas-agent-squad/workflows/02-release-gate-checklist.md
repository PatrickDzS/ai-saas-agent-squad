# Release Gate Checklist (Critérios Bloqueantes)

Qualquer item **P0** abaixo reprova o release automaticamente:

- [ ] **P0 Segurança:** nenhuma chave/segredo exposto; RLS ativa; sem IDOR; webhook Stripe validado.
- [ ] **P0 LGPD:** política de privacidade presente; logs sem PII sensível; exclusão de conta funcional.
- [ ] **P0 QA:** zero botões mortos, zero erros `500`, fluxos críticos e mobile `375px` validados (`APPROVED`).
- [ ] **P0 Produto:** `03-project-alignment` confirmou aderência ao `PROJECT_BRIEF.md` (`APPROVED`).
- [ ] **P1 Build:** lint, typecheck, testes e build de produção passando sem erros.
