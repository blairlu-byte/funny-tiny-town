import { Rng } from './rng.ts'
import { HISTORY, makeResidents } from './residents.ts'
import { WEEKDAYS, weekday, type Weekday } from './calendar.ts'
import { say, shortName, titleCase, type Vars } from './text.ts'
import type { Grudge, Law, Letter, Motion, Notice, Paper, Resident, Section, TownEvent, Trait } from './types.ts'

export type Weather = 'clear' | 'rain' | 'fog' | 'heat' | 'storm' | 'wind' | 'snow'
export interface Emit {
  kind: string
  section?: Section
  place: string
  /** Residents involved, by template letter. Everyone listed gets this in their life story. */
  who: Record<string, Resident | undefined>
  vars?: Vars
  head: string
  body: string
  gist: string
  cause?: TownEvent | TownEvent[] | number
  weight?: number
  /** What the story is about, so that nobody is introduced by the very matter in hand. Defaults to `fame`. */
  about?: string
  /** Attach this notoriety to the first resident (or a named letter). */
  fame?: string
  fameTo?: string
}
interface Beat { day: number; hour: number; run: () => void; name: string }

/** Whole town state, plus the verbs storylines use to change it. No DOM, no clock, no Math.random. */
export class World {
  readonly seed: number
  readonly rng: Rng
  day = 1
  hour = 6
  readonly residents: Resident[]
  private readonly index: Map<string, Resident>
  readonly events: TownEvent[] = []
  readonly papers: Paper[] = []
  grudges: Grudge[] = []
  laws: Law[] = []
  motions: Motion[] = []
  weather: Weather = 'clear'
  mayor = 'constance'
  /** Text waiting to appear in the next paper. */
  desk: { classifieds: Notice[]; letters: Letter[]; corrections: Notice[] } = { classifieds: [], letters: [], corrections: [] }
  /** Free-form storyline memory: flags, cooldowns, ongoing arcs. */
  readonly memo = new Map<string, number>()
  /** Who is feuding, courting, etc. right now, so arcs do not double-book people. */
  readonly busy = new Map<string, number>()
  private readonly feelings = new Map<string, number>()
  private readonly used = new Map<string, number[]>()
  queue: Beat[] = []

  constructor(seed: number) {
    this.seed = seed
    this.rng = new Rng(seed)
    this.residents = makeResidents()
    this.index = new Map(this.residents.map(r => [r.id, r]))
    this.day = 0
    for (const a of this.residents) for (const b of this.residents) {
      if (a === b) continue
      let base = this.rng.int(-18, 24) + (this.has(b, 'kind') ? 8 : 0) - (this.has(b, 'petty') ? 6 : 0)
      if (a.partner === b.id) base = 60 + this.rng.int(0, 25)
      if (a.kin.includes(b.id)) base = 40
      this.feelings.set(`${a.id}>${b.id}`, base)
    }
    for (const h of HISTORY) {
      const [a, b] = [this.get(h.who[0]), this.get(h.who[1])]
      const e = this.emit({ kind: 'history', place: 'square', who: { a, b }, head: h.head, body: h.gist + '.', gist: h.gist, weight: 0 })
      this.resent(a, b, e, h.heat)
      if (h.mutual) this.resent(b, a, e, h.heat - 5)
    }
    for (const r of this.residents) r.spotlight = 0
    this.day = 1
  }

  // ---- looking things up ----
  get(id: string): Resident {
    const r = this.index.get(id)
    if (!r) throw new Error(`No resident ${id}`)
    return r
  }
  event(id: number): TownEvent { return this.events[id]! }
  has(r: Resident, ...traits: Trait[]): boolean { return traits.some(t => r.traits.includes(t)) }
  get weekday(): Weekday { return weekday(this.day) }
  feeling(a: Resident, b: Resident): number { return this.feelings.get(`${a.id}>${b.id}`) ?? 0 }
  grudge(a: Resident, b: Resident): Grudge | undefined { return this.grudges.find(g => g.from === a.id && g.to === b.id) }

  // ---- choosing things ----
  /** Picks the least-used option, so a pool is exhausted before anything repeats. */
  pick<T>(key: string, items: readonly T[], ok: (t: T) => boolean = () => true): T {
    let counts = this.used.get(key)
    if (!counts) this.used.set(key, (counts = []))
    const allowed = items.map((_, i) => i).filter(i => ok(items[i]!))
    if (!allowed.length) throw new Error(`Nothing to pick from ${key}`)
    const min = Math.min(...allowed.map(i => counts[i] ?? 0))
    const best = allowed.filter(i => (counts[i] ?? 0) === min)
    const i = best[this.rng.int(0, best.length - 1)]!
    counts[i] = min + 1
    return items[i]!
  }
  /** How many times an option in a pool has been used. */
  uses(key: string, i: number): number { return this.used.get(key)?.[i] ?? 0 }
  /** Picks a resident, preferring people who have not been in the paper lately. */
  someone(weight: (r: Resident) => number = () => 1, not: (Resident | undefined)[] = []): Resident {
    const r = this.maybe(weight, not)
    if (!r) throw new Error('Nobody suitable')
    return r
  }
  maybe(weight: (r: Resident) => number, not: (Resident | undefined)[] = []): Resident | undefined {
    return this.rng.weighted(this.residents, r => (not.includes(r) ? 0 : Math.max(0, weight(r)) / (1 + r.spotlight * r.spotlight)))
  }
  /** Weight helper: favours people with any of the traits. */
  like(...traits: Trait[]) { return (r: Resident) => 1 + 4 * traits.filter(t => r.traits.includes(t)).length }

  // ---- changing things ----
  warm(a: Resident, b: Resident, by: number, mutual = true): void {
    const k = `${a.id}>${b.id}`
    this.feelings.set(k, Math.max(-100, Math.min(100, (this.feelings.get(k) ?? 0) + by)))
    if (mutual) this.warm(b, a, by, false)
  }
  /** `a` now holds something against `b`, because of `e`. */
  resent(a: Resident, b: Resident, e: TownEvent, heat = 35): void {
    if (a === b) return
    this.warm(a, b, -heat * 0.7, false)
    const g = this.grudge(a, b)
    if (g) { g.heat = Math.min(100, g.heat + heat * 0.6); if (e.id !== g.event) g.event = e.id; g.day = this.day }
    else this.grudges.push({ from: a.id, to: b.id, event: e.id, heat, day: this.day })
  }
  forgive(a: Resident, b: Resident): void {
    this.grudges = this.grudges.filter(g => !((g.from === a.id && g.to === b.id) || (g.from === b.id && g.to === a.id)))
    this.warm(a, b, 45)
  }
  isBusy(r: Resident): boolean { return (this.busy.get(r.id) ?? 0) >= this.day }
  book(days: number, ...rs: Resident[]): void { for (const r of rs) this.busy.set(r.id, this.day + days) }

  /** Has this been long enough since it was last claimed? If so, claims it. */
  every(key: string, days: number): boolean {
    if (this.day - (this.memo.get(key) ?? -999) < days) return false
    this.memo.set(key, this.day)
    return true
  }
  once(key: string): boolean { return this.every(key, 1e9) }

  // ---- consequences ----
  later(name: string, days: number, run: () => void, hour = this.rng.int(8, 20)): void {
    this.queue.push({ day: this.day + Math.max(1, days), hour, run, name })
  }
  laterOn(name: string, on: Weekday, run: () => void, minDays = 1, hour = this.rng.int(9, 19)): void {
    let d = minDays
    while (WEEKDAYS[(this.day + d - 1) % 7] !== on) d++
    this.later(name, d, run, hour)
  }

  emit(x: Emit): TownEvent {
    const who = Object.fromEntries(Object.entries(x.who).filter((p): p is [string, Resident] => !!p[1]))
    const vars: Vars = { ...x.vars, ...who }
    const causes = (Array.isArray(x.cause) ? x.cause : x.cause === undefined ? [] : [x.cause]).map(c => (typeof c === 'number' ? c : c.id))
    const actors = [...new Set(Object.values(who).map(r => r.id))]
    const e: TownEvent = {
      id: this.events.length, day: this.day, hour: this.hour, kind: x.kind, section: x.section ?? 'Town', place: x.place, actors,
      headline: titleCase(say(x.head, vars, 'head', this.day)), body: say(x.body, vars, 'body', this.day, x.about ?? x.fame), gist: say(x.gist, vars, 'gist', this.day), gistShort: say(x.gist, vars, 'clause', this.day),
      causes: [...new Set(causes)], effects: [], weight: x.weight ?? 3,
    }
    this.events.push(e)
    for (const c of e.causes) this.events[c]!.effects.push(e.id)
    for (const id of actors) this.get(id).spotlight += 1
    if (x.fame) {
      const r = x.fameTo ? who[x.fameTo] : this.get(actors[0]!)
      if (r) r.fame = { what: say(x.fame, vars, 'gist', this.day), day: this.day }
    }
    return e
  }
  /** An advertisement placed by `from` because of `event`. It is signed, unless the text already names them. */
  classified(from: Resident, text: string, vars: Vars, event: TownEvent, sign = `${shortName(from)}.`): void {
    const t = say(text, vars, 'short', this.day)
    this.desk.classifieds.push({ text: t.includes(shortName(from)) ? t : `${t} ${sign}`, from: from.id, event: event.id })
  }
  letter(from: Resident, text: string, signed: string, vars: Vars = {}, event?: TownEvent): void {
    this.desk.letters.push({ from: from.id, text: say(text, vars, 'short', this.day), signed, event: event?.id })
  }
  /** A correction that `from` asked for. */
  correction(from: Resident, text: string, vars: Vars, event: TownEvent): void {
    this.desk.corrections.push({ text: say(text, vars, 'short', this.day), from: from.id, event: event.id })
  }
}

/** A storyline that can begin by itself. Everything after that it schedules for itself with `later`. */
export interface Starter {
  name: string
  /** Relative likelihood today. Return 0 when it cannot start. */
  weight: (w: World) => number
  /** Minimum days between starts. */
  rest: number
  run: (w: World) => void
}
