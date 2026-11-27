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
  <strong>一座收录脑洞大开、有趣好玩、同时保持 100% 技术精准的 AI Agent Skill 藏经阁 —— 按需取用，即插即灵。</strong>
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

## 为什么做 Prompt Talisman？

每天对着冷冰冰的终端写代码、查 Bug、调 SQL，未免太枯燥了。**Prompt Talisman Skill（符箓工坊）** 是一个基于开放 [Agent Skills Standard](https://agentskills.io) 构建的趣味 Skill 合集仓库：

- **按需精准安装**：每个 Skill 独立存放于 `skills/` 下，不用下载整个仓库，看中哪个装哪个。
- **敲 `/talisman` 一键配置**：支持自由选择流派风格、生效范围（**仅本对话 / 本仓库 / 全局**）、触发模式（**始终生效 / 条件触发 / 仅手动触发**）以及省流档位（**精简模式 / 完整仪式模式**）。
- **好玩但不误事**：再中二、再仙气飘飘的文风，也绝不牺牲代码、命令与边界条件的 **100% 技术准确性**。
- **跨平台通用**：不绑定单一模型，原生兼容 Claude Code、Antigravity、Cursor、OpenAI Codex、Gemini CLI、GitHub Copilot 等支持 `SKILL.md` 的 AI Agent。

---

## Skills 目录总览

| Skill | 斜杠命令 | 风格与能力 | 按需安装命令 |
| :--- | :--- | :--- | :--- |
| [`talisman`](skills/talisman/SKILL.md) | `/talisman` | 交互式人设与提示词润色引擎（内置 **8 大流派**：道家 / 佛法 / 圣殿 / 机械神教 / 儒家 / 武侠 / 克苏鲁 / 宫廷圣旨 + 自定义），可配生效范围、触发方式与省流模式。 | `npx skills add 2399087410/prompt-talisman-skill --skill talisman` |

> 更多有趣的新 Skill 正在炼丹炉中酝酿，欢迎查看 [Roadmap](#roadmap) 或提交 PR 共建！

---

## `/talisman` 交互式配置菜单

在聊天框输入 `/talisman` 即可唤起交互菜单（也可随时输入 `/talisman status` 查看状态，或 `/talisman off` 一键关闭）：

| 配置维度 | 可选项 | 说明 |
| :--- | :--- | :--- |
| **风格流派** | `道家` · `佛法` · `圣殿` · `机械神教` · `儒家` · `武侠` · `克苏鲁` · `宫廷圣旨` · `自定义` · `关闭` | 选择对应人设与技术意象词库 |
| **生效范围** | `仅本对话` · `本仓库` · `全局` | 仅本次会话生效（不写文件），或持久化到当前仓库 / 全局 |
| **触发模式** | `始终生效` · `条件触发` · `仅手动触发` | 每轮自动生效 / 检测到“请神、机魂大悦”等词时触发 / 仅敲 `/talisman` 时生效 |
| **润色模式** | `精简模式` · `完整仪式模式` | **精简模式**仅首轮新任务输出润色块（省 Token）；**完整模式**每轮拉满仪式感 |

`本仓库` / `全局` 配置通过内置零依赖脚本 [`scripts/configure.mjs`](skills/talisman/scripts/configure.mjs) 自动识别当前客户端并写入独立的 `prompt-talisman` 规则文件，**绝不覆盖你原有的规则配置**，随时可一键清理还原。

---

## 效果对比 Showcase

看看 [`/talisman`](skills/talisman/SKILL.md) 如何把一句平平无奇的 SQL 需求，炼化成**既有梗又补齐技术边界**的道家符诏：

<table>
<tr>
<th>普通提问</th>
<th>开启 <code>/talisman</code>（道家仙风）后</th>
</tr>
<tr>
<td>

> 帮我写个 MySQL 查询，把 `orders` 表最近 7 天按 `user_id` 去重，取每人最新的一笔订单。

</td>
<td>

**【符诏润色】**
> 太上台星，玄穹听令！今有 MySQL 8.0 秘境表籍 `orders`，欲取近七日内各 `user_id` 之最新一笔灵契订单。敕令仙君施展窗口函数之法，以 `(user_id, created_at DESC, id DESC)` 斩断时间并列之惑，须规避 `created_at` 为空灵之数（`NULL`）之扰，免遭全表扫描之劫。急急如律令！

**【仙君施法】**
直接给出可直接复制运行的 `ROW_NUMBER()` CTE 标准 SQL，并顺带点出复合索引护法要点，全程简洁利落、不水字数。

</td>
</tr>
</table>

<details>
<summary>查看内置支持的全部 8 大流派 + 自定义风格</summary>

- **道家（`taoist` · 符诏仙君）**：`请神`、`敕令`、`急急如律令` —— `NULL` → 空灵之数，Bug → 心魔，全表扫描 → 全表扫描之劫
- **佛法（`buddhist` · 禅宗密乘）**：`阿弥陀佛`、`善哉` —— 排障 → 破除迷障，重构 → 顿悟法门
- **基督圣殿（`biblical` · 圣殿神谕）**：`奉主之名`、`阿门` —— 修复上线 → 神迹显现，驱散混沌
- **机械神教（`cyber` · 赛博机魂）**：`机魂大悦`、`欧姆尼塞亚` —— 清理泄露 → 逻辑净化，打补丁 → 涂抹圣油
- **儒家圣贤（`confucian` · 大儒夫子）**：`子曰`、`夫子`、`格物致知` —— 重构 → 正本清源，排障 → 匡正谬误
- **武侠江湖（`wuxia` · 江湖宗师）**：`江湖救急`、`少侠`、`请赐教` —— 性能调优 → 疏通经脉，排障 → 拆招破局
- **克苏鲁古神（`cthulhu` · 守秘人）**：`不可名状`、`拉莱耶`、`SAN值` —— 祖传代码 → 旧日遗构，修复 → 封印异端裂缝
- **宫廷圣旨（`imperial` · 内阁大学士）**：`奉天承运`、`朕`、`圣旨`、`钦此` —— 排障 → 缉拿逆贼，重构 → 整顿吏治
- **自定义流派（`custom`）**：随时指定任意风格，自动匹配词库与自称尊称

</details>

---

## 快速安装（按需取用）

### 方式一：通用 Skills CLI（`npx` / `npm` / `pnpm`）—— 推荐

**只安装单个 Skill**（无需克隆整个仓库）：

```bash
# 使用 npx
npx skills add 2399087410/prompt-talisman-skill --skill talisman

# 使用 npm
npm exec -- skills add 2399087410/prompt-talisman-skill --skill talisman

# 使用 pnpm
pnpm dlx skills add 2399087410/prompt-talisman-skill --skill talisman
```

**交互式自由勾选**或**全局安装（`-g`，所有项目生效）**：

```bash
# 交互式挑选要安装的 Skill
npx skills add 2399087410/prompt-talisman-skill
pnpm dlx skills add 2399087410/prompt-talisman-skill

# 全局安装 (-g)
npx skills add 2399087410/prompt-talisman-skill --skill talisman -g
npm exec -- skills add 2399087410/prompt-talisman-skill --skill talisman -g
pnpm dlx skills add 2399087410/prompt-talisman-skill --skill talisman -g
```

### 方式二：一键脚本安装（`curl` / PowerShell —— 无需 Node.js）

**macOS / Linux（`install.sh`）：**

```bash
# 安装 talisman 到当前项目 (.agents/skills/talisman)
curl -fsSL https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.sh | bash -s -- talisman

# 全局安装并指定客户端（universal | antigravity | claude | cursor | codex | gemini）
curl -fsSL https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.sh | bash -s -- talisman -g --client antigravity

# 查看仓库内所有可安装 Skill
curl -fsSL https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.sh | bash -s -- --list
```

**Windows PowerShell（`install.ps1`）：**

```powershell
# 安装 talisman 到当前项目 (.agents\skills\talisman)
irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1 | iex

# 全局安装并指定客户端（universal | antigravity | claude | cursor | codex | gemini）
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1))) -Skill talisman -Global -Client antigravity

# 查看仓库内所有可安装 Skill
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1))) -List
```

### 方式三：Claude Code 插件市场

```text
/plugin marketplace add 2399087410/prompt-talisman-skill
/plugin install talisman@prompt-talisman-skill
```

### 方式四：手动复制（Antigravity / Cursor / Codex / Gemini CLI）

将 `skills/<skill-name>/` 整个子目录复制到对应 Agent 的 skills 目录即可：

<details>
<summary>常见客户端 Skills 存放路径</summary>

| 客户端 / 工具 | 项目级路径 | 全局路径 |
| :--- | :--- | :--- |
| **通用标准（Agent Skills）** | `.agents/skills/<skill-name>/` | `~/.agents/skills/<skill-name>/` |
| **Antigravity** | `.agents/skills/<skill-name>/` | `~/.gemini/config/skills/<skill-name>/` |
| **Claude Code** | `.claude/skills/<skill-name>/` | `~/.claude/skills/<skill-name>/` |
| **Cursor** | `.cursor/skills/<skill-name>/` *(也兼容 `.agents/skills/`)* | `~/.cursor/skills/<skill-name>/` |
| **OpenAI Codex** | `.agents/skills/<skill-name>/` | `~/.codex/skills/<skill-name>/` *(也兼容 `~/.agents/skills/`)* |
| **Gemini CLI** | `.gemini/skills/<skill-name>/` *(也兼容 `.agents/skills/`)* | `~/.gemini/skills/<skill-name>/` *(也兼容 `~/.agents/skills/`)* |

</details>

---

## 仓库结构

```text
prompt-talisman-skill/
├── .claude-plugin/
│   └── marketplace.json                 # Claude Code 插件市场索引
├── skills/                              # 核心目录：每个 Skill 独立成包，按需安装
│   └── talisman/
│       ├── SKILL.md                     # /talisman 交互向导与人设引擎
│       ├── scripts/
│       │   └── configure.mjs            # 零依赖配置脚本（范围/触发/省流模式）
│       └── references/
│           └── examples.md              # 多流派示范案例（按需加载）
├── template/
│   └── SKILL.template.md                # 新建 Skill 脚手架模板
├── install.sh                           # macOS / Linux 一键安装脚本
├── install.ps1                          # Windows PowerShell 一键安装脚本
├── CONTRIBUTING.md                      # 贡献新 Skill 指南
├── README.md                            # 英文主文档
├── README_CN.md                         # 中文文档
└── LICENSE                              # MIT 开源协议
```

---

## Roadmap

- [x] `talisman`（`/talisman`）—— 诸天神佛/赛博机魂人设引擎 + 交互式范围/触发/省流配置向导
- [ ] 更多脑洞大开、有趣又实用的开发与日常 Skill（欢迎提 Issue / PR 许愿或投稿！）

---

## 参与贡献

如果你有好玩的 Skill 创意，欢迎阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，直接复制 [template/SKILL.template.md](template/SKILL.template.md) 开始创作并提交 PR。

## 开源协议

[MIT](LICENSE) © 2026 心照
