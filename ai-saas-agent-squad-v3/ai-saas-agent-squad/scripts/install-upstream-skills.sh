#!/usr/bin/env bash
set -euo pipefail

echo "Baixando skills oficiais e da comunidade via npx skills..."
npx skills add vercel-labs/agent-skills
npx skills add anthropics/skills --skill frontend-design || true
npx skills add SSujitX/dev-agent-skills --skill auth-best-practices
npx skills add SSujitX/dev-agent-skills --skill clean-git-commits
npx skills add https://docs.stripe.com
npx skills add supabase/agent-skills || true
echo "Concluido!"
