#!/usr/bin/env bash
# Promise 3: the docs are true to the skills. docs.mjs check: links and anchors resolve, the generated reference
# and maps match the skills' frontmatter and zen-help's flows, every skill and playbook has an entry, each glossary
# term has one defining page, Learn pages use no concept before the page that introduces it.
# selftest: breaks a copy once per rule and expects each break to fail.
set -eu
cd "$(git rev-parse --show-toplevel)"
node docs/tools/docs.mjs check
node docs/tools/docs.mjs selftest
