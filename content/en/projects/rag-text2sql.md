---
title: "RAG-based Text2SQL"
slug: rag-text2sql
category: AI · Data
period: 2026.03 – 2026.06
org: "Epicar"
result: "30s → 3–5s"
summary: "A LangGraph pipeline that lets non-developers query data in plain language, built together with pgvector hybrid search and observability."
stack: [Python, LangGraph, PostgreSQL, pgvector, AWS Bedrock, OpenTelemetry, Grafana]
color: "#13201a"
mark: "TEXT→SQL"
featured: true
order: 2
---

## Problem

Any query not on a dashboard had to go through a developer, and slightly different wording often sent the model to the wrong tables.

## Approach

- A **Planner → Generator → Validator → Executor** LangGraph pipeline that feeds DB errors back and retries up to 3 times.
- Retrieval: pgvector hybrid search (70% vector + 30% full-text), FK-based table expansion, query rewriting, LLM reranking, and few-shot examples from approved queries.
- Replaced a per-request CLI subprocess with the **Bedrock Converse API + prompt caching**.
- Instrumented with OpenTelemetry + Grafana/Tempo/Loki: a 12-panel dashboard, 5 alerts, and a context-precision metric.

## Result

Response time went from **30+ seconds to 3–5 seconds**. Migrated the vector store from OpenSearch to pgvector and split the log DB from the production RDS.
