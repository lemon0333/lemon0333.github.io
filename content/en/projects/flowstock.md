---
title: "flowstock — Stock News Relation Graph"
slug: flowstock
category: Cloud Native · Personal
period: 2026
org: "Personal"
result: "2.75s → 0.4s"
summary: "A news analysis service running on a homelab k3s cluster. Found the bottleneck with distributed tracing and made responses ~7× faster."
stack: [Kotlin, Spring Boot, FastAPI, LangChain, k3s, Traefik, Jaeger]
color: "#3a9d6a"
mark: "flowstock"
featured: false
order: 4
---

## Setup

Runs on a homelab k3s cluster behind Traefik and Cloudflare Tunnel. Auth/CRUD in Kotlin Spring Boot, analysis in FastAPI + LangChain + Claude, storage in PostgreSQL · Redis, frontend on S3 + CloudFront.

## Performance

Traced slow endpoints with Jaeger and OpenTelemetry and found an uninstrumented AI service was the cause. Parallelized sequential RSS collection with asyncio and added a 60-second TTL cache, cutting responses from **2.75s to 0.4s**.
