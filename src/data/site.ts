import githubSync from './github-sync.json';

export type Locale = 'zh' | 'en';
export type Tone = 'blue' | 'green' | 'amber' | 'red' | 'slate';

export interface SyncedRepo {
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  language: string;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  license: string;
}

export const SYNCED_PROFILE = githubSync.profile;
export const SYNCED_REPOS: SyncedRepo[] = githubSync.repos;
export const SYNCED_AT = githubSync.syncedAt;
const SYNCED_MAP = new Map(SYNCED_REPOS.map((r) => [r.name, r]));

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
  badge: Record<Locale, string>;
  tone: Tone;
  license: string;
  category: 'memory' | 'mcp' | 'security';
  stack: string;
  summary: Record<Locale, string>;
  boundary: Record<Locale, string>;
  metrics: Record<Locale, string[]>;
  links: ProjectLink[];
}

export interface PrincipleRow {
  code: string;
  category: 'thinking' | 'memory' | 'mcp' | 'security';
  title: Record<Locale, string>;
  question: Record<Locale, string>;
  stance: Record<Locale, string>;
  status: Record<Locale, string>;
  tone: Tone;
}

export interface DiagramNode {
  id: string;
  zone: 'framework' | 'artifacts' | 'gates';
  label: string;
  sublabel: Record<Locale, string>;
  status: string;
  tone: Tone;
  detail: Record<Locale, string>;
  note: Record<Locale, string>;
  href?: string;
  linkLabel?: Record<Locale, string>;
}

export const SITE = {
  url: 'https://shoren-syi.github.io',
  author: SYNCED_PROFILE.name || 'Shoren',
  handle: SYNCED_PROFILE.login || 'Shoren-Syi',
  email: 'shoren986@gmail.com',
  githubUrl: SYNCED_PROFILE.html_url || 'https://github.com/Shoren-Syi',
  avatar: SYNCED_PROFILE.avatar_url || '/avatar.jpg',
  avatarFallback: '/avatar.jpg',
  timezone: 'GMT+08:00',
  location: {
    zh: SYNCED_PROFILE.location || '北京',
    en: SYNCED_PROFILE.location || 'Beijing',
  },
  title: {
    zh: `${SYNCED_PROFILE.name || 'Shoren'} — 混合思考架构、确定性系统与研究笔记`,
    en: `${SYNCED_PROFILE.name || 'Shoren'} — Hybrid Thinking, Deterministic Systems & Notes`,
  },
  description: {
    zh: '独立研究者与构建者：探索混合思考架构（BipH-JLA）、四值证据与显式拒答、确定性 LLM 长期记忆、MCP 工具协议与轻量级 AI 安全边界。',
    en: 'Independent researcher and builder exploring hybrid thinking architectures (BipH-JLA), four-valued evidence and abstention, deterministic LLM memory, MCP tools, and bulkhead AI security.',
  },
};

export const UI: Record<
  Locale,
  {
    nav: {
      overview: string;
      architecture: string;
      projects: string;
      writing: string;
      contact: string;
      switchLang: string;
      toggleTheme: string;
    };
    hero: {
      kicker: string;
      headline: string;
      lead: string;
      kpis: { label: string; value: string; sub: string }[];
      sendEmail: string;
      copyEmail: string;
      copied: string;
      viewArch: string;
      github: string;
    };
    thesis: {
      title: string;
      items: { label: string; text: string }[];
    };
    sections: {
      archTag: string;
      archTitle: string;
      archIntro: string;
      fig1Caption: string;
      inspectorHint: string;
      matrixTag: string;
      matrixTitle: string;
      matrixIntro: string;
      matrixCols: [string, string, string, string];
      allFilter: string;
      evidenceTag: string;
      evidenceTitle: string;
      evidenceIntro: string;
      fig2Caption: string;
      projectsTag: string;
      projectsTitle: string;
      projectsIntro: string;
      extraReposLabel: string;
      writingTag: string;
      writingTitle: string;
      writingIntro: string;
      viewAll: string;
      contactTag: string;
      contactTitle: string;
      contactIntro: string;
    };
    boundary: {
      title: string;
      items: { label: string; text: string }[];
    };
    labels: {
      minRead: string;
      readMore: string;
      contents: string;
      related: string;
      updated: string;
      previous: string;
      next: string;
      backToArchive: string;
      discussTitle: string;
      discussText: string;
      sendEmail: string;
      copyAddress: string;
      allTopics: string;
      noPosts: string;
      footerNote: string;
      boundaryLabel: string;
      categories: Record<'memory' | 'mcp' | 'security' | 'notes', string>;
      matrixFilters: Record<'all' | 'thinking' | 'memory' | 'mcp' | 'security', string>;
    };
  }
> = {
  zh: {
    nav: {
      overview: '总览',
      architecture: '研究框架',
      projects: '公开工程',
      writing: '研究笔记',
      contact: '联系',
      switchLang: 'EN',
      toggleTheme: '切换浅色或深色主题',
    },
    hero: {
      kicker: 'INDEPENDENT RESEARCH · HYBRID THINKING & DETERMINISTIC SYSTEMS',
      headline: 'Shoren — 混合思考、证据边界与确定性系统',
      lead: '我长期关注一个核心问题：如何让 AI 系统在有限资源下保持真实、可验证、可回滚与可控。总体研究方向围绕 BipH-JLA 混合思考架构（暂未开源）展开，公开工程则分别验证其中的外部记忆、确定性工具协议与权限隔离边界。',
      kpis: [
        { label: '总体研究方向', value: 'BipH-JLA', sub: '混合思考架构 · 暂未开源' },
        { label: '核心认知立场', value: 'UNKNOWN ≠ REFUTED', sub: '四值证据 · 缺件显式拒答' },
        { label: '公开工程构件', value: '4 个主力项目', sub: '自动同步 GitHub 公开仓库' },
        { label: '联系邮箱', value: 'shoren986@gmail.com', sub: '北京 · GMT+08:00' },
      ],
      sendEmail: '发送邮件',
      copyEmail: '复制邮箱',
      copied: '已复制',
      viewArch: '查看系统框架',
      github: 'GitHub',
    },
    thesis: {
      title: '一句话看懂我的研究与立场',
      items: [
        {
          label: '总体方向',
          text: '探索将抽象与审美层、LLM 与验证工具（左脑）、预测动力学观察（右脑）、双时间外部记忆（海马体）以及预算控制器解耦协作的混合思考架构（BipH-JLA，目前处于未开放研究阶段）。',
        },
        {
          label: '证据纪律',
          text: '坚持强对照、可证伪与 fail-closed：未知或超时不等于反证；召回候选不等于授权证据；在严格对照下未过门槛的复杂模块，默认关闭、不强选赢家。',
        },
        {
          label: '工程取向',
          text: '偏好单机可复现、低内存、零不必要黑盒依赖的确定性结构，把“哪些已经能用”和“哪些尚未证明”分开写清楚。',
        },
      ],
    },
    sections: {
      archTag: 'FIG. 1 · SYSTEM MAP',
      archTitle: '总体研究框架与公开工程映射',
      archIntro: '点击图中任意模块，查看它在整体研究里的角色、当前开放状态与设计思考。',
      fig1Caption: '图 1：未开源总体研究方向（BipH-JLA）与已公开工程构件（hippo-proxy / 叙界记忆 / OmniForge Studio / Canghelm）之间的分层关系与控制边界。',
      inspectorHint: '点击上方任意模块以展开说明与边界',
      matrixTag: 'RESEARCH PRINCIPLES & THINKING',
      matrixTitle: '核心思考与研究主线',
      matrixIntro: '不是功能清单，而是我在长期实验与工程里沉淀下来的判断原则与研究主线。',
      matrixCols: ['主线', '核心问题', '我的判断与思考', '状态'],
      allFilter: '全部',
      evidenceTag: 'FIG. 2 · PUBLIC BENCHMARKS',
      evidenceTitle: '公开工程量化切片',
      evidenceIntro: '仅展示已公开仓库 README 与基准文档中可复核的数据，不写入未公开实验细节。',
      fig2Caption: '图 2：hippo-proxy 与叙界记忆公开基准（左 / 中）及 OmniForge Studio v7.0.0 工具分层构成（右）。来源：各公开仓库 README。',
      projectsTag: 'OPEN & RELEASED ARTIFACTS',
      projectsTitle: '已公开的工程与规范',
      projectsIntro: '仓库元数据、Star 数与新增公开仓库通过 GitHub Actions 每日自动同步；私有仓库不会出现在此处。',
      extraReposLabel: '其他同步的公开仓库',
      writingTag: 'NOTES & ESSAYS',
      writingTitle: '研究笔记与思考',
      writingIntro: '围绕混合思考、确定性记忆、MCP 工具原语与安全治理的阶段性整理。',
      viewAll: '查看全部',
      contactTag: 'CONTACT',
      contactTitle: '联系与交流',
      contactIntro: '欢迎交流研究思路、实证方法论、确定性记忆系统、MCP 工具设计或安全隔离方案。',
    },
    boundary: {
      title: '开放范围与诚实边界',
      items: [
        {
          label: '未公开研究边界',
          text: 'BipH-JLA 为个人总体研究方向，目前处于未开放状态；本站仅阐述架构思路与方法论思考，不公开内部仓库链接、未发布数据或验证语料。',
        },
        {
          label: '数据与许可说明',
          text: '本页图 2 与项目指标全部来自公开仓库文档；其中 OmniForge Studio 为闭源二进制分发（Binary License），其余核心项目与方法论采用 MIT 许可。',
        },
        {
          label: '持续更新机制',
          text: '头像、名称与公开仓库列表每日自动从 GitHub 同步，研究思考随验证进展持续修订。',
        },
      ],
    },
    labels: {
      minRead: '分钟阅读',
      readMore: '阅读全文',
      contents: '目录',
      related: '关联项目',
      updated: '更新于',
      previous: '上一篇',
      next: '下一篇',
      backToArchive: '全部笔记',
      discussTitle: '交流与勘误',
      discussText: '如对文中的架构观点、实验边界或公开代码有疑问或不同意见，欢迎直接发邮件讨论。',
      sendEmail: '发送邮件',
      copyAddress: '复制地址',
      allTopics: '全部',
      noPosts: '该分类下暂无已发布笔记。',
      footerNote: 'Shoren · 纯白研究主页与笔记 · Astro 静态构建',
      boundaryLabel: '当前边界',
      categories: {
        memory: '记忆与证据',
        mcp: 'MCP 工具',
        security: '安全治理',
        notes: '总体思考',
      },
      matrixFilters: {
        all: '全部',
        thinking: '研究思考',
        memory: '记忆与证据',
        mcp: '工具协议',
        security: '安全治理',
      },
    },
  },
  en: {
    nav: {
      overview: 'Overview',
      architecture: 'Framework',
      projects: 'Artifacts',
      writing: 'Notes',
      contact: 'Contact',
      switchLang: '中文',
      toggleTheme: 'Toggle light or dark theme',
    },
    hero: {
      kicker: 'INDEPENDENT RESEARCH · HYBRID THINKING & DETERMINISTIC SYSTEMS',
      headline: 'Shoren — Hybrid Thinking, Evidence Boundaries & Deterministic Systems',
      lead: 'My work centers on one question: how to keep AI systems grounded, verifiable, rollback-safe, and controllable under modest compute. My overarching research direction is the unreleased BipH-JLA hybrid thinking architecture; public projects implement and test its memory, tool protocol, and security isolation layers.',
      kpis: [
        { label: 'Overarching Direction', value: 'BipH-JLA', sub: 'Hybrid thinking · unreleased' },
        { label: 'Epistemic Stance', value: 'UNKNOWN ≠ REFUTED', sub: '4-valued evidence · fail-closed' },
        { label: 'Public Artifacts', value: '4 Core Projects', sub: 'Auto-synced with GitHub' },
        { label: 'Contact Email', value: 'shoren986@gmail.com', sub: 'Beijing · GMT+08:00' },
      ],
      sendEmail: 'Email me',
      copyEmail: 'Copy email',
      copied: 'Copied',
      viewArch: 'Inspect framework',
      github: 'GitHub',
    },
    thesis: {
      title: 'Research Thesis in Three Lines',
      items: [
        {
          label: 'Direction',
          text: 'Designing BipH-JLA (currently unreleased): a decoupled hybrid architecture coordinating an abstraction & aesthetic layer, left-hemisphere LLM + verifiers, right-hemisphere predictive observation (JEPA-style), an external bi-temporal memory store, and a budget-aware controller.',
        },
        {
          label: 'Discipline',
          text: 'Pre-registered falsification and fail-closed defaults: unknown or timed-out checks are never treated as refutation; recall is never treated as authorization; complex modules that fail strict controls stay disabled rather than forcing a winner.',
        },
        {
          label: 'Engineering',
          text: 'Preferring reproducible, low-RAM, deterministic local primitives—and separating what is verified and usable from what remains open.',
        },
      ],
    },
    sections: {
      archTag: 'FIG. 1 · SYSTEM MAP',
      archTitle: 'Overarching Framework & Public Artifacts',
      archIntro: 'Select any node below to inspect its role, release status, and design boundary.',
      fig1Caption: 'FIG. 1: Layered relationship between the unreleased BipH-JLA research direction and public engineering artifacts (hippo-proxy, Xujie Memory, OmniForge Studio, Canghelm).',
      inspectorHint: 'Click any module above to inspect its rationale and boundary',
      matrixTag: 'RESEARCH PRINCIPLES & THINKING',
      matrixTitle: 'Core Thinking & Research Tracks',
      matrixIntro: 'Working principles distilled from iterative experiments and systems engineering rather than a feature checklist.',
      matrixCols: ['Track', 'Core Question', 'Position & Thinking', 'Status'],
      allFilter: 'All',
      evidenceTag: 'FIG. 2 · PUBLIC BENCHMARKS',
      evidenceTitle: 'Quantitative Snapshot (Public Repos Only)',
      evidenceIntro: 'Metrics below come strictly from public repository READMEs and benchmark documentation; private experiment data is excluded.',
      fig2Caption: 'FIG. 2: Published memory benchmarks from hippo-proxy / Xujie Memory (left/middle) and the 80-tool MCP breakdown of OmniForge Studio v7.0.0 (right). Source: public READMEs.',
      projectsTag: 'OPEN & RELEASED ARTIFACTS',
      projectsTitle: 'Public Projects & Specifications',
      projectsIntro: 'Repository metadata, stars, and newly published public repositories sync daily via GitHub Actions. Private repositories are never fetched or shown.',
      extraReposLabel: 'Other synced public repos',
      writingTag: 'NOTES & ESSAYS',
      writingTitle: 'Notes & Thinking',
      writingIntro: 'Essays on hybrid thinking, deterministic memory, MCP primitives, and bulkhead security.',
      viewAll: 'View all',
      contactTag: 'CONTACT',
      contactTitle: 'Correspondence',
      contactIntro: 'Always open to thoughtful exchanges on research direction, falsification methodology, deterministic memory, MCP tooling, or AI safety boundaries.',
    },
    boundary: {
      title: 'Scope & Honest Boundaries',
      items: [
        {
          label: 'Unreleased Work',
          text: 'BipH-JLA is an ongoing, unreleased research direction. This site presents the conceptual direction and thinking only—no private repository links, raw data, or unreleased validation corpora are published.',
        },
        {
          label: 'Data & Licensing',
          text: 'All charts in FIG. 2 and project stats cite public documentation. OmniForge Studio is distributed as a proprietary binary release; the remaining projects and specs use MIT.',
        },
        {
          label: 'Live Sync',
          text: 'Profile avatar, name, and public repository listings sync daily from GitHub, while research notes evolve as hypotheses are tested.',
        },
      ],
    },
    labels: {
      minRead: 'min read',
      readMore: 'Read note',
      contents: 'Contents',
      related: 'Related',
      updated: 'Updated',
      previous: 'Previous',
      next: 'Next',
      backToArchive: 'All notes',
      discussTitle: 'Questions or Critique',
      discussText: 'If you have questions, counterexamples, or collaboration ideas regarding these notes or public artifacts, feel free to reach out by email.',
      sendEmail: 'Send email',
      copyAddress: 'Copy email',
      allTopics: 'All',
      noPosts: 'No published notes in this category yet.',
      footerNote: 'Shoren · Research Site & Notes · Built with Astro',
      boundaryLabel: 'Boundary',
      categories: {
        memory: 'Memory & Evidence',
        mcp: 'MCP Tools',
        security: 'Security',
        notes: 'Overview & Thinking',
      },
      matrixFilters: {
        all: 'All',
        thinking: 'Thinking',
        memory: 'Memory',
        mcp: 'Tooling',
        security: 'Security',
      },
    },
  },
};

export const DIAGRAM_NODES: DiagramNode[] = [
  {
    id: 'biph-core',
    zone: 'framework',
    label: 'BipH-JLA',
    sublabel: {
      zh: '混合思考总体框架',
      en: 'Hybrid Thinking Architecture',
    },
    status: 'UNRELEASED',
    tone: 'blue',
    detail: {
      zh: '我的总体研究方向：将“抽象与审美判断”“左脑 LLM 与确定性校验”“右脑 JEPA 预测观察”“海马体外部长期记忆”与“预算控制器”拆成边界清晰的协作部件，而不是把一切塞进单一黑盒提示词。',
      en: 'My overarching direction: decoupling abstraction & aesthetic framing, left-hemisphere LLM + verifiers, right-hemisphere predictive observation, external bi-temporal memory, and a budget-aware controller instead of collapsing everything into one black-box prompt.',
    },
    note: {
      zh: '当前处于未开放研究阶段，本站仅介绍总体架构思路与方法论思考。',
      en: 'Currently unreleased; this site documents only the conceptual direction and thinking.',
    },
  },
  {
    id: 'evidence-lattice',
    zone: 'framework',
    label: '4-Valued Lattice',
    sublabel: {
      zh: 'UNKNOWN / SUPPORTED / REFUTED / CONFLICT',
      en: 'UNKNOWN / SUPPORTED / REFUTED / CONFLICT',
    },
    status: 'EPISTEMIC',
    tone: 'blue',
    detail: {
      zh: '用 (s, r) ∈ {0, 1}² 区分支持与反证：缺失、超时或证据不全一律显式落入 UNKNOWN(0,0)，存在矛盾则标为 CONFLICT(1,1) 并保留冲突报告，禁止把“没查到”误判成“已证伪”。',
      en: 'Separates supporting and refuting evidence as (s, r) ∈ {0, 1}²: missing or timed-out checks fail closed to UNKNOWN(0,0), while simultaneous support and refutation surface CONFLICT(1,1) rather than forcing a single guess.',
    },
    note: {
      zh: '贯穿记忆检索、工具校验与安全判定的统一认识论契约。',
      en: 'A shared epistemic contract spanning memory, tool validation, and security checks.',
    },
  },
  {
    id: 'hippo-proxy',
    zone: 'artifacts',
    label: 'hippo-proxy',
    sublabel: {
      zh: 'SQLite WAL · FTS5 · 时间账本',
      en: 'SQLite WAL · FTS5 · Temporal Ledger',
    },
    status: 'OPEN · MIT',
    tone: 'green',
    detail: {
      zh: '总体架构中“外部海马体记忆”的公开开源内核：以单文件 SQLite WAL + FTS5 BM25 取代重型向量库，配合 A→B→C→D→E→Anchor 稳定装配保住 KV 前缀缓存，内置艾宾浩斯遗忘与有效时间区间账本。',
      en: 'Open-source implementation of the external memory layer: single-file SQLite WAL + FTS5 BM25 with stable A→B→C→D→E→Anchor packing, Ebbinghaus decay, and bi-temporal fact intervals.',
    },
    note: {
      zh: '公开 README 基准：59 MB 峰值内存 / 8.88 ms p50 / LoCoMo 省 96.2% Token。',
      en: 'Public README benchmarks: 59 MB peak RAM / 8.88 ms p50 / 96.2% fewer tokens on LoCoMo.',
    },
    href: 'https://github.com/Shoren-Syi/hippo-proxy',
    linkLabel: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
  },
  {
    id: 'xujie-memory',
    zone: 'artifacts',
    label: '叙界记忆 / Xujie',
    sublabel: {
      zh: 'DSH 长期记忆插件与 3D 星图',
      en: 'DSH Memory Plugin & 3D Graph',
    },
    status: 'OPEN · MIT',
    tone: 'green',
    detail: {
      zh: '基于 hippo-proxy 单一主仓内核打造的 DeepSeek Harness 插件，把长期记忆转化为侧栏可交互的三维星图、节点原文回溯与原生设置控制台。',
      en: 'DeepSeek Harness plugin built atop hippo-proxy, turning stored memories into an interactive 3D constellation, raw-utterance inspector, and native settings console.',
    },
    note: {
      zh: '公开 README 记录：200 轮 100% 召回 / 0 次闲置偷跑 LLM 调用。',
      en: 'Public README: 100% 200-turn recall / 0 idle LLM calls.',
    },
    href: 'https://github.com/Shoren-Syi/dsh-plugin-xujie-memory',
    linkLabel: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
  },
  {
    id: 'omniforge',
    zone: 'artifacts',
    label: 'OmniForge Studio',
    sublabel: {
      zh: '80 个确定性 MCP 2D/3D 工具',
      en: '80 Deterministic MCP 2D/3D Tools',
    },
    status: 'BINARY v7.0.0',
    tone: 'amber',
    detail: {
      zh: '把多轨视频剪辑、音频 DSP、WebGL2 着色器与 PBR 3D 建模收束为 80 个确定性 MCP 原语，并配齐语义自检与原子 batch_execute 回滚，让 Agent 摆脱脆弱的 GUI 点击。',
      en: 'Encapsulates video editing, audio DSP, WebGL2 shaders, and PBR 3D behind 80 deterministic MCP tools with semantic self-inspection and atomic batch_execute rollback.',
    },
    note: {
      zh: '闭源二进制分发（Windows 2.19 MB / Linux 无头 396 KB）。',
      en: 'Proprietary binary release (Windows 2.19 MB / Linux headless 396 KB).',
    },
    href: 'https://github.com/Shoren-Syi/omniforge-studio',
    linkLabel: { zh: '发布页与文档', en: 'Docs & Releases' },
  },
  {
    id: 'canghelm',
    zone: 'artifacts',
    label: 'Canghelm · 舱舵',
    sublabel: {
      zh: '双箱隔离与受限 Agent 授权',
      en: 'Dual-Box Isolation & Bounded Agents',
    },
    status: 'SPEC · MIT',
    tone: 'green',
    detail: {
      zh: '面向个人开发者与小微团队的舱壁式安全治理方法论：假设局部模块随时可能失陷，通过独立权限、无 AI 密码桶与管理员专属证据箱的双箱边界限制风险扩散。',
      en: 'Bulkhead security governance proposal assuming partial compromise, separating sanitized event buckets from evidence vaults and requiring dual-channel human approval.',
    },
    note: {
      zh: 'v0.5.0 设计参考提案 + Python 标准库内存态教学模型（不构成生产安全保证）。',
      en: 'v0.5.0 design reference + pure Python stdlib model (not a production guarantee).',
    },
    href: 'https://github.com/Shoren-Syi/canghelm',
    linkLabel: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
  },
  {
    id: 'gate-falsification',
    zone: 'gates',
    label: 'Falsification Gate',
    sublabel: {
      zh: '事前冻结 · 强对照 · 不强选赢家',
      en: 'Pre-registration · Strict Controls',
    },
    status: 'GATE',
    tone: 'red',
    detail: {
      zh: '复杂模块必须先过强对照基线，而不是凭直觉或演示效果默认打开。如果实测收益为负或未过门槛，正确的工程决策是诚实记录并关闭该分支。',
      en: 'Complex mechanisms must beat strict baselines before promotion. When evidence is negative or inconclusive, the honest decision is to document and gate the branch off.',
    },
    note: {
      zh: '“关闭一个看起来很酷但没过线的想法”本身就是研究产出。',
      en: 'Gating off an appealing but unverified idea is itself a valid research outcome.',
    },
  },
  {
    id: 'gate-auth',
    zone: 'gates',
    label: 'Recall ≠ Auth',
    sublabel: {
      zh: '召回候选项不等于签发授权',
      en: 'Retrieval Never Grants Authority',
    },
    status: 'INVARIANT',
    tone: 'red',
    detail: {
      zh: '无论在长期记忆系统还是 AI 安全治理中，检索到的信息、模型生成的判断和最终执行权限必须分离。关键状态演化与越界操作必须经过独立校验或人工授权。',
      en: 'Across memory and security, retrieved context, model reasoning, and execution authority must stay decoupled. Privileged actions require independent checks or human approval.',
    },
    note: {
      zh: '用结构边界限制错误的影响面，而不是奢望模型永不犯错。',
      en: 'Contain blast radius with structural boundaries instead of assuming flawless models.',
    },
  },
];

export const PRINCIPLE_ROWS: PrincipleRow[] = [
  {
    code: 'R1',
    category: 'thinking',
    title: {
      zh: '混合思考架构（BipH-JLA）',
      en: 'Hybrid Thinking Architecture (BipH-JLA)',
    },
    question: {
      zh: '单一 LLM 既负责发散构思又负责查证与记账，为何容易幻觉与失稳？',
      en: 'Why does collapsing ideation, verification, and memory into one LLM erode reliability?',
    },
    stance: {
      zh: '将抽象与审美、左脑校验、右脑预测观察、外部记忆与预算控制解耦为有显式接口的模块，让每个模块只做它擅长且可检验的事。',
      en: 'Decouple abstraction, left-brain verification, right-brain prediction, external memory, and budget control behind explicit contracts.',
    },
    status: { zh: '未开源研究', en: 'UNRELEASED' },
    tone: 'blue',
  },
  {
    code: 'R2',
    category: 'thinking',
    title: {
      zh: '四值证据与显式拒答',
      en: 'Four-Valued Evidence & Abstention',
    },
    question: {
      zh: '系统面对“不知道”或“互相矛盾的记录”时，应该硬猜一个答案吗？',
      en: 'Should an AI system guess when evidence is missing or contradictory?',
    },
    stance: {
      zh: '拒绝二元强判。用 UNKNOWN(0,0)、SUPPORTED(1,0)、REFUTED(0,1)、CONFLICT(1,1) 显式区分缺件、支持、反证与冲突，宁可拒答也不伪造确定性。',
      en: 'Use UNKNOWN, SUPPORTED, REFUTED, and CONFLICT to distinguish missing evidence from refutation—fail closed instead of fabricating certainty.',
    },
    status: { zh: '核心契约', en: 'CORE STANCE' },
    tone: 'blue',
  },
  {
    code: 'R3',
    category: 'thinking',
    title: {
      zh: '事前冻结与负结果诚实',
      en: 'Pre-Registration & Negative Results',
    },
    question: {
      zh: '如果一个精心设计的复杂模块没跑赢简单基线，该怎么办？',
      en: 'What should happen when an elaborate component fails to beat a simple baseline?',
    },
    stance: {
      zh: '保持强对照与门槛纪律：不事后调参掩盖问题，也不默认堆叠复杂组件；明确关闭未晋级部分，把真实边界留在文档里。',
      en: 'Hold strict control baselines, keep underperforming components gated off, and record negative outcomes openly.',
    },
    status: { zh: '研究纪律', en: 'DISCIPLINE' },
    tone: 'red',
  },
  {
    code: 'R4',
    category: 'memory',
    title: {
      zh: '确定性长期记忆与前缀缓存',
      en: 'Deterministic Memory & Prefix Cache',
    },
    question: {
      zh: '个人与单机场景一定要养一套重型向量数据库和嵌入模型吗？',
      en: 'Do single-user workflows actually need heavy vector DBs and GPU embedders?',
    },
    stance: {
      zh: 'SQLite WAL + FTS5 BM25 + 有效时间区间账本 + 稳定前缀装配，在低内存、可回溯日期/否定与 KV 缓存命中率上更务实可控。',
      en: 'SQLite WAL, FTS5 BM25, temporal fact ledgers, and prefix-stable packing yield lower footprint, crisp temporality, and higher cache hits.',
    },
    status: { zh: '已开源 · MIT', en: 'OPEN · MIT' },
    tone: 'green',
  },
  {
    code: 'R5',
    category: 'mcp',
    title: {
      zh: '确定性工具原语替代脆弱点击',
      en: 'Deterministic Tool Primitives',
    },
    question: {
      zh: 'Agent 驱动专业 2D/3D 创作软件，为何不应该只靠看截图点坐标？',
      en: 'Why shouldn’t agents drive complex 2D/3D software solely via GUI screenshots?',
    },
    stance: {
      zh: '把领域操作收束为确定性的 MCP 工具，并配齐语义场景摘要、重叠自检与原子回滚，使每一步状态可检查、可撤销、可无头复现。',
      en: 'Expose structured MCP primitives paired with semantic inspection and atomic rollback so edits are inspectable and reproducible headlessly.',
    },
    status: { zh: '二进制发布', en: 'BINARY v7.0' },
    tone: 'amber',
  },
  {
    code: 'R6',
    category: 'security',
    title: {
      zh: '舱壁式安全与召回≠授权',
      en: 'Bulkhead Security & Recall ≠ Auth',
    },
    question: {
      zh: '预算和人力有限的小团队，如何给会调用工具的 AI 设定真实边界？',
      en: 'How can small teams bound tool-using AI agents without an enterprise SOC?',
    },
    stance: {
      zh: '假设局部模块随时可能失陷：隔离身份与凭据，用密码桶与证据箱分离信息，AI 仅能提交预授权请求，超常态动作需人类双端确认。',
      en: 'Assume partial compromise: isolate credentials, separate sanitized buckets from evidence vaults, and require dual-channel human approval.',
    },
    status: { zh: '方法论 · MIT', en: 'SPEC · MIT' },
    tone: 'green',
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
    badge: { zh: 'OPEN · PyPI', en: 'OPEN · PyPI' },
    tone: 'green',
    license: 'MIT',
    category: 'memory',
    stack: 'Python 3.11+ · SQLite WAL · FTS5 · FastAPI · MCP',
    summary: {
      zh: '兼容 OpenAI 接口的 drop-in 记忆代理与零依赖 stdio MCP 服务，共享单文件 SQLite WAL。通过 `A→B→C→D→E→Anchor` 保住 KV 前缀缓存，内置艾宾浩斯遗忘、时间区间账本与 `/board` 3D 图谱。',
      en: 'Drop-in OpenAI-compatible proxy and zero-dep stdio MCP server sharing one SQLite WAL file. Preserves KV prefix cache via `A→B→C→D→E→Anchor` packing, decay curves, temporal facts, and a live 3D `/board`.',
    },
    boundary: {
      zh: '以字面与时间确定性见长；强跨语言无锚点同义改写仍依赖语义嵌入。',
      en: 'Built for lexical/temporal precision; cross-lingual paraphrases without anchors still favor dense embeddings.',
    },
    metrics: {
      zh: ['59 MB 峰值内存', '8.88 ms p50', 'LoCoMo -96.2% Token', '0 闲置调用'],
      en: ['59 MB peak RAM', '8.88 ms p50', 'LoCoMo -96.2% tokens', '0 idle calls'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/hippo-proxy', external: true },
      { label: { zh: 'PyPI', en: 'PyPI' }, href: 'https://pypi.org/project/hippo-proxy/', external: true },
      { label: { zh: '基准文档', en: 'Benchmarks' }, href: 'https://github.com/Shoren-Syi/hippo-proxy/blob/main/docs/benchmarks.md', external: true },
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
    badge: { zh: 'OPEN · npm', en: 'OPEN · npm' },
    tone: 'green',
    license: 'MIT',
    category: 'memory',
    stack: 'JavaScript · DeepSeek Harness · hippo-proxy Kernel',
    summary: {
      zh: '复用 `hippo-proxy` 单一主仓内核，为 DeepSeek Harness 提供侧栏 3D 记忆星图、原文锚定回溯、同步提示词注入与原生【海马体记忆】全量设置控制台。',
      en: 'Reuses the `hippo-proxy` kernel to give DeepSeek Harness a 3D memory constellation sidebar, raw-utterance inspection, synchronous injection, and a full native settings console.',
    },
    boundary: {
      zh: '未配置模型 Key 时依然可在本地安全保留原文，不会因抽取失败丢失对话。',
      en: 'Safely retains raw utterances locally even without an extraction API key.',
    },
    metrics: {
      zh: ['200 轮 100% 召回', '-83.1% Token', 'Win / macOS / Linux'],
      en: ['100% 200-turn recall', '-83.1% tokens', 'Win / macOS / Linux'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/dsh-plugin-xujie-memory', external: true },
      { label: { zh: 'npm', en: 'npm' }, href: 'https://www.npmjs.com/package/dsh-plugin-xujie-memory', external: true },
      { label: { zh: '项目主页', en: 'Homepage' }, href: 'https://xujie-memory.fast-petal-8356.chatgpt.site', external: true },
    ],
  },
  {
    id: 'omniforge-studio',
    name: 'omniforge-studio',
    displayTitle: {
      zh: 'OmniForge Studio — MCP 原生 2D/3D 创作与渲染',
      en: 'OmniForge Studio — MCP-Native 2D/3D Studio',
    },
    year: '2026',
    badge: { zh: 'BINARY · v7.0.0', en: 'BINARY · v7.0.0' },
    tone: 'amber',
    license: 'Binary License',
    category: 'mcp',
    stack: 'MCP 2024-11-05 · Three.js · WebGL2 · WebAudio · FFmpeg',
    summary: {
      zh: '围绕 MCP 原生设计的多轨视频、音频 DSP、WebGL2 着色器、2D 绘画与 PBR 3D 创作渲染工作室，提供 80 个确定性工具、语义自检（`layout_check`）与原子回滚。',
      en: 'MCP-native video, audio DSP, WebGL2 shader, 2D painting, and PBR 3D studio exposing 80 deterministic tools, semantic inspection (`layout_check`), and atomic rollback.',
    },
    boundary: {
      zh: '闭源二进制分发（附 SHA256SUMS.txt），公开仓库含完整 80 工具文档与示例。',
      en: 'Closed-source binary release (with SHA256SUMS.txt); public repo holds protocol and tool docs.',
    },
    metrics: {
      zh: ['80 个 MCP 工具', 'Windows 2.19 MB', 'Linux 无头 396 KB'],
      en: ['80 MCP tools', 'Windows 2.19 MB', 'Linux headless 396 KB'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/omniforge-studio', external: true },
      { label: { zh: 'Releases', en: 'Releases' }, href: 'https://github.com/Shoren-Syi/omniforge-studio/releases/latest', external: true },
      { label: { zh: '80 工具参考', en: 'Tools Ref' }, href: 'https://github.com/Shoren-Syi/omniforge-studio/blob/main/docs/TOOLS.md', external: true },
    ],
  },
  {
    id: 'canghelm',
    name: 'canghelm',
    displayTitle: {
      zh: 'Canghelm · 舱舵 — 舱壁式安全治理方法论',
      en: 'Canghelm — Bulkhead Security Governance',
    },
    year: '2026',
    badge: { zh: 'SPEC · v0.5.0', en: 'SPEC · v0.5.0' },
    tone: 'blue',
    license: 'MIT',
    category: 'security',
    stack: '16-Chapter Spec · Python 3.11+ Stdlib Model',
    summary: {
      zh: '面向小微团队与个人开发者的轻量级安全设计方法论：四项治理原则、七项工程原则、双箱信息隔离（密码桶 / 证据箱）与零依赖 Python 内存态教学模型。',
      en: 'Lightweight security design spec for small teams and solo developers: four governance principles, dual-box isolation, and a pure Python stdlib in-memory model.',
    },
    boundary: {
      zh: '仅供安全设计参考，不构成生产安全保证；真实密钥与网络隔离留待落地协议。',
      en: 'Reference design only, not a production security guarantee.',
    },
    metrics: {
      zh: ['16 章完整正文', '三条受限路径', '零依赖单元测试'],
      en: ['16-chapter guide', '3 control paths', 'Zero-dep tests'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/canghelm', external: true },
      { label: { zh: '中文方法论', en: 'Methodology' }, href: 'https://github.com/Shoren-Syi/canghelm/blob/main/docs/methodology-zh.md', external: true },
      { label: { zh: '最小模型', en: 'Examples' }, href: 'https://github.com/Shoren-Syi/canghelm/tree/main/examples/minimal', external: true },
    ],
  },
];

// Quantitative public benchmark datasets (strictly from public READMEs)
export const PUBLIC_METRICS = {
  memoryBars: [
    { label: { zh: 'LoCoMo Token 节省', en: 'LoCoMo token savings' }, value: 96.2, display: '96.2%', tone: 'green' as Tone },
    { label: { zh: '200 轮对话召回率', en: '200-turn recall' }, value: 100, display: '100%', tone: 'blue' as Tone },
    { label: { zh: '200 轮 Token 节省', en: '200-turn token savings' }, value: 83.1, display: '83.1%', tone: 'green' as Tone },
    { label: { zh: 'LoCoMo R@20 召回', en: 'LoCoMo R@20' }, value: 76.2, display: '76.2%', tone: 'blue' as Tone },
    { label: { zh: 'KV 前缀缓存命中', en: 'KV prefix cache hit' }, value: 72, display: '~72%', tone: 'amber' as Tone },
  ],
  runtimeStats: [
    { label: { zh: '峰值内存占用', en: 'Peak RAM' }, value: '59 MB', sub: 'SQLite WAL · 0 GPU' },
    { label: { zh: 'FTS5 BM25 延迟', en: 'FTS5 BM25 p50' }, value: '8.88 ms', sub: 'Deterministic lookup' },
    { label: { zh: '闲置 LLM 调用', en: 'Idle LLM calls' }, value: '0', sub: '24h local heartbeat' },
    { label: { zh: '事实账本矛盾率', en: 'Ledger contradictions' }, value: '0.000', sub: '[valid_from, valid_to)' },
  ],
  mcpGroups: [
    { label: { zh: '视频与音频 DSP', en: 'Video & Audio DSP' }, count: 18, tone: 'blue' as Tone },
    { label: { zh: '3D 建模 / CSG / IK', en: '3D / CSG / IK' }, count: 17, tone: 'green' as Tone },
    { label: { zh: 'AI 自检与安全回滚', en: 'Inspection & Safety' }, count: 17, tone: 'red' as Tone },
    { label: { zh: '动效 / 调色 / Shader', en: 'Motion & Shaders' }, count: 14, tone: 'blue' as Tone },
    { label: { zh: '本地管线与导出', en: 'Pipelines & Export' }, count: 8, tone: 'amber' as Tone },
    { label: { zh: '2D 绘画与遮罩', en: '2D Paint & Masks' }, count: 6, tone: 'slate' as Tone },
  ],
};

export function getSyncedRepo(name: string): SyncedRepo | undefined {
  return SYNCED_MAP.get(name);
}

export function getAdditionalPublicRepos(): SyncedRepo[] {
  const featured = new Set(PROJECTS.map((p) => p.name));
  return SYNCED_REPOS.filter((r) => !featured.has(r.name));
}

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
