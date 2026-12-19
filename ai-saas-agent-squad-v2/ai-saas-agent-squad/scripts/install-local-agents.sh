#!/usr/bin/env bash
set -euo pipefail

TARGET="${1:-.}"
mkdir -p "$TARGET/.claude/agents" "$TARGET/.claude/skills"

cp -r agents/*.md "$TARGET/.claude/agents/"
cp -r skills/* "$TARGET/.claude/skills/"
cp -n AGENTS.md "$TARGET/AGENTS.md" || true
cp -n CLAUDE.md "$TARGET/CLAUDE.md" || true

echo "Instalado em $TARGET (.claude/agents e .claude/skills)."
