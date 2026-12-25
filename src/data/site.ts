import githubSync from './github-sync.json';

export type Locale = 'zh' | 'en';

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

export interface ResearchDirection {
  id: string;
  icon: 'memory' | 'mcp' | 'security';
  category: 'memory' | 'mcp' | 'security';
  title: Record<Locale, string>;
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
  author: SYNCED_PROFILE.name || 'Shoren',
  handle: SYNCED_PROFILE.login || 'Shoren-Syi',
  email: 'shoren986@gmail.com',
  githubUrl: SYNCED_PROFILE.html_url || 'https://github.com/Shoren-Syi',
  avatar: SYNCED_PROFILE.avatar_url || '/avatar.jpg',
  avatarFallback: '/avatar.jpg',
  timezone: 'GMT+8',
  location: {
    zh: SYNCED_PROFILE.location || '北京',
    en: SYNCED_PROFILE.location || 'Beijing',
  },
  title: {
    zh: `${SYNCED_PROFILE.name || 'Shoren'} — 个人主页与博客`,
    en: `${SYNCED_PROFILE.name || 'Shoren'} — Personal Site & Blog`,
  },
  description: {
    zh: '独立开发者与研究者，做 LLM 长期记忆、MCP 工具协议与轻量级 AI 安全治理相关项目与笔记。',
    en: 'Independent developer and researcher working on long-term LLM memory, deterministic MCP tools, and lightweight AI security.',
  },
};

export const UI: Record<
  Locale,
  {
    nav: {
      projects: string;
      research: string;
      writing: string;
      contact: string;
      switchLang: string;
      toggleTheme: string;
    };
    hero: {
      greeting: string;
      headline: string;
      bio: string;
      copyEmail: string;
      copied: string;
      emailCta: string;
      github: string;
      rss: string;
    };
    sections: {
      projectsTitle: string;
      projectsIntro: string;
      researchTitle: string;
      researchIntro: string;
      writingTitle: string;
      writingIntro: string;
      viewAll: string;
      contactTitle: string;
      contactIntro: string;
    };
    labels: {
      readNote: string;
      minRead: string;
      allTopics: string;
      contents: string;
      related: string;
      published: string;
      updated: string;
      previous: string;
      next: string;
      backToArchive: string;
      discussTitle: string;
      discussText: string;
      sendEmail: string;
      copyAddress: string;
      noPosts: string;
      footerNote: string;
      categories: Record<'memory' | 'mcp' | 'security' | 'notes', string>;
    };
  }
> = {
  zh: {
    nav: {
      projects: '项目',
      research: '研究',
      writing: '文章',
      contact: '联系',
      switchLang: 'EN',
      toggleTheme: '切换浅色或深色模式',
    },
    hero: {
      greeting: '你好，我是 Shoren',
      headline: '做清晰、克制、低开销的 AI 工具与系统。',
      bio: '目前关注三个方向：大语言模型的确定性长期记忆、可回滚的 MCP 创作工具协议，以及面向个人和小团队的轻量级 AI 安全边界。',
      copyEmail: '复制邮箱',
      copied: '已复制',
      emailCta: '联系我',
      github: 'GitHub',
      rss: 'RSS',
    },
    sections: {
      projectsTitle: '开源项目',
      projectsIntro: '目前公开维护的四个项目与规范，点击可查看仓库、文档与发布包。',
      researchTitle: '研究方向',
      researchIntro: '围绕确定性、可审计与低资源占用展开的长期探索。',
      writingTitle: '文章与笔记',
      writingIntro: '记录架构取舍、实验观察与工程总结。',
      viewAll: '全部文章',
      contactTitle: '保持联系',
      contactIntro: '如果你对开源项目、研究合作或工具设计感兴趣，欢迎直接发邮件交流。',
    },
    labels: {
      readNote: '阅读',
      minRead: '分钟阅读',
      allTopics: '全部',
      contents: '目录',
      related: '相关项目',
      published: '发布于',
      updated: '更新于',
      previous: '上一篇',
      next: '下一篇',
      backToArchive: '全部文章',
      discussTitle: '交流与反馈',
      discussText: '如有问题、建议或合作想法，欢迎直接邮件联系，或在对应 GitHub 仓库发起讨论。',
      sendEmail: '发送邮件',
      copyAddress: '复制邮箱',
      noPosts: '这个分类下暂时没有文章。',
      footerNote: 'Shoren · 静态构建于 Astro',
      categories: {
        memory: '长期记忆',
        mcp: 'MCP 工具',
        security: '安全治理',
        notes: '随笔',
      },
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      research: 'Focus',
      writing: 'Writing',
      contact: 'Contact',
      switchLang: '中文',
      toggleTheme: 'Toggle light or dark mode',
    },
    hero: {
      greeting: "Hi, I'm Shoren",
      headline: 'Building clear, restrained, low-overhead AI systems.',
      bio: 'Working across three connected areas: deterministic long-term memory for LLMs, rollback-safe MCP creative tooling, and lightweight security boundaries for small teams and solo builders.',
      copyEmail: 'Copy email',
      copied: 'Copied',
      emailCta: 'Email me',
      github: 'GitHub',
      rss: 'RSS',
    },
    sections: {
      projectsTitle: 'Projects',
      projectsIntro: 'Four public repositories spanning memory kernels, host plugins, creative runtimes, and governance notes.',
      researchTitle: 'Focus Areas',
      researchIntro: 'Ongoing work guided by determinism, transparency, and minimal runtime footprint.',
      writingTitle: 'Writing',
      writingIntro: 'Notes on architecture trade-offs, benchmarks, and practical engineering.',
      viewAll: 'All posts',
      contactTitle: 'Get in touch',
      contactIntro: 'Always happy to talk about open source, research collaborations, MCP design, or AI safety.',
    },
    labels: {
      readNote: 'Read',
      minRead: 'min read',
      allTopics: 'All',
      contents: 'On this page',
      related: 'Related',
      published: 'Published',
      updated: 'Updated',
      previous: 'Previous',
      next: 'Next',
      backToArchive: 'All posts',
      discussTitle: 'Questions or feedback',
      discussText: 'Feel free to reply by email or open a discussion on the related GitHub repository.',
      sendEmail: 'Send email',
      copyAddress: 'Copy email',
      noPosts: 'No posts in this category yet.',
      footerNote: 'Built with Astro',
      categories: {
        memory: 'LLM Memory',
        mcp: 'MCP Tools',
        security: 'Security',
        notes: 'Notes',
      },
    },
  },
};

export const RESEARCH_DIRECTIONS: ResearchDirection[] = [
  {
    id: 'llm-memory',
    icon: 'memory',
    category: 'memory',
    title: {
      zh: 'LLM 长期记忆与认知图谱',
      en: 'Long-Term LLM Memory',
    },
    summary: {
      zh: '用 SQLite WAL、FTS5 BM25、时间区间账本与艾宾浩斯衰减取代重型向量栈，在低内存下保住 KV 前缀缓存，并提供可查看的 3D 记忆图谱。',
      en: 'Replacing heavy vector stacks with SQLite WAL, FTS5 BM25, temporal fact intervals, and Ebbinghaus decay—preserving KV prefix cache with a live 3D graph.',
    },
    keywords: ['SQLite FTS5', 'Temporal Ledger', 'Prefix Cache'],
    relatedProjectIds: ['hippo-proxy', 'dsh-plugin-xujie-memory'],
  },
  {
    id: 'mcp-creative',
    icon: 'mcp',
    category: 'mcp',
    title: {
      zh: 'MCP 工具协议与创意计算',
      en: 'MCP & Creative Computing',
    },
    summary: {
      zh: '将视频剪辑、音频 DSP、WebGL2 着色器与 3D 建模封装为确定性的 MCP 原语，让 AI 通过语义自检与原子回滚稳定完成复杂创作。',
      en: 'Exposing video editing, audio DSP, WebGL2 shaders, and 3D modeling as deterministic MCP primitives with self-inspection and atomic rollback.',
    },
    keywords: ['MCP', 'WebGL2', 'Headless Runtime'],
    relatedProjectIds: ['omniforge-studio'],
  },
  {
    id: 'bulkhead-security',
    icon: 'security',
    category: 'security',
    title: {
      zh: '轻量级 AI 安全治理',
      en: 'Lightweight AI Security',
    },
    summary: {
      zh: '假设局部模块随时可能失陷，用独立权限、双箱信息隔离、受限 Agent 授权与双端人工批准，帮助个人和小团队守住最终控制权。',
      en: 'Designing for partial compromise with strict module isolation, dual-box boundaries, bounded agent rights, and dual-channel human approval.',
    },
    keywords: ['Bulkhead', 'Dual-Box', 'Least Privilege'],
    relatedProjectIds: ['canghelm'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'hippo-proxy',
    name: 'hippo-proxy',
    displayTitle: {
      zh: 'hippo-proxy',
      en: 'hippo-proxy',
    },
    year: '2026',
    status: {
      zh: 'PyPI · MIT',
      en: 'PyPI · MIT',
    },
    license: 'MIT',
    licenseTone: 'open',
    category: 'memory',
    stack: 'Python · SQLite WAL · FTS5 · MCP',
    summary: {
      zh: '零向量库 SQLite 记忆代理与原生 MCP 服务。通过 `A→B→C→D→E→Anchor` 装配保住前缀缓存，内置时间账本、艾宾浩斯遗忘与双语 3D 记忆图谱 `/board`。',
      en: 'Zero-vector-DB SQLite memory proxy and native MCP server. Preserves prefix caching with `A→B→C→D→E→Anchor` packing, temporal facts, decay curves, and a live 3D graph.',
    },
    metrics: {
      zh: ['59 MB 内存', '8.88 ms p50', '省 96.2% Token'],
      en: ['59 MB RAM', '8.88 ms p50', '96.2% fewer tokens'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/hippo-proxy', external: true },
      { label: { zh: 'PyPI', en: 'PyPI' }, href: 'https://pypi.org/project/hippo-proxy/', external: true },
      { label: { zh: '基准', en: 'Benchmarks' }, href: 'https://github.com/Shoren-Syi/hippo-proxy/blob/main/docs/benchmarks.md', external: true },
    ],
  },
  {
    id: 'dsh-plugin-xujie-memory',
    name: 'dsh-plugin-xujie-memory',
    displayTitle: {
      zh: '叙界记忆',
      en: 'Xujie Memory',
    },
    year: '2026',
    status: {
      zh: 'npm · MIT',
      en: 'npm · MIT',
    },
    license: 'MIT',
    licenseTone: 'open',
    category: 'memory',
    stack: 'JavaScript · DeepSeek Harness',
    summary: {
      zh: '基于 `hippo-proxy` 内核的 DeepSeek Harness 长期记忆插件，提供侧栏 3D 记忆星图、同步提示词注入和原生【海马体记忆】全量设置控制台。',
      en: 'DeepSeek Harness long-term memory plugin powered by `hippo-proxy`, featuring a 3D constellation sidebar, prompt injection, and a full native settings console.',
    },
    metrics: {
      zh: ['200 轮 100% 召回', '0 闲置调用', '跨平台'],
      en: ['100% 200-turn recall', '0 idle calls', 'Cross-platform'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/dsh-plugin-xujie-memory', external: true },
      { label: { zh: 'npm', en: 'npm' }, href: 'https://www.npmjs.com/package/dsh-plugin-xujie-memory', external: true },
      { label: { zh: '主页', en: 'Site' }, href: 'https://xujie-memory.fast-petal-8356.chatgpt.site', external: true },
    ],
  },
  {
    id: 'omniforge-studio',
    name: 'omniforge-studio',
    displayTitle: {
      zh: 'OmniForge Studio',
      en: 'OmniForge Studio',
    },
    year: '2026',
    status: {
      zh: 'v7.0.0 · 二进制发布',
      en: 'v7.0.0 · Binary',
    },
    license: 'Binary',
    licenseTone: 'binary',
    category: 'mcp',
    stack: 'MCP · Three.js · WebGL2 · FFmpeg',
    summary: {
      zh: '原生围绕 MCP 设计的 2D/3D 编辑、合成与本地渲染工作室。统一 80 个确定性工具与自检回滚机制，提供 Windows 桌面端与 Linux 无头运行时。',
      en: 'MCP-native 2D/3D editing, compositing, and local rendering studio. Exposes 80 deterministic tools with inspection and rollback for Windows desktop and Linux headless.',
    },
    metrics: {
      zh: ['80 个 MCP 工具', 'Win 2.19 MB', 'Linux 396 KB'],
      en: ['80 MCP tools', 'Win 2.19 MB', 'Linux 396 KB'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/omniforge-studio', external: true },
      { label: { zh: 'Releases', en: 'Releases' }, href: 'https://github.com/Shoren-Syi/omniforge-studio/releases/latest', external: true },
      { label: { zh: '工具文档', en: 'Tools' }, href: 'https://github.com/Shoren-Syi/omniforge-studio/blob/main/docs/TOOLS.md', external: true },
    ],
  },
  {
    id: 'canghelm',
    name: 'canghelm',
    displayTitle: {
      zh: 'Canghelm · 舱舵',
      en: 'Canghelm',
    },
    year: '2026',
    status: {
      zh: 'v0.5.0 · 方法论',
      en: 'v0.5.0 · Spec',
    },
    license: 'MIT',
    licenseTone: 'spec',
    category: 'security',
    stack: '16-Chapter Guide · Python Stdlib',
    summary: {
      zh: '面向小微团队与个人开发者的舱壁式安全治理参考（非生产安全保证），含双箱信息隔离、受限 Agent 授权契约与零依赖 Python 教学模型。',
      en: 'Bulkhead security governance proposal for small teams and solo builders (reference only), with dual-box isolation, bounded agent contracts, and a Python stdlib model.',
    },
    metrics: {
      zh: ['16 章文档', '双箱隔离', '零依赖示例'],
      en: ['16 chapters', 'Dual-box model', 'Zero-dep tests'],
    },
    links: [
      { label: { zh: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Shoren-Syi/canghelm', external: true },
      { label: { zh: '方法论', en: 'Guide' }, href: 'https://github.com/Shoren-Syi/canghelm/blob/main/docs/methodology-zh.md', external: true },
      { label: { zh: '示例', en: 'Examples' }, href: 'https://github.com/Shoren-Syi/canghelm/tree/main/examples/minimal', external: true },
    ],
  },
];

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
