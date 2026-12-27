import type { Town } from '../sim/town.ts'
import type { Notice, Paper, Resident, Story, TownEvent } from '../sim/types.ts'
import { fullDate, monthDay } from '../sim/calendar.ts'
import { cap, fullName, shortName } from '../sim/text.ts'
import { PLACE } from '../sim/places.ts'
import { portrait } from './figures.ts'

/** Turns every resident's name in a passage into a button to their life story. */
export function linkNames(town: Town, text: string): string {
  const names = new Map<string, string>()
  for (const r of town.world.residents) { names.set(fullName(r), r.id); names.set(shortName(r), r.id); names.set(`Mayor ${r.last}`, r.id); if (r.before) names.set(`${r.before.title} ${r.last}`, r.id) }
  const re = new RegExp([...names.keys()].sort((a, b) => b.length - a.length).map(n => n.replaceAll('.', '\\.')).join('|'), 'g')
  return text.replace(re, m => `<button class="name" data-r="${names.get(m)}">${m}</button>`)
}

export function paperView(town: Town, p: Paper, latest: number): string {
  const L = (t: string) => linkNames(town, t)
  const story = (s: Story, cls: string, kicker: string = s.section) => `<article class="${cls}"><p class="kicker">${kicker}</p><h3><button data-e="${s.event}">${s.headline}</button></h3>${s.body.split('\n').map(x => `<p>${L(x)}</p>`).join('')}${s.background ? `<p class="bg">${L(s.background)}</p>` : ''}</article>`
  /** With a way back to whatever made somebody write in. */
  const small = (n: Notice) => `${L(n.text)} <a href="#" class="why" data-e="${n.event}">Why?</a>`
  return `<div class="paper">
    <nav class="turn"><button data-paper="${p.day - 1}" ${p.day <= 1 ? 'disabled' : ''}>← Older</button><button data-paper="${latest}" ${p.day === latest ? 'disabled' : ''}>Latest</button><button data-paper="${p.day + 1}" ${p.day >= latest ? 'disabled' : ''}>Newer →</button></nav>
    <header><p class="ear">${p.ear}</p><h2>The Nether Wickling Observer</h2><p class="dateline"><span>${p.date}</span><span>Evening edition</span><span>No. ${p.day}</span></p></header>
    ${story(p.lead, 'lead')}
    <div class="columns">${p.stories.map(s => story(s, 'item')).join('')}</div>
    ${p.obituary ? story(p.obituary, 'obituary', 'Obituary') : ''}
    ${p.briefs.length ? `<section><h4>In brief</h4><ul class="briefs">${p.briefs.map(b => `<li>${L(b.text)}</li>`).join('')}</ul></section>` : ''}
    ${p.corrections.length ? `<section class="boxed"><h4>Corrections</h4>${p.corrections.map(c => `<p>${small(c)}</p>`).join('')}</section>` : ''}
    <section><h4>Letters to the editor</h4>${p.letters.map(l => `<blockquote><p>${L(l.text)}</p><footer>${L(l.signed)}</footer></blockquote>`).join('')}</section>
    ${p.classifieds.length ? `<section><h4>Classified</h4>${p.classifieds.map(c => `<p class="ad">${small(c)}</p>`).join('')}</section>` : ''}
    <section class="boxed"><h4>Weather, with Lucinda Fairweather</h4><p>${p.forecast}</p></section>
    <dl class="figures">${p.figures.map(f => `<div><dd>${f.value}</dd><dt>${f.label}</dt></div>`).join('')}</dl>
  </div>`
}

export function residentsView(town: Town, filter: string): string {
  const w = town.world, q = filter.toLowerCase()
  const rows = [...w.residents].sort((a, b) => a.last.localeCompare(b.last) || a.first.localeCompare(b.first)).filter(r => `${r.first} ${r.last} ${r.job}`.toLowerCase().includes(q))
  return `<ul class="people">${rows.map(r => `<li><button data-r="${r.id}"><span class="pic">${portrait(r)}</span><span><b>${fullName(r)}</b><small>${cap(r.job)}${r.fame ? `. Lately: ${r.fame.what}` : ''}</small></span></button></li>`).join('')}</ul>${rows.length ? '' : '<p class="empty">Nobody by that name will admit to it.</p>'}`
}

export function eventView(town: Town, e: TownEvent): string {
  const w = town.world, L = (t: string) => linkNames(town, t)
  const line = (x: TownEvent) => `<li><a href="#" class="ev" data-e="${x.id}"><time>${x.day < 1 ? 'Years ago' : monthDay(x.day)}</time>${cap(x.gist)}.</a></li>`
  const chain: TownEvent[] = []
  for (let c = e.causes[0]; c !== undefined && chain.length < 14; c = w.event(c).causes[0]) chain.push(w.event(c))
  return `<div class="event"><button class="back" data-back>← Back</button><p class="kicker">${e.section}, ${fullDate(e.day)}</p><h2>${e.headline}</h2><p>${L(e.body)}</p>
    <h4>How it came to this</h4>${chain.length ? `<ol class="chain">${chain.reverse().map(line).join('')}<li class="here">${cap(e.gist)}.</li></ol>` : '<p class="empty">No earlier cause. It simply happened.</p>'}
    <h4>What it led to</h4>${e.effects.length ? `<ul class="chain">${e.effects.map(i => line(w.event(i))).join('')}</ul>` : '<p class="empty">Nothing, so far.</p>'}</div>`
}

export function lifeView(town: Town, r: Resident, place: string): string {
  const w = town.world
  const who = (x: Resident) => `<button class="name" data-r="${x.id}">${fullName(x)}</button>`
  const others = w.residents.filter(x => x !== r)
  const friends = others.filter(x => w.feeling(r, x) > 28 && !w.grudge(r, x)).sort((a, b) => w.feeling(r, b) - w.feeling(r, a)).slice(0, 5)
  const holds = w.grudges.filter(g => g.from === r.id).sort((a, b) => b.heat - a.heat), against = w.grudges.filter(g => g.to === r.id).sort((a, b) => b.heat - a.heat)
  const reason = (id: number, other: string) => `<li><button class="name" data-r="${other}">${fullName(w.get(other))}</button>, because <a href="#" class="why" data-e="${id}">${w.event(id).gistShort}</a>.</li>`
  const life = w.events.filter(e => e.actors.includes(r.id)).reverse()
  const bond = r.partner ? `${{ married: 'Married to', engaged: 'Engaged to', courting: 'Courting' }[r.bond ?? 'courting']} ${who(w.get(r.partner))}. ` : 'Single. '
  let month = ''
  return `<div class="life"><button class="back" data-back>← Back</button>
    <header><div class="pic">${portrait(r)}</div><div><h2>${fullName(r)}</h2><p>${r.age}, ${r.job}</p><p class="traits">${r.traits.map(cap).join(', ')}</p><p class="now">Now ${place === 'home' ? 'at home' : PLACE.get(place)!.at}</p></div></header>
    <p>${r.quirk}</p>
    <dl><dt>Wants</dt><dd>${cap(r.want)}.</dd><dt>Family</dt><dd>${bond}${r.kin.length ? `Related to ${r.kin.map(k => who(w.get(k))).join(' and ')}.` : ''}</dd>
    ${r.fame ? `<dt>Known for</dt><dd>${cap(r.fame.what)}.</dd>` : ''}
    <dt>Secret</dt><dd>${r.secretOut !== undefined ? `It is out: <a href="#" class="why" data-e="${r.secretOut}">${cap(r.first)} ${r.secret}</a>.` : 'Has one. Not yet known to this newspaper.'}</dd>
    ${friends.length ? `<dt>Fond of</dt><dd>${friends.map(who).join(', ')}</dd>` : ''}</dl>
    ${holds.length ? `<h4>Holds a grudge against</h4><ul class="grudges">${holds.map(g => reason(g.event, g.to)).join('')}</ul>` : ''}
    ${against.length ? `<h4>Is resented by</h4><ul class="grudges">${against.map(g => reason(g.event, g.from)).join('')}</ul>` : ''}
    <h4>Life story</h4><ol class="timeline">${life.map(e => {
      const m = e.day < 1 ? 'Before our records began' : monthDay(e.day)
      const head = m === month ? '' : `<li class="when">${(month = m)}</li>`
      const c = e.causes[0]
      return `${head}<li class="${e.weight >= 5 ? 'major' : ''}"><a href="#" class="ev" data-e="${e.id}">${cap(e.gist)}.</a>${c === undefined ? '' : `<p class="because">Because <a href="#" class="why" data-e="${c}">${w.event(c).gistShort}</a>.</p>`}</li>`
    }).join('') || '<li class="empty">Nothing yet. Give it a day.</li>'}</ol></div>`
}

export function logView(town: Town): string {
  const w = town.world
  const days = [...new Set(w.events.filter(e => e.day > 0).map(e => e.day))].slice(-7).reverse()
  return `<div class="log">${days.map(d => `<h4>${fullDate(d)}${d === w.day ? ', so far' : ''}</h4><ul>${w.events.filter(e => e.day === d).reverse().map(e => `<li class="${e.weight >= 5 ? 'major' : ''}"><a href="#" class="ev" data-e="${e.id}"><time>${String(e.hour).padStart(2, '0')}:00</time>${cap(e.gist)}.</a></li>`).join('')}</ul>`).join('')}</div>`
}
