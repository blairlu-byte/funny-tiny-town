import type { Town } from '../sim/town.ts'
import type { Resident, TownEvent } from '../sim/types.ts'
import { HANGOUTS, PLACE, PLACES, type Place } from '../sim/places.ts'
import { hashSeed } from '../sim/rng.ts'
import { figure } from './figures.ts'
import { inBed } from '../sim/stories/weather.ts'

const W = 1340, H = 860, PITCH = 186, ROW = 212
const px = (p: Place) => 112 + p.col * PITCH
const roadY = (row: number) => 158 + row * ROW
const LANES = [px({ col: 2 } as Place) + PITCH / 2, px({ col: 4 } as Place) + PITCH / 2]
type Pt = { x: number; y: number }

/** Forty-two cottages, in short terraces below each road. */
const HOMES: Pt[] = []
for (let row = 0; row < 4; row++) for (let i = 0; i < 12; i++) {
  const x = 50 + i * 106 + (i % 2 ? -14 : 14)
  if (LANES.some(l => Math.abs(l - x) < 38)) continue
  HOMES.push({ x, y: roadY(row) + 14 })
}
const WALLS = ['#d9c7a3', '#c9b8a6', '#dcd3c0', '#c7a98a', '#b9c0b0', '#d3b9a0', '#cfc9bd']
const ROOFS = ['#8f3f2c', '#5b5f68', '#6d4a35', '#40605a', '#7c5138']

function building(p: Place): string {
  const i = PLACES.indexOf(p), y = roadY(p.row) - 16, wall = WALLS[i % 7]!, roof = ROOFS[(i * 3) % 5]!
  const door = '<path d="M-9 0v-24h18v24z" fill="#33302c"/><circle cx="5" cy="-11" r="1.4" fill="#d9b04a"/>'
  const win = (x: number, wy: number) => `<rect class="win" x="${x}" y="${wy}" width="16" height="15"/><path d="M${x + 8} ${wy}v15M${x} ${wy + 7.5}h16" stroke="#fff8" stroke-width="1.4"/>`
  const awning = (c: string) => `<path d="M-58-34h116l5 11H-63z" fill="${c}"/><path d="M-40-34l-3 11h14l2-11zM-12-34l-1 11h13v-11zM16-34v11h14l-2-11zM44-34l3 11h12l-4-11z" fill="#fff9"/>`
  const plain = (extra = '', h = 62) => `<rect x="-58" y="${-h}" width="116" height="${h}" fill="${wall}"/><path d="M-66 ${-h}L-46 ${-h - 30}h92L66 ${-h}z" fill="${roof}"/>${win(-46, -56)}${win(30, -56)}${extra}`
  const art: Record<string, string> = {
    church: `<rect x="-50" y="-58" width="100" height="58" fill="#bdb9ad"/><path d="M-56-58L0-92 56-58z" fill="#5b5f68"/><rect x="-62" y="-88" width="28" height="88" fill="#aeaa9e"/><path d="M-64-88l16-40 16 40z" fill="#4b4f57"/><path d="M-48-138v12M-52-134h8" stroke="#33302c" stroke-width="2"/><path class="win" d="M14-20v-18a8 8 0 0 1 16 0v18z"/><path d="M-9 0v-20a9 9 0 0 1 18 0V0z" fill="#33302c"/>`,
    square: `<ellipse cy="-18" rx="82" ry="30" fill="#cbbf9f"/><ellipse cx="38" cy="-14" rx="24" ry="8" fill="#8f8b80"/><ellipse cx="38" cy="-17" rx="19" ry="5.5" fill="#7fa6b4"/><rect x="-14" y="-104" width="28" height="92" fill="#a8583f"/><path d="M-19-104L0-128l19 24z" fill="#40605a"/><circle cy="-88" r="10.5" fill="#f6f2e4" stroke="#33302c" stroke-width="2"/><path id="clockhands" d="M0-88v-7M0-88l5 2" stroke="#33302c" stroke-width="1.8"/><path d="M-66-12h30M-62-12v7M-40-12v7M-66-19h30" stroke="#6d4a35" stroke-width="3"/>`,
    farm: `<path d="M-84-6h168v-44h-168z" fill="#b9a55a"/><path d="M-80-14h160M-80-24h160M-80-34h160" stroke="#94823f" stroke-width="3" stroke-dasharray="9 5"/><path d="M-26-34h64v-32L6-90l-32 24z" fill="#9c3f2e"/><path d="M-8-34v-24h28v24zM-8-58l28 24M20-58L-8-34" fill="#7d2f21" stroke="#e9ddc5" stroke-width="2"/>`,
    allotments: `<rect x="-84" y="-62" width="168" height="56" fill="#7b5b3c"/>${[0, 1, 2, 3].map(n => `<path d="M-76 ${-54 + n * 13}h108" stroke="#5f8a3c" stroke-width="6" stroke-dasharray="4 6"/>`).join('')}<path d="M42-10v-34h32v34z" fill="#8c7350"/><path d="M38-44l20-13 20 13z" fill="#40605a"/>`,
    pond: `<ellipse cy="-28" rx="80" ry="31" fill="#8a9c66"/><ellipse cy="-28" rx="72" ry="25" fill="#78a3b0"/><path d="M-40-34q8-4 16 0M8-20q8-4 16 0M-14-42q6-3 12 0" stroke="#cfe3e6" stroke-width="2" fill="none"/><path d="M60-40v-22M66-38v-28M54-38v-16" stroke="#59713a" stroke-width="3"/>`,
    busstop: `<path d="M-36-6v-54h72v54h-5v-46h-62v46z" fill="#40605a"/><path d="M-42-60h84v-7h-84z" fill="#33524c"/><path d="M-26-18h52v5h-52z" fill="#8c7350"/><path d="M54-4v-66" stroke="#5b5f68" stroke-width="3"/><rect x="42" y="-80" width="24" height="16" rx="2" fill="#b4472e"/><text x="54" y="-68" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">42</text>`,
    theatre: `<rect x="-58" y="-70" width="116" height="70" fill="#8d3b45"/><path d="M-66-70L0-100l66 30z" fill="#6b2a33"/><path d="M-40 0v-54M-18 0v-54M18 0v-54M40 0v-54" stroke="#e6d9bd" stroke-width="6"/>${door}`,
    hall: `<rect x="-62" y="-68" width="124" height="68" fill="#cfc9bd"/><path d="M-70-68L0-98l70 30z" fill="#5b5f68"/>${win(-50, -52)}${win(34, -52)}${win(-26, -52)}${win(10, -52)}${door}<path d="M0-98v-24" stroke="#33302c" stroke-width="2"/><path d="M0-122h18l-4 5 4 5H0z" fill="#b4472e"/>`,
  }
  const shop: Record<string, string> = { bakery: '#b4472e', oddys: '#40605a', else: '#44608f', butcher: '#8f2f2f', florist: '#5d7a35', tearoom: '#7a4a78', salon: '#c0607a', post: '#a8352a', pub: '#6d4a35' }
  const body = art[p.id] ?? plain((shop[p.id] ? awning(shop[p.id]!) : '') + door)
  return `<g class="place" data-p="${p.id}" transform="translate(${px(p)} ${y})">${body}</g>`
}

const cottage = ({ x, y }: Pt, i: number) => `<g transform="translate(${x} ${y + 28})"><rect x="-17" y="-18" width="34" height="18" fill="${WALLS[(i * 3) % 7]}"/><path d="M-21-18L-10-30h20l11 12z" fill="${ROOFS[(i * 2) % 5]}"/><path d="M-4 0v-11h7V0z" fill="#33302c"/><rect class="win" x="7" y="-13" width="6" height="6"/><rect class="win" x="-14" y="-13" width="6" height="6"/></g>`

interface Walker { r: Resident; el: SVGGElement; at: Pt; path: Pt[]; speed: number; place: string }

export class TownMap {
  private readonly walkers: Walker[]
  private readonly bubbles: SVGGElement
  private readonly night: SVGRectElement
  private readonly sky: SVGGElement
  private readonly goose: SVGGElement
  private last = 0
  private readonly calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  selected = ''
  private readonly town: () => Town

  constructor(host: HTMLElement, town: () => Town) {
    this.town = town
    const roads = [0, 1, 2, 3].map(r => `<path d="M0 ${roadY(r)}H${W}"/>`).join('') + LANES.map(x => `<path d="M${x} ${roadY(0)}V${roadY(3)}"/>`).join('')
    const trees = Array.from({ length: 34 }, (_, i) => {
      const h = hashSeed('tree' + i), x = h % W, y = roadY((h >>> 11) % 4) + 52
      return `<g transform="translate(${x} ${y})"><path d="M-2 0h4v-8h-4z" fill="#6d4a35"/><circle cy="-15" r="${8 + (h % 5)}" fill="${i % 3 ? '#5f7f45' : '#7a9150'}"/></g>`
    }).join('')
    host.insertAdjacentHTML('beforeend', `<svg id="map" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <rect width="${W}" height="${H}" fill="#a3b77f"/>
      <g stroke="#8f8a7c" stroke-width="27" fill="none">${roads}</g><g stroke="#d0c8b4" stroke-width="22" fill="none">${roads}</g>
      ${trees}${HOMES.map(cottage).join('')}${PLACES.map(building).join('')}
      <g class="left" data-left="statue" transform="translate(${px(PLACE.get('square')!) + 72} ${roadY(1) - 22})"><path d="M-11 0h22v-9h-22z" fill="#8f8b80"/><path d="M-7-9l2-20h10l2 20z" fill="#b5b1a6"/><circle cy="-34" r="5.5" fill="#b5b1a6"/><title>The cement statue, ordered by the court</title></g>
      <g class="left" data-left="boat" transform="translate(${px(PLACE.get('pond')!) - 22} ${roadY(3) - 40})"><path d="M-24-7h48l-8 13h-32z" fill="#a8583f" stroke="#6d4a35"/><path d="M-10-3h20" stroke="#e9ddc5" stroke-width="3"/><title>The rescue boat from Upper Wickling</title></g>
      <g class="left" data-left="sign" transform="translate(${px(PLACE.get('busstop')!) - 52} ${roadY(3) - 16})"><path d="M0 0v-20" stroke="#6b675c" stroke-width="2.4"/><rect x="-25" y="-34" width="50" height="15" rx="2" fill="#f2c230" stroke="#3a3424" stroke-width="1.4"/><text y="-23.5" text-anchor="middle" style="font: 700 8px sans-serif; fill: #3a3424; stroke: none">SANDWICH</text><title>The sign from Upper Wickling</title></g>
      <g id="people"></g><g id="goose"><path d="M-9-7q9-7 17 0l4-12q1-5 5-3l4 2-5 2-3 13q-3 6-11 6-9 0-11-8z" fill="#fbfaf5" stroke="#6b675c" stroke-width=".9"/><path d="M-2 0v4M4 0v4" stroke="#d98324" stroke-width="1.6"/><title>The goose</title></g>
      <g class="labels">${PLACES.map(p => `<text x="${px(p)}" y="${roadY(p.row) + 4}">${p.name}</text>`).join('')}</g>
      <rect id="night" width="${W}" height="${H}"/><g id="sky"></g><g id="bubbles"></g></svg>`)
    const people = host.querySelector<SVGGElement>('#people')!
    people.innerHTML = town().world.residents.map(r => `<g class="who" data-r="${r.id}"><g class="man">${figure(r)}</g><rect x="-10" y="-31" width="20" height="33" fill="transparent"/><text y="-33">${r.first} ${r.last}</text></g>`).join('')
    this.walkers = town().world.residents.map((r, i) => {
      const at = this.spot(r, 'home')
      return { r, el: people.children[i] as SVGGElement, at, path: [], speed: 60, place: 'home' }
    })
    this.bubbles = host.querySelector('#bubbles')!
    this.night = host.querySelector('#night')!
    this.sky = host.querySelector('#sky')!
    this.goose = host.querySelector('#goose')!
    requestAnimationFrame(t => this.frame(t))
  }

  /** Where somebody is this hour. Purely for show: the simulation does not depend on it. */
  whereabouts(r: Resident): string {
    const w = this.town().world, h = w.hour
    if (inBed(w, r)) return 'home'
    const e = w.events.findLast(e => e.day === w.day && e.hour >= h - 1 && e.actors.includes(r.id))
    if (e) return e.place
    const roll = hashSeed(`${r.id}${w.day}${h >> 1}`)
    if (h < 7 || h > 20) return h > 20 && roll % 5 === 0 ? 'pub' : 'home'
    if (h < 17 && !(h >= 12 && h < 14 && roll % 2) && (w.day % 7 !== 0)) return roll % 9 === 0 ? HANGOUTS[roll % HANGOUTS.length]! : r.work
    return roll % 4 === 0 ? 'home' : HANGOUTS[(roll >>> 4) % HANGOUTS.length]!
  }

  private spot(r: Resident, place: string): Pt {
    const h = hashSeed(r.id + place)
    if (place === 'home') { const c = HOMES[r.home % HOMES.length]!; return { x: c.x + (h % 17) - 8, y: c.y + 34 } }
    const p = PLACE.get(place)!
    return { x: px(p) - 62 + (h % 125), y: roadY(p.row) - 12 + ((h >>> 8) % 22) }
  }

  /** Sends everyone where they should be. `ms` is how long the hour will last. */
  hour(ms: number, fresh: TownEvent[]): void {
    for (const k of this.walkers) {
      k.r = this.town().world.get(k.r.id)
      const place = this.whereabouts(k.r)
      const to = this.spot(k.r, place)
      if (place === k.place && !k.path.length) continue
      k.place = place
      k.path = route(k.at, to)
      let len = 0, from = k.at
      for (const p of k.path) { len += Math.hypot(p.x - from.x, p.y - from.y); from = p }
      k.speed = Math.max(50, len / (ms * 0.0008))
      if (this.calm || ms < 120) { k.at = to; k.path = [] }
    }
    const w = this.town().world
    for (const e of fresh) if (ms >= 120 && e.place) this.bubble(e, ms)
    const dark = w.hour < 7 ? 0.35 : w.hour > 19 ? Math.min(0.5, (w.hour - 19) * 0.17) : 0
    this.night.style.opacity = String(dark)
    document.documentElement.classList.toggle('dark', dark > 0.2)
    const hands = document.getElementById('clockhands')
    const a = ((w.hour % 12) / 12) * Math.PI * 2
    hands?.setAttribute('d', `M0-88v-7M0-88l${(5 * Math.sin(a)).toFixed(1)} ${(-5 * Math.cos(a)).toFixed(1)}`)
    if (this.sky.dataset.w !== w.weather) { this.sky.dataset.w = w.weather; this.sky.innerHTML = skyArt(w.weather) }
    // What the court and the small advertisements have left behind in the town.
    for (const el of document.querySelectorAll<SVGGElement>('#map .left')) el.style.display = w.memo.has('left:' + el.dataset.left) ? '' : 'none'
    const g = PLACE.get(this.goosePlace())!
    this.goose.style.transform = `translate(${px(g) + 48}px, ${roadY(g.row) - 6}px)`
  }
  private goosePlace(): string { return PLACES[this.town().world.memo.get('goose') ?? PLACES.length - 1]!.id }

  private bubble(e: TownEvent, ms: number): void {
    const p = PLACE.get(e.place)!
    const words = e.headline.split(' '), lines = ['']
    for (const word of words) (lines.at(-1)! + word).length > 25 ? lines.push(word) : (lines[lines.length - 1] = `${lines.at(-1)} ${word}`.trim())
    const wide = Math.max(...lines.map(l => l.length)) * 7.1 + 22, tall = lines.length * 16 + 12
    const queued = [...this.bubbles.children].filter(b => (b as SVGGElement).dataset.p === e.place).length
    const x = Math.min(W - wide / 2 - 6, Math.max(wide / 2 + 6, px(p))), y = Math.max(tall + 14, roadY(p.row) - 74 - queued * 38)
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    g.setAttribute('class', 'bubble' + (e.weight >= 5 ? ' big' : ''))
    g.dataset.e = String(e.id)
    g.dataset.p = e.place
    g.setAttribute('transform', `translate(${x} ${y})`)
    g.innerHTML = `<rect x="${-wide / 2}" y="${-tall}" width="${wide}" height="${tall}" rx="5"/><path d="M-6-1h12L0 9z"/>${lines.map((l, i) => `<text y="${-tall + 20 + i * 16}">${l}</text>`).join('')}`
    this.bubbles.append(g)
    setTimeout(() => g.remove(), Math.max(1500, Math.min(6000, ms * 2.6)))
  }
  clearBubbles(): void { this.bubbles.replaceChildren() }

  private frame(t: number): void {
    const dt = Math.min(0.1, (t - this.last) / 1000)
    this.last = t
    for (const k of this.walkers) {
      let step = k.speed * dt
      const moving = k.path.length > 0
      while (k.path.length && step > 0) {
        const to = k.path[0]!, d = Math.hypot(to.x - k.at.x, to.y - k.at.y)
        if (d <= step) { k.at = to; k.path.shift(); step -= d } else { k.at = { x: k.at.x + ((to.x - k.at.x) / d) * step, y: k.at.y + ((to.y - k.at.y) / d) * step }; step = 0 }
      }
      const hop = moving ? Math.abs(Math.sin(t / 90 + k.r.age)) * 2.4 : 0
      k.el.setAttribute('transform', `translate(${k.at.x.toFixed(1)} ${(k.at.y - hop).toFixed(1)})`)
      k.el.classList.toggle('on', k.r.id === this.selected)
    }
    requestAnimationFrame(t => this.frame(t))
  }
}

function route(from: Pt, to: Pt): Pt[] {
  const row = (y: number) => [0, 1, 2, 3].reduce((b, r) => (Math.abs(roadY(r) - y) < Math.abs(roadY(b) - y) ? r : b), 0)
  const a = roadY(row(from.y)), b = roadY(row(to.y)), j = ((from.x * 7) % 12) - 6
  if (a === b) return [{ x: from.x, y: a + j }, { x: to.x, y: a + j }, to]
  const lane = LANES.reduce((m, l) => (Math.abs(l - from.x) + Math.abs(l - to.x) < Math.abs(m - from.x) + Math.abs(m - to.x) ? l : m)) + j
  return [{ x: from.x, y: a + j }, { x: lane, y: a + j }, { x: lane, y: b + j }, { x: to.x, y: b + j }, to]
}

function skyArt(weather: string): string {
  const drops = (n: number, d: string, cls: string) => `<g class="${cls}">` + Array.from({ length: n }, (_, i) => `<path d="M${(i * 137) % (W + 100)} ${(i * 263) % H}${d}"/>`).join('') + '</g>'
  if (weather === 'rain') return drops(110, 'l-5 17', 'rain')
  if (weather === 'storm') return `<rect width="${W}" height="${H}" fill="#2b3444" opacity=".28"/>` + drops(170, 'l-10 24', 'rain')
  if (weather === 'snow') return drops(140, 'h.1', 'snow')
  if (weather === 'fog') return `<rect width="${W}" height="${H}" fill="#e4e7e4" opacity=".42"/>`
  if (weather === 'heat') return `<rect width="${W}" height="${H}" fill="#f0a63c" opacity=".14"/>`
  if (weather === 'wind') return drops(26, 'q30-9 60 0t60 0', 'gust')
  return ''
}
