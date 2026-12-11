---
title: AI モーニングコール
summary: 指定した時刻に AI が電話をかけてきて、返答から本当に起きたかを判定。まだ眠そうなら5分後に再架電する Web アプリ。
date: 2026-08-23
category: Webアプリ
tech: [Python, FastAPI, Claude API, Telnyx, SQLite, APScheduler]
repo: https://github.com/koki83moto/AI-morning-call
context: 個人開発
---

## どんな作品か

電話に出て「起きた？」に答えると、AI が返答を聞き取って起床を判定します。チャット欄に「明日7時に起こして」と書くだけで予約もできます。

## こだわったところ

- 当初は Twilio で実装したが、電話番号を購入できず Telnyx へ移行。ほぼ同じ仕様の機能を選び、会話処理のコードはそのまま流用
- v0〜v3 と段階的に機能を足していく進め方

## 学んだこと

（ここに書きます）
