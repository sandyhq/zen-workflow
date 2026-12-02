#!/usr/bin/env bash
# L3: --json prints {"total":N,"words":{...}}; text output is unchanged.
# Run it from the root of your copy of tally: bash <zen>/docs/sample/exercises/l3/check.sh
set -u
fail() { echo "FAIL: $*"; exit 1; }
[ -f tally.mjs ] || fail "run this from the folder that holds tally.mjs"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
f="$tmp/in.txt"; printf 'to be or not to be\n' > "$f"
want=$(node tally.mjs "$f")
[ "$want" = "$(printf '2 be\n2 to\n1 not\n1 or\ntotal 6')" ] || fail "text output changed"
run_json() { if [ "$1" = first ]; then node tally.mjs --json "$f"; else node tally.mjs "$f" --json; fi; }
for pos in first last; do
  args="--json <file>"; [ "$pos" = last ] && args="<file> --json"
  out=$(run_json "$pos" 2>/dev/null) || fail "node tally.mjs $args failed"
  OUT="$out" node -e '
    const j = JSON.parse(process.env.OUT);
    const w = j.words;
    const ok = j.total === 6 && w && w.to === 2 && w.be === 2 && w.or === 1 && w.not === 1 && Object.keys(w).length === 4;
    process.exit(ok ? 0 : 1);' || fail "wrong JSON for 'tally.mjs $args': $out"
done
node tally.mjs --json >/dev/null 2>&1; [ $? -eq 2 ] || fail "--json without a file should exit 2"
grep -qi 'json' tally.test.mjs || fail "tally.test.mjs has no test for --json"
node --test >/dev/null 2>&1 || fail "node --test fails"
echo "ok: --json works, text output unchanged, tests pass"
