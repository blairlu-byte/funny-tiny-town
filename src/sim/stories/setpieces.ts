import type { Starter, World } from '../world.ts'
import type { Resident, Section, TownEvent } from '../types.ts'

/**
 * Long stories that happen to the whole town, each at most once a year.
 * `gap` is days since the previous part. `sour` makes one person resent another.
 */
interface Part { gap: number; at: string; s: Section; h: string; b: string; g: string; sour?: [string, string]; law?: [string, string, string] }
interface Saga { id: string; from: number; what: string; cast: (w: World) => Record<string, Resident>; parts: Part[] }

const any = (w: World, ...not: Resident[]) => w.someone(r => (w.isBusy(r) ? 0.2 : 1), not)
const SAGAS: Saga[] = [
  {
    id: 'hole', from: 3, what: 'the hole',
    cast: w => { const k = w.get('colin'), a = any(w, k), b = any(w, k, a); return { a, b, k } },
    parts: [
      { gap: 0, at: 'square', s: 'Town', h: 'Hole Appears in Square', b: 'A hole has appeared in the square. It is about the size of a hat. {a}, who found it, did so with a foot. The council is looking into it.', g: 'a hole appeared in the square, and {a} found it with a foot' },
      { gap: 3, at: 'square', s: 'Council', h: 'Nobody Admits to Hole', b: 'The council has written to every household asking whose hole it is. There were no replies. {k} has put a cone beside it, and overnight the hole grew by one cone.', g: '{k} put a cone beside the hole, and it took the cone' },
      { gap: 5, at: 'square', s: 'Town', h: 'Hole Now “Quite Popular”', b: 'People have begun meeting at the hole. {b} is selling refreshments beside it. {a}, who considers {a.themself} its discoverer, has asked for a percentage, and has had a card printed.', g: '{b} began selling refreshments at the hole, to {a}’s annoyance', sour: ['a', 'b'] },
      { gap: 5, at: 'hall', s: 'Council', h: 'Hole Granted Listed Status', b: 'The hole in the square has been listed as a structure of historic interest, on the application of {a}. It may not now be filled, altered or fallen into without consent. {k} fell into it at the ceremony, and has applied for retrospective permission.', g: 'the hole was given listed status, and {k} fell into it at the ceremony', law: ['a', 'the hole may not be criticised within its hearing', 'criticising the hole'] },
      { gap: 7, at: 'square', s: 'Town', h: 'Second Hole Found; First Hole “Not Threatened”', b: 'A second hole has opened near the bank. {b} says that it is the better hole. {a} has described it as derivative. Supporters of each have stopped using the other’s side of the square.', g: 'a second hole appeared, which {b} preferred to {a}’s', sour: ['a', 'b'] },
      { gap: 6, at: 'square', s: 'Town', h: 'Holes Meet', b: 'The two holes in the square joined up at about four o’clock this morning. The result is a tunnel, and at the other end of it was {b}, holding a cone. {a} and {b} have shaken hands inside. The post office has started using it for parcels.', g: 'the two holes joined up, and {a} and {b} shook hands in the tunnel' },
      { gap: 8, at: 'square', s: 'Town', h: 'Hole Filled In by Visitor Who Was “Only Trying to Help”', b: 'A man from Upper Wickling who was passing with a shovel has filled in the hole. It took him twenty minutes. A service of remembrance will be held on Sunday. {a} has asked to be left alone with the flat bit.', g: 'a passing man filled in the hole, and {a} asked to be left alone with the flat bit' },
    ],
  },
  {
    id: 'bus', from: 58, what: 'the arrival of the 42',
    cast: w => { const h = w.get('hamish'), g = w.get('gwendolyn'), a = any(w, h, g); return { h, g, a } },
    parts: [
      { gap: 0, at: 'post', s: 'Town', h: 'Letter Mentions Bus', b: 'A letter from the county, opened by {g} because it looked important, says that the number 42 may be “reinstated on a trial basis”. {h}, who has waited for it since 1994, was told at the shelter. He said that he had been about to give it another five minutes.', g: '{g} opened a letter saying that the 42 bus might come back' },
      { gap: 6, at: 'busstop', s: 'Town', h: 'Bus Shelter Cleaned; Pensioner Moved for First Time Since 1994', b: 'The bus shelter has been scrubbed ahead of the return of the 42. {h} was lifted out and put back facing the same way. Beneath him was a newspaper with news in it.', g: '{h} was lifted out of the bus shelter so that it could be cleaned' },
      { gap: 7, at: 'square', s: 'Town', h: 'Town Practises for Bus', b: 'A rehearsal for the arrival of the 42 was held on Sunday, with {a} as the bus. {h} put out his hand and {a} went straight past. {a} said that {a.they} had wanted it to be realistic.', g: '{a} played the part of the bus at a rehearsal and drove past {h}', sour: ['h', 'a'] },
      { gap: 6, at: 'busstop', s: 'Town', h: 'Bus Due Tomorrow; Band Booked', b: 'The number 42 will stop here tomorrow at 10.15, for the first time in over thirty years. The whole town is expected. {h} has had a haircut, and has the exact money, in coins that are no longer accepted.', g: 'the town prepared for the 42 to arrive at last' },
      { gap: 1, at: 'busstop', s: 'Town', h: 'Bus Comes', b: 'The 42 arrived today at 10.15, stopped, waited for one minute, and left. The band played. {h} was in the lavatory. He had been holding on since 1994, he said, and it had all seemed so certain.', g: 'the 42 came at last while {h} was in the lavatory' },
      { gap: 2, at: 'busstop', s: 'Society', h: 'Man Back at Bus Stop, “Encouraged”', b: '{h} was in his usual place at the shelter this morning. He said that he was not downhearted. It showed that there was a bus. The service has since been withdrawn, owing to a lack of passengers.', g: 'the 42 was withdrawn again for lack of passengers, and {h} went back to waiting' },
    ],
  },
  {
    id: 'clock', from: 3, what: 'the two times',
    cast: w => { const c = w.get('walter'), i = w.get('imogen'), a = any(w, c, i); return { c, i, a } },
    parts: [
      { gap: 0, at: 'square', s: 'Town', h: 'Town Has Two Times', b: 'The town clock and the clock in the launderette have been found to be seven minutes apart. {c}, who keeps the first, says that the second is fast. {i}, who owns the second, says that some of us have washing to get out.', g: '{c}’s clock and {i}’s clock were found to be seven minutes apart', sour: ['c', 'i'] },
      { gap: 4, at: 'square', s: 'Town', h: 'East Side Adopts Launderette Time', b: 'Everyone east of the square is now keeping Launderette Time, and everyone west of it Town Time. {a}, who lives on the line, has had two breakfasts and has missed one funeral twice.', g: 'the town divided into two time zones, with {a} living on the line' },
      { gap: 6, at: 'hall', s: 'Council', h: 'Council Meets Seven Minutes After Itself', b: 'Half of the council met last night and voted to adopt Town Time. The other half arrived seven minutes later and voted for Launderette Time. {c} and {i} have each thanked the council for its clear decision.', g: 'each half of the council voted for a different time, seven minutes apart' },
      { gap: 6, at: 'square', s: 'Town', h: 'Smugglers Exploit Seven Minutes', b: '{a} has been stopped carrying hot pies across the square from east to west, where they arrive before they were bought. {i} is calling for controls. {c} has bought a pie, and says that it was still going to be hot.', g: '{a} was caught smuggling pies between time zones' },
      { gap: 6, at: 'launderette', s: 'Town', h: 'Time Restored by Child With Telephone', b: 'A visiting child has looked up the time and found that both clocks are wrong, by an hour and ten minutes. {c} and {i} have asked the child to go home. They have agreed to be seven minutes apart from each other, but in private.', g: 'a child found that both {c}’s and {i}’s clocks were wrong' },
    ],
  },
  {
    id: 'inspector', from: 3, what: 'the inspector',
    cast: w => { const m = w.get(w.mayor), a = any(w, m), b = any(w, m, a); return { m, a, b } },
    parts: [
      { gap: 0, at: 'hall', s: 'Council', h: 'Secret Inspector Expected; Everyone Told', b: 'An inspector from the county is to visit the town in secret. {m} has asked residents to act naturally, and has circulated a list of how. {a} has been asked to stay in.', g: '{m} warned the town of a secret inspector and asked {a} to stay in', sour: ['a', 'm'] },
      { gap: 4, at: 'tearoom', s: 'Town', h: 'Stranger Seen Having Soup', b: 'A man nobody knows had soup at the tea room today and wrote something down. He has since been given a second soup, a room, the freedom of the town and {b}’s bicycle. He seems surprised by it.', g: 'a stranger was taken for the inspector and given {b}’s bicycle' },
      { gap: 3, at: 'square', s: 'Town', h: 'Visitor Shown Best Side of Everything', b: '{m} has taken the visitor around the town by a route that avoids most of it. A shop front was carried ahead of the party. The man asked where he could buy batteries, and was applauded.', g: '{m} led the supposed inspector around a carefully chosen part of the town' },
      { gap: 3, at: 'hall', s: 'Council', h: 'Inspector Turns Out to Be Man on Way to Coast', b: 'The guest of honour at last night’s banquet has explained that he sells batteries, or buys them, and had got off to be sick. He was sorry to leave. The actual inspector has been in the cell since Monday, on the word of {a}, for asking questions.', g: 'the real inspector was found in the cell, where {a} had had him put' },
      { gap: 4, at: 'hall', s: 'Council', h: 'Town Receives Inspector’s Report', b: 'The inspector’s report on the town has been published, and is one word long. {m} has put it on a sign at the edge of the town, as it can be read two ways. The word is “Unforgettable”.', g: 'the inspector described the town in one word, and {m} put it on a sign' },
    ],
  },
  {
    id: 'sign', from: 3, what: 'the fifty-first resident',
    cast: w => { const n = w.get('nigel'), v = w.get('vernon'), a = any(w, n, v); return { n, v, a } },
    parts: [
      { gap: 0, at: 'busstop', s: 'Town', h: 'Sign Says Population 51', b: 'The sign at the edge of the town, which gives the population as 50, was found this morning to say 51. {n} has counted everyone twice and makes it 50. {v} has advised residents to lock their doors, and to count who is inside first.', g: 'the town sign was changed to say 51, and {n} could find only 50 people' },
      { gap: 4, at: 'police', s: 'Constabulary', h: 'Search for Extra Person Narrows to Everyone', b: '{v} is leading a search for the fifty-first resident. Everyone has been asked to account for themselves. {a} was unable to, and has been put to one side.', g: '{v} searched for a fifty-first resident, and {a} could not account for {a.themself}', sour: ['a', 'v'] },
      { gap: 5, at: 'square', s: 'Town', h: 'Fifty-First Resident Receives Post', b: 'Four letters have arrived for the fifty-first resident, one of them from a dentist. {a} has offered to look after them. It is felt that whoever it is has been keeping up appearances better than some.', g: 'post began arriving for the fifty-first resident' },
      { gap: 5, at: 'hall', s: 'Council', h: 'Fifty-First Resident Elected to Committee', b: 'The fifty-first resident has been voted on to the drains committee in absence, by a wide margin. {n} said that they had a clean record and had never once interrupted. {a} came second.', g: 'the fifty-first resident was elected to the drains committee ahead of {a}' },
      { gap: 6, at: 'busstop', s: 'Town', h: 'Fifty-First Resident Was Fly', b: 'The mark on the town sign has been examined by {v} with a glass, and is a fly, which had died across the nought. {n} has removed it. The population is 50 again. A small number of people went to the funeral, and the dentist has been told.', g: 'the fifty-first resident turned out to be a fly on the sign' },
    ],
  },
  {
    id: 'twin', from: 8, what: 'the twinning',
    cast: w => { const m = w.get(w.mayor), a = any(w, m), b = any(w, m, a); return { m, a, b } },
    parts: [
      { gap: 0, at: 'hall', s: 'Council', h: 'Town to Be Twinned', b: '{m} has announced that the town is to be twinned with somewhere abroad. Eleven places were written to. One has replied, asking to be taken off the list, and talks are under way.', g: '{m} set about getting the town twinned' },
      { gap: 6, at: 'hall', s: 'Council', h: 'Twin Town Found; It Is Here', b: 'Owing to an error on a form filled in by {a}, the town has been twinned with itself. {m} has asked if it can be undone. It cannot, without the agreement of both towns.', g: '{a} filled in a form that twinned the town with itself', sour: ['m', 'a'] },
      { gap: 7, at: 'busstop', s: 'Society', h: 'Delegation Leaves for Twin Town, Arrives', b: 'A delegation of twelve set off yesterday to visit the twin town. They walked out past the bus shelter, turned round, and were met by {b} with flowers. {m} gave the same speech twice, once in each direction.', g: 'a delegation left to visit the twin town, turned round, and was met by {b}' },
      { gap: 6, at: 'square', s: 'Society', h: 'Visitors Find Twin Town “Rather Like Home, but Friendlier”', b: 'Members of the delegation have written warmly of their stay. {a} described the people as open and the food as familiar. Several of them have asked to extend their visit. {b} has noticed that they are eating a great deal.', g: 'visitors to the twin town, including {a}, found it friendlier than home' },
      { gap: 6, at: 'hall', s: 'Council', h: 'Twin Towns Fall Out', b: 'The twinning has been ended after a disagreement over which of the two towns is the elder. Letters were exchanged by hand. {m} has recalled the ambassador, {a}, who came down the stairs.', g: 'the town fell out with itself, and {a} was recalled as ambassador' },
    ],
  },
  {
    id: 'smell', from: 3, what: 'the smell',
    cast: w => { const s = w.get('stanley'), a = any(w, s), b = any(w, s, a); return { s, a, b } },
    parts: [
      { gap: 0, at: 'square', s: 'Town', h: 'Smell Reported', b: 'There is a smell. It was first noticed by {a} at about nine and is strongest by the post office. {s}, who is regarded as an expert, has described it as “not one of mine”.', g: '{a} noticed a smell' },
      { gap: 3, at: 'square', s: 'Town', h: 'Smell Moves East', b: 'The smell has left the post office and was at the bank by noon. {b} has been following it with a notebook. {a} would like it to be remembered who noticed it first.', g: 'the smell moved to the bank, followed by {b} with a notebook' },
      { gap: 4, at: 'pub', s: 'Society', h: 'Smell Divides Opinion', b: 'Half of the town now says that it rather likes the smell. {b} has called it “warm”. {a} finds it coarse, and has stopped going to houses where it is welcome.', g: '{a} and {b} fell out over whether the smell was pleasant', sour: ['a', 'b'] },
      { gap: 5, at: 'square', s: 'Business', h: 'Smell Bottled', b: '{b} has been selling the smell in jars at £2. It is described on the label as “evocative”. {s} bought one, opened it, and sat down on the kerb. He said that it reminded him of a Thursday.', g: '{b} sold the smell in jars, and {s} had to sit down' },
      { gap: 5, at: 'square', s: 'Town', h: 'Smell Gone; Town at Loose End', b: 'The smell has gone. It left between Tuesday night and Wednesday morning without a word. {a}, who had complained about it daily, has been seen standing outside the post office with {a.their} eyes shut.', g: 'the smell left, and {a} was found to miss it' },
    ],
  },
  {
    id: 'match', from: 12, what: 'the match with Upper Wickling',
    cast: w => { const m = w.get(w.mayor), a = any(w, m), b = any(w, m, a); return { m, a, b } },
    parts: [
      { gap: 0, at: 'square', s: 'Sport', h: 'Upper Wickling Issues Challenge', b: 'Upper Wickling has challenged the town to a football match. {m} accepted on everyone’s behalf before asking whether anybody could play. {a} once owned a ball, and is captain.', g: '{m} accepted a football challenge from Upper Wickling and made {a} captain' },
      { gap: 6, at: 'farm', s: 'Sport', h: 'Team Trains by Watching Cow', b: 'The town’s football team held its first training session on Tuesday. The ball was not found, and they watched a cow. {b} was dropped for asking which way they would be going. {a} has called spirits “present”.', g: '{a} dropped {b} from the football team for asking which way they were going', sour: ['b', 'a'] },
      { gap: 6, at: 'farm', s: 'Sport', h: 'Town Loses 14–0, Is Pleased With Second Half', b: 'The town was beaten 14–0 by Upper Wickling on Saturday. {a} praised the defence, which had been elsewhere. In the second half there was only one goal, as Upper Wickling had gone home and it was scored by {b}, against us, out of habit.', g: 'the town lost 14–0 to Upper Wickling, with {b} scoring the last one for the other side' },
      { gap: 4, at: 'hall', s: 'Sport', h: 'Victory Parade Held in Error', b: 'A victory parade for the football team went ahead yesterday, as {m} had booked it in advance and there was a deposit. {a} waved from a cart. By the end most people seemed to believe it, and a cup has been ordered.', g: '{m} held a victory parade for a 14–0 defeat' },
    ],
  },
  {
    id: 'legacy', from: 25, what: 'the legacy',
    cast: w => { const p = w.get('philippa'), a = any(w, p), b = any(w, p, a); return { p, a, b } },
    parts: [
      { gap: 0, at: 'hall', s: 'Courts', h: 'Stranger Leaves Town Fortune, With Condition', b: 'A woman nobody has heard of has left the town £9,000, {p} has announced. It is on condition that everyone is nice to one another for a week. {a} asked at once whether that included {b}.', g: 'a stranger left the town £9,000 on condition that everyone was nice for a week' },
      { gap: 2, at: 'square', s: 'Society', h: 'Niceness “Unbearable” by Second Day', b: 'It is the second day of the week of niceness, and four people are in the surgery. {a} told {b} that it was good to see {b.them}, and had to hold on to a railing. {p} is going about with a form.', g: '{a} told {b} that it was good to see {b.them}, for money' },
      { gap: 3, at: 'pub', s: 'Society', h: 'Residents Go to Upper Wickling to Be Rude', b: 'A number of residents have been going to Upper Wickling after dark to say what they think and come back. {b} was gone for three hours. {p} has ruled that it does not count if it is over the bridge.', g: '{b} went to Upper Wickling to be rude' },
      { gap: 2, at: 'hall', s: 'Courts', h: 'Fortune Lost at Ceremony to Collect It', b: 'The town came within four minutes of its £9,000 last night. {a} was thanking everybody when {b} said that it was “about time”. Statements were taken until midnight. The money goes to a donkey, which {p} says has always been very civil.', g: '{b} lost the town £9,000 with the words “about time”', sour: ['a', 'b'] },
    ],
  },
]

export function runSaga(w: World, id: string): void {
  const saga = SAGAS.find(s => s.id === id)!
  const cast = saga.cast(w)
  const next = (i: number, cause?: TownEvent) => {
    const p = saga.parts[i]!
    // The mayor may have changed since last time.
    const mayor = w.get(w.mayor)
    if (cast.m && cast.a !== mayor && cast.b !== mayor) cast.m = mayor
    const who = Object.fromEntries(Object.entries(cast).filter(([k]) => new RegExp(`\\{${k}[.}]`).test(p.b + p.g + p.h)))
    const first = Object.values(who)[0]
    const e = w.emit({ kind: 'saga', section: p.s, place: p.at, who, head: p.h, body: p.b, gist: p.g, cause, weight: 8, about: saga.what, fame: first ? saga.what : undefined })
    if (p.sour) w.resent(cast[p.sour[0]]!, cast[p.sour[1]]!, e, 40)
    if (p.law) w.motions.push({ by: cast[p.law[0]]!.id, law: p.law[1], breach: p.law[2], cause: e.id })
    if (saga.parts[i + 1]) w.later('saga', saga.parts[i + 1]!.gap, () => next(i + 1, e))
  }
  next(0)
}

export const setpieces: Starter[] = [{
  name: 'saga', rest: 21, weight: w => (w.day < 3 ? 0 : 3),
  run: w => {
    const day = ((w.day - 1) % 365) + 1
    const s = w.rng.weighted(SAGAS, s => (day >= s.from && w.day - (w.memo.get('saga:' + s.id) ?? -999) > 330 ? (s.id === 'bus' && day > 58 ? 5 : 1) : 0))
    if (s) { w.memo.set('saga:' + s.id, w.day); runSaga(w, s.id) }
  },
}]
