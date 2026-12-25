---
title: "我的研究方向与工程取向"
abstract: "简要记录我的总体研究方向（混合思考与可验证 AI 系统，目前未开放）以及贯穿各个公开项目的三条工程原则：区分已知与未知、用强对照检验复杂度、将检索与授权分离。"
date: 2026-12-25
lang: zh
routeSlug: why-i-build-hybrid-thinking-systems
category: notes
tags: ["Research Direction", "Principles", "Verifiable AI"]
readingMinutes: 3
featured: true
relatedProjects: ["hippo-proxy", "dsh-plugin-xujie-memory", "omniforge-studio", "canghelm"]
---

## 一、我在关心什么问题

目前很多 AI 应用的默认做法，是把记忆、推理、工具调用与自我校验全部塞进单一长上下文，遇到问题就继续加提示词或堆更重的外部组件。这种做法在演示时往往很讨喜，但在长期使用和严格对照下，往往暴露出两个问题：

1. **缺乏边界**：查不到、超时或存在矛盾时，系统依然倾向于给出看似笃定的答案。
2. **复杂度失控**：不少设计因为“听起来先进”就被默认保留，并没有真正跑赢简单基线。

## 二、总体方向与未开放边界

我的总体研究方向围绕**模块化、可验证的混合思考系统**展开，关注记忆、工具、证据与权限边界如何清晰解耦并协同工作。

相关具体架构设计与实验目前仍处于**未开放研究阶段**，本文只记录高层方向与思考方法，不披露内部实现细节或未发布数据。

## 三、三条贯穿工作的原则

1. **区分已知与未知**：信息不足或存在冲突时，如实表达边界比硬猜一个答案更有价值。
2. **强对照检验复杂度**：复杂组件必须先证明自己优于简单基线；未过线的想法应当诚实记录并保持关闭。
3. **检索与授权分离**：召回的历史信息只作为候选参考，不能直接替代当前状态确认或高权限动作审批。

## 四、已公开的工程切片

在总体方向之外，我把已经可以独立检验的部分拆出来公开发布：

- [`hippo-proxy`](https://github.com/Shoren-Syi/hippo-proxy) 与 [`叙界记忆`](https://github.com/Shoren-Syi/dsh-plugin-xujie-memory)：验证低资源、可回溯的确定性长期记忆层。
- [`OmniForge Studio`](https://github.com/Shoren-Syi/omniforge-studio)：把复杂 2D/3D 创作能力收束为可自检、可回滚的确定性 MCP 工具原语。
- [`Canghelm · 舱舵`](https://github.com/Shoren-Syi/canghelm)：探索面向个人与小团队的轻量级安全隔离与授权边界。

这些工作虽然横跨记忆、工具与安全，但背后是同一个目标：**让 AI 系统在真实约束下更可靠、更克制、也更值得信任。**
