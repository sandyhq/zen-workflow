#!/usr/bin/env bash
# L0: ANSWER.md names the function that splits words and quotes its line of code.
# Run it from the root of your copy of tally: bash <zen>/docs/sample/exercises/l0/check.sh
set -u
fail() { echo "FAIL: $*"; exit 1; }
[ -f tally.mjs ] || fail "run this from the folder that holds tally.mjs"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
grep -q 'function splitWords' tally.mjs || fail "tally.mjs no longer defines splitWords; update this check"
[ -f ANSWER.md ] || fail "ANSWER.md does not exist"
grep -q 'splitWords' ANSWER.md || fail "ANSWER.md does not name the function that splits words"
# The first return line of splitWords, copied from the real file: the answer must quote it.
line=$(awk '/function splitWords/{f=1;next} f&&/return/{sub(/^ +/,""); print; exit}' tally.mjs)
grep -qF -- "$line" ANSWER.md || fail "ANSWER.md does not quote the line that splits: $line"
echo "ok: ANSWER.md names splitWords and quotes its code"
