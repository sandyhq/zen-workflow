#!/usr/bin/env node
// Docs truth tool. Node only, no dependencies.
//   check        links, anchors, map entries, generated pages, Learn order; stub pages fail last
//   gen          write docs/reference/skills/<name>.md and its index from the skills' frontmatter, plus
//                reference/playbooks.md, reference/principles.md and the gen:map block of guides/choose-the-right-skill.md
//   selftest     break a copy of the docs once per rule and confirm check fails
//   built <dist> every map entry has its HTML in dist, and every internal href and #anchor in dist resolves
//   exercises    l0..l5 each have a check that fails on docs/sample as handed out and passes with its solution.patch
//   quickstart   each quick start's install block runs in a fresh HOME against this checkout; the runtime must report zen loaded;
//                its setup block runs from a folder holding a canary file, and that folder must stay unchanged
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, lstatSync, mkdirSync, readlinkSync, symlinkSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, posix, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const SKILLS = 'plugins/zen/skills'
const GEN_DIR = 'docs/reference/skills'
const SOURCE_URL = 'https://github.com/sandyhq/zen-workflow/blob/main/'

// ---------- files ----------

function walk(dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    if (name === 'node_modules' || name === '.vitepress') continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

const docsPages = (root) => walk(join(root, 'docs')).filter((f) => f.endsWith('.md'))
const rel = (root, f) => relative(root, f).split(sep).join('/')

// A site path ("/learn/8-the-layers#x", "/reference/skills/zen", "/") as the relative .md link a file at `from`
// (repo-relative, e.g. "docs/reference/playbooks.md") writes: GitHub and the site both resolve it.
function relLink(from, sitePath) {
  const [path, ...hash] = sitePath.split('#')
  const to = posix.relative(posix.dirname(from), pageFile(path))
  return (to.startsWith('.') ? to : './' + to) + (hash.length ? '#' + hash.join('#') : '')
}

// ---------- frontmatter ----------

function splitFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  return m ? { raw: m[1], body: text.slice(m[0].length) } : { raw: '', body: text }
}

function yamlScalar(lines) {
  const first = lines[0].trim()
  const rest = lines.slice(1).map((l) => l.trim())
  if (/^[>|][+-]?$/.test(first)) {
    return (first[0] === '>' ? rest.join(' ') : rest.join('\n')).trim()
  }
  const joined = [first, ...rest].join(' ').trim()
  if (joined.startsWith('"') && joined.endsWith('"') && joined.length > 1) {
    try { return JSON.parse(joined) } catch { return joined.slice(1, -1) }
  }
  if (joined.startsWith("'") && joined.endsWith("'") && joined.length > 1) {
    return joined.slice(1, -1).replace(/''/g, "'")
  }
  return joined
}

function frontmatterKeys(raw) {
  const out = {}
  const lines = raw.split(/\r?\n/)
  for (let i = 0; i < lines.length; i++) {
    const m = /^([A-Za-z][\w-]*):\s?(.*)$/.exec(lines[i])
    if (!m) continue
    const value = [m[2]]
    while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) value.push(lines[++i])
    out[m[1]] = yamlScalar(value)
  }
  return out
}

// ---------- map ----------

function loadMap(root) {
  return JSON.parse(readFileSync(join(root, 'docs/map.json'), 'utf8'))
}

function pageFile(path) {
  if (path === '/') return 'docs/index.md'
  return 'docs' + (path.endsWith('/') ? path + 'index' : path) + '.md'
}

function htmlFile(path) {
  if (path === '/') return 'index.html'
  return (path.endsWith('/') ? path.slice(1) + 'index' : path.slice(1)) + '.html'
}

// ---------- generated reference ----------

function readSkills(root) {
  const dir = join(root, SKILLS)
  const skills = []
  for (const name of readdirSync(dir).sort()) {
    const file = join(dir, name, 'SKILL.md')
    if (!existsSync(file)) continue
    const keys = frontmatterKeys(splitFrontmatter(readFileSync(file, 'utf8')).raw)
    if (!keys.name || !keys.description) throw new Error(SKILLS + '/' + name + '/SKILL.md: frontmatter needs name and description')
    skills.push({ dir: name, name: keys.name, description: keys.description })
  }
  return skills
}

// Raw "<" outside code spans would be read as HTML by the site; escape it.
function safe(text) {
  return text
    .split(/(`+[^`]*`+)/)
    .map((part, i) => (i % 2 ? part : part.replace(/</g, '&lt;')))
    .join('')
}

const firstSentence = (text) => text.split(/(?<=\.)\s/)[0]

function renderSkillPage(s) {
  return [
    '---',
    'title: ' + JSON.stringify(s.name),
    'generated: true',
    '---',
    '',
    '# ' + s.name,
    '',
    '::: v-pre',
    safe(s.description),
    ':::',
    '',
    'Source: [`' + SKILLS + '/' + s.dir + '/SKILL.md`](' + SOURCE_URL + SKILLS + '/' + s.dir + '/SKILL.md)',
    '',
  ].join('\n')
}

function renderIndex(skills) {
  return [
    '---',
    'title: "Skills"',
    'generated: true',
    '---',
    '',
    '# Skills',
    '',
    'One page per skill, generated from its SKILL.md frontmatter by `node docs/tools/docs.mjs gen`. Do not edit by hand.',
    '',
    '::: v-pre',
    ...skills.map((s) => '- [' + s.name + '](./' + s.dir + '.md): ' + safe(firstSentence(s.description))),
    ':::',
    '',
  ].join('\n')
}

function expectedGenerated(root) {
  const skills = readSkills(root)
  const files = new Map()
  files.set(GEN_DIR + '/index.md', renderIndex(skills))
  for (const s of skills) files.set(GEN_DIR + '/' + s.dir + '.md', renderSkillPage(s))
  return files
}

function gen(root) {
  const files = expectedGenerated(root)
  const dir = join(root, GEN_DIR)
  mkdirSync(dir, { recursive: true })
  let removed = 0
  for (const f of readdirSync(dir)) {
    if (f.endsWith('.md') && !files.has(GEN_DIR + '/' + f)) { rmSync(join(dir, f)); removed++ }
  }
  for (const [p, content] of files) writeFileSync(join(root, p), content)
  genHorizontal(root)
  return { written: files.size + 3, removed }
}

// ---------- generated reference: playbooks, principles, the skill map ----------

const PLAYBOOK_DIR = SKILLS + '/zen/playbooks'
const FLOWS_FILE = SKILLS + '/zen-help/references/flows.md'
const PHASES_FILE = 'docs/reference/phases.json'
const MAP_PAGE = 'docs/guides/choose-the-right-skill.md'
const PLAYBOOKS_PAGE = 'docs/reference/playbooks.md'
const PRINCIPLES_PAGE = 'docs/reference/principles.md'
const MAP_OPEN = '<!-- gen:map -->'
const MAP_CLOSE = '<!-- /gen:map -->'
const PHASES = ['understand', 'design', 'build', 'verify', 'review', 'ship']
// The sections of flows.md that route a situation. The generator fails when one is missing.
const FLOW_SECTIONS = ['The main flow: idea → ship', 'On-ramps', 'Codebase health', 'Vocabulary underneath', 'Standalone', 'Precondition', 'Phase boundaries']

const cell = (text) => safe(text).replace(/\|/g, '\\|')
const plain = (text) => text.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').trim()

function readPlaybooks(root) {
  const dir = join(root, PLAYBOOK_DIR)
  return readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((file) => {
    const lines = readFileSync(join(dir, file), 'utf8').split(/\r?\n/)
    const h = lines.findIndex((l) => /^#+\s+\S/.test(l))
    if (h < 0) throw new Error(PLAYBOOK_DIR + '/' + file + ': no heading')
    const title = plain(lines[h].replace(/^#+\s+/, ''))
    const blocks = lines.slice(h + 1).join('\n').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
    const para = blocks.find((b) => !/^Resolve the driver skill/.test(b))
    let purpose
    if (!para || /^(\d+\.|-|\*)\s/.test(para)) {
      purpose = 'No opening statement. The playbook starts with a numbered list of steps.'
    } else {
      const flat = para.replace(/\s*\n\s*/g, ' ')
      const bold = /^\*\*(.+?)\*\*/.exec(flat)
      purpose = plain(bold ? bold[1] : firstSentence(flat))
    }
    return { file, slug: file.replace(/\.md$/, ''), title, purpose }
  })
}

function renderPlaybooks(playbooks) {
  return [
    '---',
    'title: "Playbooks"',
    'generated: true',
    '---',
    '',
    '# Playbooks',
    '',
    'A [playbook](' + relLink(PLAYBOOKS_PAGE, '/learn/8-the-layers') + ') is the list of steps [`zen`](' + relLink(PLAYBOOKS_PAGE, '/reference/skills/zen') + ') follows for one kind of work. This page has one section per playbook: its title, its opening statement and a link to its source. It is generated from `' + PLAYBOOK_DIR + '/` by `node docs/tools/docs.mjs gen`. Do not edit it by hand.',
    '',
    ...playbooks.flatMap((p) => [
      '## ' + p.title + ' {#' + p.slug + '}',
      '',
      '::: v-pre',
      safe(p.purpose),
      ':::',
      '',
      'Source: [`' + PLAYBOOK_DIR + '/' + p.file + '`](' + SOURCE_URL + PLAYBOOK_DIR + '/' + p.file + ')',
      '',
    ]),
  ].join('\n')
}

function renderPrinciples(principles) {
  return [
    '---',
    'title: "Principles"',
    'generated: true',
    '---',
    '',
    '# Principles',
    '',
    'A [principle](' + relLink(PRINCIPLES_PAGE, '/learn/8-the-layers') + ') is a short rule that skills and playbooks cite by path. This page lists every `principle-*` skill with its description and a link to its source. It is generated from the skills\' frontmatter by `node docs/tools/docs.mjs gen`. Do not edit it by hand.',
    '',
    '| Principle | Rule | Source |',
    '|---|---|---|',
    ...principles.map((s) => '| [`' + s.name + '`](' + relLink(PRINCIPLES_PAGE, '/reference/skills/' + s.dir) + ') | ' + cell(s.description) + ' | [SKILL.md](' + SOURCE_URL + SKILLS + '/' + s.dir + '/SKILL.md) |'),
    '',
  ].join('\n')
}

// phases.json: { "<skill>": { "phase": one of PHASES, "job": "what you use it for" } } for every skill that is not a principle.
function readPhases(root, skills) {
  const problems = []
  let data = {}
  try { data = JSON.parse(readFileSync(join(root, PHASES_FILE), 'utf8')) } catch (e) { problems.push(PHASES_FILE + ': ' + e.message) }
  const names = skills.filter((s) => !s.name.startsWith('principle-')).map((s) => s.name)
  for (const n of names) {
    const e = data[n]
    if (!e) problems.push(n + ' has no entry in ' + PHASES_FILE)
    else if (!PHASES.includes(e.phase)) problems.push(n + ': phase "' + e.phase + '" is not one of ' + PHASES.join(', '))
    else if (!e.job || !String(e.job).trim()) problems.push(n + ': no job')
  }
  for (const n of Object.keys(data)) if (!names.includes(n)) problems.push(PHASES_FILE + ' has "' + n + '", which is not a skill')
  return { data, problems }
}

// flows.md is prose. Its structure is: H2 sections holding list items (numbered ones are a sequence), or one paragraph.
// Each item is reduced to its leading bold words and its first link to a skill or playbook.
const FLOW_LINK = /\]\(((?:\.\.\/)+)([^)#\s]+?)\.md(#[^)\s]*)?\)/g

function flowHome(text) {
  for (const m of text.matchAll(FLOW_LINK)) {
    const skill = /^([a-z0-9-]+)\/SKILL$/.exec(m[2])
    if (skill) return '/reference/skills/' + skill[1]
    const playbook = /^zen\/playbooks\/([a-z0-9-]+)$/.exec(m[2])
    if (playbook) return '/reference/playbooks#' + playbook[1]
  }
  return null
}

function flowLabel(text) {
  const flat = text.replace(/\s*\n\s*/g, ' ')
  const spans = []
  let rest = flat
  for (;;) {
    const b = /^\*\*(.+?)\*\*/.exec(rest)
    if (!b) break
    spans.push(b[1])
    rest = rest.slice(b[0].length)
    const skip = /^\s*(\([^)]*\))?\s*(→|->)\s*/.exec(rest)
    if (!skip) break
    rest = rest.slice(skip[0].length)
  }
  const label = spans.length ? spans.join(' → ') : firstSentence(flat)
  return plain(label.replace(/\s*\(Matt's[^)]*\)/g, '').replace(/`/g, '')).replace(/[:.]$/, '')
}

function parseFlows(root) {
  const text = readFileSync(join(root, FLOWS_FILE), 'utf8')
  const sections = []
  let cur = null
  let item = null
  let blank = false
  for (const line of text.split(/\r?\n/)) {
    const h = /^## (.+?)\s*$/.exec(line)
    if (h) { cur = { title: h[1], items: [], ordered: false, para: [] }; sections.push(cur); item = null; blank = false; continue }
    if (!cur) continue
    const li = /^(?:- |(\d+)\. )(.*)$/.exec(line)
    if (li) { item = { text: li[2] }; cur.items.push(item); if (li[1]) cur.ordered = true; blank = false; continue }
    if (line.trim() === '') { blank = true; continue }
    if (item && (/^\s/.test(line) || !blank)) { item.text += '\n' + line; continue }
    item = null
    blank = false
    if (!cur.items.length && !/^[|>]/.test(line)) cur.para.push(line)
  }
  return FLOW_SECTIONS.map((title) => {
    const s = sections.find((x) => x.title === title)
    if (!s) throw new Error(FLOWS_FILE + ': no section "' + title + '"')
    const raw = s.items.length ? s.items.map((i) => i.text) : s.para.length ? [s.para.join(' ')] : []
    if (!raw.length) throw new Error(FLOWS_FILE + ': section "' + title + '" has no entries')
    return { title, ordered: s.ordered, entries: raw.map((t) => { const home = flowHome(t); return { label: zenNames(root, flowLabel(t), home), home } }) }
  })
}

// flows.md keeps upstream command names (/retro, /handoff). A reader types what the map shows, so a /name that is
// not a zen skill becomes the zen skill or playbook the entry links to.
function zenNames(root, label, home) {
  const target = home && /^\/reference\/skills\/([\w-]+)$/.exec(home)?.[1]
  const playbook = home && /^\/reference\/playbooks#([\w-]+)$/.exec(home)?.[1]
  const zenName = target ? '/' + target : playbook ? playbook[0].toUpperCase() + playbook.slice(1).replace(/-/g, ' ') + ' playbook (via /zen)' : null
  return label.replace(/\/([a-z][\w-]*)/g, (m, name) => (existsSync(join(root, SKILLS, name, 'SKILL.md')) || !zenName ? m : zenName))
}

const quoted = (text) => '"' + text.replace(/"/g, "'").replace(/[<>#]/g, '') + '"'

function renderTree(flows) {
  const lines = ['flowchart TD', '  root(["Your situation"])']
  flows.forEach((s, i) => {
    lines.push('  s' + i + '[' + quoted(s.title) + ']', '  root --> s' + i)
    s.entries.forEach((e, j) => {
      lines.push('  s' + i + 'e' + j + '[' + quoted(e.label) + ']')
      lines.push('  ' + (s.ordered && j > 0 ? 's' + i + 'e' + (j - 1) : 's' + i) + ' --> s' + i + 'e' + j)
    })
  })
  return lines.join('\n')
}

function renderMapBlock(skills, phases, flows) {
  const bySkill = new Map(skills.map((s) => [s.name, s]))
  const rows = Object.entries(phases)
    .sort(([a, x], [b, y]) => PHASES.indexOf(x.phase) - PHASES.indexOf(y.phase) || a.localeCompare(b))
    .map(([name, e]) => '| ' + e.phase + ' | [`' + name + '`](' + relLink(MAP_PAGE, '/reference/skills/' + bySkill.get(name).dir) + ') | ' + cell(e.job) + ' |')
  return [
    '### Skills by phase',
    '',
    'Every skill that is not a principle, in the phase where you reach for it. The assignments live in `' + PHASES_FILE + '`, and `docs.mjs check` fails when a skill has none.',
    '',
    '| Phase | Skill | Job |',
    '|---|---|---|',
    ...rows,
    '',
    '### Routes from zen-help',
    '',
    'Drawn from the headings and list items of [`' + FLOWS_FILE + '`](' + SOURCE_URL + FLOWS_FILE + '). That file is prose, not data, so the chart shows its sections and the lead words of each entry, and the table links each entry to its page. Where the chart and the file differ, the file is right.',
    '',
    '```mermaid',
    renderTree(flows),
    '```',
    '',
    '| Section | Entry | Page |',
    '|---|---|---|',
    ...flows.flatMap((s) => s.entries.map((e) => '| ' + cell(s.title) + ' | ' + cell(e.label) + ' | ' + (e.home ? '[' + e.home.replace(/^\/reference\//, '') + '](' + relLink(MAP_PAGE, e.home) + ')' : 'none') + ' |')),
    '',
  ].join('\n')
}

function expectedHorizontal(root) {
  const skills = readSkills(root)
  const files = new Map()
  files.set(PLAYBOOKS_PAGE, renderPlaybooks(readPlaybooks(root)))
  files.set(PRINCIPLES_PAGE, renderPrinciples(skills.filter((s) => s.name.startsWith('principle-'))))
  return files
}

function expectedMapBlock(root) {
  const skills = readSkills(root)
  const { data, problems } = readPhases(root, skills)
  if (problems.length) return { problems }
  return { block: renderMapBlock(skills, data, parseFlows(root)) }
}

function mapSpan(text) {
  const a = text.indexOf(MAP_OPEN)
  const b = text.indexOf(MAP_CLOSE)
  return a < 0 || b < a ? null : { start: a + MAP_OPEN.length, end: b }
}

function genHorizontal(root) {
  for (const [p, content] of expectedHorizontal(root)) writeFileSync(join(root, p), content)
  const { block, problems } = expectedMapBlock(root)
  if (problems) throw new Error(problems.join('\n'))
  const file = join(root, MAP_PAGE)
  const text = readFileSync(file, 'utf8')
  const span = mapSpan(text)
  if (!span) throw new Error(MAP_PAGE + ': add ' + MAP_OPEN + ' and ' + MAP_CLOSE + ' where the map goes')
  writeFileSync(file, text.slice(0, span.start) + '\n' + block + text.slice(span.end))
}

function checkHorizontal(root, failures) {
  const rules = { 'docs/reference/playbooks.md': 'playbooks', 'docs/reference/principles.md': 'principles' }
  for (const [p, content] of expectedHorizontal(root)) {
    const f = join(root, p)
    if (!existsSync(f)) failures.push({ rule: rules[p], where: p, msg: 'missing; run gen' })
    else if (readFileSync(f, 'utf8') !== content) failures.push({ rule: rules[p], where: p, msg: 'differs from gen output (an entry is missing or changed); run gen' })
  }
  let expected
  try { expected = expectedMapBlock(root) } catch (e) { expected = { flowsError: e.message } }
  if (expected.flowsError) { failures.push({ rule: 'skillmap', where: FLOWS_FILE, msg: expected.flowsError }); return }
  if (expected.problems) {
    for (const m of expected.problems) failures.push({ rule: 'phases', where: PHASES_FILE, msg: m })
    return
  }
  const f = join(root, MAP_PAGE)
  const text = existsSync(f) ? readFileSync(f, 'utf8') : ''
  const span = mapSpan(text)
  if (!span) failures.push({ rule: 'skillmap', where: MAP_PAGE, msg: 'no ' + MAP_OPEN + ' ... ' + MAP_CLOSE + ' markers' })
  else if (text.slice(span.start, span.end) !== '\n' + expected.block) failures.push({ rule: 'skillmap', where: MAP_PAGE, msg: 'map block differs from gen output; run gen' })
}

// Selftest breaks for the pages above. Each must fail check with exactly its own rule.
function horizontalBreaks() {
  const edit = (root, p, fn) => writeFileSync(join(root, p), fn(readFileSync(join(root, p), 'utf8')))
  const phases = (root, fn) => {
    const data = JSON.parse(readFileSync(join(root, PHASES_FILE), 'utf8'))
    fn(data)
    writeFileSync(join(root, PHASES_FILE), JSON.stringify(data, null, 2) + '\n')
  }
  return [
    { name: 'a playbook without an entry', rule: 'playbooks', apply: (root) => writeFileSync(join(root, PLAYBOOK_DIR, 'zz-new-playbook.md'), '### New playbook\n\n**You own nothing yet.**\n') },
    { name: 'a principle without an entry', rule: 'principles', apply: (root) => edit(root, 'docs/reference/principles.md', (t) => t.replace(/^\| \[`principle-.*\n/m, '')) },
    { name: 'a skill without a page (the index and map still link to it)', rule: 'gen+link+repo-link', apply: (root) => {
      const dir = join(root, SKILLS, 'zz-new-skill')
      mkdirSync(dir, { recursive: true })
      writeFileSync(join(dir, 'SKILL.md'), '---\nname: zz-new-skill\ndescription: A skill added by the selftest.\n---\n')
      phases(root, (d) => { d['zz-new-skill'] = { phase: 'build', job: 'selftest' } })
      gen(root)
      rmSync(join(root, GEN_DIR, 'zz-new-skill.md'))
    } },
    { name: 'a skill without a phase', rule: 'phases', apply: (root) => phases(root, (d) => { delete d[Object.keys(d)[0]] }) },
    { name: 'a route in flows.md the map lacks', rule: 'skillmap', apply: (root) => edit(root, FLOWS_FILE, (t) => t.replace('## Codebase health\n', '## Codebase health\n\n- **New route** is a route nobody generated a page for.\n')) },
  ]
}

// ---------- links ----------

const slugify = (str) =>
  str
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()

function stripFences(body) {
  const out = []
  let fence = null
  for (const line of body.split('\n')) {
    const m = /^\s*(```+|~~~+)/.exec(line)
    if (fence) {
      if (m && m[1][0] === fence[0] && m[1].length >= fence.length) fence = null
      out.push('')
    } else if (m) {
      fence = m[1]
      out.push('')
    } else out.push(line)
  }
  return out.join('\n')
}

function anchorsOf(text) {
  const { body } = splitFrontmatter(text)
  const ids = new Set()
  for (const line of stripFences(body).split('\n')) {
    const h = /^#{1,6}\s+(.*?)\s*#*\s*$/.exec(line)
    if (h) {
      let title = h[1]
      const explicit = /\s*\{#([^}]+)\}\s*$/.exec(title)
      if (explicit) { ids.add(explicit[1]); title = title.slice(0, explicit.index) }
      title = title.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/`/g, '').replace(/<[^>]+>/g, '').replace(/[*_]{1,3}/g, (m) => m)
      ids.add(slugify(title))
    }
    for (const a of line.matchAll(/<a\s[^>]*(?:id|name)="([^"]+)"/g)) ids.add(a[1])
  }
  return ids
}

// skipAngle: leave out a target written <like-this>. A template's placeholder looks like that; a real target never needs
// the brackets, because the pattern below does not accept whitespace in a target anyway.
function linksOf(text, skipAngle = false) {
  const { body } = splitFrontmatter(text)
  const clean = stripFences(body).replace(/`+[^`\n]*`+/g, '')
  const out = []
  for (const m of clean.matchAll(/!?\[[^\]]*\]\(\s*(<?)([^)\s>]+)(>?)(?:\s+"[^"]*")?\s*\)/g)) {
    if (!(skipAngle && m[1] && m[3])) out.push(m[2])
  }
  return out
}

function checkLinks(root, failures) {
  const cache = new Map()
  const anchors = (file) => {
    if (!cache.has(file)) cache.set(file, anchorsOf(readFileSync(file, 'utf8')))
    return cache.get(file)
  }
  for (const file of docsPages(root)) {
    const here = rel(root, file)
    for (const target of linksOf(readFileSync(file, 'utf8'))) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) continue
      const [pathPart, anchor] = target.split('#')
      const clean = pathPart.split('?')[0]
      let dest
      if (clean === '') dest = file
      else {
        const base = clean.startsWith('/') ? join(root, 'docs', clean) : resolve(dirname(file), clean)
        dest = [base, base + '.md', join(base, 'index.md')].find((c) => existsSync(c) && statSync(c).isFile())
        if (!dest) { failures.push({ rule: 'link', where: here, msg: 'no file for ' + target }); continue }
      }
      if (anchor && dest.endsWith('.md') && !anchors(dest).has(decodeURIComponent(anchor))) {
        failures.push({ rule: 'anchor', where: here, msg: 'no heading for ' + target })
      }
    }
  }
}

// ---------- repo-link rule ----------
// Every link in every Markdown file must work on GitHub's file view, which resolves a link relative to the file,
// adds no .md and reads a leading / from the repo root. Under docs/ the site wants /learn/x; there it is a failure,
// because the relative .md form works in both places. Files: git's tracked and not-ignored files; a root with no .git
// (the selftest's copies hold the same files) is walked instead.

function repoFiles(root) {
  if (existsSync(join(root, '.git'))) {
    const r = spawnSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28 })
    if (r.status === 0) return r.stdout.split('\0').filter((p) => p && existsSync(join(root, p)))
  }
  const skip = /(^|\/)(node_modules|\.git)$/
  const out = []
  const visit = (dir) => {
    for (const name of readdirSync(join(root, dir)).sort()) {
      const p = dir ? dir + '/' + name : name
      if (skip.test(p)) continue
      if (lstatSync(join(root, p)).isDirectory()) visit(p) // a symlink counts as a file, as in git
      else out.push(p)
    }
  }
  visit('')
  return out
}

function checkRepoLinks(root, failures) {
  const files = new Set(repoFiles(root))
  const dirs = new Set([''])
  for (const p of files) for (let d = posix.dirname(p); d !== '.' && !dirs.has(d); d = posix.dirname(d)) dirs.add(d)
  const exists = (p) => files.has(p) || dirs.has(p)
  for (const here of [...files].filter((p) => p.endsWith('.md')).sort()) {
    const inDocs = here.startsWith('docs/')
    for (const target of linksOf(readFileSync(join(root, here), 'utf8'), true)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//') || target.startsWith('#')) continue
      let path
      try { path = decodeURI(target.split('#')[0].split('?')[0]) } catch { path = target.split('#')[0].split('?')[0] }
      if (path === '') continue
      const fail = (msg) => failures.push({ rule: 'repo-link', where: here, msg })
      if (inDocs && path.startsWith('/')) {
        const base = posix.join('docs', path)
        const real = path === '/' ? 'docs/index.md' : [base + '.md', posix.join(base, 'index.md'), base].find((c) => files.has(c))
        fail('site-absolute link ' + target + (real ? '; write ' + relLink(here, target.replace(/\.md(?=#|$)/, '')) : ' (and no page is there)') + ' instead')
        continue
      }
      const dest = path.startsWith('/') ? posix.normalize(path.slice(1)) : posix.normalize(posix.join(posix.dirname(here), path))
      const clean = dest.replace(/\/+$/, '')
      if (clean.startsWith('..') || !exists(clean === '.' ? '' : clean)) fail('no tracked file or folder for ' + target)
    }
  }
}

// ---------- order rule (Learn pages) ----------
// The glossary's row order is the learning graph; its last column is each term's home page.
// Each Learn page declares introduces: (exactly the terms homed on it), uses: (terms homed earlier) and
// previews: (later terms it names ahead of time, each with a link to its home). A text scan catches the
// distinctive terms a page mentions before the page that teaches them.

const GLOSSARY = 'docs/reference/glossary.md'
const DISTINCTIVE = ['AFK', 'HITL', 'frontier', 'generation', 'worker', 'worktree', 'receipt', 'playbook', 'principle']

const listKey = (value) =>
  (value || '').replace(/^\[|\]$/g, '').split(',').map((t) => t.trim().replace(/^["']|["']$/g, '')).filter(Boolean)

function readGlossary(root) {
  const terms = []
  for (const line of readFileSync(join(root, GLOSSARY), 'utf8').split('\n')) {
    const cells = line.split('|').map((c) => c.trim())
    if (cells.length < 5 || cells[1] === 'Term' || /^-+$/.test(cells[1])) continue
    const link = /\]\(([^)#]+)/.exec(cells.at(-2))
    if (!link) continue
    terms.push({ term: cells[1], home: rel(root, resolve(dirname(join(root, GLOSSARY)), link[1])) })
  }
  return terms
}

const escapeRe = (s) => s.replace(/[.*+?^$(){}|[\]\\/]/g, '\\$&')

function checkGlossaryHomes(root, failures) {
  if (!existsSync(join(root, GLOSSARY))) return
  const seen = new Map()
  for (const g of readGlossary(root)) {
    const key = g.term.toLowerCase()
    if (seen.has(key)) failures.push({ rule: 'glossary', where: GLOSSARY, msg: '"' + g.term + '" has two rows (' + seen.get(key) + ' and ' + g.home + '): a term has one home' })
    else seen.set(key, g.home)
  }
}

function checkOrder(root, failures) {
  if (!existsSync(join(root, GLOSSARY))) return // the map rule reports the missing page
  const fail = (where, msg) => failures.push({ rule: 'order', where, msg })
  const pages = loadMap(root).filter((e) => e.section === 'Learn').map((e) => pageFile(e.path))
  const rank = new Map(pages.map((p, i) => [p, i]))
  const glossary = readGlossary(root)
  const homeOf = new Map(glossary.map((g) => [g.term, g.home]))

  let last = 0
  for (const g of glossary) {
    if (!rank.has(g.home)) { fail(GLOSSARY, g.term + ': home ' + g.home + ' is not a Learn page'); continue }
    if (rank.get(g.home) < last) fail(GLOSSARY, g.term + ': row order is not teaching order')
    last = Math.max(last, rank.get(g.home))
  }
  const scanned = glossary.filter((g) => g.term.includes(' ') || DISTINCTIVE.includes(g.term))

  for (const page of pages) {
    const file = join(root, page)
    if (!existsSync(file)) continue
    const source = readFileSync(file, 'utf8')
    const { raw, body } = splitFrontmatter(source)
    const keys = frontmatterKeys(raw)
    const here = rank.get(page)
    const introduces = listKey(keys.introduces)
    const uses = listKey(keys.uses)
    const previews = listKey(keys.previews)
    for (const t of [...introduces, ...uses, ...previews]) if (!homeOf.has(t)) fail(page, 'unknown term "' + t + '" (not in the glossary)')

    const want = [...new Set(glossary.filter((g) => g.home === page).map((g) => g.term))].sort()
    const got = [...introduces].sort()
    if (want.join('|') !== got.join('|')) fail(page, 'introduces [' + got.join(', ') + '] but the glossary homes [' + want.join(', ') + '] here')

    const text = body.replace(/\]\([^)]*\)/g, ']')
    const mentions = (t) => new RegExp('(^|[^\\w/-])' + escapeRe(t) + 's?(?![\\w-])', 'i').test(text)
    for (const t of introduces) if (homeOf.get(t) === page && !mentions(t)) fail(page, 'introduces "' + t + '" but never names it')

    for (const t of uses) {
      if (homeOf.has(t) && !(rank.get(homeOf.get(t)) < here)) fail(page, 'uses "' + t + '", which is taught on ' + homeOf.get(t) + ', not earlier')
    }
    const linked = linksOf(source).map((l) => l.split('#')[0].replace(/\.md$/, '').split('/').pop())
    for (const t of previews) {
      if (!homeOf.has(t)) continue
      const home = homeOf.get(t)
      if (!(rank.get(home) > here)) fail(page, 'previews "' + t + '", which is not taught on a later page')
      if (!linked.includes(home.split('/').pop().replace(/\.md$/, ''))) fail(page, 'previews "' + t + '" without a link to its home ' + home)
    }
    for (const g of scanned) {
      if (rank.get(g.home) > here && !previews.includes(g.term) && mentions(g.term)) {
        fail(page, 'mentions "' + g.term + '", taught later on ' + g.home + ' (reword, or list it in previews: with a link to its home)')
      }
    }
  }
}

// ---------- check ----------

function checkDocs(root) {
  const failures = []
  const stubs = []

  for (const e of loadMap(root)) {
    if (!existsSync(join(root, pageFile(e.path)))) {
      failures.push({ rule: 'map', where: 'docs/map.json', msg: e.title + ' (' + e.path + ') has no page ' + pageFile(e.path) })
    }
  }

  checkLinks(root, failures)
  checkRepoLinks(root, failures)
  checkGlossaryHomes(root, failures)
  checkOrder(root, failures)

  const expected = expectedGenerated(root)
  for (const [p, content] of expected) {
    const f = join(root, p)
    if (!existsSync(f)) failures.push({ rule: 'gen', where: p, msg: 'missing; run gen' })
    else if (readFileSync(f, 'utf8') !== content) failures.push({ rule: 'gen', where: p, msg: 'differs from gen output; run gen' })
  }
  checkHorizontal(root, failures)
  const genDir = join(root, GEN_DIR)
  if (existsSync(genDir)) {
    for (const f of readdirSync(genDir)) {
      if (f.endsWith('.md') && !expected.has(GEN_DIR + '/' + f)) {
        failures.push({ rule: 'gen', where: GEN_DIR + '/' + f, msg: 'no skill for this page; run gen' })
      }
    }
  }

  for (const file of docsPages(root)) {
    const { raw } = splitFrontmatter(readFileSync(file, 'utf8'))
    if (frontmatterKeys(raw).status === 'stub') stubs.push(rel(root, file))
  }
  return { failures, stubs }
}

function report({ failures, stubs }) {
  for (const f of failures) console.log('FAIL [' + f.rule + '] ' + f.where + ': ' + f.msg)
  for (const s of stubs) console.log('FAIL [stub] ' + s + ': page is still a stub')
  const n = failures.length + stubs.length
  console.log(n === 0 ? 'docs check: ok' : 'docs check: ' + failures.length + ' failure(s), ' + stubs.length + ' stub page(s)')
  return n === 0
}

// ---------- built ----------

function builtMissing(root, dist) {
  return loadMap(root).filter((e) => !existsSync(join(dist, htmlFile(e.path)))).map((e) => ({ rule: 'built', where: htmlFile(e.path), msg: e.title + ' has no HTML' }))
}

function siteBase(root) {
  const config = join(root, 'docs/.vitepress/config.mts')
  const m = existsSync(config) ? /base:\s*['"]([^'"]+)['"]/.exec(readFileSync(config, 'utf8')) : null
  return m ? m[1].replace(/\/?$/, '/') : '/'
}

function walkAll(dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walkAll(p, out)
    else out.push(p)
  }
  return out
}

const htmlIds = (html) => new Set([...html.matchAll(/\sid=(?:"([^"]*)"|'([^']*)')/g)].map((m) => m[1] ?? m[2]))
const htmlHrefs = (html) => [...html.matchAll(/<a\s[^>]*?\bhref=(?:"([^"]*)"|'([^']*)')/g)].map((m) => m[1] ?? m[2])
const unescapeHtml = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")

// Every internal href in the rendered pages must name a file in dist, and its #anchor an id on that page.
// This covers links written in any markdown form and heading ids from explicit {#id} anchors, because it reads the HTML.
function builtLinks(dist, base = '/') {
  const failures = []
  const pages = walkAll(dist).filter((f) => f.endsWith('.html'))
  const ids = new Map()
  const idsOf = (file) => {
    if (!ids.has(file)) ids.set(file, htmlIds(readFileSync(file, 'utf8')))
    return ids.get(file)
  }
  for (const page of pages) {
    const here = relative(dist, page).split(sep).join('/')
    for (const raw of htmlHrefs(readFileSync(page, 'utf8'))) {
      const href = unescapeHtml(raw).trim()
      if (!href || href === '#') continue
      if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) continue
      const [beforeHash, ...hashParts] = href.split('#')
      const anchor = hashParts.join('#')
      const pathPart = beforeHash.split('?')[0]
      let dest
      if (pathPart === '') dest = page
      else {
        let target
        if (pathPart.startsWith('/')) {
          if (!pathPart.startsWith(base)) { failures.push({ rule: 'built-link', where: here, msg: href + ' is outside the site base ' + base }); continue }
          target = join(dist, pathPart.slice(base.length))
        } else target = resolve(dirname(page), pathPart)
        const decoded = decodeURI(target)
        dest = [decoded, decoded + '.html', join(decoded, 'index.html')].find((c) => existsSync(c) && statSync(c).isFile())
        if (!dest) { failures.push({ rule: 'built-link', where: here, msg: 'no file in dist for ' + href }); continue }
      }
      if (anchor && dest.endsWith('.html') && !idsOf(dest).has(decodeURIComponent(anchor))) {
        failures.push({ rule: 'built-anchor', where: here, msg: 'no element with id for ' + href })
      }
    }
  }
  return failures
}

function built(root, dist) {
  return [...builtMissing(root, dist), ...builtLinks(dist, siteBase(root))]
}

// ---------- selftest ----------

// The whole repo as git sees it (tracked and not ignored), so the repo-link rule resolves what a real run resolves.
function copyRepo(dest) {
  for (const p of repoFiles(REPO)) {
    mkdirSync(dirname(join(dest, p)), { recursive: true })
    if (lstatSync(join(REPO, p)).isSymbolicLink()) symlinkSync(readlinkSync(join(REPO, p)), join(dest, p))
    else cpSync(join(REPO, p), join(dest, p))
  }
}

function selftest() {
  const tmp = mkdtempSync(join(tmpdir(), 'zen-docs-selftest-'))
  const problems = []
  const expect = (cond, msg) => { console.log((cond ? 'ok   ' : 'FAIL ') + msg); if (!cond) problems.push(msg) }
  try {
    const fresh = (name) => {
      const root = join(tmp, name)
      copyRepo(root)
      for (const f of docsPages(root)) {
        const text = readFileSync(f, 'utf8')
        const fm = splitFrontmatter(text)
        if (fm.raw) writeFileSync(f, text.replace(/^status: stub\r?\n/m, ''))
      }
      return root
    }
    const rulesOf = (root) => {
      const r = checkDocs(root)
      return { rules: [...new Set(r.failures.map((f) => f.rule))], stubs: r.stubs.length }
    }

    const clean = fresh('clean')
    const base = rulesOf(clean)
    expect(base.rules.length === 0 && base.stubs === 0, 'clean copy (stub markers removed) passes check')

    const breaks = {
      link: (root) => writeFileSync(join(root, 'docs/index.md'), readFileSync(join(root, 'docs/index.md'), 'utf8') + '\n[broken](./no-such-page.md)\n'),
      anchor: (root) => writeFileSync(join(root, 'docs/index.md'), readFileSync(join(root, 'docs/index.md'), 'utf8') + '\n[broken](./index.md#no-such-heading)\n'),
      glossary: (root) => {
        const f = join(root, GLOSSARY)
        const text = readFileSync(f, 'utf8')
        const row = text.split('\n').find((l) => l.startsWith('| skill |'))
        writeFileSync(f, text.replace(row, row + '\n' + row))
      },
      map: (root) => rmSync(join(root, pageFile(loadMap(root).at(-1).path))),
      order: (root) => {
        const f = join(root, 'docs/learn/1-tasks-and-checks.md')
        writeFileSync(f, readFileSync(f, 'utf8') + '\nA delegate builds this in a worktree.\n')
      },
      gen: (root) => {
        const f = join(root, GEN_DIR, readdirSync(join(root, GEN_DIR)).find((n) => n !== 'index.md'))
        writeFileSync(f, readFileSync(f, 'utf8') + '\nedited by hand\n')
      },
    }
    const alsoFails = { link: 'repo-link' } // a missing file in docs/ is a missing file for GitHub too
    for (const [rule, apply] of Object.entries(breaks)) {
      const root = fresh('break-' + rule)
      apply(root)
      const got = rulesOf(root)
      const want = [rule, alsoFails[rule]].filter(Boolean).sort()
      expect(got.rules.slice().sort().join('+') === want.join('+'), 'breaking ' + rule + ' fails check with exactly [' + want.join(', ') + '] (got [' + got.rules.join(', ') + '])')
    }

    const append = (root, p, text) => writeFileSync(join(root, p), readFileSync(join(root, p), 'utf8') + text)
    const repoBreaks = {
      'a site-absolute link under docs/': ['docs/index.md', '\n[x](/learn/1-tasks-and-checks)\n'],
      'a site-absolute link with an anchor under docs/': ['docs/index.md', '\n[x](/reference/playbooks#generation)\n'],
      'an extensionless link under docs/': ['docs/index.md', '\n[x](./learn/1-tasks-and-checks)\n'],
      'a link to a missing file in README.md': ['README.md', '\n[x](./no-such-file.md)\n'],
      'a link above the repo root': ['README.md', '\n[x](../../outside.md)\n'],
    }
    for (const [what, [page, text]] of Object.entries(repoBreaks)) {
      const root = fresh('repo-link-' + what.replace(/\W+/g, '-'))
      append(root, page, text)
      const got = rulesOf(root)
      expect(got.rules.length === 1 && got.rules[0] === 'repo-link', what + ' fails check with exactly [repo-link] (got [' + got.rules.join(', ') + '])')
    }
    const fine = fresh('repo-link-fine')
    append(fine, 'docs/index.md', '\n[a](./learn/1-tasks-and-checks.md#tasks) [b](../README.md) [c](./learn/) [d](https://example.com/x) [e](#top) [f](<placeholder>) `[g](/not/a/link)`\n```\n[h](/in/a/fence)\n```\n')
    const fineGot = checkDocs(fine).failures.filter((f) => f.rule === 'repo-link')
    expect(fineGot.length === 0, 'repo-link accepts relative .md links, folders, URLs, #anchors, <placeholders> and links inside code (got ' + fineGot.map((f) => f.msg).join('; ') + ')')
    const abs = fresh('repo-link-msg')
    append(abs, 'docs/guides/faq.md', '\n[x](/learn/1-tasks-and-checks)\n')
    const absMsg = checkDocs(abs).failures.find((f) => f.rule === 'repo-link')?.msg || ''
    expect(absMsg.includes('../learn/1-tasks-and-checks.md'), 'repo-link names the relative form (' + absMsg + ')')

    const page2 = 'docs/learn/2-promises-and-the-proposal.md'
    const orderBreaks = {
      'introduces a term homed elsewhere': (t) => t.replace(/^introduces: \[/m, 'introduces: [lead, '),
      'uses a term taught later': (t) => t.replace(/^uses: \[/m, 'uses: [frontier, '),
      'previews a term without a link to its home': (t) => t.replace(/^previews: \[[^\]]*\]/m, 'previews: [cold trial]'),
    }
    for (const [what, edit] of Object.entries(orderBreaks)) {
      const root = fresh('order-' + what.replace(/\W+/g, '-'))
      const f = join(root, page2)
      const before = readFileSync(f, 'utf8')
      writeFileSync(f, edit(before))
      const got = rulesOf(root)
      expect(edit(before) !== before && got.rules.length === 1 && got.rules[0] === 'order', 'a Learn page that ' + what + ' fails check with exactly [order] (got [' + got.rules.join(', ') + '])')
    }

    for (const b of horizontalBreaks()) {
      const root = fresh('break-' + b.rule.replace(/\+/g, '-'))
      b.apply(root)
      const got = rulesOf(root)
      const want = b.rule.split('+').sort()
      expect(got.rules.slice().sort().join('+') === want.join('+'), b.name + ' fails check with exactly [' + want.join(', ') + '] (got [' + got.rules.join(', ') + '])')
    }

    const stubRoot = fresh('stub')
    const page = join(stubRoot, 'docs/guides/faq.md')
    writeFileSync(page, readFileSync(page, 'utf8').replace(/^---\r?\n/, '---\nstatus: stub\n'))
    const stub = rulesOf(stubRoot)
    expect(stub.rules.length === 0 && stub.stubs === 1, 'one stub page fails check as a stub only')

    const dist = join(tmp, 'dist')
    for (const e of loadMap(clean)) {
      mkdirSync(dirname(join(dist, htmlFile(e.path))), { recursive: true })
      writeFileSync(join(dist, htmlFile(e.path)), '<html></html>')
    }
    expect(builtMissing(clean, dist).length === 0, 'built passes with every map entry in dist')
    rmSync(join(dist, htmlFile(loadMap(clean)[0].path)))
    expect(builtMissing(clean, dist).length === 1, 'built fails when an entry is missing from dist')

    const site = (name, pages) => {
      const d = join(tmp, name)
      for (const [file, html] of Object.entries(pages)) {
        mkdirSync(dirname(join(d, file)), { recursive: true })
        writeFileSync(join(d, file), html)
      }
      return d
    }
    const goodPages = {
      'index.html': '<a href="/zen/a.html#sec">a</a> <a href="/zen/a#sec">b</a> <a href="/zen/">home</a> <a href="#here" id="here">c</a> <a href="https://example.com/x">d</a>',
      'a.html': '<h2 id="sec">Sec</h2> <a href="./index.html">up</a>',
    }
    const linkProblems = (pages) => builtLinks(site('dist-' + Math.random().toString(36).slice(2), pages), '/zen/').map((f) => f.rule)
    expect(linkProblems(goodPages).length === 0, 'built links: a dist whose hrefs and anchors resolve passes')
    const hrefBreaks = {
      'a file that is not in dist': [{ 'index.html': goodPages['index.html'] + '<a href="/zen/gone.html">x</a>' }, 'built-link'],
      'an anchor with no id on its page': [{ 'index.html': goodPages['index.html'] + '<a href="/zen/a.html#nope">x</a>' }, 'built-anchor'],
      'an anchor with no id on the same page': [{ 'index.html': goodPages['index.html'] + '<a href="#nope">x</a>' }, 'built-anchor'],
      'an href outside the site base': [{ 'index.html': goodPages['index.html'] + '<a href="/other/a.html">x</a>' }, 'built-link'],
    }
    for (const [what, [override, rule]] of Object.entries(hrefBreaks)) {
      const got = linkProblems({ ...goodPages, ...override })
      expect(got.length === 1 && got[0] === rule, 'built links: ' + what + ' fails with exactly [' + rule + '] (got [' + got.join(', ') + '])')
    }

    const sampleCopy = join(tmp, 'sample')
    cpSync(join(REPO, 'docs/sample'), sampleCopy, { recursive: true })
    expect(missingLevels(sampleCopy).length === 0, 'exercises: the sample has l0..l5')
    rmSync(join(sampleCopy, 'exercises', 'l5'), { recursive: true })
    expect(missingLevels(sampleCopy).join() === 'l5', 'exercises: a missing level fails (l5 removed)')
    rmSync(join(sampleCopy, 'exercises', 'l2', 'solution.patch'))
    expect(missingLevels(sampleCopy).join() === 'l2,l5', 'exercises: a level without solution.patch fails (l2)')

    const setupText = readFileSync(join(REPO, 'docs/quickstart/pi.md'), 'utf8')
    const setupScript = fencedScript(setupText, 'setup')
    const runSetupCase = (name, script) => runSetup(newBox(tmp, name), script)
    const asWritten = runSetupCase('setup-ok', setupScript)
    expect(asWritten === null, 'quickstart setup: runs as written without touching its start folder (' + (asWritten || 'ok') + ')')
    const cdLine = 'cd "$(mktemp -d)" && pwd &&\n'
    const noCd = runSetupCase('setup-nocd', setupScript.replace(cdLine, ''))
    expect(setupScript.includes(cdLine) && /changed the folder/.test(noCd || ''), 'quickstart setup: a setup that does not leave the start folder fails the canary (' + (noCd || 'passed') + ')')
    const brokenCd = runSetupCase('setup-brokencd', setupScript.replace(cdLine, 'cd /nonexistent-zen-folder && pwd &&\n'))
    expect(brokenCd !== null && !/changed the folder/.test(brokenCd), 'quickstart setup: when a step fails the later steps do not run (' + (brokenCd || 'passed') + ')')
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
  console.log(problems.length ? 'selftest: ' + problems.length + ' problem(s)' : 'selftest: ok')
  return problems.length === 0
}

// ---------- exercises ----------

// Each ladder level has docs/sample/exercises/<level>/{check.sh,solution.patch}. The check must
// fail on the sample as handed out and pass once the patch is applied.
const LEVELS = ['l0', 'l1', 'l2', 'l3', 'l4', 'l5']

function missingLevels(sample) {
  return LEVELS.filter((l) => !['check.sh', 'solution.patch'].every((f) => existsSync(join(sample, 'exercises', l, f))))
}

function exercises(sample = join(REPO, 'docs/sample')) {
  const levels = [...new Set([...LEVELS, ...readdirSync(join(sample, 'exercises')).filter((n) => statSync(join(sample, 'exercises', n)).isDirectory())])].sort()
  const tmp = mkdtempSync(join(tmpdir(), 'zen-exercises-'))
  const run = (cmd, args, cwd) => spawnSync(cmd, args, { cwd, encoding: 'utf8', timeout: 180000 })
  const lastLine = (r) => {
    const lines = ((r.stdout || '') + (r.stderr || '')).trim().split('\n')
    return lines.findLast((l) => /^(FAIL|ok)/.test(l)) || lines.pop() || '(no output)'
  }
  let bad = 0
  try {
    const fresh = (name) => {
      const dir = join(tmp, name)
      cpSync(sample, dir, { recursive: true, filter: (src) => relative(sample, src).split(sep)[0] !== 'exercises' })
      return dir
    }
    const base = run('node', ['--test'], fresh('base'))
    console.log((base.status === 0 ? 'ok   ' : 'FAIL ') + 'sample: node --test passes as handed out' + (base.status === 0 ? '' : ' (' + lastLine(base) + ')'))
    if (base.status !== 0) bad++
    const absent = missingLevels(sample)
    for (const level of levels) {
      if (absent.includes(level)) {
        bad++
        console.log('FAIL ' + level + ': exercises/' + level + ' must hold check.sh and solution.patch')
        continue
      }
      const dir = fresh(level)
      const check = join(sample, 'exercises', level, 'check.sh')
      const before = run('bash', [check], dir)
      const applied = run('git', ['apply', '--whitespace=nowarn', join(sample, 'exercises', level, 'solution.patch')], dir)
      const after = applied.status === 0 ? run('bash', [check], dir) : null
      const problems = []
      if (before.status === 0) problems.push('check passes on the handed-out sample')
      if (applied.status !== 0) problems.push('solution.patch does not apply: ' + lastLine(applied))
      else if (after.status !== 0) problems.push('check fails with the solution: ' + lastLine(after))
      if (problems.length) bad++
      console.log(
        (problems.length ? 'FAIL ' : 'ok   ') + level + ': ' +
          (problems.length ? problems.join('; ') : 'fails as handed out (' + lastLine(before) + '); passes with solution'),
      )
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
  console.log(bad ? 'exercises: ' + bad + ' problem(s)' : 'exercises: ok')
  return bad === 0
}

// ---------- quickstart ----------

// Each quick start page marks its commands with a fence info string: `bash install` (run first) and
// `bash verify` (run after). The check runs them as written in a fresh HOME. The GitHub source is
// rewritten to this checkout with git's url.insteadOf, so the page's text is what runs. No credentials are
// copied: the runtime's own listing needs none, and a copied OAuth refresh token could be rotated away from
// the real login. The real HOME is never read or written.

function fencedBlocks(text, kind) {
  const out = []
  const re = new RegExp('^```bash ' + kind + '[^\\n]*\\n([\\s\\S]*?)^```', 'gm')
  for (const m of text.matchAll(re)) {
    out.push(...m[1].split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')))
  }
  return out
}

function modelInvocableSkills(root) {
  const dir = join(root, SKILLS)
  return readdirSync(dir)
    .filter((d) => existsSync(join(dir, d, 'SKILL.md')))
    .filter((d) => !/^disable-model-invocation:\s*true\s*$/m.test(splitFrontmatter(readFileSync(join(dir, d, 'SKILL.md'), 'utf8')).raw))
    .sort()
}

// A fresh HOME with git pointed at this checkout instead of GitHub; its work/ folder is where commands start.
function newBox(tmp, name) {
  const home = join(tmp, name)
  if (home === process.env.HOME || !home.startsWith(tmpdir())) throw new Error('refusing to use ' + home + ' as HOME')
  mkdirSync(join(home, 'work'), { recursive: true })
  const src = JSON.stringify(REPO)
  writeFileSync(join(home, '.gitconfig'), [
    '[user]',
    '\tname = zen docs check',
    '\temail = docs-check@example.invalid',
    '[url ' + src + ']',
    '\tinsteadOf = https://github.com/sandyhq/zen-workflow.git',
    '\tinsteadOf = https://github.com/sandyhq/zen-workflow',
    '\tinsteadOf = git@github.com:sandyhq/zen-workflow.git',
    '\tinsteadOf = git@github.com:sandyhq/zen-workflow',
    '',
  ].join('\n'))
  writeFileSync(join(home, '.claude.json'), JSON.stringify({ hasCompletedOnboarding: true }))
  const env = {}
  for (const [k, v] of Object.entries(process.env)) if (!/^(CLAUDE|ANTHROPIC|ZEND_|PI_|GIT_)/.test(k)) env[k] = v
  Object.assign(env, { HOME: home, GIT_TERMINAL_PROMPT: '0' })
  return { home, env, cwd: join(home, 'work') }
}

const shIn = (box, cmd) => spawnSync('bash', ['-c', cmd], { cwd: box.cwd, env: box.env, encoding: 'utf8', timeout: 240000 })
const tailOf = (r) => ((r.stdout || '') + (r.stderr || '')).trim().split('\n').filter(Boolean).pop() || '(no output)'

// The text of a page's `bash <kind>` fences, as one script: its lines depend on each other (a cd carries on).
function fencedScript(text, kind) {
  const re = new RegExp('^```bash ' + kind + '[^\\n]*\\n([\\s\\S]*?)^```', 'gm')
  return [...text.matchAll(re)].map((m) => m[1]).join('')
}

function folderState(dir) {
  return readdirSync(dir, { recursive: true }).map(String).sort().map((n) => {
    const p = join(dir, n)
    return n + (statSync(p).isFile() ? '\0' + readFileSync(p, 'utf8') : '/')
  }).join('\n')
}

// Runs a page's setup script as a reader would paste it, from a folder that holds a canary file.
// Returns a failure message or null. The start folder must come out unchanged, and the script must finish
// in a new folder that holds tally.
function runSetup(box, script) {
  if (!script.trim()) return 'no `bash setup` block'
  writeFileSync(join(box.cwd, 'canary.txt'), 'do not touch\n')
  const before = folderState(box.cwd)
  const r = shIn(box, script)
  const changed = folderState(box.cwd) !== before
  const made = (r.stdout || '').split('\n').find((l) => l.startsWith('/'))
  if (made && made.startsWith(tmpdir() + sep)) {
    const ok = existsSync(join(made, 'tally.mjs'))
    rmSync(made, { recursive: true, force: true })
    if (!ok && r.status === 0) return 'setup finished without tally.mjs in ' + made
  }
  if (changed) return 'setup changed the folder it started in (the canary folder)'
  if (r.status !== 0) return 'setup exited ' + r.status + ': ' + tailOf(r)
  if (!made) return 'setup printed no new folder path'
  return null
}

function quickstart() {
  const tmp = mkdtempSync(join(tmpdir(), 'zen-quickstart-'))
  const sha = spawnSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).stdout.trim()
  const dirty = spawnSync('git', ['status', '--porcelain', '--', 'plugins', '.claude-plugin', 'package.json'], { cwd: REPO, encoding: 'utf8' }).stdout.trim()
  const skillDirs = readdirSync(join(REPO, SKILLS)).filter((d) => existsSync(join(REPO, SKILLS, d, 'SKILL.md')))
  const agents = readdirSync(join(REPO, 'plugins/zen/agents')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))
  const lines = []
  let bad = 0

  const fresh = (name) => newBox(tmp, name)
  const sh = shIn
  const tail = tailOf

  // Runs the page's blocks; returns a failure message or null.
  const runPage = (box, page) => {
    const text = readFileSync(join(REPO, page), 'utf8')
    const install = fencedBlocks(text, 'install')
    const verify = fencedBlocks(text, 'verify')
    if (!install.length) return page + ' has no `bash install` block'
    if (!verify.length) return page + ' has no `bash verify` block'
    for (const cmd of [...install, ...verify]) {
      const r = sh(box, cmd)
      if (r.status !== 0) return '`' + cmd + '` exited ' + r.status + ': ' + tail(r)
    }
    return runSetup(box, fencedScript(text, 'setup'))
  }

  const runtimes = [
    {
      name: 'claude-code',
      page: 'docs/quickstart/claude-code.md',
      check(box) {
        const d = sh(box, 'claude plugin details zen@zen')
        const out = d.stdout || ''
        const count = (label) => Number((new RegExp(label + ' \\((\\d+)\\)').exec(out) || [])[1])
        const [s, a, h] = [count('Skills'), count('Agents'), count('Hooks')]
        if (s !== skillDirs.length || a !== agents.length || h !== 0) return 'details: Skills ' + s + ', Agents ' + a + ', Hooks ' + h + '; expected ' + skillDirs.length + ', ' + agents.length + ', 0'
        // A session's own init report, without a model call (no login in the fresh HOME).
        const i = sh(box, 'timeout 90 claude -p hi --output-format stream-json --verbose --max-turns 1')
        const init = (i.stdout || '').split('\n').map((l) => { try { return JSON.parse(l) } catch { return null } }).find((j) => j?.subtype === 'init')
        if (!init) return 'claude printed no init message: ' + tail(i)
        const sk = (init.skills || []).filter((n) => n.startsWith('zen:'))
        const ag = (init.agents || []).filter((n) => n.startsWith('zen:'))
        const missing = skillDirs.filter((n) => !sk.includes('zen:' + n))
        if (missing.length || ag.length !== agents.length) return 'session lists ' + sk.length + ' zen: skills (missing ' + missing.slice(0, 3).join(', ') + ') and ' + ag.length + ' zen: agents'
        return { ok: 'plugin details Skills (' + s + '), Agents (' + a + '), Hooks (0); a session lists ' + sk.length + ' zen:* skills and ' + ag.length + ' zen:* agents' }
      },
    },
    {
      name: 'pi',
      page: 'docs/quickstart/pi.md',
      check(box) {
        const want = modelInvocableSkills(REPO)
        // Pi builds its system message before the model call; an invalid key makes the call fail and costs nothing.
        const r = sh(box, 'timeout 120 pi -p --mode json --no-session --model anthropic/claude-haiku-5-5 --api-key sk-ant-invalid "reply ok"')
        const sys = (r.stdout || '').split('\n').map((l) => { try { return JSON.parse(l) } catch { return null } }).find((j) => j?.message?.role === 'system')
        if (!sys) return 'pi printed no system message: ' + tail(r)
        const block = sys.message.sections?.skills || ''
        const listed = [...block.matchAll(/<name>([^<]+)<\/name>/g)].map((m) => m[1])
        const where = [...block.matchAll(/<location>([^<]+)<\/location>/g)].map((m) => m[1])
        const pkg = join(box.home, '.pi/agent/git/github.com/sandyhq/zen-workflow')
        const missing = want.filter((n) => !listed.includes(n))
        const extra = listed.filter((n) => !want.includes(n))
        if (missing.length || extra.length) return 'Pi lists ' + listed.length + ', expected ' + want.length + ' (missing ' + missing.slice(0, 3).join(', ') + '; extra ' + extra.slice(0, 3).join(', ') + ')'
        const outside = where.filter((p) => !p.startsWith(pkg + sep))
        if (outside.length) return 'skills load from outside the installed package: ' + outside[0]
        return { ok: 'Pi lists ' + listed.length + ' of ' + want.length + ' model-invocable skills, all from the installed package' }
      },
    },
  ]

  try {
    for (const rt of runtimes) {
      let msg
      try {
        const box = fresh(rt.name)
        const err = runPage(box, rt.page)
        const res = err ? null : rt.check(box)
        msg = err || (typeof res === 'string' ? res : null)
        if (!msg) { lines.push('ok   ' + rt.name + ': page blocks and setup ran in a fresh HOME (the start folder stayed unchanged); ' + res.ok); continue }
      } catch (e) { msg = String(e.message || e) }
      bad++
      lines.push('FAIL ' + rt.name + ': ' + msg)
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
  for (const l of lines) console.log(l)
  console.log('source: ' + REPO + ' @ ' + sha + (dirty ? ' (uncommitted changes under plugins/, .claude-plugin/ or package.json are NOT tested: the install clones the commit)' : ''))
  console.log(bad ? 'quickstart: ' + bad + ' failure(s)' : 'quickstart: ok')
  return bad === 0
}

// ---------- main ----------

const [cmd, arg] = process.argv.slice(2)
switch (cmd) {
  case 'check':
    process.exit(report(checkDocs(REPO)) ? 0 : 1)
  case 'gen': {
    const r = gen(REPO)
    console.log('gen: wrote ' + r.written + ' page(s), removed ' + r.removed)
    break
  }
  case 'selftest':
    process.exit(selftest() ? 0 : 1)
  case 'built': {
    if (!arg) { console.error('usage: docs.mjs built <dist>'); process.exit(2) }
    const missing = built(REPO, resolve(arg))
    for (const f of missing) console.log('FAIL [' + f.rule + '] ' + f.where + ': ' + f.msg)
    console.log(missing.length ? 'built: ' + missing.length + ' problem(s)' : 'built: ok')
    process.exit(missing.length ? 1 : 0)
  }
  case 'quickstart':
    process.exit(quickstart() ? 0 : 1)
  case 'exercises':
    process.exit(exercises() ? 0 : 1)
  default:
    console.error('usage: docs.mjs check | gen | selftest | built <dist> | quickstart | exercises')
    process.exit(2)
}
