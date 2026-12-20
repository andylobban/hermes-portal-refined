import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../desktop/plugin.js', import.meta.url), 'utf8')
const manifest = readFileSync(new URL('../plugin.yaml', import.meta.url), 'utf8')
const tick = () => new Promise(resolve => setImmediate(resolve))

function load(connections) {
  const state = { themes: [], reads: 0, bridgeReads: 0, dispose: [] }
  const plugin = runInNewContext(source
    .replace(/^import .*$/m, '')
    .replace('export default {', 'plugin = {'), {
    host: {
      connections: () => {
        state.reads++
        return connections()
      },
    },
    THEMES_AREA: 'themes',
    // A marker lets the test check that selectors go through CSS.escape.
    CSS: { escape: name => name === 'x"]{}/*' ? 'escaped-label' : name },
    navigator: { platform: 'MacIntel' },
    window: {
      get hermesDesktop() {
        state.bridgeReads++
        return undefined
      },
    },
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
  return { state, plugin }
}

test('exports the manifest ID and keeps the saved theme name', () => {
  const { plugin } = load(async () => [])
  const id = manifest.match(/^name:\s+(\S+)$/m)?.[1]
  assert.ok(id)
  assert.equal(plugin.id, id)
})

test('uses native Search and no document or MutationObserver', () => {
  assert.doesNotMatch(source, /\bdocument\.|MutationObserver|portal-baseline-search/)
  assert.match(source, /content: attr\(aria-label\)/)
})

test('uses CSS.escape and only renders known, unambiguous machine labels', async () => {
  const { state } = load(async () => [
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

test('loads icons through the SDK without reading the private bridge', async () => {
  const { state } = load(async () => [{ label: 'Home', kind: 'local' }])
  assert.match(state.themes[0], /portal-nav-search-btn/)
  assert.doesNotMatch(state.themes[0], /aria-label="Home"/)
  await tick()
  assert.match(state.themes.at(-1), /aria-label="Home"/)
  assert.equal(state.reads, 1)
  assert.equal(state.bridgeReads, 0)
})

test('does not register icons if the plugin unloads before the SDK responds', async () => {
  let finish
  const { state } = load(() => new Promise(resolve => { finish = resolve }))
  state.dispose.forEach(fn => fn())
  finish([{ label: 'Home', kind: 'local' }])
  await tick()
  assert.equal(state.themes.length, 1)
})

test('keeps a usable base theme if the connection registry is unavailable', async () => {
  const { state } = load(async () => { throw new Error('offline') })
  await tick()
  assert.equal(state.themes.length, 1)
  assert.match(state.themes.at(-1), /portal-nav-search-btn/)
})
