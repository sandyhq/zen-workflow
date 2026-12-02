import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

type Entry = { section: string; title: string; path: string }

const map: Entry[] = JSON.parse(
  readFileSync(fileURLToPath(new URL('../map.json', import.meta.url)), 'utf8'),
)

const sections: { name: string; entries: Entry[] }[] = []
for (const entry of map) {
  let group = sections.find((s) => s.name === entry.section)
  if (!group) sections.push((group = { name: entry.section, entries: [] }))
  group.entries.push(entry)
}

const nav = sections
  .filter((s) => s.name !== 'Home')
  .map((s) => ({ text: s.name, link: s.entries[0].path }))

const sidebar = sections.map((s) => ({
  text: s.name,
  collapsed: s.name !== 'Learn' && s.name !== 'Quick starts',
  items: s.entries.map((e) => ({ text: e.title, link: e.path })),
}))

export default withMermaid(
  defineConfig({
    title: 'zen',
    description: 'Agent skills for Claude Code and Pi: done means a check passed.',
    base: '/zen-workflow/',
    lastUpdated: false,
    themeConfig: {
      nav,
      sidebar,
      search: { provider: 'local' },
      socialLinks: [{ icon: 'github', link: 'https://github.com/sandyhq/zen-workflow' }],
    },
  }),
)
