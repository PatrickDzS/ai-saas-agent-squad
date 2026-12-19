---
name: billing-stripe
description: Integração segura com Stripe: Checkout, Customer Portal, webhooks com assinatura e idempotência.
---

# Billing & Stripe
- Valide `stripe-signature` com `raw body`.
- Persista `event.id` para idempotência antes de aplicar créditos/status.
- Libere acesso apenas via webhook, nunca pelo redirect do frontend.
- Trate `checkout.session.completed`, `customer.subscription.updated/deleted` e `invoice.paid/payment_failed`.
