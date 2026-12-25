---
title: "Why Deterministic Storage Can Outperform Vector Databases: SQLite FTS5, Temporal Ledgers, and Prefix Caching"
abstract: "Drawing on public engineering documentation from hippo-proxy and Xujie Memory, this note examines why SQLite WAL, FTS5 BM25, bi-temporal fact intervals, and prefix-stable packing (A→B→C→D→E→Anchor) can outperform heavy vector stacks on footprint, auditability, and KV-cache efficiency in single-user and local-agent workloads."
date: 2026-12-24
lang: en
routeSlug: deterministic-llm-memory
category: memory
tags: ["LLM Memory", "SQLite FTS5", "Prefix Cache", "MCP"]
readingMinutes: 6
featured: true
relatedProjects: ["hippo-proxy", "dsh-plugin-xujie-memory"]
---

## 1. Problem Framing

When adding long-term memory to large language models, the default reflex is often a full vector stack: containerized services, a vector database, a dedicated embedding model, and flat Top-K semantic lookup. In personal desktops, local coding agents, and cost-sensitive multi-turn workflows, that stack introduces three recurring trade-offs:

1. **Operational overhead**: running a persistent embedder and vector index routinely consumes gigabytes of RAM or a dedicated GPU.
2. **KV prefix-cache churn**: inserting reshuffled semantic snippets near the top of the prompt repeatedly invalidates prefix caches, increasing latency and token cost.
3. **Brittle temporality and negation**: fuzzy cosine similarity struggles to distinguish superseded facts (*"previously lived in A"*) from current state (*"now lives in B"*), and flat Top-K retrieval lets stale noise crowd the context window.

## 2. Architectural Choices

In [`hippo-proxy`](https://github.com/Shoren-Syi/hippo-proxy)—and the DeepSeek Harness plugin [`dsh-plugin-xujie-memory`](https://github.com/Shoren-Syi/dsh-plugin-xujie-memory) built on the same single-repo kernel—we favor deterministic local primitives:

| Capability | Vector DB + Embeddings | `hippo-proxy` (SQLite WAL + FTS5) |
| :--- | :--- | :--- |
| Runtime footprint | Docker + Vector DB + Embedder (GBs) | Single SQLite file · `59 MB` peak RAM · `0 GPU` |
| KV prefix cache | Frequently busted by reshuffled chunks | Preserved (~`72%` hit) via `A→B→C→D→E→Anchor` packing |
| Dates & negations | Fuzzy cosine false positives | Deterministic FTS5 BM25 + temporal ledger |
| Forgetting & audit | Flat Top-K (stale noise accumulates) | Ebbinghaus decay (`hot / warm / cold`) + live `/board` |

### Prefix-Stable Context Packing

To keep the LLM prefix cache intact across turns, `hippo-proxy` orders prompt blocks strictly from most static to most volatile:

```text
A: Persona  →  B: Cards  →  C: Pinned / Facts  →  D: Memory  →  E: Dynamic  →  Anchor
```

By isolating volatile material toward the tail and reusing block `D` when unchanged, long sessions avoid unnecessary prefix invalidation.

### Temporal Fact Ledgers and Ebbinghaus Decay

Real-world facts evolve over time rather than existing as timeless vectors. Single-valued attributes are recorded with `[valid_from, valid_to)` intervals, enabling point-in-time queries (`--at`) without leaving contradictory claims active simultaneously (`0.000` contradictions in documented benchmarks).

Meanwhile, importance-scaled half-lives (`3d / 30d / 180d`) gently transition older details across `hot → warm → cold` tiers while reinforcing recalled items. Explicit temporal cues (*"before"*, *"back then"*) penetrate cold storage, so forgetting acts as attenuation rather than destructive deletion.

### Verbatim Anchoring and Idle-Free Maintenance

Extracted memories remain anchored to raw utterances (`raw`), allowing direct human verification inside the bilingual 3D memory board (`/board`). Local maintenance and daily `VACUUM INTO` backups run with `0` idle LLM calls.

## 3. Documented Benchmark Figures

The following measurements are cited directly from the public `hippo-proxy` and `dsh-plugin-xujie-memory` READMEs and benchmark documentation:

- **Footprint & retrieval latency**: `59 MB` peak RAM, `0 GPU`, and `8.88 ms` p50 FTS5 BM25 retrieval.
- **LoCoMo**: `R@20 = 76.2%` with `96.2%` token savings.
- **200-turn recall**: `100%` recall with `-83.1%` token reduction.

## 4. Scope and Trade-Offs

Deterministic lexical and temporal storage is not a universal replacement for dense semantic embeddings. Corpora dominated by cross-lingual paraphrases without shared surface tokens still benefit from semantic retrieval. Yet when **reproducibility, auditability, minimal hardware footprint, and KV-cache stability** dominate the design constraints, SQLite WAL, FTS5 BM25, and explicit time intervals form a remarkably coherent foundation.
