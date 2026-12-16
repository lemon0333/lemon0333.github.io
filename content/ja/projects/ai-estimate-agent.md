---
title: "AI見積書生成エージェント"
slug: ai-estimate-agent
category: AI · Backend
period: 2026.03 – 2026.06
org: "Epicar"
result: "10分 → 1分"
summary: "車両番号だけで事故見積書の下書きを自動作成する ReAct ベースのエージェント。AIは次の行動だけを選び、実行は Python が制御します。"
stack: [Python, FastAPI, Claude API, ReAct, SSE]
color: "#157347"
mark: "ESTIMATE.AI"
featured: true
order: 1
---

## 課題

事故見積書の作成には AOS・社内API・整備工場への連絡を行き来しながら、車台番号・保険会社・部品を手入力する必要があり、1件あたり10分かかっていました。

## アプローチ

- Claude が各ステップで **8つのツールアクションから1つだけを選び**、社内DB・AOS・事故履歴APIの呼び出しはすべて Python コードが実行する ReAct ループを設計しました。
- 各ステップの進行は **SSE で UI にストリーミング**し、ユーザーが確認するまで何も保存しません。

## 結果

車両番号を入力するだけで見積書の下書きが完成し、人は確認するだけになりました。作成時間 **10分 → 1分**。
