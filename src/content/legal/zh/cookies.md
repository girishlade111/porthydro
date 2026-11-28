---
title: "Cookie 政策"
description: "准确说明本静态网站所使用的浏览器本地存储，以及当前不显示 Cookie 同意弹窗的原因。"
locale: "zh"
legalKey: "cookies"
effectiveDate: "待所有者审核的草案"
updatedDate: "2026-11-27"
reviewRequired: true
reviewNotice: "反映当前不含任何可选追踪 Cookie 的静态实现；若未来引入统计分析须先更新本政策并配置同意机制。"
---

## 1. Cookie 与浏览器存储的区别

网站可通过 HTTP Cookie（随网络请求自动发送）或浏览器本地存储（`localStorage` 与 `sessionStorage`，仅留存于本地设备供客户端脚本读取）保存状态。

## 2. 本站实际使用的存储

- **本站设置的 HTTP Cookie：** 无。本静态网站不设置广告、分析或会话追踪 Cookie。
- **必要本地存储：** 当您选择浅色、深色或跟随系统主题时，站点会在 `localStorage` 中写入唯一键 `gl-theme-preference`，仅用于跨页面保持视觉主题。
- **语言选择：** 直接通过 URL 路径（如 `/`、`/zh/`）管理，不写入任何 Cookie。

## 3. 为何不展示 Cookie 同意横幅

由于本站不存在可选追踪、广告或统计 Cookie，强行展示形式化的同意横幅反而会误导访客。若日后引入需要授权的第三方分析或嵌入组件，将在启用前先上线合规的同意控制。

## 4. 管理本地存储

您可随时在浏览器站点设置或开发者工具中查看并清除 `localStorage`；清除后主题将恢复为系统默认设置。
