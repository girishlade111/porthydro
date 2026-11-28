---
title: "Arquitetura multilingue alem da traducao de interface"
description: "Por que localizar um portfolio de engenharia exige tipografia por escrita, URLs estaveis, metadados geograficos e revisao cultural."
locale: "pt"
translationKey: "multilingual-beyond-translation"
slug: "multilingual-beyond-translation"
author: "girish-lade"
category: "internationalization"
tags:
  - "i18n"
  - "localization"
  - "astro"
  - "typography"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/multilingual-architecture.svg"
  alt: "Diagrama geometrico de sete idiomas conectados por chaves estruturadas e fontes dedicadas"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

## O problema de tratar idiomas como dicionarios isolados

Muitos projetos adicionam suporte multilingue apenas substituindo textos curtos de botoes em arquivos JSON e deixando datas, fontes, alinhamentos e slugs intactos. Quando um leitor em toquio, seul, sao paulo ou paris abre um site tecnico, esse atalho aparece imediatamente: fontes erradas para ideogramas, titulos quebrados no meio da palavra, links canonicos que apontam para o idioma errado ou widgets de traducao automatica que alteram termos de codigo.

Ao projetar este portfolio para sete idiomas (`en`, `ja`, `zh`, `ko`, `ru`, `pt`, `fr`), a internacionalizacao precisou funcionar como infraestrutura arquitetural e nao como camada visual tardia.

## Roteamento nativo sem perda de contexto

Cada pagina compartilha uma chave logica de rota e mapeia diretamente para o equivalente nos demais idiomas. Quando o leitor troca de idioma no cabecalho, o seletor navega para a versao correspondente da mesma pagina atual, em vez de redirecionar de volta para a pagina inicial.

```ts
export function getLocalizedPath(locale: LocaleCode, routePath: string): string {
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  if (locale === "en") {
    return clean ? `/${clean}/` : "/";
  }
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}
```

Esse padrao funciona junto ao recurso nativo de internacionalizacao do Astro com `prefixDefaultLocale: false`, mantendo URLs limpas em ingles na raiz e prefixos claros para os outros seis idiomas.

## Tipografia dedicada por sistema de escrita

Cada familia de escrita possui necessidades distintas de altura de linha, espacamento e selecao de fontes locais:

1. Escritas latinas e estendidas (`en`, `pt`, `fr`) usam **Manrope**, **Bodoni Moda** para titulos editoriais e **IBM Plex Mono** para especificacoes tecnicas.
2. Escrita cirilica (`ru`) carrega **Noto Sans** com subconjunto cirilico completo para evitar substituicoes mistas do sistema operacional.
3. Escritas CJK (`ja`, `zh`, `ko`) carregam **Noto Sans JP**, **Noto Sans SC** e **Noto Sans KR** em arquivos CSS separados por idioma, evitando que visitantes em portugues baixem megabytes de fontes asiaticas desnecessarias.

## Separacao entre interface, colecoes e feeds

No nivel de dados, cada idioma recebe pastas proprias em `projects`, `labs`, `blog` e `legal`, vinculadas por `translationKey` obrigatoria. Validadores automatizados conferem antes do build se todas as chaves da interface existem nos sete dicionarios e se cada artigo ou estudo de caso possui paridade completa entre idiomas.

```text
src/content/blog/{en,ja,zh,ko,ru,pt,fr}/<slug>.md
src/i18n/translations/{en,ja,zh,ko,ru,pt,fr}.ts
```

Quando uma pagina e publicada com traducao verificada, os metadados `hreflang`, os feeds RSS por idioma e o sitemap refletem apenas URLs reais e ativas, preservando previsibilidade para leitores e buscadores.
