export type Locale = 'zh' | 'en';

export interface ResearchDirection {
  id: string;
  numeral: string;
  category: 'memory' | 'mcp' | 'security';
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  summary: Record<Locale, string>;
  keywords: string[];
  relatedProjectIds: string[];
}

export interface ProjectLink {
  label: Record<Locale, string>;
  href: string;
  external?: boolean;
}

export interface Project {
  id: string;
  name: string;
  displayTitle: Record<Locale, string>;
  year: string;
  status: Record<Locale, string>;
  license: string;
  licenseTone: 'open' | 'binary' | 'spec';
  category: 'memory' | 'mcp' | 'security';
  stack: string;
  summary: Record<Locale, string>;
  metrics: Record<Locale, string[]>;
  links: ProjectLink[];
}

export const SITE = {
  url: 'https://shoren-syi.github.io',
  author: 'Shoren',
  handle: 'Shoren-Syi',
  email: 'shoren986@gmail.com',
  githubUrl: 'https://github.com/Shoren-Syi',
  avatar: '/avatar.jpg',
  timezone: 'GMT+08:00',
  location: {
    zh: '中国 · 北京',
    en: 'Beijing, China',
  },
  title: {
    zh: 'Shoren — 个人研究主页与技术博客',
    en: 'Shoren — Research Notes & Open-Source Software',
  },
  description: {
    zh: '独立研究者与软件构建者，关注 LLM 长期记忆与认知图谱、确定性 AI Agent 工具协议与轻量级安全治理。',
    en: 'Independent researcher and builder exploring long-term LLM memory, deterministic MCP tool protocols, and lightweight security governance for AI systems.',
  },
};

export const UI: Record<
  Locale,
  {
    nav: {
      research: string;
      projects: string;
      writing: string;
      contact: string;
      archive: string;
      switchLang: string;
      toggleTheme: string;
    };
    hero: {
      kicker: string;
      bio: string;
      primaryNote: string;
      copyEmail: string;
      copied: string;
      github: string;
      rss: string;
    };
    sections: {
      researchIndex: string;
      researchTitle: string;
      researchEnLabel: string;
      researchIntro: string;
      projectsIndex: string;
      projectsTitle: string;
      projectsEnLabel: string;
      projectsIntro: string;
      writingIndex: string;
      writingTitle: string;
      writingEnLabel: string;
      writingIntro: string;
      viewAll: string;
      contactIndex: string;
      contactTitle: string;
      contactEnLabel: string;
      contactIntro: string;
    };
    labels: {
      keywords: string;
      related: string;
      readNote: string;
      minRead: string;
      allTopics: string;
      abstract: string;
      contents: string;
      published: string;
      updated: string;
      previous: string;
      next: string;
      backToHome: string;
      backToArchive: string;
      discussTitle: string;
      discussText: string;
      emailLabel: string;
      githubLabel: string;
      locationLabel: string;
      sendEmail: string;
      copyAddress: string;
      noPosts: string;
      citationLabel: string;
      footerNote: string;
      categories: Record<'memory' | 'mcp' | 'security' | 'notes', string>;
    };
  }
> = {
  zh: {
    nav: {
      research: '研究',
      projects: '项目',
      writing: '文章',
      contact: '联系',
      archive: '全部文章',
      switchLang: 'EN',
      toggleTheme: '切换浅色或深色主题',
    },
    hero: {
      kicker: 'RESEARCH & ENGINEERING MONOGRAPH',
      bio: '关注大语言模型的确定性长期记忆、可验证的 AI Agent 工具协议，以及面向个人开发者与小微团队的轻量级安全治理。偏爱可复现、低资源、结构清晰的系统设计。',
      primaryNote: '所有项目指标与设计细节均来自公开仓库文档与实测记录。',
      copyEmail: '复制邮箱',
      copied: '已复制邮箱',
      github: 'GitHub 主页',
      rss: 'RSS 订阅',
    },
    sections: {
      researchIndex: '01',
      researchTitle: '研究方向',
      researchEnLabel: 'Research Directions',
      researchIntro: '围绕“确定性、可审计、低成本”展开的三条长期研究与工程主线。',
      projectsIndex: '02',
      projectsTitle: '开源项目与工程构件',
      projectsEnLabel: 'Selected Software & Artifacts',
      projectsIntro: '涵盖开源代码库、包分发内核、方法论规范及二进制创意运行时。',
      writingIndex: '03',
      writingTitle: '研究随笔与技术文章',
      writingEnLabel: 'Notes & Essays',
      writingIntro: '记录系统架构取舍、实测观察与安全治理提案。',
      viewAll: '查看全部文章',
      contactIndex: '04',
      contactTitle: '联系方式',
      contactEnLabel: 'Correspondence',
      contactIntro: '欢迎交流研究合作、开源贡献、MCP 工具设计或安全治理议题。',
    },
    labels: {
      keywords: '关键词',
      related: '关联项目',
      readNote: '阅读全文',
      minRead: '分钟阅读',
      allTopics: '全部',
      abstract: '摘要',
      contents: '目录',
      published: '发布于',
      updated: '更新于',
      previous: '上一篇',
      next: '下一篇',
      backToHome: '返回首页',
      backToArchive: '返回文章归档',
      discussTitle: '通信与勘误',
      discussText: '如对本文的实验设置、架构取舍或代码实现有任何疑问、指正或合作想法，欢迎通过邮件或对应 GitHub 仓库交流。',
      emailLabel: '电子邮箱',
      githubLabel: '代码仓库',
      locationLabel: '所在地 / 时区',
      sendEmail: '发送邮件',
      copyAddress: '复制地址',
      noPosts: '该分类下暂无已发布文章。',
      citationLabel: '本文引用信息',
      footerNote: '基于 Astro 静态构建 · 部署于 GitHub Pages · 中英双语',
      categories: {
        memory: '长期记忆',
        mcp: 'MCP 与创意计算',
        security: '安全治理',
        notes: '随笔',
      },
    },
  },
  en: {
    nav: {
      research: 'Research',
      projects: 'Projects',
      writing: 'Writing',
      contact: 'Contact',
      archive: 'Archive',
      switchLang: '中文',
      toggleTheme: 'Toggle light or dark theme',
    },
    hero: {
      kicker: 'RESEARCH & ENGINEERING MONOGRAPH',
      bio: 'Exploring deterministic long-term memory for LLMs, verifiable tool protocols for AI agents, and lightweight security governance for small teams and independent developers. Focused on reproducible, low-footprint, structurally clear systems.',
      primaryNote: 'All project metrics and architectural claims reflect public repository documentation.',
      copyEmail: 'Copy email',
      copied: 'Copied',
      github: 'GitHub',
      rss: 'RSS',
    },
    sections: {
      researchIndex: '01',
      researchTitle: 'Research Directions',
      researchEnLabel: 'Core Tracks',
      researchIntro: 'Three ongoing tracks anchored around determinism, auditability, and minimal operational overhead.',
      projectsIndex: '02',
      projectsTitle: 'Selected Software & Artifacts',
      projectsEnLabel: 'Open-Source & Releases',
      projectsIntro: 'Public repositories spanning memory kernels, host plugins, governance specifications, and binary creative runtimes.',
      writingIndex: '03',
      writingTitle: 'Notes & Essays',
      writingEnLabel: 'Writing',
      writingIntro: 'Technical notes on architectural trade-offs, empirical benchmarks, and governance proposals.',
      viewAll: 'View full archive',
      contactIndex: '04',
      contactTitle: 'Correspondence',
      contactEnLabel: 'Contact',
      contactIntro: 'Open to conversations on research collaboration, open-source engineering, MCP tooling, and security governance.',
    },
    labels: {
      keywords: 'Keywords',
      related: 'Artifacts',
      readNote: 'Read note',
      minRead: 'min read',
      allTopics: 'All',
      abstract: 'Abstract',
      contents: 'Contents',
      published: 'Published',
      updated: 'Updated',
      previous: 'Previous',
      next: 'Next',
      backToHome: 'Back to home',
      backToArchive: 'Back to archive',
      discussTitle: 'Correspondence & Errata',
      discussText: 'For questions, corrections, or collaboration regarding the architecture, benchmarks, or code referenced here, please reach out via email or the relevant GitHub repository.',
      emailLabel: 'Email',
      githubLabel: 'GitHub',
      locationLabel: 'Location / Timezone',
      sendEmail: 'Send email',
      copyAddress: 'Copy address',
      noPosts: 'No published notes in this category yet.',
      citationLabel: 'Suggested citation',
      footerNote: 'Statically built with Astro · Hosted on GitHub Pages · Bilingual Edition',
      categories: {
        memory: 'LLM Memory',
        mcp: 'MCP & Creative Computing',
        security: 'Security Governance',
        notes: 'Notes',
      },
    },
  },
};

export const RESEARCH_DIRECTIONS: ResearchDirection[] = [
  {
    id: 'llm-memory',
    numeral: 'I.',
    category: 'memory',
    title: {
      zh: 'LLM 长期记忆与认知图谱',
      en: 'Long-Term LLM Memory & Cognitive Graphs',
    },
    subtitle: {
      zh: 'Zero-Vector-DB Retrieval · Temporal Fact Ledgers · KV-Cache Stability',
      en: 'Zero-Vector-DB Retrieval · Temporal Fact Ledgers · KV-Cache Stability',
    },
    summary: {
      zh: '研究如何在不引入重型向量数据库与 GPU 嵌入服务的前提下，借助 SQLite WAL、FTS5 BM25 检索、艾宾浩斯衰减曲线以及有效时间区间账本，构建可审计、低内存、保住前缀缓存的长期对话记忆层，并以三维交互图谱呈现节点关联。',
      en: 'Investigating how single-file SQLite WAL, FTS5 BM25 retrieval, Ebbinghaus decay curves, and bi-temporal fact intervals can support auditable, low-RAM, KV-prefix-cache-friendly memory for LLMs without heavy vector stacks or dedicated embedding GPUs.',
    },
    keywords: ['SQLite FTS5', 'BM25', 'Temporal Ledger', 'Ebbinghaus Decay', 'Prefix Cache', '3D Knowledge Graph'],
    relatedProjectIds: ['hippo-proxy', 'dsh-plugin-xujie-memory'],
  },
  {
    id: 'mcp-creative',
    numeral: 'II.',
    category: 'mcp',
    title: {
      zh: 'AI Agent 工具协议与创意计算',
      en: 'Agent Tool Protocols & Creative Computing',
    },
    subtitle: {
      zh: 'Model Context Protocol · Deterministic Primitives · Local 2D/3D Rendering',
      en: 'Model Context Protocol · Deterministic Primitives · Local 2D/3D Rendering',
    },
    summary: {
      zh: '探索将复杂多模态创作管线（视频剪辑、音频 DSP、WebGL2 着色器、2D 绘制、PBR 3D 建模与无头渲染）封装为确定性的 MCP 工具原语与自检接口，让 Agent 能够以可回滚、可检查的结构化操作替代脆弱的 GUI 像素点击。',
      en: 'Exploring how multi-track video editing, audio DSP, WebGL2 shaders, 2D painting, PBR 3D modeling, and headless rendering can be exposed as deterministic MCP primitives with built-in self-inspection and atomic rollback.',
    },
    keywords: ['MCP (2024-11-05)', 'Three.js / WebGL2', 'FFmpeg', 'CSG & IK', 'Headless Runtime', 'Atomic Rollback'],
    relatedProjectIds: ['omniforge-studio'],
  },
  {
    id: 'bulkhead-security',
    numeral: 'III.',
    category: 'security',
    title: {
      zh: 'AI 时代轻量级安全治理',
      en: 'Lightweight Security Governance for AI Systems',
    },
    subtitle: {
      zh: 'Bulkhead Isolation · Dual-Box Information Boundary · Bounded Agent Authority',
      en: 'Bulkhead Isolation · Dual-Box Information Boundary · Bounded Agent Authority',
    },
    summary: {
      zh: '面向资源受限的个人开发者与小微团队，假设局部模块随时可能失陷，通过舱壁式权限隔离、无 AI 基础防御、密码桶与证据箱的双箱信息边界、受限 Agent 动作申请与双端人工授权，系统性约束自动化风险并守住管理员最终控制权。',
      en: 'Designing bulkhead security governance for small teams and solo developers under the assumption of partial compromise: separating module credentials, enforcing non-AI baseline defenses, isolating sanitized event buckets from evidence vaults, and requiring dual-channel human authorization for privileged actions.',
    },
    keywords: ['Bulkhead Security', 'Dual-Box Boundary', 'Least Privilege', 'Human-in-the-Loop', 'Threat Modeling'],
    relatedProjectIds: ['canghelm'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'hippo-proxy',
    name: 'hippo-proxy',
    displayTitle: {
      zh: 'hippo-proxy — 零向量库记忆代理与 MCP 内核',
      en: 'hippo-proxy — Zero-Vector-DB Memory Proxy & MCP Kernel',
    },
    year: '2026',
    status: {
      zh: '开源 · PyPI',
      en: 'Open Source · PyPI',
    },
    license: 'MIT',
    licenseTone: 'open',
    category: 'memory',
    stack: 'Python 3.11+ · SQLite WAL · FTS5 · FastAPI · MCP stdio',
    summary: {
      zh: '兼容任意 OpenAI 接口应用的 drop-in 记忆代理（`hippo serve`）与零依赖 stdio JSON-RPC 2.0 MCP 服务器（`hippo mcp`），共享单个 SQLite WAL 数据库文件。通过 `A→B→C→D→E→Anchor` 稳定装配保住 KV 前缀缓存，内置艾宾浩斯遗忘与冷层穿透、有效时间区间事实账本、原文锚定以及双语三维记忆图谱 `/board`。',
      en: 'A drop-in OpenAI-compatible memory proxy (`hippo serve`) paired with a zero-dependency stdio JSON-RPC 2.0 MCP server (`hippo mcp`), sharing one SQLite WAL file. Preserves KV prefix caching via stable `A→B→C→D→E→Anchor` packing, combines Ebbinghaus decay with cold-layer penetration and a temporal fact ledger, and serves a live bilingual 3D memory graph at `/board`.',
    },
    metrics: {
      zh: ['峰值内存 59 MB / 0 GPU', 'FTS5 BM25 p50 8.88 ms', 'LoCoMo R@20 76.2% / 省 96.2% Token', '200 轮 100% 召回 / -83.1% Token'],
      en: ['59 MB peak RAM / 0 GPU', '8.88 ms p50 FTS5 BM25', 'LoCoMo R@20 76.2% / 96.2% token savings', '200-turn 100% recall / -83.1% tokens'],
    },
    links: [
      { label: { zh: 'GitHub 仓库', en: 'Repository' }, href: 'https://github.com/Shoren-Syi/hippo-proxy', external: true },
      { label: { zh: 'PyPI 包', en: 'PyPI' }, href: 'https://pypi.org/project/hippo-proxy/', external: true },
      { label: { zh: '基准测试', en: 'Benchmarks' }, href: 'https://github.com/Shoren-Syi/hippo-proxy/blob/main/docs/benchmarks.md', external: true },
    ],
  },
  {
    id: 'dsh-plugin-xujie-memory',
    name: 'dsh-plugin-xujie-memory',
    displayTitle: {
      zh: '叙界记忆 — DeepSeek Harness 长期记忆插件',
      en: 'Xujie Memory — Long-Term Memory Plugin for DSH',
    },
    year: '2026',
    status: {
      zh: '开源 · npm',
      en: 'Open Source · npm',
    },
    license: 'MIT',
    licenseTone: 'open',
    category: 'memory',
    stack: 'JavaScript · DeepSeek Harness · hippo-proxy Kernel',
    summary: {
      zh: '基于 `hippo-proxy` 单一主仓内核构建的 DeepSeek Harness (DSH) 生态插件。在侧栏提供可交互的三维记忆星图工作台与节点详情回溯，并在设置页内置原生【海马体记忆】全量控制台（抽取策略、预算熔断、遗忘曲线、检索权重、人设配置、一键体检与回忆录导出）。',
      en: 'Built atop the `hippo-proxy` kernel for DeepSeek Harness (DSH). Provides an interactive 3D memory constellation sidebar with raw-utterance inspection, synchronous prompt injection, and a native settings console covering extraction, budget guards, Ebbinghaus decay, retrieval weights, persona editing, diagnostics, and memoir export.',
    },
    metrics: {
      zh: ['单一主仓内核复用', 'Windows x64 / macOS / Linux', '0 次闲置偷跑 LLM 调用', '三维星图交互工作台'],
      en: ['Shared hippo-proxy kernel', 'Windows x64 / macOS / Linux', '0 idle LLM calls', 'Interactive 3D constellation'],
    },
    links: [
      { label: { zh: 'GitHub 仓库', en: 'Repository' }, href: 'https://github.com/Shoren-Syi/dsh-plugin-xujie-memory', external: true },
      { label: { zh: 'npm 包', en: 'npm' }, href: 'https://www.npmjs.com/package/dsh-plugin-xujie-memory', external: true },
      { label: { zh: '项目主页', en: 'Homepage' }, href: 'https://xujie-memory.fast-petal-8356.chatgpt.site', external: true },
    ],
  },
  {
    id: 'omniforge-studio',
    name: 'omniforge-studio',
    displayTitle: {
      zh: 'OmniForge Studio — MCP 原生 2D/3D 创作与渲染工作室',
      en: 'OmniForge Studio — MCP-Native 2D/3D Creative Runtime',
    },
    year: '2026',
    status: {
      zh: '二进制发布 · v7.0.0',
      en: 'Binary Release · v7.0.0',
    },
    license: 'Binary License',
    licenseTone: 'binary',
    category: 'mcp',
    stack: 'MCP 2024-11-05 · Three.js · WebGL2 · WebAudio · FFmpeg',
    summary: {
      zh: '围绕 Model Context Protocol 原生设计的 AI 驱动 2D/3D 编辑、合成与本地渲染工作室。统一提供 80 个确定性 MCP 工具与 2 个实时资源，覆盖多轨视频与音频 DSP、WebGL2 着色器与 3D LUT 调色、2D 绘画与遮罩、PBR 3D 建模/CSG/IK、语义自检与原子回滚；提供 Windows 桌面端与 Linux 无头运行时。',
      en: 'An AI-driven 2D/3D editing, compositing, and local rendering studio built natively around MCP. Unifies 80 deterministic tools and 2 live resources spanning multi-track video and audio DSP, WebGL2 shaders and 3D LUT grading, 2D painting/masks, PBR 3D/CSG/IK, semantic self-inspection, and atomic rollback—shipped as a Windows desktop app and a Linux headless runtime.',
    },
    metrics: {
      zh: ['80 个确定性 MCP 工具', 'Windows 桌面端 2.19 MB', 'Linux 无头包 396 KB', '本地 MP4 / WAV / PNG / GLB'],
      en: ['80 deterministic MCP tools', 'Windows app 2.19 MB', 'Linux headless 396 KB', 'Local MP4 / WAV / PNG / GLB'],
    },
    links: [
      { label: { zh: '发布页与文档', en: 'Repository & Docs' }, href: 'https://github.com/Shoren-Syi/omniforge-studio', external: true },
      { label: { zh: 'Releases v7.0.0', en: 'Releases v7.0.0' }, href: 'https://github.com/Shoren-Syi/omniforge-studio/releases/latest', external: true },
      { label: { zh: '工具参考', en: '80 Tools Ref' }, href: 'https://github.com/Shoren-Syi/omniforge-studio/blob/main/docs/TOOLS.md', external: true },
    ],
  },
  {
    id: 'canghelm',
    name: 'canghelm',
    displayTitle: {
      zh: 'Canghelm · 舱舵 — 舱壁式安全治理方法论',
      en: 'Canghelm — Bulkhead Security Governance Methodology',
    },
    year: '2026',
    status: {
      zh: '方法论提案 · v0.5.0',
      en: 'Methodology · v0.5.0',
    },
    license: 'MIT',
    licenseTone: 'spec',
    category: 'security',
    stack: '16-Chapter Specification · Python 3.11+ Stdlib Model',
    summary: {
      zh: '面向预算与安全人力有限的小微团队和个人开发者的轻量级安全设计参考（不构成生产安全保证）。提出四项治理原则、七项工程原则与双箱信息隔离机制（无智能转译的密码桶与仅管理员可读的证据箱），并附带纯 Python 标准库编写的内存态教学与单元测试模型。',
      en: 'A lightweight security design proposal (for reference only, not a production guarantee) tailored for small teams and solo developers. Formalizes four governance principles, seven engineering principles, dual-box isolation (cryptographic bucket vs. evidence vault), and a pure Python stdlib in-memory teaching model with unit tests.',
    },
    metrics: {
      zh: ['16 章完整中文方法论', '三条受限信息与授权路径', '双箱隔离与密码桶契约', '零依赖 Python 教学模型'],
      en: ['16-chapter specification', 'Three restricted control paths', 'Dual-box & crypto-bucket contracts', 'Zero-dep Python teaching model'],
    },
    links: [
      { label: { zh: 'GitHub 仓库', en: 'Repository' }, href: 'https://github.com/Shoren-Syi/canghelm', external: true },
      { label: { zh: '中文方法论', en: 'Methodology (ZH)' }, href: 'https://github.com/Shoren-Syi/canghelm/blob/main/docs/methodology-zh.md', external: true },
      { label: { zh: '最小示例', en: 'Minimal Model' }, href: 'https://github.com/Shoren-Syi/canghelm/tree/main/examples/minimal', external: true },
    ],
  },
];

export function getLocalePath(locale: Locale, subPath = ''): string {
  const clean = subPath.replace(/^\/+|\/+$/g, '');
  if (locale === 'zh') {
    return clean ? `/${clean}/` : '/';
  }
  return clean ? `/en/${clean}/` : '/en/';
}

export function formatDate(date: Date, locale: Locale): string {
  if (locale === 'zh') {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
