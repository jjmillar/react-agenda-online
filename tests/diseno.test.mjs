// U1–U4 · Diseño blanco, azul y dorado (mismo sistema que agenda.esteticagirardi.com).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
const files = walk('src')
const scss = files.filter((f) => f.endsWith('.scss')).map((f) => readFileSync(f, 'utf8')).join('\n')
const jsx = files.filter((f) => f.endsWith('.jsx')).map((f) => readFileSync(f, 'utf8')).join('\n')
const tokens = readFileSync('src/styles/_tokens.scss', 'utf8')
const block = (src, sel) => src.match(new RegExp(sel.source + String.raw`\s*\{([^}]*)\}`))?.[1] ?? ''

test('U1 paleta: papel blanco, tinta azul y dorado definido; sin celeste', () => {
  assert.match(tokens, /--bg:\s*#fff(fff)?;/i)
  assert.match(tokens, /--gold:/)
  assert.match(tokens, /--gold-line:/)
  assert.match(tokens, /--ornament:/)
  assert.doesNotMatch(scss.toLowerCase(), /#41abe2|rgba\(65,\s*171,\s*226/)
  assert.doesNotMatch(readFileSync('index.html', 'utf8'), /theme-color" content="#2c56a3/)
})

test('U2 sin eyebrows: ninguna etiqueta en mayúsculas sobre los títulos', () => {
  assert.doesNotMatch(jsx, /__eyebrow/)
  assert.doesNotMatch(scss, /__eyebrow/)
})

test('U3 renglones, no tarjetas: tratamientos, pasos y ciudades sin caja', () => {
  for (const sel of [/\.treatment-card/, /\.how__step/, /\.city-card/]) {
    const b = block(scss, sel)
    assert.doesNotMatch(b, /box-shadow|background-color:\s*var\(--surface\)|border:\s*1px solid/, sel.source)
  }
})

test('U4 dorado solo en adornos: filete con rombo bajo los títulos de sección, nunca color de texto', () => {
  assert.match(block(scss, /\.section__head::after/), /var\(--ornament\)/)
  const goldText = [...scss.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, , b]) => /(^|[^-])color:\s*var\(--gold/.test(b)).map(([, s]) => s.trim())
  assert.ok(goldText.every((s) => /svg|icon|::before|::after/.test(s)), goldText.join(', '))
})
