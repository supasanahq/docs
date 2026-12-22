import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = path => readFileSync(path, 'utf8')
const config = JSON.parse(read('docs.json'))
const pages = new Set()
function visit(entries) {
  assert.ok(Array.isArray(entries) && entries.length)
  for (const entry of entries) {
    if (typeof entry !== 'string') visit(entry.pages)
    else {
      assert.match(entry, /^[a-zA-Z0-9_/-]+$/)
      assert(!pages.has(entry), 'Duplicate page ' + entry)
      assert.match(read(entry + '.mdx'), /^---\r?\n(?:[^\n]*\n)*?title: [^\n]+\n(?:[^\n]*\n)*?---\r?\n/)
      pages.add(entry)
    }
  }
}
visit(config.navigation.pages)
for (const path of [config.favicon, config.logo.light, config.logo.dark]) {
  assert.match(path, /^\/[\w/-]+\.svg$/)
  assert.match(read('.' + path), /<svg\b/)
}
console.log('Verified pages', [...pages])
