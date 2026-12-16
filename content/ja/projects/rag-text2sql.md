---
title: "RAG ベースの Text2SQL"
slug: rag-text2sql
category: AI · Data
period: 2026.03 – 2026.06
org: "Epicar"
result: "30秒 → 3–5秒"
summary: "非エンジニアが自然言語で直接データを照会できる LangGraph パイプライン。pgvector ハイブリッド検索とオブザーバビリティも合わせて構築しました。"
stack: [Python, LangGraph, PostgreSQL, pgvector, AWS Bedrock, OpenTelemetry, Grafana]
color: "#13201a"
mark: "TEXT→SQL"
featured: true
order: 2
---

## 課題

ダッシュボードにないクエリは毎回エンジニアに依頼する必要があり、少し表現が違うだけで誤ったテーブルを参照していました。

## アプローチ

- **Planner → Generator → Validator → Executor** の LangGraph パイプライン。失敗時は DB エラーを渡して最大3回リトライ。
- 検索: pgvector ハイブリッド検索(ベクトル70% + 全文検索30%)、FK ベースのテーブル拡張、クエリ書き換え、LLM リランキング、承認済みクエリの few-shot。
- リクエストごとに起動していた CLI サブプロセスを **Bedrock Converse API + プロンプトキャッシュ**に置き換え。
- OpenTelemetry + Grafana/Tempo/Loki で12パネルのダッシュボード、5つのアラート、context-precision 指標を追加。

## 結果

応答時間 **30秒以上 → 3–5秒**。ベクトルストアを OpenSearch から pgvector へ移行し、ログDBを本番 RDS から分離しました。
