---
# 폴더 이름(map-update)이 src/data/projects.yaml의 id와 같아야 과제 정보(기간·발주기관·역할)와 연결됩니다.
title: 다차원/다시점 공간데이터 기반 국토정보 변화인식 및 자동갱신 기술개발   # 카드·상세 제목 (공식 과제명이 길 때)
order: 1          # 대표 프로젝트 카드 순서
summary: 항공정사영상과 수치지도 간 의미론적 분할·경계 보정 기반 건물/도로 변화탐지 및 자동 갱신 파이프라인 설계·개발
tags: [GeoAI, 변화탐지, 수치지도 갱신, SegFormer · SAM 2]
papers: [bui2026edge, lee2026roada, lee2025building, lee2025automatic, cheon2024, lee2026local, lee2026automated, lee2026roadb, bui2025promptable, lee2025automated]
# 관련 연구 주제는 연구 주제 파일의 projects에 map-update를 적은 것이 자동으로 연결됩니다.
metrics:
  - value: "약 75%"
    label: 전수 검수 대비 검토 대상 감소 (건물 묘사 오류 검증)
    source: lee2025automatic
  - value: "28.47% → 15.33%"
    label: 붙어 있는 건물이 하나로 분할되는 비율
    source: lee2025building
  - value: "6 cm"
    label: 지상기준점 패치 기반 드론 영상 자동 지오레퍼런싱 정확도
    source: cheon2024
pipeline:
  - title: 데이터 구축
    detail: 항공정사영상·수치지도, 변화탐지 학습 데이터 자동 생성
  - title: 건물·도로 분할
    detail: 문맥·경계 인식 분할, 붙은 건물 분리
  - title: 지도와 비교
    detail: 변화 유형 분류, 묘사 오류 후보 검출
  - title: 갱신 지원
    detail: 검수자에게 변화·오류 후보만 제시
# cover: ./cover.png   # 카드와 상세 위쪽에 쓸 대표 그림 (이 폴더에 넣고 주석 해제)
---

## 과제 목표

기존 수치지도의 건물·도로 객체 갱신은 수작업 판독에 의존해 비용과 시간이 과다 소요되며,
촬영 시기·각도 차이로 인한 기하 오차 및 오탐이 빈번히 발생합니다.
항공정사영상과 수치지도를 자동으로 비교해 바뀐 곳과 잘못 그려진 곳을 찾아내, 국토정보 갱신을 효율화하는 것이 목표입니다.

## 맡은 일

과제에서 총괄과 핵심 알고리즘 리드를 맡아 건물·도로 분할, 변화탐지, 수치지도 검증 연구에 참여했습니다.

## 수행 내용

맥락·경계 인식 세그멘테이션(Context- and Boundary-Aware Segmentation), 국소 순위 기반 보정(Local Rank-Based Calibration),
Graph-Cut 정밀화를 결합한 건물 변화탐지·묘사 오류 검증 방법과, 지도·영상 비교 기반 도로 변화탐지 모델을 개발했습니다.
자세한 방법과 결과는 아래 관련 연구 주제에 정리했습니다.

## 성과

- IEEE JSTARS(SCIE) 1편, 대한원격탐사학회지(KJRS) 4편, ISPRS 2026 3편, IGARSS 2025 2편 게재
- 수치지도 묘사 오류 자동 검증 및 변화 객체 추출 자동화 달성
