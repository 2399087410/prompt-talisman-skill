#!/usr/bin/env bash
set -euo pipefail

REPO="2399087410/prompt-talisman-skill"
BRANCH="main"
ARCHIVE_URL="https://github.com/${REPO}/archive/refs/heads/${BRANCH}.tar.gz"

SKILL="talisman"
SCOPE="project"
CLIENT="universal"
CUSTOM_TARGET=""
LIST_ONLY=0

usage() {
  cat <<'EOF'
Prompt Talisman Skill Installer (macOS / Linux)

Usage:
  curl -fsSL https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.sh | bash -s -- [skill|all] [options]

Options:
  -g, --global              Install globally instead of into the current project
  -c, --client <name>       Target client: universal | antigravity | claude | cursor | codex | gemini (default: universal)
  -t, --target <dir>        Custom destination directory (overrides --global and --client)
  -l, --list                List available skills in the repository
  -h, --help                Show this help message

Examples:
  # Install 'talisman' into current project (.agents/skills/talisman)
  curl -fsSL .../install.sh | bash

  # Install 'talisman' globally for Claude Code (~/.claude/skills/talisman)
  curl -fsSL .../install.sh | bash -s -- talisman -g --client claude

  # Install all skills globally (~/.agents/skills/*)
  curl -fsSL .../install.sh | bash -s -- all -g
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    -g|--global)
      SCOPE="global"
      shift
      ;;
    -c|--client)
      [[ $# -ge 2 ]] || { echo "Error: --client requires a value" >&2; exit 1; }
      CLIENT="$2"
      shift 2
      ;;
    -t|--target)
      [[ $# -ge 2 ]] || { echo "Error: --target requires a value" >&2; exit 1; }
      CUSTOM_TARGET="$2"
      shift 2
      ;;
    -l|--list)
      LIST_ONLY=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    -*)
      echo "Error: Unknown option '$1'" >&2
      usage >&2
      exit 1
      ;;
    *)
      SKILL="$1"
      shift
      ;;
  esac
done

if [[ "$SKILL" != "all" && ! "$SKILL" =~ ^[a-z0-9-]+$ ]]; then
  echo "Error: Invalid skill name '$SKILL'. Use lowercase letters, numbers, and hyphens only (or 'all')." >&2
  exit 1
fi

resolve_dest_root() {
  if [[ -n "$CUSTOM_TARGET" ]]; then
    printf '%s' "$CUSTOM_TARGET"
    return
  fi

  case "$CLIENT" in
    universal)
      if [[ "$SCOPE" == "global" ]]; then printf '%s/.agents/skills' "$HOME"; else printf '.agents/skills'; fi
      ;;
    antigravity)
      if [[ "$SCOPE" == "global" ]]; then printf '%s/.gemini/config/skills' "$HOME"; else printf '.agents/skills'; fi
      ;;
    claude)
      if [[ "$SCOPE" == "global" ]]; then printf '%s/.claude/skills' "$HOME"; else printf '.claude/skills'; fi
      ;;
    cursor)
      if [[ "$SCOPE" == "global" ]]; then printf '%s/.cursor/skills' "$HOME"; else printf '.cursor/skills'; fi
      ;;
    codex)
      if [[ "$SCOPE" == "global" ]]; then printf '%s/.codex/skills' "$HOME"; else printf '.agents/skills'; fi
      ;;
    gemini)
      if [[ "$SCOPE" == "global" ]]; then printf '%s/.gemini/skills' "$HOME"; else printf '.gemini/skills'; fi
      ;;
    *)
      echo "Error: Unknown client '$CLIENT'. Choose from: universal, antigravity, claude, cursor, codex, gemini." >&2
      exit 1
      ;;
  esac
}

TMP_DIR="$(mktemp -d)"
cleanup() { rm -rf "$TMP_DIR"; }
trap cleanup EXIT

TARBALL="$TMP_DIR/repo.tar.gz"
echo "Downloading ${REPO} (${BRANCH})..."
if command -v curl >/dev/null 2>&1; then
  curl -fsSL "$ARCHIVE_URL" -o "$TARBALL"
elif command -v wget >/dev/null 2>&1; then
  wget -qO "$TARBALL" "$ARCHIVE_URL"
else
  echo "Error: Neither curl nor wget is installed." >&2
  exit 1
fi

tar -xzf "$TARBALL" -C "$TMP_DIR"
SRC_SKILLS_DIR="$(find "$TMP_DIR" -maxdepth 2 -type d -name skills | head -n 1)"

if [[ -z "$SRC_SKILLS_DIR" || ! -d "$SRC_SKILLS_DIR" ]]; then
  echo "Error: Could not locate skills/ directory in downloaded archive." >&2
  exit 1
fi

list_available_skills() {
  echo "Available skills in ${REPO}:"
  for dir in "$SRC_SKILLS_DIR"/*/; do
    [[ -f "${dir}SKILL.md" ]] && echo "  - $(basename "$dir")"
  done
}

if [[ "$LIST_ONLY" -eq 1 ]]; then
  list_available_skills
  exit 0
fi

DEST_ROOT="$(resolve_dest_root)"
mkdir -p "$DEST_ROOT"

install_one() {
  local name="$1"
  local src="${SRC_SKILLS_DIR}/${name}"
  if [[ ! -f "${src}/SKILL.md" ]]; then
    echo "Error: Skill '${name}' not found." >&2
    list_available_skills >&2
    exit 1
  fi
  local dest="${DEST_ROOT}/${name}"
  rm -rf "$dest"
  cp -R "$src" "$dest"
  echo "Installed '${name}' -> ${dest}"
}

if [[ "$SKILL" == "all" ]]; then
  for dir in "$SRC_SKILLS_DIR"/*/; do
    [[ -f "${dir}SKILL.md" ]] && install_one "$(basename "$dir")"
  done
else
  install_one "$SKILL"
fi

echo "Done! Invoke /${SKILL} in your AI agent to get started."
