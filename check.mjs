import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import MarkdownIt from 'markdown-it'

const parser = new MarkdownIt('commonmark')
export function blocks(markdown) {
  return parser.parse(markdown, {}).filter(t => ['fence', 'code_block'].includes(t.type))
    .map(t => ({ line: t.map[0] + 1, info: t.info.trim(), code: t.content }))
}

export function firstDifference(before, after) {
  const a = blocks(before)
  const b = blocks(after)
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (!a[i] || !b[i] || a[i].code !== b[i].code || a[i].info !== b[i].info) {
      return { block: i + 1, before: a[i] ?? null, after: b[i] ?? null }
    }
  }
  return null
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 4) throw new Error('Usage: node check.mjs BEFORE.md AFTER.md')
    const difference = firstDifference(...process.argv.slice(2).map(file => readFileSync(file, 'utf8')))
    if (difference) {
      console.error(JSON.stringify(difference, null, 2))
      process.exitCode = 1
    } else {
      console.log('Code blocks preserved.')
    }
  } catch (error) {
    console.error(error.message)
    process.exitCode = 2
  }
}
