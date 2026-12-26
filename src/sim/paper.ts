import type { Paper, Resident, Story, TownEvent } from './types.ts'
import type { Weather, World } from './world.ts'
import { fullDate, whenPhrase } from './calendar.ts'
import { cap, fullName, num, say } from './text.ts'

const EARS = [
  'Price: 40p, or a good reason', 'Now with fewer staples', 'Read by nearly everyone who was in it', 'All of the news, and some of the names', 'Please rinse before recycling',
  'Winner, Best Newspaper (Street)', 'Two pages, on both sides', 'No refunds on opinions', 'If found, please finish', 'Accurate to the nearest person', 'Also suitable for chips', 'Incorporating the Pond Gazette',
  'The crossword is cancelled', 'Printed in one colour, by agreement', 'We were there, or were told about it',
]
const BACKGROUND = [
  'The matter dates to {day}, when {gist}.', 'Readers will recall that {when} {gist}.', 'It follows the events of {day}, when {gist}.', 'This newspaper has already reported that {gist}.',
  'The background is simple: {when}, {gist}.', 'It began {when}, when {gist}.', 'Relations had not been helped {when}, when {gist}.', 'None of this would have arisen had it not been for {day}, when {gist}.',
  'By way of explanation: {when}, {gist}.', 'Those keeping count will remember {day}, when {gist}.', 'It is not forgotten that {when} {gist}.',
]
const FOE = [
  '{c}, who has not spoken to {a.short} since {gist}, said that nobody could have seen it coming, and that {c.they} had.', '“I am the last person to say anything,” said {c}, who has been the first since {gist}.',
  'Asked to comment, {c} laughed for some time. It was {when} that {gist}.', '{c} said that {c.they} wished {a.short} well “in the general sense”. It will be remembered that {gist}.',
  '{c} has kept a file on {a.short} since {gist}, and asked us to wait while {c.they} fetched it.', '“There is a pattern,” said {c}, holding a diagram. {c.They} {c.has} been working on it since {gist}.',
  '{c} declined to be drawn, but was drawn anyway, on the subject of how {gist}.',
]
const FRIEND = [
  '{c} spoke up for {a.short}, saying that {a.they} had always been like this.', '“I stand by {a.first},” said {c}, from some way off.', '{c}, a friend, said that people did not see the {a.first} that {c.they} saw, and that this was probably for the best.',
  '{c} said that {a.short} meant well, and asked for that to be put in the present tense.', '“{a.first} is a good person,” said {c}, “and I would say so in a court, which I have been told may come up.”', '{c} has offered {a.short} support, a casserole and a lift to the county boundary.',
]
const LETTERS = [
  ['I read that {gist}. In my day we would have done this ourselves, and in the rain.', 'who had a day'], ['I see that {gist}. I was not consulted. I was in all afternoon.', 'still in'],
  ['With regard to the news that {gist}, may I ask what this will do to parking?', 'on foot'], ['So {gist}. I said this would happen. I have said that everything would happen, and I am gradually being proved right.', 'by post'],
  ['It is reported that {gist}. We have discussed it at home and are no longer discussing it.', 'spare room'], ['I note that {gist}. Is there a form for this, and if so, may I have two?', 'with own pen'],
  ['You say that {gist}. You do not say what anybody was wearing. I expect more from a newspaper.', 'a subscriber, in principle'], ['Can it really be true that {gist}? I ask only because I was standing next to it at the time and had assumed it was a rehearsal.', 'nearby'],
  ['I was sorry to learn that {gist}. I was sorrier to learn it from the paper around my fish.', 'after lunch'], ['Your report that {gist} was read aloud in our house. The dog left the room. He is not a political dog.', 'and dog'],
  ['It has come to my attention that {gist}. I wish to be clear that I am a different person.', 'a different person'], ['If it is now acceptable that {gist}, then I should like my 2006 caution looked at again.', 'patiently'],
  ['I understand that {gist}. I have written to my cousin in Upper Wickling about it. They have nothing like this. They have a swimming pool.', 'dry'], ['Regarding the fact that {gist}: good.', 'briefly'],
  ['I write to complain that {gist}, and that it was not on a day when I could come.', 'free most Thursdays'], ['I was pleased to see that {gist}. I had been looking for something to be against.', 'against'],
  ['Having learned that {gist}, I have moved my chair to a different window. Please print more news from the east side.', 'facing east'], ['A child asked me why {gist}. I told them it was the war. Please advise.', 'which war, unclear'],
  ['We learn that {gist}. I had just finished explaining to a visitor that this was a quiet place, and he has asked for his deposit back.', 'rooms from £4'],
  ['I have cut out your report that {gist} and put it with the others. The drawer no longer closes.', 'second drawer down'],
  ['I was not going to write, but my sister rang to ask if it was true that {gist}, and I had to say that I had only read the headline. Could the headlines be longer?', 'on the telephone'],
  ['Concerning the news that {gist}: I was the person in the background. I had only gone out for bread.', 'in the background'],
  ['You report that {gist}. I would point out that the same thing happened in 1974 and nobody was given a photograph.', 'overlooked'],
  ['I am told that {gist}. I have crossed two people off my list, and put one back on.', 'keeper of a list'],
  ['It seems that {gist}. I had a feeling on the Monday, and told the milkman, who will bear me out if you catch him before six.', 'ask the milkman'],
  ['Since it became known that {gist}, three people have stopped me to ask what I think. I should like to thank all three.', 'available'],
  ['So we are to understand that {gist}. I have waited a day before writing, in order to be calm, and I find that it has not worked.', 'after a day'],
  ['I saw that {gist}, and thought that it was a shame about the weather.', 'missing the point, I am told'],
] as const
const CORRECTIONS = [
  'We reported yesterday that {gist}. {a} has asked us to add “allegedly”, and to say it in a certain voice.', 'In yesterday’s edition we said that {gist}. This was correct. We apologise for any surprise.',
  'Yesterday’s photograph of {a} was of a gate. We are sorry for the distress caused to the owner of the gate.', 'We gave {a}’s age yesterday. We have been asked not to do so again, and will now do it every time.',
  '{a} wishes it to be known that {a.they} {a.was} misquoted yesterday. {a.They} did not say “no comment”. {a.They} said nothing, and we should have put that.', 'An item yesterday concerning {a} should have been in the section below.',
  'Owing to an error, yesterday’s report on {a} contained both sides of the story.', 'We described {a} yesterday as “available for comment”. {a.They} {a.was} merely nearby.', 'Yesterday we spelled {a}’s name correctly. This was an oversight by a new member of staff.',
  'A caption yesterday read “{a}, left”. {a} had not left.', 'We have been asked by {a} to print a retraction. We have looked at yesterday’s paper and cannot decide which part {a.they} {a.has} in mind.', 'Yesterday’s report that {gist} has been described by {a} as “broadly true, which is the problem”.',
]
/** People with a reason. No puns: see HUMOR.md. */
const ADS = [
  'FOR SALE: Bath. Used weekly. Some of the water included.', 'FOR SALE: Half a tandem. The front.', 'WANTED: The person who whistles. This is not a job advertisement.',
  'FREE TO GOOD HOME: Accordion. Free to bad home. Free to anyone.', 'LESSONS: French, or something similar. Evenings.', 'FOUND: Glove. Will swap for the other one.',
  'TO LET: Room with a view of another room.', 'WANTED: Second-hand ladder, for a man who is already up there.', 'THANK YOU to the stranger who pushed my car on Tuesday. It was parked.',
  'WANTED: Four chairs, to go with a table I have been promised.', 'FOR SALE: Box of keys. No doors.', 'WANTED: Quiet lodger. The last one was quiet but it turned out he had left.',
  'LOST: Blue scarf, in Mill Lane. I have since seen it on somebody and it suits them. No action needed.', 'WANTED: Person to come with me to return a casserole dish. I do not want to go on my own.', 'FOUND: Shopping list. You have forgotten eggs.',
  'FOR SALE: Brass number 7. We are at number 9. It was reduced.', 'TO THE PERSON who returned my trowel: I had not lent it to you. Thank you.', 'WANTED: Fourth for whist. Must not be my brother-in-law. He knows about this advertisement.',
  'FOR SALE: Child’s bicycle. The child is thirty-one and has been told.', 'FOR SALE: Wallpaper, six rolls. We needed seven.', 'WANTED: Wallpaper, one roll, to go with six.',
  'NOTICE: Would the winner of the church raffle please collect the prize. It was a trifle.', 'FOR SALE: Clock. Keeps very good time. We have found it tiring.', 'LOST: Black umbrella, on the only dry day this month. I am aware of how that sounds.',
  'FREE: Piano. It is upstairs. It was upstairs when we came.', 'WANTED: Name of a plumber, other than the plumber.', 'FOR SALE: Garden gate and one hinge. The other hinge is with solicitors.',
  'TO WHOEVER PRUNED MY ROSES: They have never looked better. Please do not do it again.', 'FOR SALE: Exercise bicycle. Has had a coat on it since January. Coat not included, as I have got used to where it is.', 'BRIDGE: There is a place at our table on Wednesdays, following a remark.',
  'WANTED: The owner of the grey cat. He is not lost. I should just like to know what he is called.', 'FOR SALE: Suit. Worn to one interview, and then to the same interview again.', 'FOUND: Spectacles, on the wall by the post office. They are better than mine, so please be quick.',
  'REGARDING THE WARDROBE advertised last week: I said that it did not come apart. It has come apart.', 'FOR SALE: Dinner service for twelve, less one plate. We know who it was and he is very sorry.', 'WANTED: Shed, the same size as the one my neighbour has just put up, or slightly larger.',
  'TO LET: Garage. Would suit small car, or one person wanting an hour to himself.', 'FOR SALE: Caravan. Has been to Wales and does not need to go again.', 'THANK YOU to all who came to my retirement party. I shall be back at work on Monday.',
  'WILL SWAP: Two tickets for the Playhouse, for one.', 'WANTED: Lift to Upper Wickling on Thursdays. I would rather not be asked on the way what it is for.', 'WANTED: My own spare key, from whoever I gave it to. I remember that I chose carefully.',
  'LOST: One earring, of no value. I had said at the time that I would lose it, and would like it back before my sister hears.', 'FREE: Marrows. On the wall outside. You need not knock. Please take two.', 'FOR SALE: Fish tank. Fish available separately, after a short conversation.',
  'WANTED: Somebody to teach my husband to whistle something else.', 'FOR SALE: Tent. Sleeps four. Two of the four are no longer in touch.', 'NOTICE: The person who has been leaving marrows on my step has been seen.',
]

const SKY: Record<Weather, { call: string; was: string }> = {
  clear: { call: 'clear skies, and a general sense of having got away with it', was: 'was fine' }, rain: { call: 'rain, chiefly on people', was: 'rained' }, fog: { call: 'fog, thick enough to lean on', was: 'was foggy' },
  heat: { call: 'unseasonable heat, with outbreaks of knees', was: 'was hot' }, storm: { call: 'storms, some of them personal', was: 'stormed' }, wind: { call: 'strong winds, from the direction of Upper Wickling, who should be asked about it', was: 'was windy' },
  snow: { call: 'snow, settling on anyone who stands still', was: 'snowed' },
}
const HEDGE = ['Tomorrow, {call}. Ms. Fairweather is certain.', 'Ms. Fairweather foresees {call}. She has asked readers not to look out of the window until it is confirmed.', 'Expect {call}, or its opposite.', 'Tomorrow will bring {call}, according to a chart that Ms. Fairweather would not turn the right way up.', '“{call},” said Ms. Fairweather, tapping a barometer that is a clock.']

const isMinor = (e: TownEvent) => e.weight < 3

export function publish(w: World, today: TownEvent[]): Paper {
  const day = w.day
  // Letters have a page of their own.
  const ranked = today.filter(e => e.kind !== 'letter').sort((a, b) => b.weight - a.weight || a.id - b.id)
  const main: TownEvent[] = []
  const faces = new Map<string, number>()
  for (const e of ranked) {
    if (main.length >= 5 || (isMinor(e) && main.length > 0)) break
    // The same person may not dominate the front page unless there is little else.
    if (main.length && e.actors.some(a => (faces.get(a) ?? 0) >= 2) && ranked.length > 5) continue
    main.push(e)
    for (const a of e.actors) faces.set(a, (faces.get(a) ?? 0) + 1)
  }
  let backgrounds = 0
  const story = (e: TownEvent, i: number): Story => {
    const s: Story = { section: e.section, headline: e.headline, body: e.body, event: e.id }
    const cause = e.causes.map(c => w.event(c)).find(c => c.day < day)
    // Long-memory stories give their own dates.
    if (cause && backgrounds < 3 && e.kind !== 'memory') {
      backgrounds++
      const when = whenPhrase(cause.day, day)
      s.background = say(w.pick('background', BACKGROUND, t => cause.day >= 1 || !t.includes('{day}')), { when, day: when.replace(/^on /, ''), gist: cause.gistShort }, 'short', day)
    }
    if (i === 0 && e.actors.length) {
      const c = comment(w, e)
      if (c) s.body += '\n' + c
    }
    return s
  }
  const [lead, ...stories] = main.map(story)
  if (!lead) throw new Error(`Nothing happened on day ${day}`)
  const briefs = ranked.filter(e => !main.includes(e)).slice(0, 7).map(e => ({ text: cap(e.gist) + '.', event: e.id }))

  const letters = w.desk.letters.splice(0, 2)
  const topics = [...main, ...w.events.filter(e => e.day === day - 1 && e.weight >= 5)].filter(e => e.actors.length && !letters.some(l => l.event === e.id))
  for (let n = letters.length ? 0 : 1; n > 0 && topics.length; n--) {
    const e = topics.splice(w.rng.int(0, topics.length - 1), 1)[0]!
    const from = w.someone(r => (e.actors.includes(r.id) || r.id === 'marjorie' ? 0 : w.like('nosy', 'pedantic', 'petty', 'proud')(r)), [])
    const [text, tag] = w.pick('letter', LETTERS)
    letters.push({ from: from.id, text: say(text, { gist: e.gist }, 'short', day), signed: `${fullName(from)}, ${tag}`, event: e.id })
  }

  const corrections = w.desk.corrections.splice(0, 2)
  const last = w.events.filter(e => e.day === day - 1 && e.weight >= 4 && e.actors.length)
  if (!corrections.length && last.length && w.rng.chance(0.55)) {
    const e = last[w.rng.int(0, last.length - 1)]!
    const a = w.get(e.actors[0]!)
    corrections.push(say(w.pick('correction', CORRECTIONS), { a, gist: e.gist }, 'short', day))
  }

  const classifieds = w.desk.classifieds.splice(0, 3)
  while (classifieds.length < 3) classifieds.push(w.pick('ad', ADS))

  return {
    day, date: fullDate(day), ear: w.pick('ear', EARS), lead, stories, briefs, letters, classifieds, corrections,
    forecast: forecast(w), figures: figures(w),
  }
}

/** Someone with an existing opinion of the lead story's subject is asked for it. */
function comment(w: World, e: TownEvent): string | undefined {
  const a = w.get(e.actors[0]!)
  const involved = e.actors.map(id => w.get(id))
  const g = w.rng.weighted(w.grudges, x => (x.to === a.id && !e.actors.includes(x.from) && x.event !== e.id && !e.causes.includes(x.event) ? x.heat : 0))
  if (g) {
    const old = w.event(g.event)
    const text = w.pick('foe', FOE, t => !t.includes('{when}') || old.day < w.day)
    return say(text, { a, c: w.get(g.from), gist: old.gistShort, when: whenPhrase(old.day, w.day) }, 'body', w.day)
  }
  const c = w.maybe((r: Resident) => Math.max(0, w.feeling(r, a) - 25), involved)
  return c && w.rng.chance(0.6) ? say(w.pick('friend', FRIEND), { a, c }, 'body', w.day) : undefined
}

function forecast(w: World): string {
  const next = w.memo.get('tomorrow') ?? 0
  const kinds = Object.keys(SKY) as Weather[]
  const actual = kinds[next]!
  const guess = w.rng.chance(0.06) ? actual : w.pick('guess', kinds, k => k !== actual && (k !== 'snow' || w.rng.chance(0.3)))
  const before = w.memo.get('guessed')
  w.memo.set('guessed', kinds.indexOf(guess))
  let review = ''
  if (before !== undefined) {
    const said = kinds[before]!
    if (said === w.weather) { review = ' Today’s forecast was correct. An inquiry has been opened.'; w.memo.set('rightForecasts', (w.memo.get('rightForecasts') ?? 0) + 1) }
    else if (w.rng.chance(0.5)) review = ` Today was forecast as ${said === 'clear' ? 'fine' : said}. It ${SKY[w.weather].was}.`
  }
  return cap(w.pick('hedge', HEDGE).replace('{call}', SKY[guess].call)).replace(/^“(\p{Ll})/u, (_, c: string) => '“' + c.toUpperCase()) + review
}

function figures(w: World): Paper['figures'] {
  const pool = [
    { label: 'Grudges outstanding', value: String(w.grudges.length) },
    { label: 'Bylaws in force', value: String(w.laws.length) },
    { label: 'Bylaws understood', value: String(Math.min(w.laws.length, 1)) },
    { label: 'Days waited for the 42', value: (9860 + w.day).toLocaleString('en-GB') },
    { label: 'Population', value: '50' },
    { label: 'Correct forecasts to date', value: num(w.memo.get('rightForecasts') ?? 0) },
    { label: 'Secrets now known', value: String(w.residents.filter(r => r.secretOut).length) },
  ]
  return [pool[0]!, pool[1]!, pool[2 + (w.day % 5)]!]
}

export function paperToText(p: Paper): string {
  const s = (x: Story) => `[${x.section}] ${x.headline.toUpperCase()}\n${x.body}${x.background ? `\n~ ${x.background}` : ''}\n`
  return [
    `======== THE NETHER WICKLING OBSERVER ======== Day ${p.day}, ${p.date} (${p.ear})`, s(p.lead), ...p.stories.map(s),
    p.briefs.length ? 'IN BRIEF\n' + p.briefs.map(b => '- ' + b.text).join('\n') : '', ...p.letters.map(l => `LETTER: ${l.text} — ${l.signed}`),
    ...p.classifieds.map(c => `AD: ${c}`), ...p.corrections.map(c => `CORRECTION: ${c}`), `WEATHER: ${p.forecast}`, p.figures.map(f => `${f.label}: ${f.value}`).join(' | '), '',
  ].filter(Boolean).join('\n')
}
