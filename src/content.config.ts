// 데이터 파일(src/data/*.yaml)과 프로젝트 상세(src/content/projects/*/index.md)의 형식 정의.
// 형식이 틀리면 빌드할 때 어느 파일의 어느 항목이 문제인지 알려 줍니다.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// 날짜는 문자열이어야 함 (YAML에서 2024.10 처럼 따옴표 없이 쓰면 숫자 2024.1로 바뀌기 때문)
const date = z.string({ error: '날짜는 따옴표로 감싸 주세요 (예: "2024.10")' });

// 파일 전체가 하나의 문서인 YAML (profile.yaml 등)
const singleDoc = (path: string, id: string) =>
  file(path, { parser: (text) => [{ id, ...parse(text) }] });

// 파일이 목록이지만 항목에 id가 없는 YAML (news.yaml 등) — 목록 전체를 하나의 문서로 읽음
const listDoc = (path: string, id: string) =>
  file(path, { parser: (text) => [{ id, items: parse(text) ?? [] }] });

const profile = defineCollection({
  loader: singleDoc('src/data/profile.yaml', 'profile'),
  schema: z.object({
    nameKo: z.string(),
    nameEn: z.string(),
    suffix: z.string().default(''),
    initials: z.string().default(''),
    roles: z.array(z.string()),
    degree: z.string(),
    location: z.string(),
    email: z.string(),
    phone: z.string().optional(),
    photo: z.string().nullish(),
    description: z.string(),
    authorNames: z.array(z.string()).default([]),
    links: z
      .object({
        scholar: z.string().nullish(),
        orcid: z.string().nullish(),
        github: z.string().nullish(),
        linkedin: z.string().nullish(),
      })
      .default({}),
    bio: z.string(),
    tagline: z.string().optional(),
    fields: z.array(z.string()).default([]),
    collaboration: z
      .array(z.object({ title: z.string(), description: z.string().optional() }))
      .nullish()
      .transform((v) => v ?? []),
  }),
});

const career = defineCollection({
  loader: singleDoc('src/data/career.yaml', 'career'),
  schema: z.object({
    experience: z
      .array(z.object({ title: z.string(), start: date, end: date, description: z.string().optional() }))
      .default([]),
    education: z
      .array(
        z.object({
          degree: z.string(),
          school: z.string(),
          start: date,
          end: date,
          lab: z.string().optional(),
          thesis: z.string().optional(),
        }),
      )
      .default([]),
    teaching: z
      .array(
        z.object({
          course: z.string(),
          level: z.string().optional(),
          school: z.string().optional(),
          period: z.string(),
          term: z.string().optional(),
          description: z.string().optional(),
        }),
      )
      .default([]),
    activities: z.array(z.object({ label: z.string(), description: z.string() })).default([]),
  }),
});

const achievements = defineCollection({
  loader: singleDoc('src/data/achievements.yaml', 'achievements'),
  schema: z.object({
    awards: z
      .array(z.object({ date, title: z.string(), org: z.string(), detail: z.string().optional() }))
      .nullish()
      .transform((v) => v ?? []),
    certifications: z
      .array(z.object({ date, target: z.string(), org: z.string(), result: z.string().optional() }))
      .nullish()
      .transform((v) => v ?? []),
    patents: z
      .array(
        z.object({
          type: z.string(),
          title: z.string(),
          number: z.string().optional(),
          date,
          status: z.string().optional(),
        }),
      )
      .nullish()
      .transform((v) => v ?? []),
  }),
});

const news = defineCollection({
  loader: listDoc('src/data/news.yaml', 'news'),
  schema: z.object({ items: z.array(z.object({ date, text: z.string() })) }),
});

const skills = defineCollection({
  loader: listDoc('src/data/skills.yaml', 'skills'),
  schema: z.object({ items: z.array(z.object({ group: z.string(), items: z.array(z.string()) })) }),
});

// 핵심 역량 = 과제 분야 (projects.yaml의 areas가 이 id를 가리킴)
const expertise = defineCollection({
  loader: file('src/data/expertise.yaml', {
    parser: (text) => (parse(text) as Record<string, unknown>[]).map((e, order) => ({ ...e, id: String(e.id), order })),
  }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    short: z.string().optional(),
    en: z.string().optional(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    title: z.string(),
    start: date,
    end: date,
    agency: z.string().nullish().transform((v) => v ?? ''),
    role: z.string().optional(),
    areas: z.array(z.coerce.string()).default([]),
  }),
});

const publications = defineCollection({
  // 파일에 적힌 순서를 order로 저장 (같은 해·같은 분류 안에서 정렬 기준)
  loader: file('src/data/publications.yaml', {
    parser: (text) => (parse(text) as Record<string, unknown>[]).map((p, order) => ({ ...p, order })),
  }),
  schema: z.object({
    order: z.number(),
    type: z.enum(['journal', 'intl', 'dom', 'talk'], { error: 'type은 journal, intl, dom, talk 중 하나여야 합니다' }),
    year: z.number(),
    authors: z.string(),
    title: z.string(),
    venue: z.string().optional(),
    volume: z.coerce.string().optional(),
    pages: z.coerce.string().optional(),
    index: z.string().optional(),
    award: z.string().optional(),
    url: z.string().optional(),
  }),
});

const projectDetails = defineCollection({
  // 폴더 이름이 id가 됨: src/content/projects/map-update/index.md → map-update
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().optional(), // 카드·상세 제목으로 쓸 짧은 이름 (없으면 공식 과제명)
      order: z.number().default(99),
      summary: z.string(),
      tags: z.array(z.string()).default([]),
      papers: z.array(z.string()).default([]),
      metrics: z.array(z.object({ value: z.coerce.string(), label: z.string() })).default([]),
      cover: image().optional(),
    }),
});

export const collections = {
  profile,
  career,
  achievements,
  news,
  skills,
  expertise,
  projects,
  publications,
  projectDetails,
};
