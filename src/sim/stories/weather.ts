import { cap, num, say } from '../text.ts'
import type { Resident, TownEvent } from '../types.ts'
import type { Starter, Weather, World } from '../world.ts'

/**
 * Lucinda Fairweather's column. She is certain, cheerful and never at fault, and does not look out of the window.
 * Hamish Boyle sits in the bus shelter all day and knows what the weather is doing. She minds; he has no idea.
 */
const KINDS: Weather[] = ['clear', 'rain', 'fog', 'heat', 'storm', 'wind', 'snow']
const SKY: Record<Weather, { calls: string[]; was: string; saw: string }> = {
  clear: { was: 'was fine', saw: 'sunshine', calls: ['clear skies, and a general sense of having got away with it', 'sun until dusk, when it will be taken in', 'a fine day, suitable for things that have been put off', 'sunshine on both sides of the street, so there need be no unpleasantness'] },
  rain: { was: 'rained', saw: 'rain', calls: ['rain, chiefly on people', 'rain from ten, and then the same rain again', 'light rain, or heavy rain a little further away', 'showers, timed to coincide with washing'] },
  fog: { was: 'was foggy', saw: 'fog', calls: ['fog, thick enough to lean on', 'fog until noon, after which we shall see', 'mist in low places, and in anybody already inclined to it', 'fog, so that anybody not wishing to be spoken to should go out early'] },
  heat: { was: 'was hot', saw: 'heat', calls: ['unseasonable heat, with outbreaks of knees', 'heat, building to remarks about heat', 'a hot day, and a night spent on top of the covers', 'warmth of a kind that people will say is too much'] },
  storm: { was: 'stormed', saw: 'thunder', calls: ['storms, some of them personal', 'thunder at about four, and an apology at five', 'a storm, which should clear the air unless it is that sort of household', 'lightning, though not anywhere in particular'] },
  wind: { was: 'was windy', saw: 'wind', calls: ['strong winds, from the direction of Upper Wickling, who should be asked about it', 'wind, moving bins from those who have them to those who do not', 'gusts, so hats should be held or left at home', 'a stiff breeze, and doors closing in a way that will be misunderstood'] },
  snow: { was: 'snowed', saw: 'snow', calls: ['snow, settling on anyone who stands still', 'snow to the depth of a sensible shoe', 'snow by morning, and one person out in it with a shovel before everybody else', 'a light fall of snow, and a heavy fall of the postman'] },
}
const HEDGE = [
  'Tomorrow, {call}. {l} is certain.', '{l} foresees {call}. She has asked readers not to look out of the window until it is confirmed.', 'Tomorrow will bring {call}, according to a chart that {l} would not turn the right way up.',
  '“{call},” said {l}, tapping a barometer that is a clock.', 'Expect {call}. {l} has already dressed for it.', 'Tomorrow, {call}. This is not a guess, and {l} would like people to stop asking.',
  'The outlook is for {call}. {l} has had a feeling about it since Tuesday.', 'There will be {call}. {l} has told her mother.', 'Tomorrow, {call}. Those who remember what {l} said last week are asked to be fair.',
  '{l} has been through the figures twice, and prefers the first answer: {call}.', 'Tomorrow, {call}. {l} invites anyone who disagrees to say so now, and not afterwards.', 'We can look forward to {call}. {l} has underlined it.',
]
const WRONG = [
  'Today was forecast as {said}. It {was}.', 'It {was} today. {l} stands by her forecast, and would like a word with the day.', 'Today’s forecast of {said} has been moved to later in the week.', 'It {was} today, which {l} describes as the exception.',
  'Today should have been {said}. {l} did her part.', 'Yesterday {l} said {said}. She did not say where.', 'It is accepted that it {was} today. It is not accepted that anybody could have known.',
]
const RIGHT = [
  'Today’s forecast was correct. An inquiry has been opened.', 'Today’s forecast was correct. It has been sent to be framed.', '{l} was right about today, and has been walking up and down the high street since four.', 'Today’s forecast was correct, which makes {n} so far. {l} asked for that to be put first.',
  'Today was as forecast. {l} has had to go and sit down.', '{l} was right about today. She has asked for the weather to be kept as it is until people have seen it.', 'Today’s forecast was correct. The framer in Upper Wickling now knows {l} by name.',
]

/** One long grudge. Each part is a news story, and `asides` find their way into the forecast until the next. `gap` is days since the last part. */
interface Part { gap: [number, number]; at: string; h: string; b: string; g: string; heat?: number; every: number; asides: string[] }
export const GRUDGE: Part[] = [
  {
    gap: [1, 1], at: 'busstop', every: 6, heat: 40, h: 'Pensioner Asked Whether It Is Raining, Knows',
    b: 'Eleven people went home for a coat on Tuesday after asking {h} whether it was raining. {h.They} {h.was} in the bus shelter at the time and said that it was. {l}, whose forecast had been for something else, said that it was easy enough to get it right like that.',
    g: '{h} was asked whether it was raining, and knew, although {l} had forecast something else',
    asides: ['This forecast is prepared at a desk, by a person with a certificate.', 'It has been said in the town that one can simply go outside. One can. It is not a forecast.', 'For the avoidance of doubt, “it is coming down now” is not a forecast.', 'Some readers have obtained other information about today, by standing in it.', '{l} would point out that anybody can be right about the present.'],
  },
  {
    gap: [32, 40], at: 'busstop', every: 6, heat: 25, h: 'Queue at Bus Shelter Is Not for Bus',
    b: 'The queue at the bus shelter reached as far as the bank on Monday. Nobody in it wanted a bus. They were waiting to ask {h} about the weather. {h.They} told each of them that it would be about five minutes, thinking that they meant the 42, and nine took it to be about the rain and were quite right. {l} walked past the queue twice with a notebook, and has the names.',
    g: 'people queued at the bus shelter to ask {h} about the weather, and {l} took their names',
    asides: ['{l} has the names.', 'Nine residents went out on Monday without consulting this column. They know what happened to their hair.', 'A general outlook can be had only here. The gentleman in the bus shelter does not do a general outlook.', 'Two of the names have come in to apologise, and have been told what Thursday will be like.', 'It has been put to {l} that {h} is very obliging. She did not say that he was not.'],
  },
  {
    gap: [32, 40], at: 'paper', every: 6, heat: 25, h: 'Forecast to Cover Whole Town Except Bus Shelter',
    b: '{l} has withdrawn the weather from the bus shelter. From this week the forecast will apply to the whole of the town apart from an area seven feet by four. {l.They} said that the shelter had made its own arrangements. {h} was shown the map, and said that it was kind of {l.them} to put him on it.',
    g: '{l} stopped forecasting the weather for the bus shelter, where {h} was',
    asides: ['Bus shelter: no data.', 'Bus shelter: residents there are understood to have their own arrangements.', 'This forecast stops at the kerb outside the bus shelter and starts again on the other side.', 'Bus shelter: it is not for this column to say.', 'A reader asks what to wear if passing the bus shelter. {l} suggests that he cross the road.'],
  },
  {
    gap: [32, 40], at: 'post', every: 6, heat: 25, h: 'Card Congratulates Forecaster on Ten Minutes',
    b: '{h} has sent {l} a card to say that her forecast for Thursday was right from about ten to four until four o’clock. {h.They} had been out in it and thought that {l.they} would like to know. There is a robin on the front. {l} has asked {h.them} to put in writing what {h.they} meant by “about”.',
    g: '{h} sent {l} a card to say that she had been right for ten minutes',
    asides: ['A card has been received. {l} does not require encouragement.', 'A second card has been received. It says “Nearly”.', 'A third card has come. It has a drawing of Wednesday on it, and {l} accepts that it is a fair likeness.', 'There was no card today. {l} mentions this only because the post was early.', 'The cards are being kept as evidence. They are on the mantelpiece because that is where there is room.'],
  },
  {
    gap: [32, 40], at: 'hall', every: 6, heat: 25, h: 'Public Asked to Leave Weather to Professionals',
    b: '{l} has asked the council to rule that remarks about the weather be left to those qualified to make them. There is one such person. {h} said that it seemed very reasonable, and signed in support. {h.They} then remarked that it had turned out nice for it, and was asked to sit down.',
    g: '{l} asked for remarks about the weather to be left to her, and {h} signed in support',
    asides: ['Readers are thanked for not discussing today with one another.', 'Three people were heard on Friday to say “bit fresh”. It was a matter for this column.', 'Anyone who has noticed the weather should write to {l}, enclosing a stamp.', '“Turned out nice” is a conclusion, and {l} would like to see the working.', 'A man was overheard telling his dog that it looked like rain. The dog has been written to.'],
  },
  {
    gap: [32, 40], at: 'busstop', every: 6, heat: 25, h: 'Pensioner Says Nothing, Holds Out Hand',
    b: 'Not wishing to upset {l}, {h} has stopped telling people what the weather is doing. When asked, {h.they} {h.has} been holding a hand out of the bus shelter, looking at it, and putting it back in {h.their} pocket. People have found this clearer. {l} has been to see the hand, from across the road.',
    g: '{h} stopped talking about the weather to please {l}, and held out a hand instead',
    asides: ['A hand is not an instrument.', 'The hand was out at nine and in by ten. Readers may make of that what they like. Others have.', '{l} has been sent a photograph of the hand. It was wet, but it might have been washed.', '{l} held out her own hand on Tuesday, indoors, and noticed nothing.', 'The hand wore a glove today. It is felt that this was a remark.'],
  },
  {
    gap: [32, 40], at: 'square', every: 3, h: 'Washing Hung Out in Downpour, Out of Loyalty',
    b: '{l} put up a table in the square last Saturday, with a sign reading “Official”. The only person to come to it was {h}, who asked about Thursday. {l.They} told {h.them} that it would be fine. On Thursday {h.they} hung out {h.their} washing in a downpour, and stood beside it until four. {h.They} said that {h.they} had not liked to take it in where {l} might see.',
    g: '{h} hung out washing in a downpour because {l} had told him that it would be fine',
    asides: ['There was some washing out on Thursday. {l} saw it from the office, although she was not looking.', 'Readers are reminded that a forecast is only a forecast, and that nobody is obliged to stand in it.'],
  },
  {
    gap: [6, 8], at: 'busstop', every: 2, h: 'Bus Shelter Empty; Town Does Not Know What to Wear',
    b: '{h} is in bed with a cold, caught beside some washing. The bus shelter was empty on Monday, and people stood in front of it with a coat in each hand. Several went to ask {l}, who had been waiting for months to be asked. {l.They} told them that {l.they} did not know, and went home early.',
    g: '{h} was in bed with a cold, and {l} told people that she did not know what the weather would do',
    asides: ['Bus shelter: empty. Dry at the right-hand end, if anybody were thinking of going back to it.', 'Bus shelter: still empty. {l} has put a cushion on the seat to stop the damp.', 'If anyone is taking soup to {h}, they might mention that it is going to be mild. It is not, but they might mention it.'],
  },
  {
    gap: [6, 8], at: 'square', every: 2, h: 'Second Forecast Issued, for One House',
    b: 'A separate forecast has been going through {h}’s letter box every evening since {h.they} took to {h.their} bed. It is in {l}’s handwriting and says each time that tomorrow will be lovely. It has been wrong on all six days. {h} has kept them in order beside the bed, and says that they have done {h.them} more good than the medicine.',
    g: '{l} put a kinder forecast through {h}’s letter box every evening',
    asides: ['At {h}’s: fine again.', 'At {h}’s: sunshine, and no need to get up for it.', 'At {h}’s: lovely. Elsewhere, please see above.'],
  },
  {
    gap: [7, 9], at: 'busstop', every: 13, h: 'Forecaster Looks Out of Window',
    b: '{l} raised the blind beside {l.their} desk this morning and looked out of the window, to see whether there was anybody in the bus shelter. {h} was back in it. {h.They} waved. {l} could not help noticing, while {l.they} {l.was} there, that there was {saw}. {l.They} put it in the paper, and it was correct. {l.They} {l.has} had it framed, and {h} has hung it in the shelter, where it is right from time to time.',
    g: '{l} looked out of the window to see whether {h} was back, and so got the weather right',
    asides: ['Bus shelter: occupied.', '{h} has been consulted, and thinks that it will do as it likes.', 'Bus shelter: as elsewhere, but with better company.', '{h} asks us to add that it will be about five minutes.', '{l} and {h} differ about tomorrow, and have shaken hands on it. His was wet.', 'The blind is up on Mondays and Thursdays. On other days this column relies on experience.', 'A card has been received. It says “Spot on”, and gives the time.'],
  },
]

const people = (w: World) => ({ l: w.get('lucinda'), h: w.get('hamish') })
const LAST = GRUDGE.length - 1
const ILL = 7
/** Mr. Boyle does not go to the bus shelter while he has his cold. */
export const inBed = (w: World, r: Resident) => r.id === 'hamish' && (w.memo.get('weatherPart') === ILL || w.memo.get('weatherPart') === ILL + 1)

function carryOn(w: World, i: number, cause?: TownEvent): void {
  const p = GRUDGE[i]!, { l, h } = people(w)
  const e = w.emit({ kind: 'weather', section: i === 4 ? 'Council' : 'Society', place: p.at, who: { l, h }, vars: { saw: SKY[w.weather].saw }, head: p.h, body: p.b, gist: p.g, cause, weight: 7, about: 'the forecast', fame: 'the forecast' })
  w.memo.set('weatherPart', i)
  w.memo.set('weatherDay', w.day)
  if (p.heat) w.resent(l, h, e, p.heat)
  // Theirs is a quiet sort of quarrel, and is kept out of the ordinary feuds.
  w.memo.set('truce:hamish+lucinda', w.day + 200)
  if (i === 4) w.motions.unshift({ law: 'remarks about the weather must be left to those qualified', breach: 'remarking on the weather', by: l.id, cause: e.id })
  if (i === LAST) return w.forgive(l, h)
  w.later('weather', w.rng.int(...GRUDGE[i + 1]!.gap), () => carryOn(w, i + 1, e))
}
export const weather: Starter[] = [{ name: 'weather', rest: 0, weight: w => (w.day < 12 || w.memo.has('weatherPart') ? 0 : 20), run: w => carryOn(w, 0) }]

/** The forecast for tomorrow, what became of today's, and anything that is on her mind. */
export function forecast(w: World): string {
  const { l, h } = people(w)
  const print = (t: string, vars: Record<string, string | number> = {}) => say(t, { ...vars, l, h }, 'short', w.day)
  const actual = KINDS[w.memo.get('tomorrow') ?? 0]!
  const guess = w.rng.chance(0.06) ? actual : w.pick('guess', KINDS, k => k !== actual && (k !== 'snow' || w.rng.chance(0.3)))
  const before = w.memo.get('guessed')
  w.memo.set('guessed', KINDS.indexOf(guess))
  const right = () => { const n = (w.memo.get('rightForecasts') ?? 0) + 1; w.memo.set('rightForecasts', n); return num(n) }
  const call = cap(print(w.pick('hedge', HEDGE), { call: w.pick('call:' + guess, SKY[guess].calls) }))
  const part = w.memo.get('weatherPart')
  if (part === LAST && w.memo.get('weatherDay') === w.day) { right(); return `${call} ${print('There was {saw} today. {l} saw it.', { saw: SKY[w.weather].saw })}` }

  const said = before === undefined ? undefined : KINDS[before]!
  if (said === w.weather) return `${call} ${print(w.pick('right', RIGHT), { n: right() })}`
  const p = part === undefined ? undefined : GRUDGE[part]!
  const since = w.day - (w.memo.get('weatherDay') ?? 0)
  // Asides are printed once each, in order. After it is all over they may come round again, much later.
  const n = w.memo.get('aside:' + part) ?? 0
  if (p && since >= 1 && (n < p.asides.length || part === LAST) && w.every('aside', p.every)) {
    w.memo.set('aside:' + part, n + 1)
    return `${call} ${print(p.asides[n % p.asides.length]!)}`
  }
  return said && w.rng.chance(0.5) ? `${call} ${print(w.pick('wrong', WRONG), { said: said === 'clear' ? 'sunshine' : SKY[said].saw, was: SKY[w.weather].was })}` : call
}
