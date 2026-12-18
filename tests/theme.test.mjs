import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../desktop/plugin.js', import.meta.url), 'utf8')
const tick = () => new Promise(resolve => setImmediate(resolve))

function load(connections, zoomFactor = 1) {
  const state = { themes: [], connections, zoomFactor, dispose: [] }
  function listen(key) {
    return fn => {
      state[key] = fn
      return () => { delete state[key] }
    }
  }
  const plugin = runInNewContext(source
    .replace(/^import .*$/m, '')
    .replace('export default {', 'plugin = {'), {
    host: { connections: () => state.connections() },
    THEMES_AREA: 'themes',
    // A marker lets the test check that selectors go through CSS.escape.
    CSS: { escape: name => name === 'x"]{}/*' ? 'escaped-label' : name },
    navigator: { platform: 'MacIntel' },
    window: { hermesDesktop: {
      connections: { onChanged: listen('refresh') },
      zoom: { factor: () => state.zoomFactor, onChanged: listen('resize') },
    } },
  })
  plugin.register({
    register({ data, area, id }) {
      assert.equal(area, 'themes')
      assert.equal(id, 'theme')
      assert.equal(data.name, 'portal-baseline')
      state.themes.push(data.customCSS)
    },
    onDispose(fn) { state.dispose.push(fn) },
  })
  return state
}

test('uses native Search and no document or MutationObserver', () => {
  assert.doesNotMatch(source, /\bdocument\.|MutationObserver|portal-baseline-search/)
  assert.match(source, /content: attr\(aria-label\)/)
})

test('uses CSS.escape and only renders known, unambiguous machine labels', async () => {
  const state = load(async () => [
    { label: 'Home', kind: 'local' }, { label: 'Home', kind: 'local' },
    { label: 'Work', kind: 'ssh' }, { label: 'Work', kind: 'cloud' },
    { label: 'Mystery', kind: 'other' }, { label: 'x"]{}/*', kind: 'remote' },
  ])
  await tick()
  const css = state.themes.at(-1)
  assert.equal(css.match(/aria-label="Home"/g)?.length, 1)
  assert.match(css, /aria-label="escaped-label"/)
  assert.doesNotMatch(css, /Work|Mystery|x"\]\{\}/)
  assert.match(css, /data:image\/svg\+xml/)
})

test('updates labels and zoom, drops stale results and cleans up on unload', async () => {
  let finish
  const state = load(() => new Promise(resolve => { finish = resolve }))
  state.connections = async () => [{ label: 'New', kind: 'remote' }]
  await state.refresh()
  finish([{ label: 'Old', kind: 'ssh' }])
  await tick()
  state.zoomFactor = 1.25
  state.resize()
  const css = state.themes.at(-1)
  assert.match(css, /aria-label="New"/)
  assert.doesNotMatch(css, /aria-label="Old"/)
  assert.match(css, /65\.6px/)
  state.connections = () => new Promise(resolve => { finish = resolve })
  state.refresh()
  state.dispose.forEach(fn => fn())
  finish([])
  await tick()
  assert.equal(state.themes.at(-1), css)
  assert.equal(state.refresh, undefined)
  assert.equal(state.resize, undefined)
})

test('keeps a usable base theme if the connection registry is unavailable', async () => {
  const state = load(async () => { throw new Error('offline') })
  await tick()
  assert.match(state.themes.at(-1), /portal-nav-search-btn/)
})
