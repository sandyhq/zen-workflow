// Guards behavior to keep (passes before the work): Pi, the real entry point, still lists every skill
// that does not set disable-model-invocation: true.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
const dir = resolve('plugins/zen/skills');
const out = execFileSync('pi', ['-p', '--mode', 'json', '--model', 'anthropic/claude-haiku-5-5', '-ne', '-ns', '--skill', dir, 'reply ok'],
  { cwd: '/tmp', encoding: 'utf8', timeout: 120000, maxBuffer: 1 << 26 });
const sys = out.split('\n').map((l) => { try { return JSON.parse(l); } catch { return null; } }).find((j) => j?.message?.role === 'system');
const listed = new Set([...(sys?.message?.sections?.skills || '').matchAll(/<name>([^<]+)<\/name>/g)].map((m) => m[1]));
const want = new Set(readdirSync(dir).filter((d) => existsSync(join(dir, d, 'SKILL.md')))
  .filter((d) => !/^disable-model-invocation:\s*true\s*$/m.test(readFileSync(join(dir, d, 'SKILL.md'), 'utf8').split(/\n---/)[0])));
let fail = 0;
for (const w of want) if (!listed.has(w)) { fail++; console.error(`FAIL: Pi does not list ${w}`); }
for (const l of listed) if (!want.has(l)) { fail++; console.error(`FAIL: Pi lists unexpected ${l}`); }
console.log(`pi-load: Pi lists ${listed.size}, expected ${want.size}`);
process.exit(fail ? 1 : 0);
