import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Town } from '../src/sim/town.ts'
import { paperToText } from '../src/sim/paper.ts'
import { makeResidents } from '../src/sim/residents.ts'
import { PLACE } from '../src/sim/places.ts'
import { GRUDGE } from '../src/sim/stories/weather.ts'
import { BUSINESS } from '../src/sim/stories/business.ts'
import { COURT, SCHOOL } from '../src/sim/stories/court.ts'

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

test('arguments on the letters page are printed in order and come to an end', () => {
  const t = new Town(5); t.runDays(200)
  const w = t.world
  const printed = w.papers.flatMap(p => p.letters.map(l => l.event))
  const sent = w.events.filter(e => e.kind === 'letter' && e.day < 190).map(e => e.id)
  assert.ok(sent.length >= 30, `only ${sent.length} letters`)
  for (const id of sent) assert.equal(printed.filter(x => x === id).length, 1, `letter ${id} should be printed once`)
  for (const p of w.papers) assert.ok(p.letters.length >= 1 && p.letters.length <= 2)
  // Each reply follows the letter it answers, and no opening letter is left hanging.
  for (const e of w.events.filter(e => e.kind === 'letter')) for (const c of e.causes) assert.ok(printed.indexOf(c) < printed.indexOf(e.id) || !printed.includes(e.id))
  for (const e of w.events.filter(e => e.kind === 'letter' && !e.causes.length && e.day < 150)) {
    let n = 1
    for (let x = e; x.effects.length; x = w.event(x.effects.find(i => w.event(i).kind === 'letter') ?? -1) ?? { ...x, effects: [] }) if (x.effects.some(i => w.event(i).kind === 'letter')) n++
    assert.ok(n >= 4, `a correspondence stopped after ${n}`)
  }
  // Something comes of it outside the letters page.
  assert.ok(w.events.filter(e => e.kind === 'letterafter').length >= 4)
})

// Whole years, for what only shows up late.
const YEAR = 365
const years = [5, 12, 333].map(seed => { const t = new Town(seed); t.runDays(YEAR); return t.world })

test('the letters page has an argument going all year, and never the same one twice', () => {
  for (const w of years) {
    const letters = w.events.filter(e => e.kind === 'letter')
    for (let from = 1; from + 30 <= YEAR; from += 15) {
      const n = letters.filter(e => e.day >= from && e.day < from + 30).length
      assert.ok(n >= 3, `seed ${w.seed}: only ${n} letters in the 30 days from day ${from}`)
    }
    const bodies = letters.filter(e => e.day <= 355).map(e => e.body)
    assert.equal(new Set(bodies).size, bodies.length, `seed ${w.seed}: a letter was printed twice`)
  }
})

test('small things come back months later, and none is forgotten', () => {
  for (const w of years) {
    const back = w.events.filter(e => e.kind === 'memory')
    const origin = (e: typeof back[number]): number => Math.min(e.day, ...e.causes.filter(c => ['memory', 'promise'].includes(w.event(c).kind)).map(c => origin(w.event(c))))
    for (const e of back) {
      const first = Math.min(origin(e), ...e.causes.map(c => w.event(c).day))
      assert.ok(e.day - first >= 75, `seed ${w.seed}: "${e.headline}" came back after only ${e.day - first} days`)
    }
    for (let from = 121; from + 60 <= YEAR; from += 30) assert.ok(back.some(e => e.day >= from && e.day < from + 60), `seed ${w.seed}: nothing came back in the 60 days from day ${from}`)
    const promises = w.events.filter(e => e.kind === 'promise')
    assert.ok(promises.length >= 8, `only ${promises.length} promises`)
    for (const p of promises.filter(p => p.day < YEAR - 200)) assert.ok(p.effects.some(i => w.event(i).kind === 'memory'), `seed ${w.seed}: "${p.gist}" was forgotten`)
  }
})

test('no template debris reaches print over a whole year', () => {
  for (const w of years) for (const text of [...w.papers.map(paperToText), ...w.events.map(e => `${e.headline}\n${e.body}\n${e.gist}\n${e.gistShort}`)]) {
    assert.doesNotMatch(text, /[{}]|undefined|NaN|\[object|  /, text)
    assert.doesNotMatch(text, /,[.,;]|\.\.(?!\.)| ,/, text)
    assert.doesNotMatch(text, /\b(?:they|They) (?:is|was|has)\b/, text)
  }
})

test('an obituary is an occasion, and is for an object that the paper has reported on', () => {
  for (const w of years) {
    const dead = w.events.filter(e => e.kind === 'obituary')
    assert.ok(dead.length >= 5 && dead.length <= 11, `seed ${w.seed}: ${dead.length} obituaries in a year`)
    assert.equal(new Set(dead.map(e => e.headline)).size, dead.length, 'an object may not go twice')
    for (const [i, e] of dead.entries()) {
      if (i) assert.ok(e.day - dead[i - 1]!.day >= 28)
      assert.equal(e.causes.length, 1)
      const story = w.event(e.causes[0]!)
      assert.ok(e.day - story.day >= 28)
      assert.ok(story.actors.every(a => e.actors.includes(a)), `"${e.headline}" leaves out somebody involved`)
      for (const a of e.actors) assert.ok(e.body.includes(w.get(a).last), `"${e.headline}" does not mention ${a}`)
      const p = w.papers[e.day - 1]!
      assert.equal(p.obituary?.event, e.id)
      assert.ok(![p.lead, ...p.stories].some(s => s.event === e.id), 'an obituary is not also a news story')
    }
  }
})

test('the forecaster’s grudge is told in full, over months, and ends', () => {
  for (const w of years) {
    const parts = w.events.filter(e => e.kind === 'weather')
    assert.deepEqual(parts.map(e => e.headline), GRUDGE.map(p => p.h))
    assert.ok(parts.at(-1)!.day - parts[0]!.day > 180)
    for (const e of parts) assert.ok([w.papers[e.day - 1]!.lead, ...w.papers[e.day - 1]!.stories].some(s => s.event === e.id), `"${e.headline}" was not printed`)
    const [l, h] = [w.get('lucinda'), w.get('hamish')]
    assert.ok(!w.grudges.some(g => g.from === l.id && g.to === h.id && parts.some(e => e.id === g.event)))
    for (const p of GRUDGE.slice(0, -1)) for (const a of p.asides.filter(a => !a.includes('{'))) assert.ok(w.papers.filter(p => p.forecast.endsWith(a)).length <= 1, `printed twice: ${a}`)
  }
})

test('the council finishes what it starts, and does not settle the same thing twice in a season', () => {
  for (const w of years) {
    const business = w.events.filter(e => e.kind === 'business')
    const length = BUSINESS[0]!.parts.length
    assert.ok(BUSINESS.every(x => x.parts.length === length))
    for (const first of business.filter(e => !e.causes.length && e.day < YEAR - 60)) {
      let n = 1
      for (let e: typeof first | undefined = first; (e = e.effects.map(i => w.event(i)).find(x => x.kind === 'business')); ) n++
      assert.equal(n, length, `seed ${w.seed}: "${first.headline}" stopped after ${n}`)
    }
    assert.ok(business.length >= 12)
    const passed = new Map<string, number>()
    for (const e of w.events.filter(e => e.kind === 'law')) {
      const law = e.gist.replace(/^.*?’s request, /, '')
      assert.ok(e.day - (passed.get(law) ?? -999) > 150, `seed ${w.seed}: passed again too soon: ${law}`)
      passed.set(law, e.day)
    }
  }
})

test('a sentence fits its case, is served over weeks, and is never handed down twice in a year', () => {
  assert.deepEqual(Object.keys(SCHOOL).sort(), makeResidents().map(r => r.id).filter(id => id !== 'edith').sort(), 'the magistrate remembers everybody but herself')
  for (const w of years) {
    const hearings = w.events.filter(e => e.kind === 'verdict')
    assert.ok(hearings.length >= 12, `seed ${w.seed}: only ${hearings.length} cases`)
    const heard = hearings.map(e => COURT.findIndex(x => x.was.test(w.event(e.causes[0]!).headline)))
    assert.equal(new Set(heard).size, heard.length, `seed ${w.seed}: the same case was heard twice`)
    for (const [i, first] of hearings.entries()) {
      const x = COURT[heard[i]!]!
      assert.ok(first.actors.includes('edith') && first.actors.some(id => first.body.includes(SCHOOL[id] ?? '?') || first.body.includes('according to the book')), `"${first.headline}" was decided on the evidence`)
      if (first.day > YEAR - 85) continue
      const parts = [first]
      for (let e: typeof first | undefined = first; (e = e.effects.map(i => w.event(i)).find(x => x.kind === 'sentence')); ) parts.push(e)
      assert.equal(parts.length, x.parts.length, `seed ${w.seed}: "${first.headline}" stopped after ${parts.length}`)
      assert.ok(parts.at(-1)!.day - first.day >= 14)
      for (const e of parts) assert.ok([w.papers[e.day - 1]!.lead, ...w.papers[e.day - 1]!.stories].some(s => s.event === e.id), `"${e.headline}" was not printed`)
    }
  }
})

test('what the court orders happens in the town', () => {
  let notices = 0, left = 0
  for (const w of years) for (const e of w.events.filter(e => e.kind === 'verdict' && e.day <= YEAR - 85)) {
    const x = COURT.find(x => x.was.test(w.event(e.causes[0]!).headline))!
    if (x.leaves) { left++; assert.ok(w.memo.has('left:' + x.leaves)) }
    if (x.notices) {
      notices++
      const days = x.notices.map((_, n) => w.papers[e.day + n]!.classifieds.some(c => c.startsWith('BY ORDER OF THE COURT')))
      assert.deepEqual(days, x.notices.map(Boolean), 'a notice every day, except for the one that was left out')
    }
  }
  assert.ok(notices && left, 'these seeds no longer cover the notices or the things left behind')
})
