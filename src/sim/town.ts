import { publish } from './paper.ts'
import { councilMeets } from './stories/council.ts'
import { openExchange } from './stories/smallads.ts'
import { STARTERS } from './stories/index.ts'
import { season } from './calendar.ts'
import { World, type Weather } from './world.ts'

export const FIRST_HOUR = 6
export const LAST_HOUR = 22
const SKIES: Weather[] = ['clear', 'rain', 'fog', 'heat', 'storm', 'wind', 'snow']
const ODDS: Record<ReturnType<typeof season>, number[]> = {
  spring: [8, 6, 3, 1, 1, 3, 0], summer: [9, 3, 1, 5, 2, 1, 0], autumn: [5, 6, 5, 0, 2, 4, 0], winter: [5, 5, 4, 0, 2, 3, 4],
}

/** Runs the town an hour at a time. The same seed always gives the same town. */
export class Town {
  readonly world: World
  /** Small talk so far today: it is garnish, and is kept to four items. */
  private small = 0
  private plan: { hour: number; run: () => void }[] = []
  constructor(seed: number) {
    this.world = new World(seed)
    this.world.memo.set('tomorrow', this.sky())
    this.startDay()
  }
  private sky(): number {
    const odds = ODDS[season(this.world.day + 1)]
    return this.world.rng.weighted(SKIES.map((_, i) => i), i => odds[i]!)!
  }

  private startDay(): void {
    const w = this.world
    w.hour = FIRST_HOUR
    this.small = 0
    w.weather = SKIES[w.memo.get('tomorrow')!]!
    w.memo.set('tomorrow', this.sky())
    for (const r of w.residents) r.spotlight *= 0.86
    for (const g of w.grudges) g.heat *= 0.993
    w.grudges = w.grudges.filter(g => g.heat > 8)
    const due = w.queue.filter(b => b.day <= w.day)
    w.queue = w.queue.filter(b => b.day > w.day)
    this.plan = due.map(b => ({ hour: b.hour, run: b.run }))
    if (w.weekday === 'Tuesday' || (w.weekday === 'Friday' && w.motions.length > 1)) this.plan.push({ hour: 19, run: () => councilMeets(w) })

    // Fill the day with new trouble: more when little is already under way.
    const target = 8 + w.rng.int(-1, 2)
    const fresh = Math.max(3, target - this.plan.length)
    for (let i = 0; i < fresh; i++) this.plan.push({ hour: w.rng.int(7, 21), run: () => this.spark() })
    this.plan.push({ hour: 12, run: () => openExchange(w) })
    this.plan.sort((a, b) => a.hour - b.hour)
  }

  /** Starts one storyline, chosen by how ready the town is for it. */
  private spark(): void {
    const w = this.world
    const s = w.rng.weighted(STARTERS, s => (w.day - (w.memo.get('start:' + s.name) ?? -99) < s.rest ? 0 : s.weight(w) * (s.name === 'small' ? 1 - this.small / 4 : 1)))
    if (!s) return
    w.memo.set('start:' + s.name, w.day)
    if (s.name === 'small') this.small++
    s.run(w)
  }

  /** Advances one hour. Returns true if that ended the day and a paper came out. */
  step(): boolean {
    const w = this.world
    while (this.plan.length && this.plan[0]!.hour <= w.hour) this.plan.shift()!.run()
    if (w.hour < LAST_HOUR) { w.hour++; return false }
    w.papers.push(publish(w, w.events.filter(e => e.day === w.day)))
    w.day++
    this.startDay()
    return true
  }
  runDay(): void { while (!this.step()); }
  runDays(n: number): void { for (let i = 0; i < n; i++) this.runDay() }
}
