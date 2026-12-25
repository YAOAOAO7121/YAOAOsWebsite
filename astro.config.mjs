import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';

export default defineConfig({
  site: 'https://yaoaoao7121.github.io',
  base: '/YAOAOsWebsite',
  trailingSlash: 'always',
  integrations: [
    expressiveCode({ themes: ['night-owl'] }), // 必須放在 mdx() 前面
    mdx(),
    sitemap({ filter: (page) => !page.includes('/admin/') }),
  ],
  vite: {
    build: {
      // 字型不要塞進 CSS，瀏覽器才會只下載用到的分段；其他小檔案照預設
      assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
    },
  },
});
