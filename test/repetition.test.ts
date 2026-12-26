import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Town } from '../src/sim/town.ts'
import { likeness, measureRepetition, shape, SIMILAR } from '../src/sim/repetition.ts'
import type { Paper } from '../src/sim/types.ts'

/*
 * Guards against the paper becoming repetitive. If one of these fails after a change, add material or
 * lengthen a cooldown. Do not raise the limits.
 */
const SEEDS = [1, 5, 22, 66, 333, 4444, 90210, 777]
const run = (seed: number, days: number) => { const t = new Town(seed); t.runDays(days); return t.world }
const worlds = SEEDS.map(s => run(s, 100))
const percent = (x: number) => `${(x * 100).toFixed(1)}%`

test('the measure sees through changes of name, and does not cry wolf', () => {
  const rs = worlds[0]!.residents
  const alike = (a: string, b: string) => likeness(shape(a, rs), shape(b, rs)) >= SIMILAR
  assert.ok(alike('Baker Names Loaf After Oddy', 'Baker Names Loaf After Frost'))
  assert.ok(alike('Museum Exhibit Resembles Pike', 'Again, Museum Exhibit Resembles Snead'))
  assert.ok(!alike('Goose Enters Bank, Joins Queue', 'Goose Has Hair Done'))
  assert.ok(!alike('Hole Appears in Square', 'Town to Be Twinned'))
  const paper = (day: number, headline: string) => ({ day, lead: { headline }, stories: [] }) as unknown as Paper
  const r = measureRepetition([paper(1, 'Trumpet Bought'), paper(2, 'Trumpet Bought'), paper(3, 'Bus Comes'), paper(60, 'Bus Comes')], rs)
  assert.equal(r.recent, 1 / 4)
  assert.equal(r.ever, 2 / 4)
})

test('similar headlines are rare over 100 days, whatever the seed', () => {
  for (const w of worlds) {
    const r = measureRepetition(w.papers, w.residents)
    const note = `seed ${w.seed}: ${percent(r.recent)} within 30 days, ${percent(r.ever)} ever; worst ${JSON.stringify(r.worst.slice(0, 4))}`
    assert.ok(r.headlines > 300, `too few stories to judge: ${r.headlines}`)
    assert.ok(r.recent <= 0.04, note)
    assert.ok(r.ever <= 0.1, note)
    assert.ok((r.worst[0]?.[1] ?? 0) <= 4, note)
  }
})

test('similar headlines stay rare within any month of a full year', () => {
  const w = run(12, 365)
  const r = measureRepetition(w.papers, w.residents)
  assert.ok(r.recent <= 0.06, `${percent(r.recent)} within 30 days; worst ${JSON.stringify(r.worst.slice(0, 4))}`)
})

test('feuds do not take over the paper, and a pair does not keep at it', () => {
  for (const w of worlds) {
    const kind = (id: number) => w.event(id).kind
    const stories = w.papers.flatMap(p => [p.lead, ...p.stories])
    const share = stories.filter(s => ['feud', 'sides', 'peace'].includes(kind(s.event))).length / stories.length
    assert.ok(share <= 0.22, `seed ${w.seed}: ${percent(share)} of stories are feuds`)
    const days = new Map<string, number[]>()
    for (const e of w.events) if (e.kind === 'feud') { const k = [...e.actors].sort().join('+'); days.set(k, [...(days.get(k) ?? []), e.day]) }
    for (const [pair, ds] of days) for (const d of ds) {
      const n = ds.filter(x => x >= d && x < d + 45).length
      assert.ok(n <= 4, `seed ${w.seed}: ${pair} made the paper ${n} times in 45 days`)
    }
  }
})
