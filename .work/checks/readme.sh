#!/usr/bin/env bash
# Promise 6, a shape check: the README fits one screen (at most 60 lines), leads with the three claims, and links
# the site and both quick starts to pages that exist. Whether it reads well is promise 8, the owner's.
set -eu
cd "$(git rev-parse --show-toplevel)"
n=$(wc -l < README.md); [ "$n" -le 60 ] || { echo "FAIL: README has $n lines"; exit 1; }
for s in 'check passed' 'yes twice' 'model family'; do
  grep -q "$s" README.md || { echo "FAIL: README lacks: $s"; exit 1; }
done
# Every link resolves: a site link (https://<owner>.github.io<base>...) to a docs page under the configured base,
# a relative link to a tracked file. Both quick starts must be link targets, not just text.
node .work/checks/readme-links.mjs
