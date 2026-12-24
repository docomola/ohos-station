// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import remarkArkts from './src/lib/remark-arkts.mjs';

/*
 * 部署参数：
 *   SITE_URL   站点源（不含路径），默认 GitHub Pages 的源
 *   BASE_PATH  子路径部署前缀，GitHub Pages 项目站用 /<仓库名>；本地留空即 '/'
 * 本地 dev 不设这两个变量，行为与改造前完全一致。
 */
const site = process.env.SITE_URL || 'https://docomola.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [mdx(), react(), sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  trailingSlash: 'ignore',
  markdown: {
    // Astro 7 的 Markdown 处理器要显式声明，remarkPlugins 不再能直接挂在 config 上
    processor: unified({
      remarkPlugins: [remarkArkts],
    }),
    shikiConfig: { theme: 'github-dark', wrap: true },
  },
  vite: {
    plugins: [tailwindcss()],
    server: { host: '127.0.0.1' },
  },
});
