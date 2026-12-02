#!/usr/bin/env bash
# L4: --top N and --ignore-case work alone and together; total counts every word.
# Run it from the root of your copy of tally: bash <zen>/docs/sample/exercises/l4/check.sh
set -u
fail() { echo "FAIL: $*"; exit 1; }
[ -f tally.mjs ] || fail "run this from the folder that holds tally.mjs"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
f="$tmp/in.txt"
t() { # t <name> <expected> <args...>
  name=$1; want=$2; shift 2
  got=$(node tally.mjs "$@" 2>/dev/null) || fail "$name: command failed"
  [ "$got" = "$want" ] || fail "$name: got [$(echo "$got" | tr '\n' '|')] want [$(echo "$want" | tr '\n' '|')]"
}
printf 'The the THE cat Cat dog\n' > "$f"
t ignore-case "$(printf '3 the\n2 cat\n1 dog\ntotal 6')" --ignore-case "$f"
printf 'b b b a a c\n' > "$f"
t top "$(printf '3 b\n2 a\ntotal 6')" --top 2 "$f"
t top-after-file "$(printf '3 b\ntotal 6')" "$f" --top 1
printf 'B b b A a c\n' > "$f"
t both "$(printf '3 b\ntotal 6')" --top 1 --ignore-case "$f"
t both-other-order "$(printf '3 b\ntotal 6')" --ignore-case "$f" --top 1
node tally.mjs --top x "$f" >/dev/null 2>&1; [ $? -eq 2 ] || fail "--top x should exit 2"
grep -qi 'ignore-case' tally.test.mjs || fail "tally.test.mjs has no test for --ignore-case"
grep -q 'top' tally.test.mjs || fail "tally.test.mjs has no test for --top"
node --test >/dev/null 2>&1 || fail "node --test fails"
echo "ok: --top and --ignore-case work alone and together; tests pass"
