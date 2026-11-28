---
title: "Política de Cookies"
description: "Explicação fiel sobre armazenamento local utilizado neste site estático e motivo da ausência de banner de consentimento."
locale: "pt"
legalKey: "cookies"
effectiveDate: "Rascunho aguardando revisão do proprietário"
updatedDate: "2026-11-27"
reviewRequired: true
reviewNotice: "Reflete a implementação estática atual sem cookies opcionais de rastreamento."
---

## 1. Cookies vs. Armazenamento do Navegador

Sites podem guardar estado em cookies HTTP (enviados em requisições de rede) ou em web storage (`localStorage` e `sessionStorage`, mantidos apenas no dispositivo).

## 2. O que Este Site Realmente Utiliza

- **Cookies HTTP Definidos pelo Site:** Nenhum. Não há cookies publicitários, de analytics ou rastreamento de sessão.
- **Armazenamento Local Essencial:** O site grava apenas a chave `gl-theme-preference` em `localStorage` ao escolher Claro, Escuro ou Sistema, preservando a preferência visual entre páginas.
- **Seleção de Idioma:** Gerenciada diretamente pelas rotas de URL (`/`, `/pt/` etc.) sem gravar cookies.

## 3. Por que Não Há Banner de Consentimento

Como não existem cookies opcionais de rastreamento, exibir um banner fictício de consentimento seria enganoso. Caso ferramentas opcionais exijam consentimento no futuro, controles adequados serão implementados antes da ativação.

## 4. Como Gerenciar o Armazenamento Local

Você pode inspecionar ou limpar entradas de `localStorage` nas configurações do navegador ou ferramentas de desenvolvedor a qualquer momento.
