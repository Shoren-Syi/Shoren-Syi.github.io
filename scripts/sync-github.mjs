import fs from 'node:fs';
import path from 'node:path';

const USERNAME = 'Shoren-Syi';
const EXCLUDED_REPOS = new Set([`${USERNAME}.github.io`, 'Shoren-Syi.github.io']);
const OUT_PATH = path.resolve('src/data/github-sync.json');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': `${USERNAME}-blog-sync`,
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(12000) });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  try {
    const [user, repos] = await Promise.all([
      fetchJson(`https://api.github.com/users/${USERNAME}`),
      fetchJson(`https://api.github.com/users/${USERNAME}/repos?type=owner&sort=pushed&per_page=100`),
    ]);

    const publicRepos = (Array.isArray(repos) ? repos : [])
      .filter((r) => !r.private && !r.fork && !r.archived && !EXCLUDED_REPOS.has(r.name))
      .map((r) => ({
        name: r.name,
        description: r.description || '',
        html_url: r.html_url,
        homepage: r.homepage || '',
        language: r.language || '',
        topics: Array.isArray(r.topics) ? r.topics : [],
        stargazers_count: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
        forks_count: typeof r.forks_count === 'number' ? r.forks_count : 0,
        pushed_at: r.pushed_at || '',
        license: r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : '',
      }));

    const payload = {
      syncedAt: new Date().toISOString(),
      profile: {
        login: user.login || USERNAME,
        name: user.name || user.login || USERNAME,
        bio: user.bio || '',
        location: user.location || '',
        avatar_url: user.avatar_url || `https://avatars.githubusercontent.com/u/${user.id || 317139876}?v=4`,
        html_url: user.html_url || `https://github.com/${USERNAME}`,
        public_repos: typeof user.public_repos === 'number' ? user.public_repos : publicRepos.length,
      },
      repos: publicRepos,
    };

    fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
    fs.writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
    console.log(`Synced GitHub profile (${payload.profile.name}) and ${publicRepos.length} public repos.`);
  } catch (err) {
    console.warn(`GitHub sync skipped (${err instanceof Error ? err.message : String(err)}); keeping existing snapshot.`);
    if (!fs.existsSync(OUT_PATH)) {
      process.exitCode = 1;
    }
  }
}

main();
