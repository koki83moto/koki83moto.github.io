// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages で公開する場合の URL。
// リポジトリ名を「koki83moto.github.io」にすると https://koki83moto.github.io/ で公開されます。
export default defineConfig({
  site: 'https://koki83moto.github.io',
  base: '/',
});
