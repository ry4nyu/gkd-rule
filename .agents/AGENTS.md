# `.agents` Guidance

- Write agent-facing instructions and configuration in English.
- Keep GitHub CLI discovery steps in `skills/gkd-rule-cli/SKILL.md` and rule selection criteria in `spec/gkd-rules.md`. Keep skill metadata aligned with the app-name and behavior workflow. Never require user-provided snapshots.
- Follow the root `AGENTS.md` temporary file policy. Write temporary user-facing documents in Chinese under the project root's `ai_tmp/deliverables/`.
- Treat `.agents/cli`, `.agents/skills`, and `.agents/spec` as agent-facing. Keep Python scripts and Markdown documents in these directories concise; omit explanations intended only for human readers.
