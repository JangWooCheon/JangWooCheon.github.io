// 페이지에서 쓰는 데이터 묶음. 연결 관계(상세 ↔ 과제, 상세 ↔ 논문)를 여기서 검사합니다.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>['data'] & { id: string };
export type Publication = CollectionEntry<'publications'>['data'] & { id: string };
export type ProjectDetail = CollectionEntry<'projectDetails'>;

const must = <T>(v: T | undefined, what: string): T => {
  if (!v) throw new Error(`데이터를 찾을 수 없습니다: ${what}`);
  return v;
};

// "2024.03.01" → 정렬용 숫자 20240301 ("현재"는 가장 큰 값)
const dateKey = (s: string) => {
  if (/현재/.test(s)) return 99999999;
  const [y = '0', m = '0', d = '0'] = s.split('.');
  return Number(y) * 10000 + Number(m) * 100 + Number(d);
};

export const getProfile = async () => must(await getEntry('profile', 'profile'), 'src/data/profile.yaml').data;
/** 경력·학력·강의 — 경력은 시작일 최신순으로 정렬 */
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

/** 핵심 역량(= 과제 분야) — expertise.yaml에 적힌 순서 */
export async function getExpertise() {
  const list = (await getCollection('expertise')).map((e) => ({ ...e.data, id: e.id }));
  return list.sort((a, b) => a.order - b.order);
}
export type Expertise = Awaited<ReturnType<typeof getExpertise>>[number];

/** 전체 과제 — 시작일 최신순. areas가 expertise.yaml에 있는 id인지 검사 */
export async function getProjects(): Promise<Project[]> {
  const [entries, expertise] = await Promise.all([getCollection('projects'), getExpertise()]);
  const areaIds = new Set(expertise.map((e) => e.id));
  const list = entries.map((e) => {
    for (const a of e.data.areas)
      if (!areaIds.has(a))
        throw new Error(
          `src/data/projects.yaml의 '${e.id}' 과제 areas에 있는 '${a}'가 expertise.yaml에 없습니다. (쓸 수 있는 값: ${[...areaIds].join(', ')})`,
        );
    return { ...e.data, id: e.id };
  });
  return list.sort((a, b) => dateKey(b.start) - dateKey(a.start) || dateKey(b.end) - dateKey(a.end));
}

const typeOrder = { journal: 0, intl: 1, dom: 2, talk: 3 } as const;

/** 전체 논문 — 학술지 → 국제학술대회 → 국내학술대회, 같은 분류 안에서는 연도 최신순, 그다음 파일 순서 */
export async function getPublications(): Promise<Publication[]> {
  const list = (await getCollection('publications')).map((e) => ({ ...e.data, id: e.id }));
  return list.sort((a, b) => typeOrder[a.type] - typeOrder[b.type] || b.year - a.year || a.order - b.order);
}

/** 상세 페이지가 있는 과제 — order 순. 과제 정보와 관련 논문을 붙여서 반환 */
export async function getFeaturedProjects() {
  const [details, projects, pubs] = await Promise.all([
    getCollection('projectDetails'),
    getProjects(),
    getPublications(),
  ]);
  const byId = new Map(projects.map((p) => [p.id, p]));
  const pubById = new Map(pubs.map((p) => [p.id, p]));
  return details
    .map((detail) => {
      const project = byId.get(detail.id);
      if (!project)
        throw new Error(
          `src/content/projects/${detail.id}/ 폴더와 같은 id의 과제가 src/data/projects.yaml에 없습니다.`,
        );
      const papers = detail.data.papers.map((pid) => {
        const pub = pubById.get(pid);
        if (!pub)
          throw new Error(`src/content/projects/${detail.id}/index.md의 papers에 있는 '${pid}'가 publications.yaml에 없습니다.`);
        return pub;
      });
      return { detail, project, papers };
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
