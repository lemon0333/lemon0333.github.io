---
title: "オープンソース貢献 — Argo CD · AWS CDK · Datadog"
slug: oss-contributions
category: Open Source
period: 2025 – 2026
org: "Open Source"
result: "16 PRs merged"
summary: "GitOps・IaC・オブザーバビリティツールの信頼性バグを再現し、回帰テストとともに修正しました。"
stack: [TypeScript, Go, Helm, Jest, Kubernetes]
color: "#ffd84d"
mark: "16 PRs"
featured: true
order: 3
---

## Argo CD · 6件

- 公式 Helm チャート(argo-helm)の config checksum アノテーションの範囲を `data`/`stringData` に絞り、チャートのバージョンを上げるだけで全 Pod が再起動する問題を修正
- TLS 証明書 ConfigMap ボリュームを optional にし、Pod が `ContainerCreating` で止まる問題を解決
- VPA `startupBoost`、nonroot イメージ、SSO ルート CA のオプションを追加
- マルチソースアプリでプラグインの環境変数が空になるバグを修正

## AWS CDK CLI · 7件

- 検証失敗後に `cdk diff` がスタックを `REVIEW_IN_PROGRESS` に残す問題を修正
- `cdk gc` の ECR 権限エラーを可視化し、進捗が NaN になるバグを修正
- `--proxy` と `cdk acknowledge` の入力検証、`cdk import` の `--notification-arns` を追加

## Datadog · 3件

- terraform-provider-datadog の恒常的な diff と "inconsistent result after apply" エラーを修正
- dd-trace-go で本文のない Elasticsearch レスポンスのエラーメッセージが空になる問題を修正
