---
title: AI 견적서 생성 에이전트
slug: ai-estimate-agent
category: AI · Backend
period: 2026.03 – 2026.06
org: 에픽카
result: 10분 → 1분
summary: 차량번호 하나로 사고 견적서 초안을 자동 작성하는 ReAct 기반 에이전트. AI는 다음 행동만 고르고, 실행은 Python이 통제합니다.
stack: [Python, FastAPI, Claude API, ReAct, SSE]
color: "#2f4bff"
mark: "ESTIMATE.AI"
featured: true
order: 1
---

## 문제

사고 견적서를 만들려면 AOS·사내 API·정비소 연락을 오가며 차대번호·보험사·부품을 수기 입력해야 했고, 건당 10분이 걸렸습니다.

## 접근

- Claude가 매 단계 **8개 툴 액션 중 하나만 고르고**, 내부 DB · AOS · 사고이력 API 호출은 전부 Python 코드가 실행하는 ReAct 루프로 설계했습니다.
- 단계별 진행은 **SSE로 UI에 스트리밍**하고, 사용자가 확인하기 전에는 아무것도 저장하지 않습니다.

## 결과

차량번호만 입력하면 견적서 초안이 작성되고 사람은 검수만 합니다. 작성 시간 **10분 → 1분**.
