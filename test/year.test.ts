import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Town } from '../src/sim/town.ts'
import { paperToText } from '../src/sim/paper.ts'
import { makeResidents } from '../src/sim/residents.ts'
import { GRUDGE } from '../src/sim/stories/weather.ts'
import { BUSINESS } from '../src/sim/stories/business.ts'
import { COURT, SCHOOL } from '../src/sim/stories/court.ts'
import { ARMBANDS } from '../src/sim/stories/armbands.ts'
import { EXCHANGES } from '../src/sim/stories/smallads.ts'

// Whole years, for what only shows up late.
const YEAR = 365
const years = [5, 12, 333, 16].map(seed => { const t = new Town(seed); t.runDays(YEAR); return t.world })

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
      const days = x.notices.map((_, n) => w.papers[e.day + n]!.classifieds.some(c => c.text.startsWith('BY ORDER OF THE COURT')))
      assert.deepEqual(days, x.notices.map(Boolean), 'a notice every day, except for the one that was left out')
    }
  }
  assert.ok(notices && left, 'these seeds no longer cover the notices or the things left behind')
})

test('every advertisement and correction belongs to somebody, and comes of something that happened', () => {
  for (const w of years) {
    const ads = w.papers.flatMap(p => p.classifieds.map(n => ({ ...n, day: p.day }))), fixes = w.papers.flatMap(p => p.corrections.map(n => ({ ...n, day: p.day })))
    assert.ok(ads.length >= 220, `seed ${w.seed}: only ${ads.length} advertisements`)
    assert.ok(fixes.length >= 30, `seed ${w.seed}: only ${fixes.length} corrections`)
    for (const n of [...ads, ...fixes]) {
      w.get(n.from)
      const e = w.event(n.event)
      assert.ok(e && e.day >= 1 && e.day <= n.day, `"${n.text}" comes of nothing`)
      if (['advert', 'correction'].includes(e.kind)) assert.ok(e.actors[0] === n.from && e.causes.length === 1, `"${n.text}" came out of nowhere`)
    }
    const texts = [...ads, ...fixes].map(n => n.text)
    assert.equal(new Set(texts).size, texts.length, `seed ${w.seed}: printed twice: ${texts.find((t, i) => texts.indexOf(t) !== i)}`)
    // There is still something to read at the end of the year.
    for (let from = 1; from + 30 <= YEAR; from += 30) assert.ok(ads.filter(n => n.day >= from && n.day < from + 30).length >= 9, `seed ${w.seed}: hardly any advertisements in the 30 days from day ${from}`)
  }
})

test('advertisements are answered, in order, and exchanges come to an end', () => {
  for (const w of years) {
    const items = w.events.filter(e => ['advert', 'correction'].includes(e.kind))
    const printed = w.papers.flatMap(p => [...p.classifieds, ...p.corrections].map(n => n.event))
    const isItem = (id: number) => ['advert', 'correction'].includes(w.event(id).kind)
    const openings = items.filter(e => !isItem(e.causes[0]!) && e.day < YEAR - 45)
    assert.ok(openings.length >= 20, `seed ${w.seed}: only ${openings.length} exchanges`)
    let answered = 0
    for (const first of openings) {
      const x = EXCHANGES.find(x => x.was.test(w.event(first.causes[0]!).headline))!
      const chain = [first]
      for (let id: number | undefined = first.id; (id = w.event(id).effects.find(isItem)) !== undefined; ) chain.push(w.event(id))
      assert.equal(chain.length, x.items.length, `seed ${w.seed}: "${first.body}" stopped after ${chain.length}`)
      for (const [i, e] of chain.entries()) {
        assert.equal(printed.filter(id => id === e.id).length, 1, `"${e.body}" should be printed once`)
        if (i) assert.ok(printed.indexOf(e.id) > printed.indexOf(chain[i - 1]!.id))
      }
      if (new Set(chain.map(e => e.actors[0])).size > 1) answered++
      if (x.leaves) assert.ok(w.memo.has('left:' + x.leaves))
    }
    assert.ok(answered >= 12, `seed ${w.seed}: only ${answered} were answered by somebody else`)
  }
})

test('not every case ends in friendship, and an armband is about the bylaw that was broken', () => {
  assert.ok(COURT.filter(x => x.end && x.end !== 'friends').length >= COURT.length * 0.4)
  for (const w of years) {
    const ends = w.events.filter(e => e.kind === 'verdict' && e.day <= YEAR - 85).map(e => COURT.find(x => x.was.test(w.event(e.causes[0]!).headline))!.end)
    for (const kind of ['friends', 'other']) assert.ok(ends.filter(x => (x === 'friends') === (kind === 'friends')).length >= 3, `seed ${w.seed}: ${ends}`)
  }
  for (const [breach, [h]] of Object.entries(ARMBANDS)) assert.ok(h && COURT.some(x => x.parts.includes('armband')), breach)
  assert.equal(new Set(Object.values(ARMBANDS).map(x => x[0])).size, Object.keys(ARMBANDS).length)
})
