// 內容欄位。改這裡就要一起改 public/admin/config.yml（SPEC 6.6）
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 檔案：<slug>/index.zh.mdx、<slug>/index.en.mdx → id 是 "<slug>/zh"、"<slug>/en"
const works = defineCollection({
  loader: glob({
    base: './src/content/works',
    pattern: '*/index.{zh,en}.mdx',
    generateId: ({ entry }) => entry.replace(/\/index\.(zh|en)\.mdx$/, '/$1'),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(80),
      category: z.enum(['game', 'installation', 'video', 'music', 'drawing']),
      status: z.enum(['done', 'wip', 'concept', 'study']),
      year: z.number(),
      role: z.string(),
      team: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      video: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      featured: z.number().optional(), // 1、2、3 = 精選順序
      draft: z.boolean().default(false),
    }),
});

const learn = defineCollection({
  loader: glob({
    base: './src/content/learn',
    pattern: '*/index.mdx',
    generateId: ({ entry }) => entry.replace(/\/index\.mdx$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(80),
    topic: z.enum(['game-dev', 'creative-code', 'making', 'workflow', 'drawing-notes']),
    level: z.enum(['入門', '進階', '筆記']),
    series: z.string().optional(),
    part: z.number().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    relatedWork: z.string().optional(), // works 的 slug
    draft: z.boolean().default(false),
  }),
});

// 房間現在的樣子，由後台編輯
const room = defineCollection({
  loader: glob({ base: './src/content/room', pattern: 'now.json' }),
  schema: z.object({
    status: z.enum(['in', 'out', 'busy']),
    note: z.string().max(40),
    noteEn: z.string().max(60).optional(), // 沒填就貼中文那張
    onScreen: z.string().optional(), // works 的 slug
  }),
});

// 關於頁的文字，由後台編輯
const about = defineCollection({
  loader: glob({ base: './src/content/about', pattern: 'about.json' }),
  schema: z.object({
    name: z.string(),
    summary: z.string().max(80), // 搜尋結果和分享連結時的介紹，頁面上看不到
    summaryEn: z.string().optional(),
    intro: z.string(), // 空一行就是下一段
    introEn: z.string().optional(),
    contacts: z
      .array(z.object({ label: z.string(), labelEn: z.string().optional(), text: z.string(), url: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { works, learn, room, about };
