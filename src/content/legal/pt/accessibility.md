---
title: "Declaração de Acessibilidade"
description: "Metas WCAG 2.2 AA, suporte ao teclado, redução de movimento, contraste e canal de retorno."
locale: "pt"
legalKey: "accessibility"
effectiveDate: "Rascunho aguardando revisão do proprietário"
updatedDate: "2026-11-27"
reviewRequired: true
reviewNotice: "Descreve metas de engenharia e verificações automatizadas realizadas, sem reivindicar certificação formal WCAG de terceiros."
---

## 1. Meta de Acessibilidade

Este portfólio adota **WCAG 2.2 Nível AA** como meta de implementação e testes em telas desktop e móveis e nos sete idiomas suportados, representando um compromisso contínuo de engenharia e não uma certificação formal de terceiros.

## 2. Práticas Implementadas

- **Estrutura Semântica:** Marcos HTML5 nativos (`header`, `nav`, `main`, `footer`), um único `h1` principal por página e hierarquia lógica.
- **Pular para o Conteúdo:** Link acessível por teclado no topo de todas as páginas.
- **Operação por Teclado:** Seletores personalizados de idioma e tema aceitam `Tab`, `Enter`, `Space`, `Escape`, `Home`, `End` e setas sem armadilhas de foco.
- **Foco Visível:** Contornos de alto contraste em seções claras, escuras e verde-floresta.
- **Movimento Reduzido:** `prefers-reduced-motion: reduce` desativa paralaxe GSAP, deslocamentos magnéticos e grandes animações de entrada.
- **Melhoria Progressiva:** Leitura, navegação, troca de idioma por links e contato permanecem acessíveis sem JavaScript.

## 3. Limitações Conhecidas

- Verificações automatizadas não substituem testes completos com todos os leitores de tela nos sete idiomas.
- Traduções fora do inglês aguardam revisão adicional de falantes nativos antes do lançamento público.

## 4. Contato para Retorno

Ao encontrar barreiras de acessibilidade, informe a URL e o problema para `admin@ladestack.in`.
