import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 作品 1 つ = src/content/works/ の Markdown 1 ファイル。
// ファイルを足すだけでトップページと詳細ページに自動で載ります。
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),                       // 作品名
    summary: z.string(),                     // 一覧に出す 1〜2 行の説明
    date: z.coerce.date(),                   // 作った時期（並び順に使う）
    category: z.enum(['Webアプリ', 'ゲーム', 'デスクトップアプリ', 'Chrome拡張', 'ツール', 'その他']),
    tech: z.array(z.string()).default([]),   // 使った技術
    repo: z.string().url().optional(),       // GitHub（公開リポジトリのみ）
    demo: z.string().url().optional(),       // 実際に触れる URL
    image: z.string().optional(),            // public/ に置いた画像のパス（例: /images/foo.png）
    context: z.string().optional(),          // 個人開発 / ハッカソン / サークル など
    featured: z.boolean().default(false),    // true だと一覧の上に出る
    draft: z.boolean().default(false),       // true だとサイトに出さない
  }),
});

export const collections = { works };
