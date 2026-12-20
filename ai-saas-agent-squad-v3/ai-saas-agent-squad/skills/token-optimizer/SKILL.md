---
name: token-optimizer
description: Playbook agnóstico de modelo para entender tokens (input, output, reasoning, cache), fazer planos gratuitos renderem sem estourar RPM/TPM/RPD e rodar agentes locais leves em GPU/CPU/VRAM (KV cache q8_0/q4_0, num_ctx, Q4_K_M).
---

# Token Optimizer — Free-Tier, Local Leve & FinOps Universal

## 1. Etapa 0: perfil do modelo ativo
Antes de otimizar, verifique na doc oficial: janela de contexto, custo **input vs. output**, **thinking tokens** cobrados como saída, regra de **prompt caching** e limites **RPM / TPM / RPD / TPD**.

## 2. Modo Free-Tier (evitar HTTP 429)
- Rode agentes **em sequência**, nunca em paralelo.
- Agrupe múltiplas perguntas/edições em **1 chamada** em vez de vários turnos curtos.
- Envie apenas trechos exatos (`grep`), nunca arquivos inteiros nem logs longos.
- Use fallback limpo entre pools gratuitos (respeitando `Retry-After` e os Termos de Uso de cada provedor).
- Abra **nova sessão** ao mudar de tarefa levando só um resumo de 5–10 linhas.

## 3. Modo Local Leve (GPU / VRAM / CPU)
- Trave **`num_ctx` em `8k–16k`** (evite 128k padrão).
- Quantize o **KV cache** de forma simétrica (`q8_0` ≈ 2x menor; `q4_0` ≈ 3.6x menor) com **Flash Attention** ativa.
- Mantenha **1 modelo leve `Q4_K_M` (7B–14B)** carregado e troque apenas o papel ativo — evita *swap* caro entre modelos.
- Mantenha `AGENTS.md` (< 200 linhas) fixo no início para reaproveitar o KV cache local.

## 4. Roteamento Agnóstico (`model_tier`)
| Nível | Uso | Agentes |
| --- | --- | --- |
| **`fast`** | Busca, triagem, logs, formatação | `10-token-optimizer`, exploração |
| **`balanced`** | Código, UI, banco, LGPD, QA e alinhamento | `03` a `06`, `08`, `09` |
| **`reasoning`** | Arquitetura, segurança crítica e gate final | `01`, `02`, `07` |
