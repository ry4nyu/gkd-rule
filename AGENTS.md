# Repository Guidelines

For GKD rule authoring requirements, see [`.agents/spec/gkd-rules.md`](.agents/spec/gkd-rules.md).

## Project Scope

This is a personal GKD subscription maintained by the developer for daily use,
prioritizing a smooth, unobtrusive experience. Do not add global subscription
rules: `src/globalGroups.ts` stays empty, and rules are only added for
specifically designated apps as app-specific rules under `src/apps/`.

## Finding App Rules

Start with the app name and requested behavior. Use the
[`gkd-rule-cli` skill](.agents/skills/gkd-rule-cli/SKILL.md) and GitHub CLI
(`gh`) to identify the package, find upstream GKD rules, and review recent
fixes and failure reports before adding or repairing selectors. Do not ask
for snapshots or require device access. If no reliable match exists, leave
the affected rule unchanged and explain the gap.

## Temporary Files

Keep all agent-created temporary files under `ai_tmp/` at the project root.
Create subdirectories as needed. Use `ai_tmp/deliverables/` for temporary
reports and handoff documents, `ai_tmp/repos/<owner>/<repo>/` for reference
clones, and `ai_tmp/research/` for saved searches and downloaded source files.
Keep scratch scripts and isolated build copies under `ai_tmp/` as well.
Preserve existing files and never stage or commit this directory.

## Project Structure & Module Organization

Keep editable subscription definitions in `src/`:

- `subscription.ts` defines metadata and imports app rules.
- `categories.ts` defines shared category data.
- `globalGroups.ts` is intentionally empty (no global rules).
- `apps/` contains one rule module per Android package, named after its package
  ID (for example, `com.tencent.mm.ts`).

`scripts/check.ts` validates the subscription and `scripts/build.ts` generates
the distributable files. `dist/` is build output; change source files rather
than editing its contents. GitHub workflow definitions live in
`.github/workflows/`.

## Build, Test, and Development Commands

Use Node.js 22 or later (the repository pins Node 24 with Volta) and pnpm 10.

- `pnpm install` installs dependencies and enables Git hooks.
- `pnpm format` formats supported source and JSON files with Prettier.
- `pnpm lint` fixes ESLint findings, including unused imports and variables.
- `pnpm check` type-checks TypeScript and validates the subscription against the
  GKD API. Run it before opening a pull request.
- `pnpm build` runs the checks and writes the generated subscription to `dist/`.

There is no separate unit-test suite; `pnpm check` is the required validation
step for rule changes.

## Coding Style & Naming Conventions

Use TypeScript ES modules and the `@gkd-kit/define` helpers (such as
`defineGkdApp`). Prettier enforces two-space indentation, single quotes, and
trailing commas. Let the formatter manage layout; do not manually reformat
unrelated code. Keep app modules focused on one package, use its exact Android
package ID as the filename, and export the defined rule object as the default.

## Commit & Pull Request Guidelines

Use short, imperative subjects,
for example `Add rules for com.example.app`. Keep commits scoped to one logical
rule or metadata change. Before submitting a pull request, run `pnpm check`,
describe the affected app/groups and expected behavior, and link the upstream
rules and relevant issues. Distinguish static checks from device testing.
Do not commit generated `dist/` changes unless the release
workflow or project policy specifically requires them.

After each content change, run the relevant validation. If it passes, commit
the completed change locally with Git. Preserve unrelated changes, including
staged work. Commit only the intended changes. Do not push unless requested.

## Subscription Safety

Do not introduce global rules; keep `globalGroups.ts` empty and scope every
rule to its target app. Give `src/subscription.ts` a unique, non-placeholder
numeric `id` before publishing. Review selectors carefully: broad or unstable selectors can affect
unintended screens. Keep update and support URLs accurate when customizing the
template.
