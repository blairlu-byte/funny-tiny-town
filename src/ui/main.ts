import { Town } from '../sim/town.ts'
import { fullDate } from '../sim/calendar.ts'
import { hashSeed } from '../sim/rng.ts'
import { TownMap } from './map.ts'
import { eventView, lifeView, logView, paperView, residentsView } from './panel.ts'

type View = { kind: 'paper'; day: number | 'latest' } | { kind: 'people' } | { kind: 'log' } | { kind: 'resident'; id: string } | { kind: 'event'; id: number }
const SPEEDS = [{ label: 'Pause', ms: 0 }, { label: 'Stroll', ms: 1800 }, { label: 'Brisk', ms: 650 }, { label: 'Hurried', ms: 130 }]
const SAVE = 'nether-wickling'

const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!
const bar = $<HTMLElement>('#bar'), panel = $<HTMLElement>('#panel'), host = $<HTMLElement>('#town')

/** The town is a pure function of its seed, so a save is only a seed and a day. */
function load(): { seed: number; day: number } {
  const q = new URLSearchParams(location.search)
  if (q.has('seed')) return { seed: seedFrom(q.get('seed')!), day: Math.max(2, Math.min(2000, Math.floor(Number(q.get('day')) || 2))) }
  try {
    const s = JSON.parse(localStorage.getItem(SAVE) ?? 'null') as { seed: number; day: number } | null
    if (s && Number.isInteger(s.seed) && s.day >= 2) return { seed: s.seed, day: Math.min(s.day, 2000) }
  } catch { /* a damaged or blocked save just means a new town */ }
  return { seed: 1, day: 2 }
}
const seedFrom = (t: string) => (/^\d{1,9}$/.test(t) ? Number(t) : hashSeed(t))
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify({ seed: town.world.seed, day: town.world.day })) } catch { /* private browsing */ } }

const start = load()
let town = new Town(start.seed)
town.runDays(start.day - 1)
let speed = 1, timer = 0, seen = town.world.events.length, filter = ''
const trail: View[] = [{ kind: 'paper', day: 'latest' }]
const view = () => trail.at(-1)!
const map = new TownMap(host, () => town)

bar.innerHTML = `<h1>Nether Wickling <small>pop. 50</small></h1><p id="now" aria-live="off"></p>
  <div class="controls" role="group" aria-label="Speed">${SPEEDS.map((s, i) => `<button data-speed="${i}">${s.label}</button>`).join('')}</div>
  <div class="controls"><button data-skip="1">Next paper</button><button data-skip="7">Skip a week</button><button data-new>New town</button></div>`
panel.innerHTML = `<div class="tabs" role="tablist"><button role="tab" data-tab="paper">Newspaper</button><button role="tab" data-tab="people">Residents</button><button role="tab" data-tab="log">Happenings</button></div><div id="find"><input type="search" placeholder="Find by name or job" aria-label="Find a resident"></div><div id="view" tabindex="-1"></div>`
const body = $<HTMLElement>('#view'), find = $<HTMLElement>('#find')

function status(): void {
  const w = town.world
  $('#now').innerHTML = `<b>${fullDate(w.day)}</b> <span>${String(w.hour).padStart(2, '0')}:00</span> <span>${{ clear: 'Fine', rain: 'Rain', fog: 'Fog', heat: 'Hot', storm: 'Storm', wind: 'Windy', snow: 'Snow' }[w.weather]}</span>`
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === speed)))
}

function render(keepScroll = false): void {
  const v = view(), w = town.world, top = body.scrollTop
  map.selected = v.kind === 'resident' ? v.id : ''
  find.hidden = v.kind !== 'people'
  if (v.kind === 'paper') {
    const latest = w.papers.length
    body.innerHTML = paperView(town, w.papers[(v.day === 'latest' ? latest : v.day) - 1]!, latest)
  } else if (v.kind === 'people') body.innerHTML = residentsView(town, filter)
  else if (v.kind === 'log') body.innerHTML = logView(town)
  else if (v.kind === 'resident') { const r = w.get(v.id); body.innerHTML = lifeView(town, r, map.whereabouts(r)) }
  else body.innerHTML = eventView(town, w.event(v.id))
  const tab = trail.findLast(t => t.kind === 'paper' || t.kind === 'people' || t.kind === 'log')!.kind
  document.querySelectorAll<HTMLElement>('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)))
  body.scrollTop = keepScroll ? top : 0
}
function go(v: View): void {
  if (v.kind === 'paper' || v.kind === 'people' || v.kind === 'log') trail.length = 0
  else if (JSON.stringify(v) === JSON.stringify(view())) return
  trail.push(v)
  if (trail.length > 40) trail.splice(1, 1)
  render()
}

/** On a phone the panel is below the map, so what was asked for would otherwise open out of sight. */
function reveal(): void {
  if (matchMedia('(max-width: 860px)').matches) panel.scrollIntoView()
}

function tick(): void {
  const done = town.step()
  const w = town.world
  const fresh = w.events.slice(seen)
  seen = w.events.length
  map.hour(SPEEDS[speed]!.ms || 1800, fresh)
  status()
  const v = view()
  if (done) { save(); if (v.kind === 'paper' && v.day === 'latest') render() }
  if (fresh.length && (v.kind === 'log' || (v.kind === 'resident' && fresh.some(e => e.actors.includes(v.id))))) render(true)
}
function run(): void {
  clearTimeout(timer)
  const s = SPEEDS[speed]!
  if (s.ms) timer = window.setTimeout(() => { if (!document.hidden) tick(); run() }, s.ms)
}
function skip(days: number): void {
  town.runDays(days)
  seen = town.world.events.length
  map.clearBubbles()
  map.hour(100, [])
  save(); status()
  if (view().kind === 'paper') go({ kind: 'paper', day: 'latest' })
  else render(true)
  run()
}

document.addEventListener('click', ev => {
  const el = (ev.target as Element).closest<HTMLElement | SVGElement>('[data-r],[data-e],[data-paper],[data-tab],[data-speed],[data-skip],[data-back],[data-new]')
  if (!el) return
  if (el instanceof HTMLAnchorElement) ev.preventDefault()
  const d = el.dataset
  if (d.r) go({ kind: 'resident', id: d.r })
  else if (d.e) go({ kind: 'event', id: Number(d.e) })
  else if (d.paper) { const n = Number(d.paper); go({ kind: 'paper', day: n >= town.world.papers.length ? 'latest' : n }) }
  else if (d.tab === 'paper') go({ kind: 'paper', day: 'latest' })
  else if (d.tab === 'people') go({ kind: 'people' })
  else if (d.tab === 'log') go({ kind: 'log' })
  else if (d.speed) { speed = Number(d.speed); status(); run() }
  else if (d.skip) skip(Number(d.skip))
  else if (d.back !== undefined) { if (trail.length > 1) trail.pop(); render() }
  else if (d.new !== undefined) {
    town = new Town(1 + Math.floor(Math.random() * 999_999))
    trail.splice(0, trail.length, { kind: 'paper', day: 'latest' })
    history.replaceState(null, '', location.pathname)
    skip(1)
  }
  if (d.r || d.e || d.paper || d.tab || d.back !== undefined) reveal()
})
find.addEventListener('input', e => { filter = (e.target as HTMLInputElement).value; render() })

map.hour(100, [])
status(); render(); run()
