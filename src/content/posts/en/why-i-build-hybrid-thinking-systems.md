---
title: "My Research Direction and Engineering Principles"
abstract: "A concise note outlining my overarching research direction (modular, verifiable hybrid thinking systems, currently unreleased) and three guiding principles shared across my public projects."
date: 2026-12-25
lang: en
routeSlug: why-i-build-hybrid-thinking-systems
category: notes
tags: ["Research Direction", "Principles", "Verifiable AI"]
readingMinutes: 3
featured: true
relatedProjects: ["hippo-proxy", "dsh-plugin-xujie-memory", "omniforge-studio", "canghelm"]
---

## 1. The Question I Care About

Many AI applications push memory, reasoning, tool execution, and self-checks into a single expanding context window—fixing issues by adding longer prompts or heavier stacks. That works well in demos, yet under sustained use two problems keep showing up:

1. **Blurred boundaries**: when evidence is missing, late, or conflicting, systems still prefer confident guesses.
2. **Unchecked complexity**: elaborate mechanisms stay enabled simply because they sound advanced, without beating simpler baselines.

## 2. Overarching Direction (Unreleased)

My broader research explores **modular, verifiable hybrid thinking systems**—looking at how memory, tooling, evidence checking, and permission boundaries can stay cleanly decoupled.

The specific architecture and ongoing experiments are **not yet publicly released**. This note records only the high-level direction and thinking.

## 3. Three Guiding Principles

1. **Separate known from unknown**: acknowledging missing or conflicting information is more valuable than forcing certainty.
2. **Test complexity against strong baselines**: elaborate components must earn their place; underperforming ideas stay documented and disabled.
3. **Keep retrieval separate from authorization**: recalled context proposes candidates—it never unilaterally overwrites current state or grants privileged actions.

## 4. Public Building Blocks

While the broader direction remains private, mature standalone pieces are published openly:

- [`hippo-proxy`](https://github.com/Shoren-Syi/hippo-proxy) and [`Xujie Memory`](https://github.com/Shoren-Syi/dsh-plugin-xujie-memory): low-footprint, traceable deterministic memory.
- [`OmniForge Studio`](https://github.com/Shoren-Syi/omniforge-studio): deterministic, inspectable, rollback-safe MCP primitives for 2D/3D production.
- [`Canghelm`](https://github.com/Shoren-Syi/canghelm): lightweight isolation and human-controlled permission boundaries for small teams and solo builders.

Different domains, one goal: **making AI systems more reliable, restrained, and trustworthy inside real constraints.**
