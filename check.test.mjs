import test from 'node:test'
import assert from 'node:assert/strict'
import { firstDifference } from './check.mjs'
const nested = '- Example\n\n\t```py\n\tx\n\t```\n'
const shifted = '- Example\n\n  ```py\n  \tx\n  ```\n'
test('catches changed indentation in a tab-indented list fence', () => {
  assert.deepEqual(firstDifference(nested, shifted), {block: 1, before: {line: 3, info: 'py', code: 'x\n'}, after: {line: 3, info: 'py', code: '\tx\n'}})
})
test('accepts a different fence marker and line wrapping outside code', () => {
  assert.equal(firstDifference(nested, 'Intro\n\n- Example\n\n  ~~~py\n  x\n  ~~~\n'), null)
})
test('catches code fences dropped or inserted', () => {
  assert.equal(firstDifference(nested, '').after, null)
  assert.equal(firstDifference('', nested).before, null)
})
test('flags a changed info string even when code matches', () => {
  assert.equal(firstDifference(nested, nested.replace('```py', '```js')).after.info, 'js')
})
test('handles quoted fences, longer delimiters and CRLF', () => {
  const sample = '> ````js\n> ```\n> ````\n'
  assert.equal(firstDifference(sample, sample.replaceAll('\n', '\r\n')), null)
})
test('checks indented code too', () => {
  assert.equal(firstDifference('    code\n', '    different\n').after.code, 'different\n')
})
