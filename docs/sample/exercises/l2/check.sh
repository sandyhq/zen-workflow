#!/usr/bin/env bash
# L2: hyphenated words count as one word, and a test says so.
# Run it from the root of your copy of tally: bash <zen>/docs/sample/exercises/l2/check.sh
set -u
fail() { echo "FAIL: $*"; exit 1; }
[ -f tally.mjs ] || fail "run this from the folder that holds tally.mjs"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
f="$tmp/in.txt"; printf 'a well-known fact\n' > "$f"
out=$(node tally.mjs "$f")
echo "$out" | grep -qx '1 well-known' || fail "well-known is not counted as one word"
[ "$(echo "$out" | tail -1)" = "total 3" ] || fail "total is not 3 for 'a well-known fact'"
printf 'a - b -- c\n' > "$f"
[ "$(node tally.mjs "$f" | tail -1)" = "total 3" ] || fail "a lone hyphen or dash became a word"
grep -q 'well-known' tally.test.mjs || fail "tally.test.mjs has no test for well-known"
node --test >/dev/null 2>&1 || fail "node --test fails"
echo "ok: hyphenated words count once; a test covers it"
