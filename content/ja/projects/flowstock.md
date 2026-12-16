---
title: "flowstock — 株式ニュース関係グラフ"
slug: flowstock
category: Cloud Native · Personal
period: 2026
org: "Personal"
result: "2.75秒 → 0.4秒"
summary: "ホームラボの k3s クラスタで運用するニュース分析サービス。分散トレーシングでボトルネックを見つけ、応答を約7倍高速化しました。"
stack: [Kotlin, Spring Boot, FastAPI, LangChain, k3s, Traefik, Jaeger]
color: "#3a9d6a"
mark: "flowstock"
featured: false
order: 4
---

## 構成

ホームラボの k3s クラスタ上で Traefik と Cloudflare Tunnel の背後で運用しています。認証/CRUD は Kotlin Spring Boot、分析は FastAPI + LangChain + Claude、ストレージは PostgreSQL · Redis、フロントは S3 + CloudFront。

## パフォーマンス改善

Jaeger と OpenTelemetry で遅いエンドポイントを追跡し、計測されていなかったAIサービスが原因だと特定しました。逐次的な RSS 収集を asyncio で並列化し、60秒 TTL キャッシュを追加して **2.75秒 → 0.4秒** に短縮しました。
