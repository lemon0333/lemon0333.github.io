---
title: 사이트를 새로 만들었습니다
slug: hello-new-site
date: 2026-12-16
category: dev
tags: [nextjs, github-pages, decap-cms]
summary: Next.js 정적 사이트 + GitHub Pages + Decap CMS로, 코드 없이 관리자 화면에서 글을 쓰고 배포하는 구조를 만든 기록.
draft: false
---

## 구조

- **Next.js (static export)** 로 빌드해 GitHub Pages에 올립니다.
- 글은 `content/posts/*.md` 마크다운 파일 하나하나입니다.
- `/admin` 의 **Decap CMS** 에서 GitHub 로그인 후 글을 쓰면, CMS가 저장소에 커밋하고 GitHub Actions가 자동으로 다시 배포합니다.

```ts
// 글 목록은 빌드 시점에 마크다운에서 읽어옵니다
const posts = getAllPosts().filter((p) => !p.draft);
```

앞으로 개발 기록과 트러블슈팅을 여기에 남깁니다.
