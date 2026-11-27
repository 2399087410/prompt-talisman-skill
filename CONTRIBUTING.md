# Contributing to Prompt Talisman Skill

We welcome creative, funny, and genuinely useful AI Agent Skills!

## Skill Guidelines

1. **Follow the Agent Skills Open Standard (`agentskills.io`)**:
   - Place each skill in its own directory under `skills/<skill-name>/`.
   - Directory name **must match** the `name` field in `SKILL.md` frontmatter (lowercase alphanumeric + hyphens only, e.g., `talisman`).
   - Required file: `skills/<skill-name>/SKILL.md` with `name` and `description` YAML frontmatter.
2. **Fun + Functional**:
   - Great skills here are entertaining *and* preserve 100% technical precision.
   - Avoid model-specific hardcoding (keep skills portable across Claude Code, Cursor, Antigravity, Codex, Gemini CLI, etc.).
3. **Progressive Disclosure**:
   - Keep `SKILL.md` concise (~100–250 lines). Put extensive examples, tables, or word banks in `references/`, helper code in `scripts/`, and static templates in `assets/`.
4. **Register Your Skill**:
   - Copy `template/SKILL.template.md` to `skills/<your-skill-name>/SKILL.md` as your starting point.
   - Add an entry to `.claude-plugin/marketplace.json`.
   - Add your skill to the catalog tables in `README.md` and `README_CN.md`.
