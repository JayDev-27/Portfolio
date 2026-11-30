#!/usr/bin/env node
/**
 * Saves a snapshot of the backup account's river and merged upstream PRs to src/data/github-snapshot.json.
 * The site uses it whenever live GitHub calls fail (no token, revoked token, or rate limits on Vercel),
 * so these sections never show up empty. Run before deploying:  node scripts/snapshot-github.mjs
 * Token: GITHUB_TOKEN, or the GitHub CLI's login (`gh auth token`). The token is never written anywhere.
 */
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const LOGIN = "JayDev-27";
const MIN_STARS = 1000;
const WEEKS = 52;
const token = process.env.GITHUB_TOKEN || execSync("gh auth token", { encoding: "utf8" }).trim();
const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };

async function gql(query, variables) {
  const res = await fetch("https://api.github.com/graphql", { method: "POST", headers, body: JSON.stringify({ query, variables }) });
  const j = await res.json();
  if (j.errors) throw new Error(JSON.stringify(j.errors));
  return j.data;
}
const rest = async (path) => {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`${res.status} ${path}`);
  return res.json();
};

// River: commits per repository per week over the last 52 weeks.
const start = new Date(Date.now() - WEEKS * 7 * 864e5);
const weekOf = (iso) => Math.min(WEEKS - 1, Math.max(0, Math.floor((Date.parse(iso) - start.getTime()) / (7 * 864e5))));
const g = await gql(
  `query($login:String!,$from:DateTime!){ user(login:$login){ contributionsCollection(from:$from){
    commitContributionsByRepository(maxRepositories:25){ repository{ name isPrivate }
      contributions(first:100){ nodes{ occurredAt commitCount } } } } } }`,
  { login: LOGIN, from: start.toISOString() },
);
const river = g.user.contributionsCollection.commitContributionsByRepository
  .map((r) => {
    const weeks = new Array(WEEKS).fill(0);
    for (const n of r.contributions.nodes) weeks[weekOf(n.occurredAt)] += n.commitCount;
    const total = weeks.reduce((a, b) => a + b, 0);
    const lastWeek = weeks.reduce((last, v, i) => (v > 0 ? i : last), -1);
    return { name: r.repository.name, weeks, total, lastWeek, isPrivate: r.repository.isPrivate };
  })
  .filter((r) => r.total > 0)
  .sort((a, b) => b.total - a.total)
  .slice(0, 9);

// Merged PRs into well-known repositories the account does not own.
const search = await rest(`/search/issues?q=${encodeURIComponent(`author:${LOGIN} is:pr is:merged -user:${LOGIN}`)}&per_page=100`);
const byRepo = new Map();
for (const i of search.items) {
  const repo = i.repository_url.replace("https://api.github.com/repos/", "");
  const list = byRepo.get(repo) ?? [];
  list.push({ title: i.title, number: i.number, url: i.html_url, mergedAt: i.pull_request.merged_at ?? "" });
  byRepo.set(repo, list);
}
const upstream = [];
for (const [repo, prs] of byRepo) {
  const info = await rest(`/repos/${repo}`);
  if (info.stargazers_count < MIN_STARS) continue;
  upstream.push({
    repo,
    owner: info.owner.login,
    stars: info.stargazers_count,
    description: info.description,
    logo: `${info.owner.avatar_url}${info.owner.avatar_url.includes("?") ? "&" : "?"}s=96`,
    prs: prs.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt)),
  });
}

const out = { login: LOGIN, capturedAt: new Date().toISOString(), river: { repos: river, start: start.toISOString() }, upstream };
writeFileSync(new URL("../src/data/github-snapshot.json", import.meta.url), JSON.stringify(out, null, 2) + "\n");
console.log(`river: ${river.length} repos · upstream: ${upstream.map((u) => `${u.repo} (${u.prs.length})`).join(", ")}`);
