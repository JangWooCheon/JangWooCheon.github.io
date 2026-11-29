// 페이지에서 쓰는 데이터 묶음. 연결 관계(상세 ↔ 과제, 상세·연구 ↔ 논문, 연구 ↔ 과제)를 여기서 검사합니다.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>['data'] & { id: string };
export type Publication = CollectionEntry<'publications'>['data'] & { id: string };
export type ProjectDetail = CollectionEntry<'projectDetails'>;
export type ResearchEntry = CollectionEntry<'research'>;

/** 초안(draft: true)은 내 컴퓨터 미리 보기(npm run dev)에서만 보이고, 배포된 사이트에는 나오지 않음 */
export const showDrafts = import.meta.env.DEV;
const visible = (d: { draft?: boolean }) => showDrafts || !d.draft;

const must = <T>(v: T | undefined, what: string): T => {
  if (!v) throw new Error(`데이터를 찾을 수 없습니다: ${what}`);
  return v;
};

// "2024.03.01" → 정렬용 숫자 20240301 ("현재"는 가장 큰 값)
export const dateKey = (s: string) => {
  if (/현재/.test(s)) return 99999999;
  const [y = '0', m = '0', d = '0'] = s.split('.');
  return Number(y) * 10000 + Number(m) * 100 + Number(d);
};

export const getProfile = async () => must(await getEntry('profile', 'profile'), 'src/data/profile.yaml').data;
/** 경력·학력·학술 활동 — 경력은 시작일 최신순으로 정렬 */
export const getCareer = async () => {
  const career = must(await getEntry('career', 'career'), 'src/data/career.yaml').data;
  const experience = [...career.experience].sort(
    (a, b) => dateKey(b.start) - dateKey(a.start) || dateKey(b.end) - dateKey(a.end),
  );
  return { ...career, experience };
};
export const getAchievements = async () =>
  must(await getEntry('achievements', 'achievements'), 'src/data/achievements.yaml').data;
export const getNews = async () => must(await getEntry('news', 'news'), 'src/data/news.yaml').data.items;
export const getSkills = async () => must(await getEntry('skills', 'skills'), 'src/data/skills.yaml').data.items;

/** 강의 — 정규 강의는 대학원 먼저, 그 안에서 시작 최신순. 특강은 날짜 최신순 */
export const getTeaching = async () => {
  const t = must(await getEntry('teaching', 'teaching'), 'src/data/teaching.yaml').data;
  const grad = (level?: string) => (level?.includes('대학원') ? 0 : 1);
  const courses = [...t.courses].sort(
    (a, b) => grad(a.level) - grad(b.level) || dateKey(b.start) - dateKey(a.start),
  );
  const talks = [...t.talks].sort((a, b) => dateKey(b.date) - dateKey(a.date));
  return { ...t, courses, talks };
};

/** 핵심 역량(= 분야) — expertise.yaml에 적힌 순서 */
export async function getExpertise() {
  const list = (await getCollection('expertise')).map((e) => ({ ...e.data, id: e.id }));
  return list.sort((a, b) => a.order - b.order);
}
export type Expertise = Awaited<ReturnType<typeof getExpertise>>[number];

/** 과제·자체 프로젝트 전체 — 시작일 최신순. areas가 expertise.yaml에 있는 id인지 검사 */
export async function getProjects(): Promise<Project[]> {
  const [entries, expertise] = await Promise.all([getCollection('projects'), getExpertise()]);
  const areaIds = new Set(expertise.map((e) => e.id));
  const list = entries
    .filter((e) => visible(e.data))
    .map((e) => {
      for (const a of e.data.areas)
        if (!areaIds.has(a))
          throw new Error(
            `src/data/projects.yaml의 '${e.id}' areas에 있는 '${a}'가 expertise.yaml에 없습니다. (쓸 수 있는 값: ${[...areaIds].join(', ')})`,
          );
      return { ...e.data, id: e.id };
    });
  return list.sort((a, b) => dateKey(b.start) - dateKey(a.start) || dateKey(b.end) - dateKey(a.end));
}

/** projects.yaml에 있지만 초안이라 지금 숨겨진 과제 id (배포 빌드에서만 생김) */
async function getHiddenProjectIds() {
  return new Set((await getCollection('projects')).filter((e) => !visible(e.data)).map((e) => e.id));
}

/** 외부 발주 연구과제만 */
export const isFunded = (p: Project) => p.kind === 'funded';

const typeOrder = { journal: 0, intl: 1, dom: 2, talk: 3 } as const;

/** 전체 논문 — 학술지 → 국제학술대회 → 국내학술대회, 같은 분류 안에서는 연도 최신순, 그다음 파일 순서 */
export async function getPublications(): Promise<Publication[]> {
  const list = (await getCollection('publications')).map((e) => ({ ...e.data, id: e.id }));
  return list.sort((a, b) => typeOrder[a.type] - typeOrder[b.type] || b.year - a.year || a.order - b.order);
}

// 상세 파일에 적은 논문 id들을 실제 논문으로 바꿈 (없는 id면 어느 파일인지 알려 줌)
function resolvePapers(ids: string[], pubById: Map<string, Publication>, where: string) {
  return ids.map((pid) => {
    const pub = pubById.get(pid);
    if (!pub) throw new Error(`${where}의 papers에 있는 '${pid}'가 publications.yaml에 없습니다.`);
    return pub;
  });
}

function checkMetricSources(metrics: { source?: string }[], pubById: Map<string, Publication>, where: string) {
  for (const m of metrics)
    if (m.source && !pubById.has(m.source))
      throw new Error(`${where}의 metrics source '${m.source}'가 publications.yaml에 없습니다.`);
}

/** 연구 주제 — 분야 순서 → order 순. 분야·과제·논문 연결을 검사 */
export async function getResearch() {
  const [entries, expertise, projects, pubs, hiddenProjects] = await Promise.all([
    getCollection('research'),
    getExpertise(),
    getProjects(),
    getPublications(),
    getHiddenProjectIds(),
  ]);
  const areaById = new Map(expertise.map((e) => [e.id, e]));
  const projectById = new Map(projects.map((p) => [p.id, p]));
  const pubById = new Map(pubs.map((p) => [p.id, p]));
  return entries
    .filter((e) => visible(e.data))
    .map((entry) => {
      const where = `src/content/research/${entry.id}/index.md`;
      const area = areaById.get(entry.data.area);
      if (!area)
        throw new Error(`${where}의 area '${entry.data.area}'가 expertise.yaml에 없습니다. (쓸 수 있는 값: ${[...areaById.keys()].join(', ')})`);
      const linkedProjects = entry.data.projects.flatMap((pid) => {
        const p = projectById.get(pid);
        if (p) return [p];
        if (hiddenProjects.has(pid)) return []; // 초안 과제: 연결만 숨김
        throw new Error(`${where}의 projects에 있는 '${pid}'가 projects.yaml에 없습니다.`);
      });
      checkMetricSources(entry.data.metrics, pubById, where);
      return { entry, area, projects: linkedProjects, papers: resolvePapers(entry.data.papers, pubById, where) };
    })
    .sort((a, b) => a.area.order - b.area.order || a.entry.data.order - b.entry.data.order);
}
export type Research = Awaited<ReturnType<typeof getResearch>>[number];

/** 상세 페이지가 있는 프로젝트 — order 순. 과제 정보, 관련 논문, 이 과제를 가리키는 연구 주제를 붙여서 반환 */
export async function getFeaturedProjects() {
  const [details, projects, pubs, research, hiddenProjects] = await Promise.all([
    getCollection('projectDetails'),
    getProjects(),
    getPublications(),
    getResearch(),
    getHiddenProjectIds(),
  ]);
  const byId = new Map(projects.map((p) => [p.id, p]));
  const pubById = new Map(pubs.map((p) => [p.id, p]));
  const missing = `src/data/projects.yaml에 없습니다. 먼저 과제(또는 자체 프로젝트)를 추가하세요.`;
  return details
    .filter((d) => visible(d.data) && !hiddenProjects.has(d.id))
    .flatMap((detail) => {
      const where = `src/content/projects/${detail.id}/index.md`;
      const project = byId.get(detail.id);
      if (!project) {
        if (detail.data.draft) {
          console.warn(`[초안] ${where}: 같은 id의 항목이 ${missing}`);
          return [];
        }
        throw new Error(`src/content/projects/${detail.id}/ 폴더와 같은 id의 항목이 ${missing}`);
      }
      checkMetricSources(detail.data.metrics, pubById, where);
      const relatedResearch = research.filter((r) => r.entry.data.projects.includes(detail.id));
      return [{ detail, project, papers: resolvePapers(detail.data.papers, pubById, where), research: relatedResearch }];
    })
    .sort((a, b) => a.detail.data.order - b.detail.data.order);
}

export const pubTypeLabels = {
  journal: '학술지',
  intl: '국제학술대회',
  dom: '국내학술대회',
  talk: '학술 발표(초록)',
} as const;

/** 표시 순서대로 나열한 분류 */
export const pubTypes = ['journal', 'intl', 'dom', 'talk'] as const;

/** 논문 수에 넣는 분류인지 (초록만 낸 발표는 제외) */
export const isPaper = (p: { type: string }) => p.type !== 'talk';

/** 분류별 단위: 논문은 "편", 발표는 "건" */
export const pubUnit = (type: string) => (type === 'talk' ? '건' : '편');

export const researchStatusLabels = {
  published: '논문 발표',
  ongoing: '진행 중',
  project: '과제 수행',
} as const;

/** 논문 짧은 출처 표기: "천장우 외 (2024)" / "Cheon et al. (2024)" */
export function shortCite(p: Publication) {
  // 한글: "천장우, 이규석, & 이임평" → 쉼표로 나눔 / 영문(APA): "Cheon, J., & Lee, I." → "., " 기준으로 나눔
  const isKo = /[가-힣]/.test(p.authors.split(',')[0]);
  const names = p.authors
    .replace(/&/g, '')
    .split(isKo ? ',' : /(?<=\.),/)
    .map((n) => n.trim())
    .filter(Boolean)
    .map((n) => (isKo ? n : n.split(',')[0].trim()));
  const who =
    names.length <= 1 ? names[0] : names.length === 2 ? names.join(isKo ? '·' : ' & ') : `${names[0]}${isKo ? ' 외' : ' et al.'}`;
  return `${who} (${p.year})`;
}
