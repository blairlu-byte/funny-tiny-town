import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Town } from '../src/sim/town.ts'
import { paperToText } from '../src/sim/paper.ts'
import { makeResidents } from '../src/sim/residents.ts'
import { PLACE } from '../src/sim/places.ts'

const DAYS = 100
const towns = [1, 2, 3].map(seed => { const t = new Town(seed); t.runDays(DAYS); return t })

test('there are fifty distinct residents with somewhere to work', () => {
  const rs = makeResidents()
  assert.equal(rs.length, 50)
  assert.equal(new Set(rs.map(r => r.id)).size, 50)
  assert.equal(new Set(rs.map(r => r.secret)).size, 50)
  assert.equal(new Set(rs.map(r => `${r.title} ${r.last}`)).size, 50, 'short names must be unambiguous')
  for (const r of rs) assert.ok(PLACE.has(r.work), `${r.id} works nowhere`)
})

test('the same seed gives the same town, and a different seed does not', () => {
  const text = (seed: number) => { const t = new Town(seed); t.runDays(30); return t.world.papers.map(paperToText).join('') }
  assert.equal(text(7), text(7))
  assert.notEqual(text(7), text(8))
})

test('a paper comes out every day with a lead story', () => {
  for (const t of towns) {
    assert.equal(t.world.papers.length, DAYS)
    for (const [i, p] of t.world.papers.entries()) { assert.equal(p.day, i + 1); assert.ok(p.lead.headline && p.lead.body) }
  }
})

test('no template debris reaches print', () => {
  for (const t of towns) for (const text of [...t.world.papers.map(paperToText), ...t.world.events.map(e => `${e.headline}\n${e.body}\n${e.gist}\n${e.gistShort}`)]) {
    assert.doesNotMatch(text, /[{}]|undefined|NaN|\[object|  /, text)
    assert.doesNotMatch(text, /,[.,;]|\.\.(?!\.)| ,/, text)
    assert.doesNotMatch(text, /\b(?:they|They) (?:is|was|has)\b/, text)
  }
})

test('causes come before effects, are real, and are linked both ways', () => {
  for (const t of towns) for (const e of t.world.events) {
    for (const c of e.causes) { assert.ok(c < e.id); assert.ok(t.world.event(c).day <= e.day); assert.ok(t.world.event(c).effects.includes(e.id)) }
    for (const a of e.actors) t.world.get(a)
    assert.ok(PLACE.has(e.place), e.place)
  }
})

test('events cause other events', () => {
  for (const t of towns) {
    const real = t.world.events.filter(e => e.day > 0 && e.weight >= 3)
    assert.ok(real.filter(e => e.causes.length).length > real.length * 0.55)
    const depth: number[] = []
    for (const e of t.world.events) depth[e.id] = 1 + Math.max(0, ...e.causes.map(c => depth[c]!))
    assert.ok(Math.max(...depth) >= 6, 'expected at least one long chain')
  }
})

test('everybody gets a life story', () => {
  for (const t of towns) for (const r of t.world.residents) {
    const n = t.world.events.filter(e => e.day > 0 && e.actors.includes(r.id)).length
    assert.ok(n >= 6, `${r.id} only appears ${n} times`)
  }
})

test('nobody resents themselves or somebody who does not exist', () => {
  for (const t of towns) for (const g of t.world.grudges) { assert.notEqual(g.from, g.to); t.world.get(g.from); t.world.get(g.to); t.world.event(g.event) }
})

test('there is always exactly one mayor, and past mayors get their old titles back', () => {
  for (const t of [...towns, new Town(11)]) {
    if (t.world.day < 300) t.runDays(300)
    const mayors = t.world.residents.filter(r => r.title === 'Mayor')
    assert.deepEqual(mayors.map(r => r.id), [t.world.mayor])
    for (const r of t.world.residents) if (r.id !== t.world.mayor) { assert.equal(r.before, undefined); assert.doesNotMatch(r.job, /^the mayor/) }
    assert.equal(new Set(t.world.residents.map(r => `${r.title} ${r.last}`)).size, 50)
  }
})
