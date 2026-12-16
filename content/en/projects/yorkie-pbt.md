---
title: "Yorkie CRDT Convergence Testing"
slug: yorkie-pbt
category: Open Source · OSSCA
period: 2026.07 – 2026.11
org: "NIPA OSSCA"
result: "Counterexample found"
summary: "Introduced property-based tests to the Yorkie collaboration engine and found a convergence bug in concurrent array move operations."
stack: [TypeScript, Property-based Testing, CRDT]
color: "#e9f2d0"
mark: "yorkie"
featured: false
order: 6
---

Wrote property-based tests that throw large numbers of random operations at the engine, found a counterexample where concurrent array `move` operations fail to converge, and reported it with a minimal reproduction.
