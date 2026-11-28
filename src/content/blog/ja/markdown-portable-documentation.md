---
title: "可搬性の高い技術文書基盤としてのMarkdown"
description: "MD2PDF開発から得た、プレーンテキストMarkdownが長く使われ続ける理由、PDF変換の難所、そして可搬性が書き手を守る仕組み。"
locale: "ja"
translationKey: "markdown-portable-documentation"
slug: "markdown-portable-documentation"
author: "girish-lade"
category: "documentation"
tags:
  - "markdown"
  - "documentation"
  - "pdf"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/markdown-documentation.svg"
  alt: "Markdownソースからページ分割されたPDFへの変換を示す2列構成図"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

ソフトウェアツールは入れ替わり、クラウドノートサービスの料金体系も変わります。独自のバイナリ文書形式は知らぬ間に特定のエディタへ書き手を縛りつけます。一方でプレーンテキストのMarkdownは、どんなエディタでも読め、Gitで綺麗に差分管理でき、Webサイトにも印刷品質のPDFにも変換できるため長く生き残ります。

**MD2PDF**（当初リポジトリ名 `ReadmePDF` で開発）に取り組むなかで、技術Markdownを本当に読みやすいPDFに仕上げるには記号を剥がす以上の工夫が要ることを実感しました。

## エンジニアリング文書でMarkdownが強い理由

技術文書をコードと同じ `.md` ファイルで管理すると次の利点があります。

- **自然なバージョン管理:** ソースコードと同じGitの行単位差分でドキュメント変更をレビューできます。
- **ロックインのなさ:** 特定の公開基盤が終了しても、メモとガイドはそのまま手元に残ります。
- **構造的な意味づけ:** 見出し、コードブロック、表、引用がそのままセマンティックHTMLと明快な組版階層へ対応します。

## MarkdownからPDFへの変換に潜む複雑さ

生のGitHubページをブラウザの標準「PDFに印刷」へ通すだけでは整った配布物は作れません。実用的な文書出版では次の段階を順に整える必要があります。

1. **GFM解析とサニタイズ:** 表、タスクリスト、取り消し線を含むGitHub-Flavored Markdownを扱う際、外部リポジトリのMarkdownを取り込む場合は `DOMPurify` 等でのサニタイズが不可欠です。
2. **コードブロックと数式:** 技術資料ではページ余白で途切れないコード折り返しと、`KaTeX` による数式組版が求められます。
3. **ページ割りと章構成:** 複数ファイルのドキュメントブックでは章順の並べ替え、表紙生成、リンク付き目次、見出し直後の不自然な改ページ防止が必要です。
4. **明示的なネットワーク境界:** 手元の `.md` 変換はブラウザ内で完結できても、GitHubリポジトリから章を取得する機能は外部API通信を伴う点を明示すべきです。

## 可搬性はそれ自体が設計機能

Astroの技術ブログであっても、記事1本ごとに検証済みYAMLフロントマターを持つ独立 `.md` ファイルとして保存すれば、文章の所有権は常に書き手の手元に残ります。Web向けの静的HTML生成でも、MD2PDFによるオフラインPDF化でも、プレーンテキストMarkdownは技術知識を長く共有可能な形で守ってくれます。
