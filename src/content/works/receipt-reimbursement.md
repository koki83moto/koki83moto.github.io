---
title: 領収書精算管理アプリ
summary: サークルの会計向け PWA。スマホで領収書を撮影すると AI が店舗名・日付・明細・金額を読み取り、返金ステータスを一元管理します。
date: 2026-10-27
category: Webアプリ
tech: [React, TypeScript, Vite, PWA, Firebase, Cloud Functions, Gemini API]
repo: https://github.com/koki83moto/receipt-reimbursement
context: サークル
---

## どんな作品か

紙の領収書の受け渡しによる紛失（自腹の発生）と、立替金の返金状況が分かりにくい問題を解消するために作りました。

## こだわったところ

- スマホの背面カメラを直接起動し、端末内で画像を圧縮してからアップロード
- Cloud Storage へのアップロードをきっかけに Gemini で OCR し、構造化した結果を Firestore に保存
- 会計係向けに、申請者別の未払い内訳をひと目で見られる画面

## 学んだこと

（ここに書きます）
