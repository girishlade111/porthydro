---
title: "以 Markdown 作为可迁移技术文档的基石"
description: "从 MD2PDF 实践中看到的经验：为什么纯文本 Markdown 经久不衰、Markdown 转 PDF 的难点以及可迁移性如何保护作者。"
locale: "zh"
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
  alt: "展示纯文本 Markdown 源码编排为分页 PDF 文档的双栏示意图"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

软件工具不断更替，云端笔记平台也会调整定价，专有文档格式往往在不知不觉中把作者锁进特定编辑器。纯文本 Markdown 之所以能够跨越数十年保持生命力，正因为它在任何文本编辑器中都直接可读、在 Git 中差异清晰，并且能顺利转换为网页、静态博客与可打印的 PDF。

开发 **MD2PDF**（早期仓库名为 `ReadmePDF`）的过程中，我体会到把技术 Markdown 转为真正好读的 PDF，远不止去掉语法标记那么简单。

## 为什么 Markdown 在工程文档中难以替代

当技术文档以 `.md` 文件形式与代码并肩存放在仓库中时：

- **天然适配版本控制：** 逐行 Git diff 让文档审阅与代码评审同样严谨。
- **零平台锁定：** 即使某个发布工具停止服务，你的笔记和指南依然完整可用。
- **清晰的语义结构：** 标题、围栏代码块、表格与引用能够直接映射为语义化 HTML 与良好的排版层级。

## Markdown 转 PDF 背后常被低估的复杂度

在普通代码仓库网页上直接点击浏览器“打印为 PDF”，很少能产出合格的交付文档。扎实的技术出版需要依次解决四件事：

1. **GFM 解析与安全过滤：** GitHub 风格 Markdown 包含表格、任务列表与删除线；解析来自外部仓库的内容时，必须引入 `DOMPurify` 等净化手段防范脚本注入。
2. **代码块与数学公式：** 工程文档需要可自动折行、不跨页撕裂的语法高亮代码块，以及依赖 `KaTeX` 的数学公式排版。
3. **分页与多章节成书：** 多文件文档书涉及章节排序、封面生成、可点击目录，以及标题后避免孤立换页的控制。
4. **明确的网络边界：** 转换本地 `.md` 文件可以完全留在浏览器完成，但从 GitHub 仓库导入章节必须明确向外部发起 API 请求。

## 可迁移性本身就是一项产品特性

即便在 Astro 技术专栏里，坚持将每篇文章存为带有受校验 YAML Frontmatter 的独立 `.md` 文件，也能保证写作资产永远属于作者本人。无论是编译成网页还是借助 MD2PDF 输出成离线 PDF 手册，纯文本 Markdown 都让技术沉淀更长久、更易分享。
