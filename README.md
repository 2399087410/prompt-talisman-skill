```text
╔══════════════════════════════════════════════════════════════════════════════╗
║  [::]       PROMPT-TALISMAN-SKILL  //  CYBER-EDICT SKILL ENGINE        [::]  ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║         ██████   ████   ██     ████   █████  ██   ██   ████   ██   ██        ║
║           ██    ██  ██  ██      ██   ██      ███ ███  ██  ██  ███  ██        ║
║           ██    ██████  ██      ██    ████   ███████  ██████  ████ ██        ║
║           ██    ██  ██  ██      ██       ██  ██ █ ██  ██  ██  ██ ████        ║
║           ██    ██  ██  █████  ████  █████   ██   ██  ██  ██  ██  ███        ║
║                                                                              ║
║         >>  SUMMON THE DIVINE.  SHIP PRODUCTION CODE.  <<   [v1.2.0]         ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

<p align="center">
  <strong>A curated grimoire of fun, creative, yet technically razor-sharp AI Agent Skills — install only what you need.</strong>
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README_CN.md">简体中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Standard-Agent%20Skills-blue?style=flat-square" alt="Agent Skills Standard" />
  <img src="https://img.shields.io/badge/Works%20With-Claude%20Code%20%7C%20Cursor%20%7C%20Antigravity%20%7C%20Codex%20%7C%20Gemini%20CLI-black?style=flat-square" alt="Compatible Agents" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" />
</p>

---

## Why Prompt Talisman?

Most AI coding sessions feel dry and mechanical. **Prompt Talisman Skill** is a modular collection of playful, personality-rich **Agent Skills** built on the open [Agent Skills Standard](https://agentskills.io).

- **Pick & Install On Demand** — Each skill lives in its own self-contained folder under `skills/`. Install just one skill or the whole collection.
- **Slash-Command Control (`/talisman`)** — Interactively choose style, scope (**session / project / global**), trigger mode (**always-on / conditional / manual**), and verbosity (**compact / full**).
- **100% Technical Accuracy** — Style enhances clarity and joy without ever corrupting code blocks, CLI commands, or edge-case rigor.
- **Cross-Agent Portable** — Works natively with Claude Code, Antigravity, Cursor, OpenAI Codex, Gemini CLI, GitHub Copilot, and any `SKILL.md`-compatible agent.

---

## Skills Catalog

| Skill | Slash Command | Vibe / What It Does | On-Demand Install |
| :--- | :--- | :--- | :--- |
| [`talisman`](skills/talisman/SKILL.md) | `/talisman` | Interactive persona & prompt-stylizer (**8 built-in styles**: Taoist, Buddhist, Biblical, Cyber-Tech-Priest, Confucian, Wuxia, Cthulhu, Imperial + Custom) with configurable scope, trigger mode, and token-friendly verbosity. | `npx skills add 2399087410/prompt-talisman-skill --skill talisman` |

> More fun skills are brewing in the cauldron — see the [Roadmap](#roadmap) or open a PR to add yours!

---

## Interactive `/talisman` Configuration

Type `/talisman` in chat to launch the setup wizard (or run `/talisman status` / `/talisman off` anytime):

| Dimension | Options | Behavior |
| :--- | :--- | :--- |
| **Style** | `Taoist` · `Buddhist` · `Biblical` · `Cyber` · `Confucian` · `Wuxia` · `Cthulhu` · `Imperial` · `Custom` · `Off` | Choose your persona & vocabulary lineage |
| **Scope** | `Session` · `Project` · `Global` | Apply only in this chat (no files written), current repo, or globally |
| **Trigger Mode** | `Always-on` · `Conditional` · `Manual-only` | Auto-apply every turn, fire on ritual triggers (`请神` / `机魂大悦`), or stay silent unless `/talisman` is invoked |
| **Verbosity** | `Compact` · `Full Ritual` | **Compact** rewrites prompts only on new tasks (saves output tokens); **Full** performs the full edict ritual every turn |

Persistent `Project` / `Global` settings are managed cleanly via the bundled zero-dependency [`scripts/configure.mjs`](skills/talisman/scripts/configure.mjs), writing only isolated `prompt-talisman` rule files (never overwriting your existing rules) and supporting one-step cleanup via `/talisman off`.

---

## Showcase: Before & After

See [`talisman`](skills/talisman/SKILL.md) turn a mundane SQL question into a crisp Taoist talisman decree **while tightening technical boundaries**:

<table>
<tr>
<th>Plain Prompt</th>
<th>With <code>/talisman</code> (Taoist)</th>
</tr>
<tr>
<td>

> 帮我写个 MySQL 查询，把 `orders` 表最近 7 天按 `user_id` 去重，取每人最新的一笔订单。

</td>
<td>

**【符诏润色】**
> 太上台星，玄穹听令！今有 MySQL 8.0 秘境表籍 `orders`，欲取近七日内各 `user_id` 之最新一笔灵契订单。敕令仙君施展窗口函数之法，以 `(user_id, created_at DESC, id DESC)` 斩断时间并列之惑，须规避 `created_at` 为空灵之数（`NULL`）之扰，免遭全表扫描之劫。急急如律令！

**【仙君施法】**
Delivers a clean, copy-pasteable `ROW_NUMBER()` CTE query + composite index advice, wrapped in brisk Taoist dialogue — zero fluff, zero broken syntax.

</td>
</tr>
</table>

<details>
<summary>All 8 built-in lineages + Custom supported out of the box</summary>

- **Taoist (`taoist` / 道家 · 符诏仙君)**: `请神`, `敕令`, `急急如律令` — `NULL` → 空灵之数, Bug → 心魔
- **Buddhist (`buddhist` / 佛法 · 禅宗密乘)**: `阿弥陀佛`, `善哉` — Debugging → 破除迷障, Refactoring → 顿悟法门
- **Christian / Biblical (`biblical` / 基督法 · 圣殿神谕)**: `奉主之名`, `阿门` — Ship fix → 神迹显现, Order over chaos
- **Cyber-Tech-Priest (`cyber` / 赛博机魂 · 机械神教)**: `机魂大悦`, `欧姆尼塞亚` — Cleanup → 逻辑净化, Patch → 涂抹圣油
- **Confucian (`confucian` / 儒家 · 圣贤书院)**: `子曰`, `夫子`, `格物致知` — Refactoring → 正本清源, Debugging → 匡正谬误
- **Wuxia (`wuxia` / 武侠 · 江湖宗师)**: `江湖救急`, `少侠`, `请赐教` — Perf tuning → 疏通经脉, Debugging → 拆招破局
- **Cthulhu (`cthulhu` / 克苏鲁 · 古神低语)**: `不可名状`, `拉莱耶`, `SAN值` — Legacy code → 旧日遗构, Fix → 封印异端裂缝
- **Imperial (`imperial` / 宫廷 · 奉天承运)**: `奉天承运`, `朕`, `圣旨`, `钦此` — Debugging → 缉拿逆贼, Refactoring → 整顿吏治
- **Custom (`custom`)**: Dynamically adapts to any other style you name.

</details>

---

## Quick Installation (On-Demand)

### Option 1: Universal Skills CLI (`npx` / `npm` / `pnpm`) — Recommended

Install a **single skill** without cloning the whole repository:

```bash
# Using npx
npx skills add 2399087410/prompt-talisman-skill --skill talisman

# Using npm
npm exec -- skills add 2399087410/prompt-talisman-skill --skill talisman

# Using pnpm
pnpm dlx skills add 2399087410/prompt-talisman-skill --skill talisman
```

Or interactively pick skills / install globally across all projects (`-g`):

```bash
# Interactive multi-select
npx skills add 2399087410/prompt-talisman-skill
pnpm dlx skills add 2399087410/prompt-talisman-skill

# Global install (-g)
npx skills add 2399087410/prompt-talisman-skill --skill talisman -g
npm exec -- skills add 2399087410/prompt-talisman-skill --skill talisman -g
pnpm dlx skills add 2399087410/prompt-talisman-skill --skill talisman -g
```

### Option 2: One-Line Installer Script (`curl` / PowerShell — No Node.js Required)

**macOS / Linux (`install.sh`):**

```bash
# Install 'talisman' into current project (.agents/skills/talisman)
curl -fsSL https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.sh | bash -s -- talisman

# Install globally for a specific client (universal | antigravity | claude | cursor | codex | gemini)
curl -fsSL https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.sh | bash -s -- talisman -g --client antigravity

# List all available skills
curl -fsSL https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.sh | bash -s -- --list
```

**Windows PowerShell (`install.ps1`):**

```powershell
# Install 'talisman' into current project (.agents\skills\talisman)
irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1 | iex

# Install globally for a specific client (universal | antigravity | claude | cursor | codex | gemini)
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1))) -Skill talisman -Global -Client antigravity

# List all available skills
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1))) -List
```

### Option 3: Claude Code Plugin Marketplace

```text
/plugin marketplace add 2399087410/prompt-talisman-skill
/plugin install talisman@prompt-talisman-skill
```

### Option 4: Manual Installation (Antigravity / Cursor / Codex / Gemini CLI)

Copy any single folder from `skills/<skill-name>/` into your agent's skills directory:

<details>
<summary>Common agent skill paths</summary>

| Agent / Tool | Project-level Path | Global Path |
| :--- | :--- | :--- |
| **Universal / Agent Skills** | `.agents/skills/<skill-name>/` | `~/.agents/skills/<skill-name>/` |
| **Antigravity** | `.agents/skills/<skill-name>/` | `~/.gemini/config/skills/<skill-name>/` |
| **Claude Code** | `.claude/skills/<skill-name>/` | `~/.claude/skills/<skill-name>/` |
| **Cursor** | `.cursor/skills/<skill-name>/` *(also reads `.agents/skills/`)* | `~/.cursor/skills/<skill-name>/` |
| **OpenAI Codex** | `.agents/skills/<skill-name>/` | `~/.codex/skills/<skill-name>/` *(also reads `~/.agents/skills/`)* |
| **Gemini CLI** | `.gemini/skills/<skill-name>/` *(also reads `.agents/skills/`)* | `~/.gemini/skills/<skill-name>/` *(also reads `~/.agents/skills/`)* |

</details>

---

## Repository Structure

```text
prompt-talisman-skill/
├── .claude-plugin/
│   └── marketplace.json                 # Claude Code marketplace registry
├── skills/                              # Self-contained installable skills
│   └── talisman/
│       ├── SKILL.md                     # /talisman wizard & persona engine
│       ├── scripts/
│       │   └── configure.mjs            # Zero-dep scope/trigger/verbosity configurator
│       └── references/
│           └── examples.md              # Multi-lineage Before/After examples
├── template/
│   └── SKILL.template.md                # Starter template for new skills
├── install.sh                           # One-line installer for macOS / Linux
├── install.ps1                          # One-line installer for Windows PowerShell
├── CONTRIBUTING.md                      # Guide for submitting new skills
├── README.md                            # English README
├── README_CN.md                         # Chinese README
└── LICENSE                              # MIT License
```

---

## Roadmap

- [x] `talisman` (`/talisman`) — Mystical & cyber-edict persona engine with interactive scope/trigger/verbosity wizard
- [ ] More creative persona, storytelling, and developer-delight skills (PRs & ideas welcome!)

---

## Contributing

Have a wildly fun yet genuinely useful Skill idea? Check out [CONTRIBUTING.md](CONTRIBUTING.md) and start from [template/SKILL.template.md](template/SKILL.template.md).

## License

[MIT](LICENSE) © 2026 心照
