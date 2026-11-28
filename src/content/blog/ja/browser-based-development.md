---
title: "ブラウザ上で動作する開発者ツールの設計"
description: "Monaco Editor、サンドボックスiframe、WebContainers、IndexedDBを用いてブラウザネイティブの開発環境を構築する際の設計上の教訓。"
locale: "ja"
translationKey: "browser-based-development"
slug: "browser-based-development"
author: "girish-lade"
category: "development"
tags:
  - "browser-native"
  - "developer-tools"
  - "monaco-editor"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/browser-development.svg"
  alt: "ブラウザ内コードエディタと隔離プレビュー領域の分割構成図"
featured: true
draft: true
reviewStatus: "pending-owner-review"
---

現代のWebブラウザは静かに高機能なアプリケーション実行基盤へと進化しました。Monaco Editor、サンドボックス化されたiframe、Web Workers、IndexedDB、WebContainersを組み合わせることで、URLを開くだけで実用的なコード編集とライブプレビューを提供できるようになっています。この技術基盤がLadeStackのブラウザ開発スタジオ **GB Coder** を支えています。

ただしブラウザ向け開発ツールを実際につくると、デスクトップ環境との同等性が終わる地点とブラウザ固有の設計が必要な地点がすぐに見えてきます。

## 2つの実行階層を明確に分ける

すべてのコーディング作業にNode.jsランタイムが必要なわけではありません。静的なフロントエンド試作とパッケージマネージャを伴う構成を同じ重い起動経路に乗せると、初動の待ち時間が増えてしまいます。

1. **静的サンドボックス階層（HTML / CSS / JavaScript）:** レイアウトの試作やUIコンポーネント検証、DOM学習に最適です。仮想ファイルシステムを起動せず、隔離された `iframe` へ即座に反映されます。
2. **WebContainer階層（Node.jsワークフロー）:** 対応ブラウザ上でReact・Vue・Viteスターターやpackageスクリプト、プロジェクトツリーを試したいときに力を発揮します。

この2つを分けることで、初学者やUI試作では待ち時間なく書き始められ、必要な場面だけ高度なランタイムを確保できます。

## 設計時に直面する現実のブラウザ制約

ブラウザIDEではプラットフォーム境界を無視できません。

- **クロスオリジン分離:** `SharedArrayBuffer` に依存するWebContainersなどの技術は、`Cross-Origin-Opener-Policy` と `Cross-Origin-Embedder-Policy` ヘッダーを必要とします。非対応環境やヘッダー欠落時にはスピナーで止まらせず、制約を分かりやすく伝えてフォールバックする必要があります。
- **メモリとCPUの上限:** ブラウザのタブは厳格なメモリ制限下で動作します。巨大なバンドルや重い `node_modules` ツリーは、デスクトップ端末と同じようには動きません。
- **万能フレームワーク互換の非保証:** ネイティブシステムバイナリやC++アドオン、OS常駐デーモンはブラウザタブの対象外です。最初から現実的な期待値を示すことが誠実な製品設計です。

```ts
// 高度なランタイムを有効化する前のクロスオリジン分離確認例
export function getBrowserRuntimeCapabilities() {
  const isCrossOriginIsolated =
    typeof window !== 'undefined' && window.crossOriginIsolated === true;
  const hasIndexedDB = typeof indexedDB !== 'undefined';

  return {
    staticSandboxSupported: true,
    advancedContainerSupported: isCrossOriginIsolated,
    localPersistenceSupported: hasIndexedDB,
  };
}
```

## ワークスペース永続化とエクスポートの原則

`IndexedDB` への保存は強制的なクラウド登録を不要にし、30分試作してタブを閉じても作業を残せる自然な体験を生みます。

同時にブラウザストレージはGitで管理されたローカルフォルダに比べると揮発性が高い側面もあります。ブラウザ更新、プロファイル初期化、シークレットモード、サイトデータ消去によって通知なく消える可能性があるため、**ZIPプロジェクトエクスポート** は単なるおまけではなく、VS CodeやGitへ資産を逃がすための必須の安全境界です。

## また使いたくなるブラウザツールの条件

ブラウザIDEの価値は、軽快な反応、予測可能なショートカット、透明なエラー表示、そして成果物を自分の手元へ持ち帰れる自由さにあります。あらゆるデスクトップ環境を置き換えるのではなく、「思いつき」と「動く試作」の間の準備障壁を取り除くことにこそ本質的な価値があります。
