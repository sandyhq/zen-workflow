#!/usr/bin/env node
// tally: count the words in a text file.
//   node tally.mjs <file>
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function splitWords(text) {
  return text.match(/[A-Za-z0-9']+/g) ?? [];
}

export function countWords(words) {
  const counts = new Map();
  for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
  return counts;
}

export function sortedEntries(counts) {
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function totalOf(counts) {
  let total = 0;
  for (const n of counts.values()) total += n;
  return total;
}

export function format(counts) {
  const lines = sortedEntries(counts).map(([word, n]) => `${n} ${word}`);
  lines.push(`total ${totalOf(counts)}`);
  return lines.join('\n');
}

export function main(argv) {
  const file = argv[0];
  if (!file) {
    console.error('usage: node tally.mjs <file>');
    return 2;
  }
  const text = readFileSync(file, 'utf8');
  console.log(format(countWords(splitWords(text))));
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
