---
title: 花暦（はなごよみ）
summary: 花札の「役」を作って目標点を超えていく、1人用のローグライク Web ゲーム。花札の入門にもなるように作りました。
date: 2026-11-29
category: ゲーム
tech: [TypeScript, Preact, Vite, Vitest, Playwright, Cloudflare Pages]
demo: https://hanafuda-roguelike.pages.dev
context: 個人開発
featured: true
---

## どんな作品か

1月から12月までの12ステージを、札合わせと「こいこい」の賭け、縁日で集めるお守りで勝ち抜く1人用ゲームです。1つの月は最大3局で、上がった局の点を合計して目標点を目指します。

## こだわったところ

- ブラウザだけで遊べて、セーブは `localStorage`。サーバーには何も送りません
- URL に `?seed=123` を付けると同じ配札で遊べる（再現性のあるテストにも使用）
- Vitest と Playwright で、ルールと画面の両方を自動テスト

## 学んだこと

（ここに、作ってみて分かったことを書きます）
