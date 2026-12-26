/** Prints newspapers. Usage: npm run sim -- [days=100] [seed=1] [from=1] [--stats] */
import { Town } from '../src/sim/town.ts'
import { paperToText } from '../src/sim/paper.ts'
import { measureRepetition } from '../src/sim/repetition.ts'

const args = process.argv.slice(2)
const stats = args.includes('--stats')
const [days = 100, seed = 1, from = 1] = args.filter(a => !a.startsWith('--')).map(Number)
const town = new Town(seed)
town.runDays(days)
const w = town.world
if (!stats) for (const p of w.papers.slice(from - 1)) console.log(paperToText(p))

const tally = <T>(xs: T[]) => [...xs.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map<T, number>())].sort((a, b) => b[1] - a[1])
const events = w.events.filter(e => e.day > 0)
console.log(`---- ${days} days, seed ${seed}: ${events.length} events, ${w.grudges.length} grudges, ${w.laws.length} laws, queue ${w.queue.length}`)
console.log('kinds:', tally(events.map(e => e.kind)).map(([k, n]) => `${k} ${n}`).join(', '))
console.log('caused by something earlier:', events.filter(e => e.causes.length).length)
console.log('busiest:', tally(events.flatMap(e => e.actors)).slice(0, 8).map(([k, n]) => `${k} ${n}`).join(', '))
console.log('quietest:', w.residents.map(r => [r.id, events.filter(e => e.actors.includes(r.id)).length] as const).sort((a, b) => a[1] - b[1]).slice(0, 6).map(x => x.join(' ')).join(', '))
const rep = measureRepetition(w.papers, w.residents)
console.log(`similar headlines: ${(rep.recent * 100).toFixed(1)}% within 30 days, ${(rep.ever * 100).toFixed(1)}% ever, of ${rep.headlines}; worst: ${rep.worst.map(([t, n]) => `${n}x ${t}`).join(' | ')}`)
const ending = (e: (typeof events)[number]) => { let t = e.body; for (const r of w.residents) t = t.replaceAll(r.last, 'X').replaceAll(r.first, 'X').replaceAll(r.job, 'J'); return t.slice(-70) }
console.log('repeated endings:', tally(events.filter(e => e.weight >= 3).map(ending)).filter(x => x[1] > 2).slice(0, 12).map(([k, n]) => `\n  ${n}x ${k}`).join(''))
