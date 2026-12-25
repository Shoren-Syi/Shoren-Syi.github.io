---
title: "Bulkhead Security Governance for Small Teams: Dual-Box Isolation and Bounded Agent Authorization"
abstract: "Adapted from the public Canghelm v0.5.0 methodology proposal, this note outlines how small teams and solo developers can assume partial compromise and constrain automated AI agent risk through strict module boundaries, dual-box information isolation, and dual-channel human authorization."
date: 2026-12-01
lang: en
routeSlug: bulkhead-security-for-ai-agents
category: security
tags: ["Security Governance", "Bulkhead", "AI Agent", "Least Privilege"]
readingMinutes: 5
featured: true
relatedProjects: ["canghelm"]
---

## 1. Premise: Designing Under Assumed Partial Compromise

Small teams and independent developers rarely operate full-scale security operations centers, yet increasingly deploy automation scripts and tool-using AI agents alongside sensitive systems. [`Canghelm`](https://github.com/Shoren-Syi/canghelm) (`v0.5.0` methodology proposal) frames its approach around four core principles:

> Contain risk through structural isolation, reduce operational cost through unified convergence, constrain machine behavior through bounded authorization, and preserve final control through administrator sovereignty.

Canghelm is explicitly positioned as a **reference design methodology** rather than a production security guarantee. Its specification distinguishes between *decided* principles (permission boundaries and dual-box separation), *suggested* teaching implementations (an in-memory Python stdlib model), and *open* production details (real authentication, key operations, network isolation, and independent executors).

## 2. Three Restricted Paths and the Dual-Box Boundary

```text
External Request ──► Baseline Defense & Sandbox ──► Business API & Core Data
        │                                                    │
        └─────────────► Fixed Encrypted Errors ◄─────────────┘
                                 │
                                 ▼
                   Cryptographic Bucket (no LLM translation)
                                 │ minimal structured events
                                 ▼
                   State & Scheduler ──► Bounded Agent ──► Action Request ──► Per-Call Auth Executor
                                                                                       ▲
                   Human Administrator ─────── Auth + Dual-Channel Temp Grant ─────────┘
```

Four structural invariants hold the architecture together:

1. **Module isolation**: business logic, defense, translation, evidence, and administration run under distinct identities and never inherit parent credentials.
2. **Dual-box information boundary**: automation consumes only sanitized minimal structured events from the cryptographic bucket (without free-form LLM translation), while full raw logs remain inside an administrator-only evidence vault.
3. **Bounded agent authority**: the AI agent may analyze state and submit pre-authorized action requests, but cannot modify business code, inspect the evidence vault, or escalate its own privileges.
4. **Administrator sovereignty & heartbeat lock**: exceptional actions require independent dual-channel human approval, and repeated anomalies in the external heartbeat loop fail closed into manual lockout.

## 3. Verifiable In-Memory Teaching Model

To keep the design concrete without conflating pedagogy with production cryptography, the repository includes a zero-dependency Python 3.11+ standard-library model (`examples/minimal`):

```bash
python examples/minimal/demo.py
python examples/minimal/heartbeat.py
python examples/minimal/sessions.py
python -m unittest discover -s examples/minimal -p "test_*.py" -v
```

By deliberately omitting live networking and production crypto, the minimal model isolates the core research questions: **permission matrices, fail-closed loops, and strict information boundaries**.
