---
# ─────────────────────────────────────────────────────────────
# 연구 주제 템플릿 — npm run new -- research <id> 로 복사됩니다.
# 위치: src/content/research/<id>/index.md   (id = 영문 소문자·숫자·하이픈, 주소에 쓰임: /research/<id>/)
# 그림 파일은 이 파일과 같은 폴더에 넣습니다.
# ─────────────────────────────────────────────────────────────
draft: true            # 초안: 미리 보기에서만 보임. 다 채우면 이 줄을 지우세요.

title: 연구 주제 이름
summary: 한 줄 요약 — 무엇을, 어떻게, 어떤 결과까지 (목록과 검색 결과에 표시)
area: change           # 분야 1개: change, georef, disaster, 3d, positioning (src/data/expertise.yaml)
status: published      # published(논문 발표) | ongoing(진행 중) | project(과제 수행 — 논문 없이 과제 안에서 수행)
period: "2024 – 현재"
order: 10              # 같은 분야 안에서 위에서부터 보일 순서 (작을수록 위)
role: 알고리즘 설계·구현  # (선택) 이 연구에서 맡은 일
keywords: [핵심어1, 핵심어2]

projects: []           # 관련 과제 id (src/data/projects.yaml)
papers: []             # 관련 논문 id (src/data/publications.yaml)

# (선택) 핵심 수치 — 큰 숫자로 표시. source에 논문 id를 적으면 "출처"가 붙습니다. 예시 줄의 # 를 지우면 됩니다.
metrics:
#  - value: "0.5 m"
#    label: 지오레퍼런싱 위치 오차 (RMSE)
#    source: cheon2024

# (선택) 방법 흐름도 — 3~5단계를 권장. detail은 한 줄.
pipeline:
#  - title: 입력 데이터
#    detail: 드론 영상, 지상기준점 패치
#  - title: 처리 1
#  - title: 결과

# (선택) 그림 — 같은 폴더의 파일. 저장소가 공개라 초안이어도 GitHub에서 보이니, 공개하면 안 되는 자료는 넣지 마세요.
#        예시 줄의 # 를 지우면 바로 쓸 수 있습니다. 논문 그림이면 credit에 출처를 적어 주세요.
figures:
#  - src: ./result.png
#    caption: 결과 예시 — 무엇을 보여 주는 그림인지 한 문장
#    credit: 천장우 외 (2024), 대한원격탐사학회지

# cover: ./cover.png   # (선택) 위쪽에 크게 보일 대표 그림

links: []              # (선택) 데모 영상·코드 등 — { label: 데모 영상, url: https://... }
---

## 문제

어떤 현장의 어떤 어려움을 풀려고 했는지 2~3문장. (누가, 언제, 왜 곤란한가)

## 방법

핵심 아이디어와 처리 과정. 흐름도에 없는 설명을 적습니다.

## 결과

정량 결과(정확도, 처리 시간 등)와 그 의미. 수치는 실험 조건과 함께.

## 활용과 다음 단계

실제로 쓰인 곳, 남은 한계, 이어지는 연구.
