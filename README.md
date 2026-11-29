# 천장우 (Jangwoo Cheon, Ph.D.) — 연구 포트폴리오

https://jangwoocheon.github.io

내용은 `src/data/`(YAML)와 `src/content/`(Markdown)에만 있습니다. 화면(웹 페이지)과 CV PDF는 이 내용으로 자동으로 만들어집니다.
`main` 브랜치에 push(또는 PR 병합)하면 GitHub Actions가 사이트와 CV PDF를 만들어 몇 분 뒤 배포합니다.
PR을 열면 배포 없이 빌드만 검사합니다.

## 페이지 구성

| 메뉴 | 주소 | 내용 | 내용 파일 |
|---|---|---|---|
| 소개 | `/` | 한 줄 소개, 실적 숫자, 핵심 역량, 대표 프로젝트, 소식, 이력 요약 | `profile.yaml`, `expertise.yaml`, `news.yaml` |
| 연구 | `/research/` | 분야별 연구 주제 (논문 발표 / 진행 중 / 과제 수행) | `src/content/research/<id>/index.md` |
| 프로젝트 | `/projects/` | 대표 프로젝트, 자체 프로젝트, 전체 참여 과제(분야 필터) | `projects.yaml`, `src/content/projects/<id>/index.md` |
| 논문 | `/publications/` | 분류별 논문 목록, 검색, 인용 복사 | `publications.yaml` |
| 강의 | `/teaching/` | 정규 강의, 특강·세미나·교육, 강의 가능 주제 | `teaching.yaml` |
| CV | `/cv/` | 전체 이력 한 장 + PDF (`/cv.pdf`) | 위 파일 전부 |

## 내용 고치기

| 고칠 내용 | 파일 |
|---|---|
| 이름, 소속, 연락처, 링크, 한 줄 소개, 소개 글, 연구 분야, 연구 협력 문의 | `src/data/profile.yaml` |
| 핵심 역량 (= 연구·과제 분야) | `src/data/expertise.yaml` |
| 소식 | `src/data/news.yaml` |
| 경력, 학력, 학술 활동 | `src/data/career.yaml` |
| 강의, 특강·세미나·교육, 강의 가능 주제 | `src/data/teaching.yaml` |
| 수상, 공인 검증, 특허·SW 등록 | `src/data/achievements.yaml` |
| 기술 역량 (도구·언어, CV에 표시) | `src/data/skills.yaml` |
| 참여 과제와 자체 프로젝트 (`kind: internal`이 자체 프로젝트) | `src/data/projects.yaml` |
| 논문 | `src/data/publications.yaml` |
| 프로젝트 상세 | `src/content/projects/<과제 id>/index.md` |
| 연구 주제 | `src/content/research/<연구 id>/index.md` |
| 프로필 사진 | `public/images/`에 넣고 `profile.yaml`의 `photo`에 파일명 |

- 날짜는 반드시 따옴표로 감싸 주세요 (`"2024.10"`). 따옴표가 없으면 숫자 2024.1로 바뀝니다.
- 글 안에서 `**굵게**`, `[글자](https://주소)`를 쓸 수 있습니다.
- 형식이 틀리거나 없는 id를 가리키면 빌드가 멈추고 어느 파일의 어느 항목이 문제인지 알려 줍니다.

## 새 연구 주제·프로젝트 상세 만들기

```
npm run new -- research <id>   # src/content/research/<id>/index.md 생성
npm run new -- project <id>    # src/content/projects/<id>/index.md 생성 (projects.yaml에 같은 id 필요)
```

- 템플릿(`templates/research.md`, `templates/project.md`)이 복사되고, 각 칸의 설명이 주석으로 들어 있습니다.
- 새 파일은 **초안**(`draft: true`)으로 시작합니다. 초안은 내 컴퓨터 미리 보기(`npm run dev`)에서만 보이고 배포 사이트와 CV PDF에는 나오지 않습니다. 다 채운 뒤 `draft: true` 줄을 지우면 공개됩니다.
- `projects.yaml`의 항목에도 `draft: true`를 붙일 수 있습니다. 그 과제를 가리키는 상세 페이지와 연구 주제의 연결도 함께 숨겨집니다.
- 초안은 사이트에서만 숨겨집니다. GitHub 저장소는 공개라 초안 파일과 그림도 저장소에서는 보이니, 공개하면 안 되는 자료는 넣지 마세요.

### 상세 페이지에 넣을 수 있는 것 (연구·프로젝트 공통)

| 칸 | 화면 |
|---|---|
| `metrics` | 위쪽의 큰 숫자. `source`에 논문 id를 적으면 "출처: 천장우 외 (2024)"가 붙음 |
| `pipeline` | 단계 상자를 화살표로 이은 흐름도 (3~5단계 권장, 모바일에서는 세로) |
| `figures` | 번호·설명·출처가 붙는 그림. 파일은 같은 폴더에 넣음. 어두운 화면에서도 흰 바탕 위에 표시 |
| `cover` | 위쪽(프로젝트는 카드에도)에 크게 보일 대표 그림 |
| `papers` | 관련 논문 목록 (`publications.yaml`의 id) |
| `links` | 데모 영상, 보도자료, 코드 등 외부 링크 |

- 연구 주제의 `projects`에 과제 id를 적으면, 그 과제 상세 페이지에 "관련 연구 주제"로 자동 연결됩니다.
- 연구 주제의 `status`: `published`(논문 발표), `ongoing`(진행 중), `project`(논문 없이 과제 안에서 수행한 연구).
- 그림 출처: 논문 그림은 `credit`에 논문을, 발주기관 자료는 공개 가능 여부를 먼저 확인해 주세요.

## 내 컴퓨터에서 미리 보기

```
npm install        # 처음 한 번
npm run dev        # http://localhost:4321 (초안 포함)
npm run build:all  # 배포용 빌드 + dist/cv.pdf 생성 (Edge 또는 Chrome 필요, 초안 제외)
```

## 구조

```
src/data/              내용 (YAML)
src/content/projects/  프로젝트 상세 (Markdown + 그림)
src/content/research/  연구 주제 (Markdown + 그림)
src/pages/             페이지: 소개(/), 연구(/research/), 프로젝트(/projects/), 논문(/publications/),
                       강의(/teaching/), CV(/cv/)
                       프로젝트 분야 필터는 주소로도 열림: /projects/?area=disaster
src/components/        공통 부품 (상단 메뉴, 논문 항목, 프로젝트 카드, 핵심 수치, 흐름도, 그림, 초안 표시)
src/layouts/           공통 틀 (검색·공유 미리보기 정보 포함)
src/styles/global.css  디자인 (라이트/다크, 모바일, 인쇄)
templates/             새 연구 주제·프로젝트 상세 템플릿
scripts/               CV PDF 만들기(build-pdf.mjs), 새 항목 만들기(new-entry.mjs)
.github/workflows/     자동 빌드·배포
```

## 처음 한 번 필요한 설정

GitHub 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿔야 자동 배포가 동작합니다. (2026-11 설정 완료)
