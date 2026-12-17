import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import type { RawSubscription } from '@gkd-kit/api';
import JSON5 from 'json5';
import subscription from '../src/subscription';

const repo = 'Lin-arm/GKD_subscription';
const baseline = '473dbc0541a0bb74d3d6b9c46043ca2d5f695c9d';

function api(path: string, ...args: string[]) {
  return execFileSync('gh', ['api', `repos/${repo}/${path}`, ...args], {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  }).trim();
}

function readGroups(ref: string) {
  const data: RawSubscription = JSON5.parse(
    api(
      `contents/dist/gkd.json5?ref=${ref}`,
      '-H',
      'Accept: application/vnd.github.raw+json',
    ),
  );
  if (!data.apps?.length) throw new Error('上游订阅缺少应用列表');
  return new Map(
    data.apps.map((app) => [
      app.id,
      app.groups.filter((group) => group.name.startsWith('开屏广告')),
    ]),
  );
}

const latest = api('commits/HEAD', '--jq', '.sha');
const previous = readGroups(baseline);
const current = latest === baseline ? previous : readGroups(latest);
const report = [
  '## 开屏广告规则检查',
  `[上游版本对比](https://github.com/${repo}/compare/${baseline}...${latest})`,
  '',
];
for (const app of subscription.apps ?? []) {
  if (!app.groups.some((group) => group.name.startsWith('开屏广告'))) continue;
  const before = previous.get(app.id) ?? [];
  const after = current.get(app.id) ?? [];
  const label = `${app.name} (${app.id})`;
  if (isDeepStrictEqual(before, after)) {
    report.push(`- ${label} · ${after.length ? '无变化' : '暂无上游开屏规则'}`);
    continue;
  }
  const status = !before.length ? '新增' : !after.length ? '移除' : '修改';
  const source = `https://github.com/${repo}/blob/${after.length ? latest : baseline}/src/apps/${app.id}.ts`;
  report.push(`- **${status}** [${label}](${source})`);
  if (process.env.GITHUB_ACTIONS)
    console.log(`::warning::${label} 上游开屏规则有变更，请复核`);
}
const summary = report.join('\n') + '\n';
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
