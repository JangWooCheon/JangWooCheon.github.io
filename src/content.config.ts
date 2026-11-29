// 데이터 파일(src/data/*.yaml)과 상세 페이지(src/content/**/index.md)의 형식 정의.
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

// 폴더마다 index.md 하나: src/content/<base>/<id>/index.md → id
const folderDocs = (base: string) =>
  glob({ pattern: '*/index.md', base: `./src/content/${base}`, generateId: ({ entry }) => entry.split('/')[0] });

// 비어 있으면 [] 로 (YAML에서 항목을 모두 지우거나 주석 처리해도 오류가 나지 않게)
const list = <T extends z.ZodType>(item: T) =>
  z
    .array(item)
    .nullish()
    .transform((v) => v ?? []);

/* ---------- 상세 페이지(프로젝트·연구)에서 같이 쓰는 형식 ---------- */

// 핵심 수치: 상세 페이지 위쪽에 큰 숫자로 표시. source에 논문 id를 적으면 "출처"로 표시됨
const metric = z.object({
  value: z.coerce.string(),
  label: z.string(),
  source: z.string().optional(),
});

// 방법 흐름도의 한 단계
const step = z.object({ title: z.string(), detail: z.string().optional() });

// 외부 주소: http:// 또는 https:// 로 시작해야 함 (www.… 로 쓰면 사이트 안의 깨진 링크가 됨)
const httpUrl = z.string().regex(/^https?:\/\//, { error: '주소는 http:// 또는 https:// 로 시작해야 합니다' });

// 외부 링크 (데모 영상, 코드, 보도자료 등)
const link = z.object({ label: z.string(), url: httpUrl });

/* ---------- YAML 데이터 ---------- */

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
    collaboration: list(z.object({ title: z.string(), description: z.string().optional() })),
  }),
});

const career = defineCollection({
  loader: singleDoc('src/data/career.yaml', 'career'),
  schema: z.object({
    experience: list(z.object({ title: z.string(), start: date, end: date, description: z.string().optional() })),
    education: list(
      z.object({
        degree: z.string(),
        school: z.string(),
        start: date,
        end: date,
        lab: z.string().optional(),
        thesis: z.string().optional(),
      }),
    ),
    activities: list(z.object({ label: z.string(), description: z.string() })),
  }),
});

// 강의 — 강의 페이지와 CV에 쓰임
const teaching = defineCollection({
  loader: singleDoc('src/data/teaching.yaml', 'teaching'),
  schema: z.object({
    courses: list(
      z.object({
        course: z.string(),
        level: z.string().optional(),
        school: z.string(),
        start: date,
        end: date,
        term: z.string().optional(),
        times: z.number().optional(),
        description: z.string().optional(),
        topics: list(z.string()),
        url: httpUrl.optional(),
      }),
    ),
    talks: list(
      z.object({
        date,
        title: z.string(),
        type: z.string().optional(),
        host: z.string().optional(),
        audience: z.string().optional(),
        url: httpUrl.optional(),
      }),
    ),
    offerings: list(z.object({ title: z.string(), description: z.string().optional() })),
  }),
});

const achievements = defineCollection({
  loader: singleDoc('src/data/achievements.yaml', 'achievements'),
  schema: z.object({
    awards: list(z.object({ date, title: z.string(), org: z.string(), detail: z.string().optional() })),
    certifications: list(z.object({ date, target: z.string(), org: z.string(), result: z.string().optional() })),
    patents: list(
      z.object({
        type: z.string(),
        title: z.string(),
        number: z.string().optional(),
        date,
        status: z.string().optional(),
      }),
    ),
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

// 핵심 역량 = 분야 (과제·연구 주제의 areas/area가 이 id를 가리킴)
const expertise = defineCollection({
  loader: file('src/data/expertise.yaml', {
    parser: (text) => ((parse(text) ?? []) as Record<string, unknown>[]).map((e, order) => ({ ...e, id: String(e.id), order })),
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

// 과제(외부 발주)와 자체 프로젝트
const projects = defineCollection({
  loader: file('src/data/projects.yaml', { parser: (text) => parse(text) ?? [] }),
  schema: z.object({
    kind: z.enum(['funded', 'internal'], { error: 'kind는 funded(연구과제) 또는 internal(자체 프로젝트)입니다' }).default('funded'),
    title: z.string(),
    start: date,
    end: date,
    agency: z.string().nullish().transform((v) => v ?? ''),
    role: z.string().optional(),
    summary: z.string().optional(),
    areas: z.array(z.coerce.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const publications = defineCollection({
  // 파일에 적힌 순서를 order로 저장 (같은 해·같은 분류 안에서 정렬 기준)
  loader: file('src/data/publications.yaml', {
    parser: (text) => ((parse(text) ?? []) as Record<string, unknown>[]).map((p, order) => ({ ...p, order })),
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

/* ---------- Markdown 상세 페이지 ---------- */

// 프로젝트 상세: src/content/projects/<projects.yaml의 id>/index.md
const projectDetails = defineCollection({
  loader: folderDocs('projects'),
  schema: ({ image }) =>
    z.object({
      title: z.string().optional(), // 카드·상세 제목으로 쓸 짧은 이름 (없으면 공식 과제명)
      order: z.number().default(99),
      summary: z.string(),
      tags: list(z.string()),
      papers: list(z.string()),
      metrics: list(metric),
      pipeline: list(step),
      figures: list(z.object({ src: image(), caption: z.string(), credit: z.string().optional() })),
      links: list(link),
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

// 연구 주제: src/content/research/<id>/index.md
const research = defineCollection({
  loader: folderDocs('research'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      area: z.string(),
      status: z
        .enum(['published', 'ongoing', 'project'], { error: 'status는 published, ongoing, project 중 하나입니다' })
        .default('published'),
      period: z.string(),
      order: z.number().default(99),
      role: z.string().optional(),
      keywords: list(z.string()),
      projects: list(z.string()),
      papers: list(z.string()),
      metrics: list(metric),
      pipeline: list(step),
      figures: list(z.object({ src: image(), caption: z.string(), credit: z.string().optional() })),
      links: list(link),
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = {
  profile,
  career,
  teaching,
  achievements,
  news,
  skills,
  expertise,
  projects,
  publications,
  projectDetails,
  research,
};
