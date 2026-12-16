---
title: RAG 기반 Text2SQL
slug: rag-text2sql
category: AI · Data
period: 2026.03 – 2026.06
org: 에픽카
result: 30s → 3–5s
summary: 비개발자가 자연어로 데이터를 직접 조회하는 LangGraph 파이프라인. pgvector 하이브리드 검색과 관측성까지 함께 구축했습니다.
stack: [Python, LangGraph, PostgreSQL, pgvector, AWS Bedrock, OpenTelemetry, Grafana]
color: "#111111"
mark: "TEXT→SQL"
featured: true
order: 2
---

## 문제

대시보드에 없는 쿼리를 매번 개발자에게 요청해야 했고, 표현이 조금만 달라도 엉뚱한 테이블을 참조했습니다.

## 접근

- **Planner → Generator → Validator → Executor** LangGraph 파이프라인. 실패 시 DB 에러를 넣어 최대 3회 재시도.
- 검색: pgvector 하이브리드(벡터 70% + 전문 검색 30%), FK 기반 테이블 확장, 쿼리 재작성, LLM 리랭킹, 승인된 쿼리 few-shot.
- 요청마다 띄우던 CLI 서브프로세스를 **Bedrock Converse API + 프롬프트 캐싱**으로 교체.
- OpenTelemetry + Grafana/Tempo/Loki로 12개 패널 대시보드와 5개 알림, context-precision 지표 추가.

## 결과

응답 시간 **30초 이상 → 3–5초**. 벡터 저장소를 OpenSearch에서 pgvector로 이전하고 로그 DB를 운영 RDS에서 분리했습니다.
