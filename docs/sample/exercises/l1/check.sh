#!/usr/bin/env bash
# L1: a missing file gives a one-line error and exit 1, not a stack trace.
# Run it from the root of your copy of tally: bash <zen>/docs/sample/exercises/l1/check.sh
set -u
fail() { echo "FAIL: $*"; exit 1; }
[ -f tally.mjs ] || fail "run this from the folder that holds tally.mjs"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
good="$tmp/good.txt"; printf 'a b a\n' > "$good"
[ "$(node tally.mjs "$good" | head -1)" = "2 a" ] || fail "counting a real file broke"
err=$(node tally.mjs "$tmp/missing.txt" 2>&1 >/dev/null); code=$?
[ "$code" -eq 1 ] || fail "missing file: exit code is $code, expected 1"
echo "$err" | grep -q 'tally: cannot read' || fail "missing file: stderr lacks 'tally: cannot read <file>'"
echo "$err" | grep -Eq 'node:internal|^[[:space:]]+at ' && fail "missing file: stderr still shows a stack trace"
node --test >/dev/null 2>&1 || fail "node --test fails"
echo "ok: a missing file gives one line and exit 1; tests pass"
