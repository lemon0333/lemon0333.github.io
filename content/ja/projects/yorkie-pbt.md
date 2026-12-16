---
title: "Yorkie CRDT 収束性の検証"
slug: yorkie-pbt
category: Open Source · OSSCA
period: 2026.07 – 2026.11
org: "NIPA OSSCA"
result: "反例を発見"
summary: "協調編集エンジン Yorkie に property-based テストを導入し、並行する配列 move 操作の収束不一致を見つけました。"
stack: [TypeScript, Property-based Testing, CRDT]
color: "#e9f2d0"
mark: "yorkie"
featured: false
order: 6
---

ランダムな操作を大量に投げる property-based テストを書き、並行する配列 `move` 操作で収束が崩れる反例を見つけ、最小再現例とともにイシューを報告しました。
