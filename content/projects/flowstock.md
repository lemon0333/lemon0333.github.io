---
title: flowstock — 주식 뉴스 관계 그래프
slug: flowstock
category: Cloud Native · Personal
period: 2026
org: Personal
result: 2.75s → 0.4s
summary: 홈랩 k3s 클러스터에서 운영하는 뉴스 분석 서비스. 분산 트레이싱으로 병목을 찾아 응답을 7배 줄였습니다.
stack: [Kotlin, Spring Boot, FastAPI, LangChain, k3s, Traefik, Jaeger]
color: "#3a9d6a"
mark: "flowstock"
featured: false
order: 4
---

## 구성

홈랩 k3s 클러스터에서 Traefik과 Cloudflare Tunnel 뒤로 운영합니다. 인증/CRUD는 Kotlin Spring Boot, 분석은 FastAPI + LangChain + Claude, 저장소는 PostgreSQL · Redis, 프론트는 S3 + CloudFront.

## 성능 개선

Jaeger와 OpenTelemetry로 느린 엔드포인트를 추적해 계측되지 않던 AI 서비스가 원인임을 찾았고, 순차 RSS 수집을 asyncio로 병렬화하고 60초 TTL 캐시를 붙여 **2.75초 → 0.4초**로 줄였습니다.
