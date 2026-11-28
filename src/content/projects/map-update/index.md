---
# 폴더 이름(map-update)이 src/data/projects.yaml의 id와 같아야 과제 정보(기간·발주기관·역할)와 연결됩니다.
title: 다차원/다시점 공간데이터 기반 국토정보 변화인식 및 자동갱신 기술개발   # 카드·상세 제목 (공식 과제명이 길 때)
order: 1          # 대표 프로젝트 카드 순서
summary: 항공정사영상과 수치지도 간 의미론적 분할·경계 보정 기반 건물/도로 변화탐지 및 자동 갱신 파이프라인 설계·개발
tags: [GeoAI, 변화탐지, 수치지도 갱신, DINOv3 · Mamba]
papers: [bui2026edge, lee2026roada, lee2025building, lee2025automatic, lee2026local, lee2026automated, lee2026roadb, bui2025promptable, lee2025automated]
# cover: ./cover.png   # 카드와 상세 상단에 쓸 대표 이미지 (이 폴더에 넣고 주석 해제)
# metrics:          # (선택) 핵심 수치 — 상세 페이지 위쪽에 큰 숫자로 표시
#   - value: "○○%"             # 예시 — 실제 값으로 바꿔 주세요
#     label: 건물 변화탐지 F1
#   - value: "○○분"
#     label: 1개 도엽 처리 시간
---

## 연구 배경 및 해결 과제

기존 수치지도의 건물·도로 객체 갱신은 수작업 판독에 의존해 비용과 시간이 과다 소요되며,
촬영 시기·각도 차이로 인한 기하 오차 및 오탐이 빈번히 발생합니다.

## 제안 방법론 및 핵심 기여

맥락·경계 인식 세그멘테이션(Context- and Boundary-Aware Segmentation), 국소 순위 기반 보정(Local Rank-Based Calibration),
Graph-Cut 정밀화 및 DINOv3·Mamba 계층 아키텍처를 결합한 변화탐지 파이프라인을 설계했습니다.

## 주요 성과

- IEEE JSTARS(SCIE) 1편, Korean Journal of Remote Sensing 3편, ISPRS 2026 3편, IGARSS 2025 2편 게재
- 수치지도 묘사 오류 자동 검증 및 변화 객체 추출 자동화 달성
