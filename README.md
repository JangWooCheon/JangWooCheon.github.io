# Jangwoo Cheon (천장우) — Academic & R&D Portfolio (v2)

A-Style(좌측 고정 프로필 사이드바 + 멀티 페이지 구조) 기반의 개인 연구자 포트폴리오 웹사이트 v2입니다.

## v2 반영 사항
1. **프로젝트 상세 모달 & 결과 이미지 뷰어 (`projects.html`):** 프로젝트 카드 클릭 시 문제 정의, 제안 방법론·기여 내용, 성과 요약 및 결과 이미지를 크게 보여주는 팝업 모달 지원
2. **타이포그래피 & 마이크로 인터랙션 (`assets/css/style.css`):** `Pretendard` + `Inter` + `JetBrains Mono` 폰트 조합, 상단 스크롤 진행 바, 카드 호버 애니메이션 적용
3. **원클릭 A4 PDF 인쇄 모드 (`PDF 저장` 버튼):** 상단 `PDF 저장` 버튼 클릭 시 사이드바·네비게이션·검색창을 숨기고 깔끔한 A4 학술 이력서 레이아웃으로 출력

## 폴더 및 파일 구조
- `index.html`: About, Research Interests, News, Experience, Education
- `skills.html`: Technical Skills, Patents & SW, Official Verification (TTA 등), Awards
- `projects.html`: 인터랙티브 상세 모달이 포함된 주요 프로젝트 쇼케이스 및 전체 과제 표
- `publications.html`: 학술지·학술대회 논문 검색/필터링 및 인용문 복사
- `teaching.html`: 대학원·학부 강의 이력 및 학술/대외 활동
- `assets/css/style.css`: 타이포그래피, 인터랙션, 모달 및 `@media print` A4 스타일시트
- `assets/js/site.js`: 좌측 고정 프로필 사이드바(`PROFILE_CONFIG`), 상단 네비게이션 및 인쇄 트리거
- `assets/img/`: 프로필 사진(`profile.jpg`) 및 프로젝트 결과 이미지 보관 폴더
