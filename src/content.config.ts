import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 日期统一用 YYYY-MM-DD 字符串，避免 Date 对象在序列化 / 时区上出岔子
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, '日期格式必须为 YYYY-MM-DD');

const apps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    // 没提供图标时卡片自动用首字母兜底
    icon: z.string().optional(),
    bundleName: z.string(),
    version: z.string(),
    released: isoDate,
    updated: isoDate,
    status: z.enum(['stable', 'beta', 'archived']).default('stable'),
    api: z.object({ min: z.number(), target: z.number() }),
    devices: z.array(z.enum(['phone', 'tablet', '2in1', 'wearable'])).default(['phone']),
    sizeMB: z.number(),
    category: z.string().default('应用'),
    tags: z.array(z.string()).default([]),
    // HAP 不要进仓库，放 GitHub Release 直链
    hapUrl: z.string().url().optional(),
    marketUrl: z.string().url().optional(),
    screenshots: z
      .array(z.object({ src: z.string(), caption: z.string().optional() }))
      .default([]),
    permissions: z
      .array(z.object({ name: z.string(), why: z.string() }))
      .default([]),
    changelog: z
      .array(
        z.object({
          version: z.string(),
          date: isoDate,
          items: z.array(z.string()),
        })
      )
      .default([]),
    featured: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: isoDate,
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    app: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    group: z.string().default('开始'),
    order: z.number().default(99),
    summary: z.string().optional(),
  }),
});

export const collections = { apps, notes, docs };
