---
title: Yorkie CRDT 수렴성 검증
slug: yorkie-pbt
category: Open Source · OSSCA
period: 2026.07 – 2026.11
org: NIPA OSSCA
result: 반례 발견
summary: 협업 엔진 Yorkie에 property-based 테스트를 도입해 동시 배열 move 연산의 수렴 불일치를 찾았습니다.
stack: [TypeScript, Property-based Testing, CRDT]
color: "#e9f2d0"
mark: "yorkie"
featured: false
order: 6
---

무작위 연산을 대량으로 던지는 property-based 테스트를 작성해, 동시 배열 `move` 연산에서 수렴이 깨지는 반례를 찾고 최소 재현 예시로 이슈를 리포트했습니다.
