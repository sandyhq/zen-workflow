import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { countWords, format, splitWords } from './tally.mjs';

const cli = new URL('./tally.mjs', import.meta.url).pathname;

function run(text) {
  const file = join(mkdtempSync(join(tmpdir(), 'tally-')), 'in.txt');
  writeFileSync(file, text);
  return execFileSync('node', [cli, file], { encoding: 'utf8' });
}

test('splitWords splits on spaces and punctuation', () => {
  assert.deepEqual(splitWords("Hello, world! It's 3."), ['Hello', 'world', "It's", '3']);
});

test('splitWords returns no words for an empty text', () => {
  assert.deepEqual(splitWords(''), []);
});

test('countWords counts each word', () => {
  assert.deepEqual([...countWords(['a', 'b', 'a'])], [['a', 2], ['b', 1]]);
});

test('format sorts by count, then alphabetically, and ends with the total', () => {
  const counts = countWords(['b', 'a', 'b', 'c']);
  assert.equal(format(counts), '2 b\n1 a\n1 c\ntotal 4');
});

test('the command prints the counts of a file', () => {
  assert.equal(run('to be or not to be\n'), '2 be\n2 to\n1 not\n1 or\ntotal 6\n');
});

test('the command without a file prints usage and exits 2', () => {
  const r = spawnSync('node', [cli], { encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /usage/);
});
