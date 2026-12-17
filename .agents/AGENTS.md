# `.agents` Guidance

- Write agent-facing instructions and configuration in English.
- Keep GitHub CLI discovery steps in `skills/gkd-rule-cli/SKILL.md` and rule selection criteria in `spec/gkd-rules.md`. Keep skill metadata aligned with the app-name and behavior workflow. Never require user-provided snapshots.
- Write user-facing documents in `.agents/tmp` in Chinese.
- Treat `.agents/cli`, `.agents/skills`, and `.agents/spec` as agent-facing. Keep Python scripts and Markdown documents in these directories concise; omit explanations intended only for human readers.
