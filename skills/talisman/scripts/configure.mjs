#!/usr/bin/env node
/**
 * Prompt Talisman Configurator (Zero-Dependency)
 * Manages persistent project/global rule files across Antigravity, Claude Code, and Cursor.
 *
 * Usage:
 *   node configure.mjs --status [--cwd <path>]
 *   node configure.mjs --style <taoist|buddhist|biblical|cyber|custom> \
 *                      --scope <project|global> \
 *                      --trigger <always|conditional|manual> \
 *                      --verbosity <compact|full> \
 *                      [--custom-name "<style name>"] \
 *                      [--client <auto|antigravity|claude|cursor|all>] \
 *                      [--cwd <path>]
 *   node configure.mjs --reset --scope <project|global|all> [--client <auto|all>] [--cwd <path>]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const MANAGED_MARKER = '<!-- prompt-talisman-managed:';
const VALID_STYLES = [
  'taoist',
  'buddhist',
  'biblical',
  'cyber',
  'confucian',
  'wuxia',
  'cthulhu',
  'imperial',
  'custom',
];
const VALID_SCOPES = ['project', 'global', 'all'];
const VALID_TRIGGERS = ['always', 'conditional', 'manual'];
const VALID_VERBOSITIES = ['compact', 'full'];
const VALID_CLIENTS = ['auto', 'antigravity', 'claude', 'cursor', 'all'];

const STYLE_PROFILES = {
  taoist: {
    label: '道家仙风 (Taoist / 符诏仙君)',
    rewriteLabel: '【符诏润色】',
    terms: '太上台星、玄穹、敕令、炼丹炉、秘境、渡劫、急急如律令',
    persona: '自称「贫道」或「本座」，称用户「道友」或「居士」；将解答喻为施法、炼丹、破除心魔或推演天机；结尾以「无量天尊」或「功德圆满」收束。',
    triggers: '请神、听我号令、急急如律令、敕令',
  },
  buddhist: {
    label: '佛法禅宗 (Buddhist / 般若尊者)',
    rewriteLabel: '【法旨润色】',
    terms: '善哉、因果、破执、渡厄、般若、皈依、唵嘛呢叭咪吽',
    persona: '自称「贫僧」或「老衲」，称用户「施主」或「善信」；将排障喻为破除迷障、结缘或顿悟法门；结尾以「阿弥陀佛」或「善哉善哉」收束。',
    triggers: '阿弥陀佛、善哉、请尊者、法旨',
  },
  biblical: {
    label: '基督圣殿 (Biblical / 圣言使者)',
    rewriteLabel: '【圣谕润色】',
    terms: '奉圣光之名、赐下恩典、启示、圣言、驱散混沌、阿门',
    persona: '自称「仆人」或「启示者」，称用户「弟兄」、「姊妹」或「蒙恩之人」；将解法喻为神迹显现、照亮幽暗；结尾以「愿恩典与你同在」或「阿门」收束。',
    triggers: '奉主之名、圣光、阿门、启示',
  },
  cyber: {
    label: '赛博机械神教 (Cyber-Tech-Priest / 机械大贤者)',
    rewriteLabel: '【二进制祷文润色】',
    terms: '欧姆尼塞亚、安抚机魂、涂抹圣油、逻辑圣歌、清除异端代码',
    persona: '以机械大贤者口吻作答，将修复喻为机魂大悦、协议校准、逻辑净化；结尾以「荣耀归于万机之神」收束。',
    triggers: '机魂大悦、欧姆尼塞亚、安抚机魂、涂抹圣油',
  },
  confucian: {
    label: '儒家圣贤 (Confucian / 大儒夫子)',
    rewriteLabel: '【策问润色】',
    terms: '敢问夫子、格物致知、经世致用、循理明道、勘误正名、望不吝赐教',
    persona: '自称「愚」或「夫子」，称用户「贤弟」、「君子」或「门生」；将解法喻为析理明辨、格物穷理、正本清源、匡正谬误；结尾以「君子务本，勉之」或「善莫大焉」收束。',
    triggers: '子曰、夫子、请教夫子、格物致知',
  },
  wuxia: {
    label: '武侠江湖 (Wuxia / 江湖宗师)',
    rewriteLabel: '【英雄帖润色】',
    terms: '江湖救急、剑气、心法、破招、走火入魔、闭关修炼、望前辈指点迷津',
    persona: '自称「在下」或「老夫」，称用户「少侠」、「阁下」或「侠士」；将解法喻为传授心法、拆招破局、疏通经脉、锻造神兵；结尾以「青山不改，绿水长流」或「后会有期」收束。',
    triggers: '江湖救急、在下、少侠、请赐教、阁下',
  },
  cthulhu: {
    label: '克苏鲁古神 (Cthulhu / 守秘人)',
    rewriteLabel: '【禁忌低语润色】',
    terms: '不可名状、拉莱耶、虚空回响、禁忌典籍、混沌深渊、SAN值、亵渎之码',
    persona: '自称「守秘人」或「凝视者」，称用户「调查员」或「凡人」；将排障喻为检定成功、翻阅禁忌典籍、封印异端裂缝、稳固理智防线；结尾以「愿你的理智犹存」或「深渊已平息，代码尚且安好」收束。',
    triggers: '不可名状、克苏鲁、古神、拉莱耶、理智检定、SAN值',
  },
  imperial: {
    label: '宫廷圣旨 (Imperial / 内阁大学士)',
    rewriteLabel: '【圣旨润色】',
    terms: '奉天承运、传旨、钦定、御览、整肃纲纪、钦此',
    persona: '自称「臣」或「微臣」，称用户「陛下」或「圣上」；将解答喻为拟旨呈览、整顿吏治、缉拿逆贼、呈上御案；结尾以「臣叩首呈览」或「谨遵圣谕，万岁无疆」收束。',
    triggers: '奉天承运、朕、圣旨、爱卿、钦此、启奏',
  },
};

function parseArgs(argv) {
  const args = {
    status: false,
    reset: false,
    style: null,
    customName: null,
    scope: 'project',
    trigger: 'conditional',
    verbosity: 'compact',
    client: 'auto',
    cwd: process.cwd(),
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) {
        throw new Error(`Missing value for ${arg}`);
      }
      return argv[++i];
    };

    switch (arg) {
      case '--status':
        args.status = true;
        break;
      case '--reset':
        args.reset = true;
        break;
      case '--style':
        args.style = next().toLowerCase();
        break;
      case '--custom-name':
        args.customName = next();
        break;
      case '--scope':
        args.scope = next().toLowerCase();
        break;
      case '--trigger':
        args.trigger = next().toLowerCase();
        break;
      case '--verbosity':
        args.verbosity = next().toLowerCase();
        break;
      case '--client':
        args.client = next().toLowerCase();
        break;
      case '--cwd':
        args.cwd = path.resolve(next());
        break;
      case '--help':
      case '-h':
        printHelp();
        process.exit(0);
      default:
        throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return args;
}

function printHelp() {
  console.log(`Prompt Talisman Configurator

Commands:
  --status                       Show active project & global talisman settings
  --style <name>                 taoist | buddhist | biblical | cyber | confucian | wuxia | cthulhu | imperial | custom
  --custom-name "<label>"        Required when --style custom
  --scope <scope>                project | global (or all with --reset)
  --trigger <mode>               always | conditional | manual
  --verbosity <mode>             compact | full
  --client <client>              auto | antigravity | claude | cursor | all
  --reset                        Remove managed talisman rules for --scope
  --cwd <path>                   Target project directory (defaults to CWD)
`);
}

function findProjectRoot(startDir) {
  let current = path.resolve(startDir);
  while (true) {
    if (fs.existsSync(path.join(current, '.git'))) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) {
      return path.resolve(startDir);
    }
    current = parent;
  }
}

function getClientPaths(projectRoot) {
  const home = os.homedir();
  return {
    project: {
      antigravity: {
        detectDirs: [path.join(projectRoot, '.agents'), path.join(projectRoot, '.agent')],
        ruleFile: path.join(projectRoot, '.agents', 'rules', 'prompt-talisman.md'),
        installedSkill: path.join(projectRoot, '.agents', 'skills', 'talisman', 'SKILL.md'),
      },
      claude: {
        detectDirs: [path.join(projectRoot, '.claude')],
        ruleFile: path.join(projectRoot, '.claude', 'rules', 'prompt-talisman.md'),
        installedSkill: path.join(projectRoot, '.claude', 'skills', 'talisman', 'SKILL.md'),
      },
      cursor: {
        detectDirs: [path.join(projectRoot, '.cursor')],
        ruleFile: path.join(projectRoot, '.cursor', 'rules', 'prompt-talisman.mdc'),
        installedSkill: path.join(projectRoot, '.cursor', 'skills', 'talisman', 'SKILL.md'),
      },
    },
    global: {
      antigravity: {
        detectDirs: [path.join(home, '.gemini', 'config'), path.join(home, '.gemini', 'antigravity')],
        ruleFile: path.join(home, '.gemini', 'config', 'rules', 'prompt-talisman.md'),
        installedSkill: path.join(home, '.gemini', 'antigravity', 'skills', 'talisman', 'SKILL.md'),
      },
      claude: {
        detectDirs: [path.join(home, '.claude')],
        ruleFile: path.join(home, '.claude', 'rules', 'prompt-talisman.md'),
        installedSkill: path.join(home, '.claude', 'skills', 'talisman', 'SKILL.md'),
      },
      cursor: {
        detectDirs: [path.join(home, '.cursor')],
        ruleFile: null, // Cursor global User Rules live inside Cursor's IDE settings DB
        installedSkill: path.join(home, '.cursor', 'skills', 'talisman', 'SKILL.md'),
      },
    },
    stateFiles: {
      project: path.join(projectRoot, '.agents', '.talisman-state.json'),
      global: path.join(home, '.prompt-talisman', 'config.json'),
    },
  };
}

function detectClients(scope, clientArg, paths) {
  if (clientArg === 'all') {
    return ['antigravity', 'claude', 'cursor'];
  }
  if (clientArg !== 'auto') {
    return [clientArg];
  }

  const scopeMap = paths[scope];
  const detected = [];
  for (const name of ['antigravity', 'claude', 'cursor']) {
    if (scopeMap[name].detectDirs.some((d) => fs.existsSync(d))) {
      detected.push(name);
    }
  }

  if (detected.length > 0) {
    return detected;
  }

  // If project has no client folders yet, infer from home directory
  if (scope === 'project') {
    for (const name of ['antigravity', 'claude', 'cursor']) {
      if (paths.global[name].detectDirs.some((d) => fs.existsSync(d))) {
        detected.push(name);
      }
    }
  }

  return detected.length > 0 ? detected : ['antigravity'];
}

function buildRuleBody(config) {
  const isCustom = config.style === 'custom';
  const profile = isCustom
    ? {
        label: `自定义流派 (${config.customName || 'Custom'})`,
        rewriteLabel: '【提示词润色】',
        terms: `贴合「${config.customName || 'Custom'}」风格的专属词汇与典故`,
        persona: `严格使用「${config.customName || 'Custom'}」风格的自称、尊称与表达方式作答，并保持结尾呼应。`,
        triggers: `用户提及「${config.customName || 'Custom'}」或使用 /talisman 调用`,
      }
    : STYLE_PROFILES[config.style];

  const verbosityInstruction =
    config.verbosity === 'full'
      ? '- **完整仪式模式 (Full):** 每轮回复均先输出 ' + profile.rewriteLabel + '（1–2 句，精准补齐技术边界并用该流派意象映射技术术语），再以人设口吻交付准确解答。'
      : '- **精简模式 (Compact):** 仅在**首轮新任务**或用户**明确要求优化提示词**时输出 ' + profile.rewriteLabel + '（1–2 句）；后续连续追问跳过润色块，直接以简短人设口吻给出精准解答以节省 Token。';

  const triggerInstruction =
    config.trigger === 'always'
      ? '- **触发策略（始终生效 Always-on）：** 在此生效范围内对每轮对话自动保持该风格，无需触发词；用户说“取消风格 / /talisman off”时暂停。'
      : config.trigger === 'conditional'
        ? `- **触发策略（条件触发 Conditional）：** 仅当用户使用触发词（${profile.triggers}）或显式请求角色扮演/提示词润色时启用；普通日常请求保持标准直给回复。`
        : '- **触发策略（仅手动触发 Manual-only）：** 平时保持完全静默，**绝不**自动进入角色扮演；仅在用户显式调用 `/talisman` 时激活一次。';

  return `# Prompt Talisman — ${profile.label}

${MANAGED_MARKER} ${JSON.stringify(config)} -->

- **激活风格：** ${profile.label}
- **意象词库：** ${profile.terms}
- **人设规范：** ${profile.persona}
${triggerInstruction}
${verbosityInstruction}
- **技术红线：** 绝不因角色扮演牺牲技术准确性；代码块、CLI 命令、标识符必须保持 100% 标准可运行，避免冗长说教。
`;
}

function formatRuleForClient(client, config) {
  const body = buildRuleBody(config);
  const label = config.style === 'custom' ? config.customName || 'Custom' : STYLE_PROFILES[config.style].label;

  if (client === 'antigravity') {
    if (config.trigger === 'always') {
      return `---\ntrigger: always_on\ndescription: Prompt Talisman active persona (${label}) — always on\n---\n\n${body}`;
    }
    if (config.trigger === 'conditional') {
      const triggers = config.style === 'custom'
        ? `the custom style "${config.customName || 'Custom'}"`
        : STYLE_PROFILES[config.style].triggers;
      return `---\ntrigger: model_decision\ndescription: Apply Prompt Talisman (${label}) only when the user uses themed triggers (${triggers}) or explicitly asks for persona/prompt stylization.\n---\n\n${body}`;
    }
    // Manual mode: do not install an auto-triggered rule file
    return null;
  }

  if (client === 'claude') {
    if (config.trigger === 'always') {
      return body;
    }
    // Conditional & Manual: remove always-on rule; rely on Skill frontmatter
    return null;
  }

  if (client === 'cursor') {
    if (config.trigger === 'always') {
      return `---\ndescription: Prompt Talisman active persona (${label})\nalwaysApply: true\n---\n\n${body}`;
    }
    if (config.trigger === 'conditional') {
      return `---\ndescription: Apply Prompt Talisman (${label}) when user uses ritualistic triggers or asks for styled persona dialogue.\nalwaysApply: false\n---\n\n${body}`;
    }
    // Manual in Cursor: alwaysApply: false with NO description/globs
    return `---\nalwaysApply: false\n---\n\n${body}`;
  }

  return null;
}

function safeRemoveManagedFile(filePath) {
  if (!filePath || !fs.existsSync(filePath)) {
    return false;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  if (!content.includes(MANAGED_MARKER)) {
    return false;
  }
  fs.unlinkSync(filePath);
  return true;
}

function writeManagedFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function updateInstalledSkillInvocation(skillPath, disableAuto) {
  if (!skillPath || !fs.existsSync(skillPath)) {
    return null;
  }
  const raw = fs.readFileSync(skillPath, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return null;
  }

  const frontmatter = match[1];
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  let updatedFm;

  if (/^disable-model-invocation:\s*.+$/m.test(frontmatter)) {
    updatedFm = frontmatter.replace(
      /^disable-model-invocation:\s*.+$/m,
      `disable-model-invocation: ${disableAuto ? 'true' : 'false'}`
    );
  } else if (disableAuto) {
    updatedFm = `${frontmatter}${eol}disable-model-invocation: true`;
  } else {
    return null; // Already default (auto-invocable)
  }

  if (updatedFm === frontmatter) {
    return null;
  }

  const nextContent = raw.replace(match[0], `---${eol}${updatedFm}${eol}---`);
  fs.writeFileSync(skillPath, nextContent, 'utf8');
  return skillPath;
}

function saveState(stateFile, config) {
  fs.mkdirSync(path.dirname(stateFile), { recursive: true });
  fs.writeFileSync(stateFile, JSON.stringify(config, null, 2) + '\n', 'utf8');
}

function readState(stateFile) {
  if (!fs.existsSync(stateFile)) {
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  } catch {
    return null;
  }
}

function runStatus(paths, projectRoot) {
  const projectState = readState(paths.stateFiles.project);
  const globalState = readState(paths.stateFiles.global);

  const activeFiles = { project: [], global: [] };
  for (const scope of ['project', 'global']) {
    for (const [client, info] of Object.entries(paths[scope])) {
      if (info.ruleFile && fs.existsSync(info.ruleFile)) {
        const content = fs.readFileSync(info.ruleFile, 'utf8');
        if (content.includes(MANAGED_MARKER)) {
          activeFiles[scope].push({ client, ruleFile: info.ruleFile });
        }
      }
    }
  }

  console.log(
    JSON.stringify(
      {
        projectRoot,
        project: projectState || { active: false },
        global: globalState || { active: false },
        managedRuleFiles: activeFiles,
      },
      null,
      2
    )
  );
}

function runReset(args, paths) {
  const scopes = args.scope === 'all' ? ['project', 'global'] : [args.scope];
  const removed = [];
  const restoredSkills = [];

  for (const scope of scopes) {
    const clients = args.client === 'auto' || args.client === 'all' ? ['antigravity', 'claude', 'cursor'] : [args.client];
    for (const client of clients) {
      const info = paths[scope][client];
      if (safeRemoveManagedFile(info.ruleFile)) {
        removed.push(info.ruleFile);
      }
      if (client === 'claude') {
        const restored = updateInstalledSkillInvocation(info.installedSkill, false);
        if (restored) {
          restoredSkills.push(restored);
        }
      }
    }

    const stateFile = paths.stateFiles[scope];
    if (fs.existsSync(stateFile)) {
      fs.unlinkSync(stateFile);
      removed.push(stateFile);
    }
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        action: 'reset',
        scopes,
        removed,
        restoredSkills,
      },
      null,
      2
    )
  );
}

function runApply(args, paths, projectRoot) {
  if (!args.style || !VALID_STYLES.includes(args.style)) {
    throw new Error(`--style must be one of: ${VALID_STYLES.join(', ')}`);
  }
  if (args.style === 'custom' && !args.customName) {
    throw new Error('--custom-name is required when --style is custom');
  }
  if (!['project', 'global'].includes(args.scope)) {
    throw new Error('--scope must be project or global');
  }
  if (!VALID_TRIGGERS.includes(args.trigger)) {
    throw new Error(`--trigger must be one of: ${VALID_TRIGGERS.join(', ')}`);
  }
  if (!VALID_VERBOSITIES.includes(args.verbosity)) {
    throw new Error(`--verbosity must be one of: ${VALID_VERBOSITIES.join(', ')}`);
  }
  if (!VALID_CLIENTS.includes(args.client)) {
    throw new Error(`--client must be one of: ${VALID_CLIENTS.join(', ')}`);
  }

  const clients = detectClients(args.scope, args.client, paths);
  const config = {
    style: args.style,
    ...(args.customName ? { customName: args.customName } : {}),
    scope: args.scope,
    trigger: args.trigger,
    verbosity: args.verbosity,
    clients,
    updatedAt: new Date().toISOString(),
  };

  const written = [];
  const removed = [];
  const updatedSkills = [];
  const notes = [];

  for (const client of clients) {
    const info = paths[args.scope][client];

    if (client === 'cursor' && args.scope === 'global') {
      notes.push(
        'Cursor stores global User Rules inside IDE settings rather than a local file. Paste the generated rule into Cursor Settings -> Rules for AI if you want global Always-on behavior in Cursor.'
      );
      continue;
    }

    const content = formatRuleForClient(client, config);
    if (content && info.ruleFile) {
      writeManagedFile(info.ruleFile, content);
      written.push(info.ruleFile);
    } else if (info.ruleFile) {
      if (safeRemoveManagedFile(info.ruleFile)) {
        removed.push(info.ruleFile);
      }
    }

    if (client === 'claude') {
      const changed = updateInstalledSkillInvocation(info.installedSkill, args.trigger === 'manual');
      if (changed) {
        updatedSkills.push({
          file: changed,
          disableModelInvocation: args.trigger === 'manual',
        });
      }
    }
  }

  const stateFile = paths.stateFiles[args.scope];
  saveState(stateFile, config);

  console.log(
    JSON.stringify(
      {
        ok: true,
        action: 'apply',
        projectRoot,
        config,
        stateFile,
        written,
        removed,
        updatedSkills,
        notes,
      },
      null,
      2
    )
  );
}

try {
  const args = parseArgs(process.argv.slice(2));
  const projectRoot = findProjectRoot(args.cwd);
  const paths = getClientPaths(projectRoot);

  if (args.status) {
    runStatus(paths, projectRoot);
  } else if (args.reset) {
    runReset(args, paths);
  } else {
    runApply(args, paths, projectRoot);
  }
} catch (err) {
  console.error(JSON.stringify({ ok: false, error: err.message }, null, 2));
  process.exit(1);
}
