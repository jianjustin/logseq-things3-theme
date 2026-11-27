// Structural checks for package.json and the generated stylesheet. Zero dependencies.
//
// Tests that need themes/things3.css or src/tokens/*.css skip (with a hint) until those
// files exist, so `npm test` passes on a fresh checkout before the first build.

import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const abs = (rel) => path.join(ROOT, rel)
const read = (rel) => readFileSync(abs(rel), 'utf8')

const pkg = JSON.parse(read('package.json'))
const THEME = 'themes/things3.css'
const themeExists = existsSync(abs(THEME))
const NO_THEME = `${THEME} not generated yet; run \`npm run build\` first`

/** Replace comments with spaces, keeping newlines so line numbers survive. */
const blankComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))

// ---------------------------------------------------------------- package.json

describe('package.json', () => {
  test('logseq.id equals name', () => {
    assert.equal(pkg.logseq?.id, pkg.name)
  })

  test('no main field (pure CSS theme, no JS entry)', () => {
    assert.equal(pkg.main, undefined)
  })

  test('no dependencies', () => {
    for (const key of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
      assert.equal(pkg[key], undefined, `${key} should not exist`)
    }
  })

  test('registers exactly one light and one dark theme', () => {
    const modes = (pkg.logseq?.themes ?? []).map((t) => t.mode)
    assert.deepEqual(modes, ['light', 'dark'])
    for (const t of pkg.logseq.themes) {
      assert.ok(t.name && t.description, `theme entry needs name and description: ${JSON.stringify(t)}`)
    }
  })

  test('theme urls point at the generated stylesheet', (t) => {
    for (const theme of pkg.logseq.themes) {
      assert.equal(path.normalize(theme.url), path.normalize(`./${THEME}`))
    }
    if (!themeExists) return t.skip(NO_THEME)
    for (const theme of pkg.logseq.themes) {
      assert.ok(existsSync(abs(theme.url)), `${theme.url} does not exist`)
    }
  })

  test('icon file exists', () => {
    assert.ok(pkg.logseq?.icon, 'logseq.icon missing')
    assert.ok(existsSync(abs(pkg.logseq.icon)), `${pkg.logseq.icon} does not exist`)
  })
})

// ---------------------------------------------------------------- generated CSS

// Selectors that match nothing in Logseq 2.0.x DB builds (Base UI instead of Radix/tippy,
// new block/property markup, no whiteboards). `(?![\w-])` keeps e.g. .block-refs-count legal.
const DEAD_SELECTORS = [
  [/data-radix/, 'data-radix (DB builds use Base UI)'],
  [/\.tippy-box/, '.tippy-box (popups are Base UI now)'],
  [/\.ui__modal/, '.ui__modal (dialogs are .ui__dialog-*)'],
  [/\.block-ref(?![\w-])/, '.block-ref (DB refs render as .page-ref)'],
  [/\.journal-title/, '.journal-title'],
  [/\.marker-switch/, '.marker-switch (tasks use .ls-icon-*)'],
  [/\.block-properties/, '.block-properties (now .ls-properties-area)'],
  [/html\.dark/, 'html.dark (use html[data-theme="dark"])'],
  [/\.tl-/, '.tl-* (whiteboards are gone in DB graphs)'],
]

describe(THEME, { skip: themeExists ? false : NO_THEME }, () => {
  const css = themeExists ? read(THEME) : ''
  const code = blankComments(css)
  const codeLines = code.split('\n')
  const rawLines = css.split('\n')

  test('has no @import', () => {
    const hits = codeLines.flatMap((l, i) => (/@import\b/i.test(l) ? [`line ${i + 1}: ${l.trim()}`] : []))
    assert.deepEqual(hits, [])
  })

  test('loads no remote resources (data: URIs are fine)', () => {
    const re = /url\(\s*['"]?\s*(?:https?:)?\/\//i
    const hits = codeLines.flatMap((l, i) => (re.test(l) ? [`line ${i + 1}: ${l.trim()}`] : []))
    assert.deepEqual(hits, [])
  })

  test('every !important has a comment on its line or the line above', () => {
    const commented = (l = '') => l.includes('/*') || l.includes('*/')
    const hits = rawLines.flatMap((l, i) => {
      if (!/!important/i.test(codeLines[i])) return []
      return commented(l) || commented(rawLines[i - 1]) ? [] : [`line ${i + 1}: ${l.trim()}`]
    })
    assert.deepEqual(hits, [], 'explain why each !important is needed, e.g. "core uses !important here"')
  })

  for (const [re, label] of DEAD_SELECTORS) {
    test(`does not use dead selector ${label}`, () => {
      const hits = codeLines.flatMap((l, i) => (re.test(l) ? [`line ${i + 1}: ${l.trim()}`] : []))
      assert.deepEqual(hits, [])
    })
  }

  test('braces are balanced', () => {
    // Ignore braces inside strings, e.g. content: "{".
    const bare = code.replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
    let depth = 0
    bare.split('\n').forEach((line, i) => {
      for (const ch of line) {
        if (ch === '{') depth++
        else if (ch === '}' && --depth < 0) assert.fail(`unexpected "}" on line ${i + 1}`)
      }
    })
    assert.equal(depth, 0, `${depth} unclosed "{"`)
  })

  test('has the generated header', () => {
    assert.match(css, /GENERATED by build\.mjs/)
    assert.ok(css.includes(`v${pkg.version}`), `header should carry version ${pkg.version}; rebuild`)
  })
})

// ---------------------------------------------------------------- contrast (WCAG 2.x)

const TOKENS = { light: 'src/tokens/light.css', dark: 'src/tokens/dark.css' }
const tokensExist = Object.values(TOKENS).every((f) => existsSync(abs(f)))

/** All --t3-* custom properties declared in a file (last declaration wins). */
const parseTokens = (file) =>
  Object.fromEntries(
    [...blankComments(read(file)).matchAll(/(--t3-[\w-]+)\s*:\s*([^;}]+)[;}]/g)].map(([, k, v]) => [k, v.trim()]),
  )

const hexToRgb = (hex) => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex)
  if (!m) return null
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1]
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
}

/** "H S% L%" (CSS space-separated HSL channels) to sRGB in 0..1. */
const hslToRgb = (triplet) => {
  const m = /^(-?[\d.]+)(?:deg)?\s+([\d.]+)%\s+([\d.]+)%$/.exec(triplet)
  if (!m) return null
  const h = (((+m[1] % 360) + 360) % 360) / 360
  const s = +m[2] / 100
  const l = +m[3] / 100
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  const hue = (t) => {
    t = (t + 1) % 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  return [hue(h + 1 / 3), hue(h), hue(h - 1 / 3)]
}

const luminance = ([r, g, b]) => {
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('text contrast >= 4.5:1 (WCAG AA)', { skip: tokensExist ? false : 'src/tokens/light.css or dark.css not written yet' }, () => {
  if (!tokensExist) return
  const light = parseTokens(TOKENS.light)
  // Dark tokens override light ones (same cascade as in the stylesheet).
  const modes = { light, dark: { ...light, ...parseTokens(TOKENS.dark) } }

  const color = (tokens, name, mode) => {
    const raw = tokens[name]
    assert.ok(raw !== undefined, `${name} is not declared for ${mode}`)
    const rgb = name.endsWith('-hsl') ? hslToRgb(raw) : hexToRgb(raw)
    assert.ok(rgb, `${name} (${mode}) must be ${name.endsWith('-hsl') ? 'an "H S% L%" triplet' : 'a hex colour'}, got ${JSON.stringify(raw)}`)
    return rgb
  }

  for (const [mode, tokens] of Object.entries(modes)) {
    const pairs = [
      ['--t3-text', '--t3-bg'],
      ['--t3-text-strong', '--t3-bg'],
      // Secondary text sits on the sidebar (its main use); fall back to the page if no sidebar token.
      ['--t3-text-secondary', tokens['--t3-bg-sidebar'] ? '--t3-bg-sidebar' : '--t3-bg'],
      ['--t3-text-muted', '--t3-bg'],
      ['--t3-accent-hsl', '--t3-bg'],
    ]
    for (const [fg, bg] of pairs) {
      test(`${mode}: ${fg} on ${bg}`, () => {
        const ratio = contrast(color(tokens, fg, mode), color(tokens, bg, mode))
        assert.ok(ratio >= 4.5, `${fg} ${tokens[fg]} on ${bg} ${tokens[bg]} is ${ratio.toFixed(2)}:1, needs 4.5:1`)
      })
    }
  }
})

// Self-check of the colour maths, so a broken helper cannot silently pass everything.
test('contrast helpers match known values', () => {
  assert.equal(contrast(hexToRgb('#000'), hexToRgb('#fff')).toFixed(1), '21.0')
  assert.equal(contrast(hexToRgb('#777777'), hexToRgb('#ffffff')).toFixed(2), '4.48')
  assert.deepEqual(hslToRgb('0 100% 50%').map((c) => Math.round(c * 255)), [255, 0, 0])
  assert.deepEqual(hslToRgb('210 50% 40%').map((c) => Math.round(c * 255)), [51, 102, 153])
})
