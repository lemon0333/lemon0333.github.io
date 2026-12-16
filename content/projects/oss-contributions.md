---
title: 오픈소스 기여 — Argo CD · AWS CDK · Datadog
slug: oss-contributions
category: Open Source
period: 2025 – 2026
org: Open Source
result: 16 PRs merged
summary: 쿠버네티스 GitOps, IaC, 관측성 도구의 신뢰성 버그를 재현하고 회귀 테스트와 함께 고쳤습니다.
stack: [TypeScript, Go, Helm, Jest, Kubernetes]
color: "#ffd84d"
mark: "16 PRs"
featured: true
order: 3
---

## Argo CD · 6건

- 공식 Helm 차트(argo-helm)의 config checksum 어노테이션 범위를 `data`/`stringData`로 좁혀, 차트 버전만 올려도 파드 전체가 재시작되던 문제 수정
- TLS 인증서 ConfigMap 볼륨을 optional로 바꿔 파드가 `ContainerCreating`에 멈추던 문제 해결
- VPA `startupBoost`, nonroot 이미지, SSO 루트 CA 옵션 추가
- 멀티소스 앱에서 플러그인 환경변수가 빈 값으로 보이던 버그 수정

## AWS CDK CLI · 7건

- 검증 실패 후 `cdk diff`가 스택을 `REVIEW_IN_PROGRESS`에 남기던 문제 수정
- `cdk gc`의 ECR 권한 에러 노출, 진행률 NaN 버그 수정
- `--proxy`, `cdk acknowledge` 입력 검증, `cdk import --notification-arns` 추가

## Datadog · 3건

- terraform-provider-datadog의 영구 diff와 "inconsistent result after apply" 에러 수정
- dd-trace-go에서 본문 없는 Elasticsearch 응답의 빈 에러 메시지 수정
