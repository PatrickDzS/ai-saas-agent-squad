---
name: website-builder
description: Estrutura completa para criar sites e landing pages de alta conversão, performance (Core Web Vitals), SEO técnico, acessibilidade (WCAG) e identidade visual autoral (sem estética genérica de IA).
---

# Website Builder — Estrutura de Elite para Sites e Landing Pages

Inspirado em `anthropics/skills` (`frontend-design`), `vercel-labs/agent-skills` (`web-design-guidelines`), `nextlevelbuilder/ui-ux-pro-max-skill` e o contrato aberto `DESIGN.md`.

## 1. Processo em Duas Passagens
1. **Contrato Visual (`DESIGN.md`):** defina paleta (4–6 hex nomeados por papel), par tipográfico, escala fluida (`clamp()`), direção estética derivada do nicho e layout por seção antes de codar.
2. **Implementação + Crítica:** use conteúdo real (sem *lorem ipsum*) e valide contra os anti-padrões e o checklist abaixo.

## 2. Stack Recomendada
- **Marketing/SEO puro:** Astro (zero JS por padrão) + Tailwind CSS.
- **SaaS (landing + app):** Next.js App Router (RSC com cache/ISR) + Tailwind CSS + `shadcn/ui`, mantendo `/(marketing)/` isolado do bundle pesado de `/(app)/`.

## 3. Anatomia de Landing Page de Alta Conversão
1. Header minimalista (logo, 3–4 links, 1 CTA principal).
2. Hero acima da dobra (benefício em 1 frase, subtítulo claro, 1 CTA primário + 1 secundário, prova visual real).
3. Prova social (logos, métricas reais ou depoimentos específicos).
4. Como funciona (3 passos claros ou Bento grid funcional).
5. Benefícios principais (3–6 blocos orientados a resultado).
6. Preços transparentes (2–3 planos + toggle mensal/anual).
7. FAQ de objeções (segurança, cancelamento, suporte).
8. CTA final + Footer com links legais (Privacidade/LGPD, Termos).

## 4. Anti-Padrões (Evitar "AI Slop")
- Sem gradientes roxo/rosa/neon genéricos.
- Sem excesso de *eyebrows* `ALL-CAPS` acima de todo título.
- Sem emojis como ícones de UI (use SVGs Lucide/Heroicons).
- Sem blocos repetidos idênticos com sombra pesada e zero hierarquia.

## 5. Performance, SEO & Acessibilidade
- **LCP < 2.5s**, **CLS < 0.1**, **INP < 200ms**.
- Imagem do Hero com `priority` / `fetchpriority="high"`, dimensões explícitas e WebP/AVIF.
- Contraste WCAG AA (`>= 4.5:1`), foco visível, semântica HTML (`header/nav/main/footer`), `alt` descritivo e `prefers-reduced-motion`.
- SEO: `<title>` e `description` únicos, Open Graph, `canonical`, `sitemap.xml`, `robots.txt` e JSON-LD.
