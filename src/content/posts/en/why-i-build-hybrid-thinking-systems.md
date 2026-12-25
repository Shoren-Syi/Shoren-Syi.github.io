---
title: "Why I Work on Hybrid Thinking, Deterministic Memory, and Four-Valued Evidence"
abstract: "An overview of my overarching, currently unreleased research direction (BipH-JLA) and the thinking behind it: why a single black-box LLM struggles to combine ideation, verification, and durable state—and why unknown ≠ refutation, recall ≠ authorization, and strict falsification matter."
date: 2026-12-25
lang: en
routeSlug: why-i-build-hybrid-thinking-systems
category: notes
tags: ["BipH-JLA", "Hybrid Thinking", "Epistemology", "Research Direction"]
readingMinutes: 5
featured: true
relatedProjects: ["hippo-proxy", "dsh-plugin-xujie-memory", "omniforge-studio", "canghelm"]
---

## 1. What Feels Broken Today

Most AI applications follow the same default pattern: cram intent understanding, long-term memory, state tracking, tool calls, and self-verification into a single large language model context window—and patch failures with longer prompts or heavier vector stacks.

That looks impressive in demos, yet under sustained real-world use three structural flaws keep resurfacing:

1. **No epistemic boundary**: when evidence is missing, timed out, or contradictory, the system still prefers producing a confident-sounding guess.
2. **Conflating recall with authority**: a fragment retrieved from an old conversation is easily mistaken for current truth—or worse, for permission to act.
3. **No gate against unnecessary complexity**: elaborate modules often stay enabled simply because they sound clever, even when they fail to beat simple baselines.

## 2. Overarching Direction: BipH-JLA (Unreleased)

My overarching research direction is **BipH-JLA**, a hybrid thinking architecture that is currently unreleased. This note records only the conceptual framing and principles—not private implementation details or raw validation corpora.

Rather than chasing a single omniscient model, it separates thinking into explicit, bounded modules:

- **Abstraction & aesthetic layer**: extracting invariants, candidate mechanisms, and evaluative taste;
- **Left hemisphere (LLM + verifiers)**: decomposing claims, checking sources, and executing deterministic validation;
- **Right hemisphere (predictive observation)**: tracking dynamics and prioritizing what to inspect next;
- **Hippocampus (external memory)**: storing traceable facts and episodes with explicit time and version boundaries;
- **Controller**: deciding when to inspect further and when to stop under a finite budget.

Every module consumes a consistent, permission- and time-filtered view rather than an unfiltered transcript.

## 3. Four-Valued Evidence and Three Working Rules

More important than the module diagram is the epistemic contract underneath—encoding support and refutation as `(s, r) ∈ {0, 1}²`:

| State | Meaning | Expected System Behavior |
| :--- | :--- | :--- |
| `UNKNOWN (0, 0)` | Missing, timed out, or uncovered evidence | Fail closed and abstain; never treat silence as refutation |
| `SUPPORTED (1, 0)` | Supported within covered scope | State clearly within scope, anchored to sources |
| `REFUTED (0, 1)` | Explicit counterexample exists | Locate the failure and report it honestly |
| `CONFLICT (1, 1)` | Both support and refutation present | Surface the conflict report; never force a winner |

Three habits guide how I work across experiments and code:

1. **Strict controls and honest negative results**: any complex component that fails to beat a simple baseline stays gated off. Demonstrating that an appealing idea should *not* be turned on by default is a valid research finding.
2. **Recall is not authorization**: retrieved context can propose candidates, never unilaterally issue high-privilege actions or overwrite current state.
3. **Keep boundaries explicit**: separate what is verified and usable, what is a teaching model, and what still lacks sufficient evidence.

## 4. How the Public Projects Map to This Agenda

While the broader direction remains unreleased, its concrete engineering building blocks are published openly where each can be tested on its own merits:

- [`hippo-proxy`](https://github.com/Shoren-Syi/hippo-proxy) and [`Xujie Memory`](https://github.com/Shoren-Syi/dsh-plugin-xujie-memory): testing low-RAM, zero-vector-DB external memory with temporal ledgers and prefix-cache stability.
- [`OmniForge Studio`](https://github.com/Shoren-Syi/omniforge-studio): exploring deterministic, inspectable, rollback-safe MCP primitives for 2D/3D creative production.
- [`Canghelm`](https://github.com/Shoren-Syi/canghelm): designing bulkhead isolation, dual-box boundaries, and human-controlled permissions for small teams and solo builders.

Across memory, creative tools, and security, the underlying question is the same: **how do we make AI systems genuinely reliable, honest, and useful inside real constraints?**
