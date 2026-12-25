---
title: "为什么确定性存储有时优于向量数据库：SQLite FTS5、时间账本与前缀缓存"
abstract: "围绕 hippo-proxy 与叙界记忆的公开工程实践，探讨在个人开发者与单机场景下，为何 SQLite WAL、FTS5 BM25、有效时间区间账本与稳定提示词装配（A→B→C→D→E→Anchor）能在低内存、可审计性与 KV 前缀缓存命中率上优于重型向量检索栈。"
date: 2026-12-24
lang: zh
routeSlug: deterministic-llm-memory
category: memory
tags: ["LLM Memory", "SQLite FTS5", "Prefix Cache", "MCP"]
readingMinutes: 6
featured: true
relatedProjects: ["hippo-proxy", "dsh-plugin-xujie-memory"]
---

## 一、问题背景

在为大语言模型（LLM）构建跨会话长期记忆时，主流方案通常默认引入一套向量检索栈：Docker 容器、向量数据库、独立嵌入模型以及 Top-K 语义召回。然而在个人桌面、本地 Agent 或预算敏感的长期对话场景里，这类重型架构很快会暴露出三类结构性代价：

1. **资源与运维门槛高**：常驻嵌入服务与向量索引往往需要 GB 级内存甚至 GPU。
2. **破坏 KV 前缀缓存**：每轮将语义重排后的碎片动态插入提示词顶部，会不断击穿前缀缓存，拉高首字延迟与 Token 账单。
3. **日期、否定与状态演化失真**：模糊余弦相似度很难区分“我以前住在 A”与“我现在搬到了 B”，也难以解释为何某条过时记忆反复占满上下文。

## 二、核心设计取舍

在 [`hippo-proxy`](https://github.com/Shoren-Syi/hippo-proxy)（以及基于其单一内核的 DeepSeek Harness 插件 [`dsh-plugin-xujie-memory`](https://github.com/Shoren-Syi/dsh-plugin-xujie-memory)）中，我们选择回归确定性数据结构：

| 维度 | 常见向量库 + 嵌入服务 | `hippo-proxy`（SQLite WAL + FTS5） |
| :--- | :--- | :--- |
| 运行占用 | Docker + 向量库 + Embedder（GB 级） | 单 SQLite 文件 · `59 MB` 峰值内存 · `0 GPU` |
| KV 前缀缓存 | 容易击穿（动态重排块） | 通过 `A→B→C→D→E→Anchor` 稳定装配保留（约 `72%` 命中） |
| 日期与否定 | 易出现模糊误匹配 | 确定性 FTS5 BM25 + 有效时间区间账本 |
| 遗忘与审计 | 扁平 Top-K（陈旧噪声堆积） | 艾宾浩斯衰减（`hot / warm / cold`）+ `/board` 看板 |

### 1. 前缀缓存友好的分块装配

为了避免记忆注入破坏模型的 KV Cache，`hippo-proxy` 将上下文固定按稳定性从高到低排列：

```text
A: Persona  →  B: Cards  →  C: Pinned / Facts  →  D: Memory  →  E: Dynamic  →  Anchor
```

静态人设、人物卡与固定事实始终留在稳定前缀内，并通过 D 块复用策略减少无关变动，使多轮对话保持较高的前缀缓存命中率。

### 2. 时间账本与艾宾浩斯衰减

事实不是无时态的向量点。对于单值属性，系统采用 `[valid_from, valid_to)` 有效时间区间记录演化，支持按时间点查询（`--at`），避免新旧陈述同时生效造成冲突（公开文档基准中记录为 `0.000` 矛盾）。

与此同时，非核心细节按 `3d / 30d / 180d` 半衰期在 `hot → warm → cold` 层级间自然沉淀，并在再次召回时得到强化。当用户显式提到“以前”“当时”等怀旧线索时，检索可穿透至冷层，实现“遗忘 ≠ 删除”。

### 3. 原文锚定与可审计看板

每一条被抽取的记忆均锚定到对应的对话原文（`raw`），同时提供双语三维交互看板 `/board`，支持搜索、钉住、编辑、归档与每日 `VACUUM INTO` 备份，且在闲置期间保持 `0` 次 LLM 调用。

## 三、公开文档基准记录

以下数值摘自 `hippo-proxy` 与 `dsh-plugin-xujie-memory` 公开仓库 README 与基准文档，用于说明该架构在目标负载下的工程表现：

- **内存与延迟**：单文件 SQLite WAL，峰值内存 `59 MB`，FTS5 BM25 `p50` 检索延迟 `8.88 ms`，`0 GPU`。
- **LoCoMo 评测**：`R@20 = 76.2%`，Token 消耗降低 `96.2%`。
- **200 轮长对话召回**：`100%` 召回，Token 消耗减少 `83.1%`。

## 四、结语与局限

确定性检索并不是在所有任务上全面替代向量语义搜索。当语料高度依赖跨语言同义改写或缺乏字面锚点时，语义嵌入仍有明确价值；但在强调**可复现、可追溯、低资源消耗与前缀缓存稳定性**的个人长期记忆与 Agent 工具场景中，SQLite WAL + FTS5 + 时间账本是一条极为务实、结构透明的工程路径。
