#!/usr/bin/env python3
"""Valida frontmatter YAML e estrutura dos agentes e skills do repositório."""
import glob
import os
import sys

def parse_frontmatter(path: str) -> dict:
    with open(path, "r", encoding="utf-8") as f:
        text = f.read()
    if not text.startswith("---\n"):
        return {}
    parts = text.split("---\n", 2)
    if len(parts) < 3:
        return {}
    data = {}
    for line in parts[1].splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            data[k.strip()] = v.strip().strip('"').strip("'")
    return data

def main() -> int:
    errors = []

    required_root = ["README.md", "AGENTS.md", "CLAUDE.md", "LICENSE", "CONTRIBUTING.md", ".gitleaks.toml"]
    for req in required_root:
        if not os.path.isfile(req):
            errors.append(f"Arquivo obrigatório ausente: {req}")

    agents = sorted(glob.glob("agents/*.md"))
    if not agents:
        errors.append("Nenhum agente encontrado em agents/*.md")
    for path in agents:
        fm = parse_frontmatter(path)
        for field in ("name", "description", "tools"):
            if not fm.get(field):
                errors.append(f"{path}: campo obrigatório '{field}' ausente no frontmatter")

    skills = sorted(glob.glob("skills/*/SKILL.md"))
    if not skills:
        errors.append("Nenhuma skill encontrada em skills/*/SKILL.md")
    for path in skills:
        fm = parse_frontmatter(path)
        for field in ("name", "description"):
            if not fm.get(field):
                errors.append(f"{path}: campo obrigatório '{field}' ausente no frontmatter")

    if errors:
        print("FALHA NA VALIDAÇÃO:")
        for e in errors:
            print(f" - {e}")
        return 1

    print(f"OK: {len(agents)} agentes, {len(skills)} skills e arquivos raiz validados.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
