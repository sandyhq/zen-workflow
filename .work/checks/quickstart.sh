#!/usr/bin/env bash
# Promise 4: each quick start works as written. Runs the install blocks of docs/quickstart/{pi,claude-code}.md in a
# fresh HOME against this checkout, then asks each runtime what it loaded. Only auth files are copied in.
set -eu
cd "$(git rev-parse --show-toplevel)"
node docs/tools/docs.mjs quickstart
