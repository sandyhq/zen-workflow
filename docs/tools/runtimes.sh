#!/usr/bin/env bash
# zen ships for Claude Code and Pi only. No Pi extension, no mapping or text for other runtimes.
# Prints each offending path or line; exits 1 on any.
set -u
cd "$(git rev-parse --show-toplevel)"
fail=0
for p in plugins/zen/pi plugins/zen/hooks plugins/zen/models.json plugins/zen/skills/zen-setup/copilot.md \
  plugins/zen/skills/zen/references/mattpocock/codex-interface.md plugins/zen/skills/zen/references/grok.md; do
  [ -e "$p" ] && { echo "FAIL: still exists: $p"; fail=1; }
done
for f in plugins/zen/skills/zen/references/*-tools.md; do
  case "$f" in */pi-tools.md|*/claude-code-tools.md) ;; *) [ -e "$f" ] && { echo "FAIL: other-runtime mapping: $f"; fail=1; } ;; esac
done
node -e 'const p=require("./package.json"); const bad=[]; if (p.pi?.extensions) bad.push("pi.extensions"); if (p.peerDependencies) bad.push("peerDependencies"); if (bad.length){console.log("FAIL: package.json has "+bad.join(", ")); process.exit(1)}' || fail=1
# Runtime names. "openai-codex" and "GPT" are a model family, not a runtime. Attribution lives in NOTICE*.md, outside the scan.
P='\bCodex\b|Copilot|cursor-skill|Cursor'"'"'s|Cursor driver|Antigravity|\bagy\b|MiniMax|\bMuse\b|\bGrok\b|\bKimi\b|DeepSeek Harness|\bdsh\b|\bomp\b|Oh My Pi|OpenCode|Gemini CLI|Windsurf|Bugbot|\bZend\b|Pi extension|schedule_wakeup|list_agents|stop_agent|ask_user_question|models\.json|session-start-context'
hits=$(git grep -nIE "$P" -- plugins README.md AGENTS.md package.json docs ':!plugins/zen/skills/zen/references/licenses' ':!plugins/zen/skills/zen/references/mattpocock/exceptions' ':!docs/node_modules' ':!docs/tools/runtimes.sh' 2>/dev/null | grep -v 'openai-codex' )
if [ -n "$hits" ]; then echo "$hits" | cut -c1-200; echo "FAIL: $(echo "$hits" | wc -l) lines name another runtime or the Pi extension"; fail=1; fi
# Tracked file names: runtime metadata (agents/openai.yaml is Codex's) or a runtime in the name. LICENSE files keep attribution.
names=$(git ls-files | grep -iE 'codex|copilot|cursor|gemini|bugbot|windsurf|zend|(^|/)agents/openai[.]yaml$' | grep -vE '(^|/)LICENSE')
if [ -n "$names" ]; then echo "$names"; echo "FAIL: $(echo "$names" | wc -l) tracked files name another runtime or carry its metadata"; fail=1; fi
node docs/tools/pi-load.mjs || fail=1
exit $fail
