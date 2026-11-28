# 천장우 (Jangwoo Cheon, Ph.D.) — 연구 포트폴리오

https://jangwoocheon.github.io

내용은 `src/data/`(YAML)와 `src/content/projects/`(Markdown)에만 있습니다. 화면(웹 페이지)과 CV PDF는 이 내용으로 자동으로 만들어집니다.
`main` 브랜치에 push(또는 PR 병합)하면 GitHub Actions가 사이트와 CV PDF를 만들어 몇 분 뒤 배포합니다.
PR을 열면 배포 없이 빌드만 검사합니다.

## 내용 고치기

| 고칠 내용 | 파일 |
|---|---|
| 이름, 소속, 연락처, 링크, 한 줄 소개, 소개 글, 연구 분야, 연구 협력 문의 | `src/data/profile.yaml` |
| 핵심 역량 (= 프로젝트 분야 필터) | `src/data/expertise.yaml` |
| 소식 | `src/data/news.yaml` |
| 경력, 학력, 강의, 학술 활동 | `src/data/career.yaml` |
| 수상, 공인 검증, 특허·SW 등록 | `src/data/achievements.yaml` |
| 기술 역량 (도구·언어, CV에 표시) | `src/data/skills.yaml` |
| 전체 참여 과제 (분야는 `areas`) | `src/data/projects.yaml` |
| 논문 | `src/data/publications.yaml` |
| 대표 프로젝트 상세 | `src/content/projects/<과제 id>/index.md` |
| 프로필 사진 | `public/images/`에 넣고 `profile.yaml`의 `photo`에 파일명 |

- 날짜는 반드시 따옴표로 감싸 주세요 (`"2024.10"`). 따옴표가 없으면 숫자 2024.1로 바뀝니다.
- 글 안에서 `**굵게**`, `[글자](https://주소)`를 쓸 수 있습니다.
- 형식이 틀리면 빌드가 멈추고 어느 파일의 어느 항목이 문제인지 알려 줍니다.

### 대표 프로젝트(상세 페이지) 추가하기

1. `src/data/projects.yaml`에 과제가 있는지 확인하고 `id`를 확인합니다 (예: `map-update`).
2. `src/content/projects/<id>/index.md`를 만듭니다. 기존 파일을 복사해서 고치면 편합니다.
3. 그림은 같은 폴더에 넣고 본문에 `![설명](./그림.png)`으로 넣습니다. 대표 이미지는 위쪽 `cover: ./cover.png`.
4. 관련 논문은 `papers: [논문 id, ...]`에 `publications.yaml`의 `id`를 적습니다.
5. 정확도·처리 시간 같은 핵심 수치는 `metrics`에 적으면 상세 페이지 위쪽에 큰 숫자로 나옵니다 (`map-update/index.md`의 예시 참고).

## 내 컴퓨터에서 미리 보기

```
npm install        # 처음 한 번
npm run dev        # http://localhost:4321
npm run build:all  # 배포용 빌드 + dist/cv.pdf 생성 (Edge 또는 Chrome 필요)
```

## 구조

```
src/data/              내용 (YAML)
src/content/projects/  대표 프로젝트 상세 (Markdown)
src/pages/             페이지: 소개(/), 프로젝트(/projects/), 논문(/publications/), CV(/cv/)
                       프로젝트 분야 필터는 주소로도 열림: /projects/?area=disaster
src/components/        공통 부품 (상단 메뉴, 프로필, 논문 항목, 프로젝트 카드)
src/layouts/           공통 틀 (검색·공유 미리보기 정보 포함)
src/styles/global.css  디자인 (라이트/다크, 모바일, 인쇄)
scripts/build-pdf.mjs  CV 페이지 → dist/cv.pdf
.github/workflows/     자동 빌드·배포
```

## 처음 한 번 필요한 설정

GitHub 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿔야 자동 배포가 동작합니다.
