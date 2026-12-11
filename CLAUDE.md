# このリポジトリについて

個人ポートフォリオサイト（Astro の静的サイト、GitHub Pages で公開）。

## 作品の追加ルール（自動化からもこの形で追加する）

- 作品 1 つ = `src/content/works/<id>.md`。`<id>` は英小文字とハイフン（リポジトリ名と同じにする）
- frontmatter の項目と型は `src/content.config.ts` の schema に従う。`category` は schema の enum から選ぶ
- `repo` には公開リポジトリの URL だけを書く。非公開リポジトリは `repo` を書かない
- 本文は「どんな作品か」「こだわったところ」「学んだこと」の 3 見出し
- 追加後に `npm run build` が通ることを確認する
