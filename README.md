# ポートフォリオサイト

作品を Markdown ファイルで管理する静的サイトです（[Astro](https://astro.build/)）。GitHub Pages で公開します。

## 作品を追加する

1. `src/content/works/_TEMPLATE.md.example` をコピーして `src/content/works/<作品のID>.md` を作る
2. 上の `---` で囲まれた部分（作品名・説明・技術など）と本文を書く
3. 画像があれば `public/images/` に置いて `image: /images/xxx.png` と書く
4. `main` に push すると、GitHub Actions が自動でビルドして公開する

ファイルを足すだけで、トップの一覧と詳細ページ（`/works/<作品のID>/`）が自動で増えます。

## 自己紹介を変える

`src/profile.ts` を書き換えます。

## 手元で見る

```bash
npm install
npm run dev   # http://localhost:4321
```

## 公開の初期設定（最初の1回だけ）

GitHub のリポジトリ → Settings → Pages → Source を **GitHub Actions** にする。
