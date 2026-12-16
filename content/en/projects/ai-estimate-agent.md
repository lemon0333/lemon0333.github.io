---
title: "AI Estimate Agent"
slug: ai-estimate-agent
category: AI · Backend
period: 2026.03 – 2026.06
org: "Epicar"
result: "10 min → 1 min"
summary: "A ReAct agent that drafts accident repair estimates from just a license plate number. The AI only picks the next action; Python controls execution."
stack: [Python, FastAPI, Claude API, ReAct, SSE]
color: "#157347"
mark: "ESTIMATE.AI"
featured: true
order: 1
---

## Problem

Drafting an accident estimate meant jumping between AOS, internal APIs and calls to repair shops, typing VINs, insurers and parts by hand — about 10 minutes per estimate.

## Approach

- Designed a ReAct loop where Claude **picks one of eight tool actions** at each step, while all calls to the internal DB, AOS and accident-history API are executed by Python code.
- Each step is **streamed to the UI over SSE**, and nothing is saved until the user confirms.

## Result

Enter a plate number and a draft estimate is ready for review. Drafting time went from **10 minutes to 1 minute**.
