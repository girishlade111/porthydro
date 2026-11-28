---
title: "超越简单翻译的多语言网站架构设计"
description: "为什么国际化的网站需要路由对等、双向 hreflang、分文字体系排版以及按语言加载资源。"
locale: "zh"
translationKey: "multilingual-beyond-translation"
slug: "multilingual-beyond-translation"
author: "girish-lade"
category: "internationalization"
tags:
  - "i18n"
  - "typography"
  - "seo"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/multilingual-architecture.svg"
  alt: "展示七条同步语言轨道映射到同一稳定路由键的架构图"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

往英文模板里塞进自动翻译插件或机械替换文本，并不能做出让人信服的国际化网站。访问者一眼就会发现没翻译的面包屑、一点切换语言就跳回首页的菜单、套用拉丁字距显得局促的中文与日文标题，或者在固定高度卡片里被截断的俄语句子。

支持七种语言（`en`、`ja`、`zh`、`ko`、`ru`、`pt`、`fr`）会倒逼我们在第一天就把多语言作为核心产品架构来设计。

## 保留上下文的语言切换

当读者正在浏览某篇项目案例研究或专栏文章时把语言从英文切到简体中文，他们期待到达的是这篇内容的中文对应页，而不是被踢回 `/zh/` 首页。

要稳定实现这一点，必须在 Content Collections 中维护稳定的 `translationKey`，并用强类型路由辅助函数把每个静态页、项目页和文章组映射到各语种对应 URL。同样重要的是，语言切换项应使用标准的 `<a href="...">` 链接，确保在关闭 JavaScript 时依然能够跳转。

## 区分文字体系的排版与字体加载

拉丁字母、西里尔字母、日文、简体中文与韩文在屏幕上的排版特性迥然不同：

- **按语种加载字体：** 在英文或法文页面加载庞大的中日韩字体包纯属带宽浪费；`<head>` 中应当只加载当前语言所需的 WOFF2 子集样式表。
- **行高与字距调节：** 拉丁字母的眉题常配合较宽的字距与全大写样式，但将其强加给中文、日文或韩文反而会破坏可读性。通过 `:lang(zh-CN)`、`:lang(ja)` 与 `:lang(ko)` CSS 规则提供更充裕的行高并取消拉丁式字距拉伸。
- **杜绝粗暴截断：** 葡萄牙语、法语和俄语文本长度往往比英文多出 20% 到 35%。布局容器应采用弹性高度并在 Grid/Flex 中设置 `min-width: 0`，切忌用固定高度把译文裁断。

## 国际 SEO 与自引用规范链接

搜索引擎依靠清晰互证的信号正确收录各语种页面：

1. **自引用 Canonical：** `/zh/about/` 的 canonical 必须指向 `/zh/about/` 本身，绝不能指回英文 `/about/`。
2. **双向 `hreflang` 链接：** 同一翻译组里的每个页面都完整列出所有有效兄弟版本（`en`、`ja`、`zh-CN`、`ko`、`ru`、`pt-BR`、`fr` 以及指向默认英文版的 `x-default`）。
3. **分语言隔离的搜索与 RSS：** 在 `/zh/` 内搜索只返回简体中文文章，`/zh/rss.xml` 也仅包含已获准发布的简体中文文章。

## 发布前的对等校验

语调和表达的地道程度仍需母语审校把关，而自动化构建校验同样关键：在部署前核查每一个 UI 翻译键、法律条款、项目详情与文章是否在七种语言中全部对齐。
