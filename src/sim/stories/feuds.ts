import type { Grudge, Resident } from '../types.ts'
import type { Starter, World } from '../world.ts'
import { goToCourt } from './court.ts'
import { fallFor, suited } from './romance.ts'
import { discover } from './secrets.ts'
import { lend } from './lending.ts'
import { rumour } from './rumours.ts'
import { SIGNATURES } from './signatures.ts'

interface Act { h: string; b: string; g: string; at?: string; heat?: number; ad?: string }

/** {a} retaliates against {b}. */
export const ACTS: Act[] = [
  { h: '{a} Returns {b}’s Greeting Unopened', b: '{a} was wished good morning by {b} in the square and gave it back. Witnesses said {b} was left holding it for some time. {a} said later that it had not been a good morning, and that {a.they} had records.', g: '{a} returned a “good morning” to {b}, unused' },
  { h: 'Hedge Trimmed Into Likeness', b: '{a} has cut {a.their} hedge into the shape of {b}. It is not flattering, but {b} stopped to look at it and straightened {b.their} back. Seen from the road, the hedge appears to be apologising.', g: '{a} trimmed a hedge into an unflattering likeness of {b}' },
  { h: 'Card Expresses Limited Sympathy', b: '{b} has received a card from {a} reading “Sorry for your loss”. {b} has not lost anything. {b.They} {b.has} since checked the house twice, and {b.is} sleeping in the hall with the valuables.', g: '{a} sent {b} a sympathy card for a loss that had not happened yet' },
  { h: 'Bin Moved Four Inches', b: 'The bin outside {b}’s house has moved four inches to the left each night this week. {a} was asked about it and said that bins do what they like. By Thursday it is expected to belong to next door.', g: '{a} moved {b}’s bin four inches a night until it belonged to somebody else', heat: 20 },
  { h: 'Bench Dedicated to Memory of Person Using It', b: '{a} has had a brass plaque fixed to a bench in memory of {b}, who is alive and was sitting on it. {b} asked for its removal. {a} replied that it was only a matter of time and that brass is not cheap.', g: '{a} put up a memorial plaque to {b}, who was sitting underneath it', heat: 30 },
  { h: 'Rival Birthday Declared', b: '{a} has announced a party for the same evening as {b}’s birthday. {a.Their} own birthday is in five months, but {a.they} said it had been “brought forward due to demand”. Eleven people attended both, by running.', g: '{a} held a rival birthday party on {b}’s birthday' },
  { h: 'Song Requested for {b}', b: 'A request was made in the Reasonable Swan last night for a song “for {b.first}, who knows why”. The song was about a drain. {a} was seen mouthing the words. {b} finished {b.their} drink standing up.', g: '{a} dedicated a song about a drain to {b}', at: 'pub' },
  { h: 'Anonymous Note Signed', b: '{b} has received an anonymous note calling {b.them} “a disappointing neighbour”. It was signed by {a}, who explained that {a.they} had wanted to be anonymous but also to be given credit.', g: '{a} sent {b} an anonymous note, and signed it' },
  { h: 'Gnome Taken Hostage', b: 'A garden gnome belonging to {b} has been replaced by a photograph of the gnome beside today’s newspaper. {a} has not claimed responsibility but did buy two copies. The gnome appears calm.', g: '{a} took {b}’s gnome hostage', heat: 32, ad: 'TO WHOEVER HAS THE GNOME: He does not like the cold. Please turn him round at midday. {b}.' },
  { h: 'Wall Built Along Conversation', b: '{a} has begun building a wall between {a.themself} and {b}. As they live on different streets, it is being built in the pub. It is at present two bricks high, and is being used for drinks.', g: '{a} began building a wall between {a.themself} and {b} in the pub', at: 'pub' },
  { h: 'Recipe Published Without Warning', b: '{a} has pinned {b}’s private recipe for gravy to the door of the town hall. It consists of one word. {b} said the word had been in {b.their} family for generations and that {b.they} would now have to think of another.', g: '{a} published {b}’s secret gravy recipe on the town hall door', at: 'hall', heat: 30 },
  { h: 'Umbrella Lent With Conditions', b: 'During a dry spell, {a} lent {b} an umbrella, with ceremony, in front of people. It rained later, and {a} asked for it back. The exchange took place in the middle of the road and only one of them was dry.', g: '{a} lent {b} an umbrella and recalled it when it rained' },
  { h: 'Scarecrow Dressed in {b.role}’s Clothes', b: 'A scarecrow at the allotments has been dressed to look like {b}. Birds have been landing on it. {a}, who made it, said that this was the whole point, and that {a.they} would let people work out what the point was.', g: '{a} dressed a scarecrow as {b}, and birds landed on it', at: 'allotments' },
  { h: 'Library Book Annotated', b: '{b} borrowed a mystery from the library to find that {a} had been through it first, underlining every appearance of the murderer and writing “like someone we know” beside each. {b} read on regardless and was dismayed by the ending.', g: '{a} annotated a murder mystery for {b}’s attention', at: 'library' },
  { h: 'Pub Quiz Contains Questions on {b}', b: 'Round four of the pub quiz, set by {a}, was entitled “Mistakes of {b.first} {b.last}”. The average score was nine out of ten. {b} scored six and has asked to see the answers.', g: '{a} set a quiz round on the mistakes of {b}, who scored six', at: 'pub', heat: 30 },
  { h: 'Trumpet Bought', b: '{a} has bought a trumpet. {a.They} cannot play it, {a.has} no plans to learn, and {a.has} moved {a.their} chair to the wall nearest {b}. {a} described the instrument as “an investment”.', g: '{a} bought a trumpet for use near {b}', ad: 'WANTED: Trumpet lessons. Need not be successful. {a}.' },
  { h: 'Loyalty Card Revoked', b: '{b}, who was one stamp short of a free hot drink at the tea room, has had {b.their} loyalty card declared void after {a} reported that {b.they} had “not meant it”. The card has been framed by one party and mourned by the other.', g: '{a} had {b}’s loyalty card voided one stamp from the end', at: 'tearoom', heat: 34 },
  { h: 'Minute’s Silence Held at {b}', b: '{a} held a minute’s silence today in front of {b}. {b} asked who had died. {a} looked at {b.them} until the minute was up, and then for a second minute, which observers felt was unnecessary.', g: '{a} held a minute’s silence at {b}' },
  { h: 'Weeds Delivered With Ribbon', b: '{b} has been sent a bouquet of weeds by {a}. The florist confirmed that they were in season. {b} has put them in water out of spite and they are doing extremely well.', g: '{a} sent {b} a bouquet of weeds, which thrived', at: 'florist' },
  { h: 'Petition Launched Against {b}', b: '{a} is collecting signatures for a petition which reads, in full, “{b.first} {b.last}”. It does not say what should be done. It has fifty-two signatures in a town of fifty, one of which is {b}’s, who signed out of politeness.', g: '{a} started a petition against {b}, who politely signed it', at: 'square', heat: 26 },
  { h: 'Apology Delivered in Wrong Tone', b: '{a} apologised to {b} today in a voice that was described by bystanders as “a second offence”. {b} has asked for the apology to be withdrawn and for the original insult to be reinstated.', g: '{a} apologised to {b} in a way that made things worse', heat: 22 },
  { h: 'Shortcut Closed to One Person', b: '{a} has put a gate across the path beside {a.their} house, with a sign reading “Open to all”, and beneath it a drawing of {b} with a line through it. {b} said the drawing was good and that this was what hurt.', g: '{a} closed a footpath to {b} alone' },
  { h: 'Goose Pointed at {b.role}', b: '{a} is alleged to have introduced the town goose to a photograph of {b}. The goose has since followed {b.them} to work twice. {a} said that the goose had always been a good judge of people.', g: '{a} showed the goose a photograph of {b}', at: 'pond', heat: 30 },
  { h: 'Chair Reserved for {b}, Then Removed', b: 'A chair marked “Reserved for {b.first}” was placed in the front row at a talk in the library. When {b} arrived, {a} carried it out past {b.them}, slowly. The talk was about hospitality.', g: '{a} reserved a chair for {b} in order to take it away', at: 'library' },
  { h: 'Neighbour’s Potatoes Counted Aloud', b: '{a} stood at the edge of {b}’s plot this morning and counted {b.their} potatoes in a loud voice, stopping at seven and sighing. {b} has nine. {b.They} {b.has} asked the allotment committee for a ruling on sighing.', g: '{a} counted {b}’s potatoes aloud and sighed', at: 'allotments' },
  { h: 'Portrait Unveiled of {b}’s Worst Side', b: '{a} has unveiled a portrait of {b}, painted from behind and from memory. It is entitled “Going, At Last”. {b} has offered £10 for it, then £12 for it not to be seen by {b.their} mother.', g: '{a} painted {b} from behind and called it “Going, At Last”', at: 'square', heat: 28 },
]

const PEACE: Act[] = [
  { h: '{a} and {b} Reconciled by Shelf', b: '{a} and {b} have ended their dispute after both reached for the same tin and were pinned together by the shelf. They had forty minutes in which to talk. The tin was peaches. They are to share custody.', g: '{a} and {b} made peace while trapped under a shelf', at: 'oddys' },
  { h: 'Feud Ends Over Mutual Dislike of Third Party', b: '{a} and {b} are friends again, having found that neither of them can stand {c}. They spoke warmly for two hours. {c} was not told, and read it here.', g: '{a} and {b} were reconciled by a shared dislike of {c}' },
  { h: 'Neither Side Can Recall Point of Dispute', b: '{a} and {b} met to settle their differences and found that each had been relying on the other to remember what they were. The clerk offered to look it up. Both said, quickly, that there was no need.', g: '{a} and {b} forgot what they were arguing about' },
  { h: 'Truce Signed on Napkin', b: '{a} and {b} have signed a truce on a napkin in the tea room. Under its terms they will nod, but not first. {c} acted as witness, and then used the napkin.', g: '{a} and {b} signed a truce on a napkin, which {c} then used', at: 'tearoom' },
  { h: 'Rivals Stuck in Same Fog', b: '{a} and {b} walked home together in poor visibility, each believing the other to be somebody nicer. By the time this was cleared up they had agreed to go fishing. Neither owns a rod.', g: '{a} and {b} became friends in fog, by mistake' },
  { h: 'Apology Arrives by Post, Eleven Days Late', b: 'A long-running dispute has ended with the delivery of a letter of apology from {a} to {b}, which had been behind a radiator. In the meantime {b} had written a much ruder one. {b.They} {b.is} now racing it to the house.', g: '{a}’s lost letter of apology finally reached {b}', at: 'post' },
  { h: 'Hug Reported', b: '{a} and {b} are reported to have hugged outside the bank at about four o’clock. It lasted two seconds, and both have asked us to say that it was windy.', g: '{a} and {b} hugged outside the bank and blamed the wind', at: 'bank' },
  { h: 'Peace Talks Succeed After Mediator Leaves', b: 'Talks between {a} and {b}, chaired by {c}, broke down at noon. {c} then went home, at which point both sides relaxed and agreed that {c} had been the difficult one. All matters are now settled.', g: '{a} and {b} made peace the moment their mediator, {c}, went home', at: 'hall' },
  { h: 'Old Enemies Share Bench', b: '{a} and {b} sat on the same bench for an hour this afternoon, after each refused to be the one to get up. At about the fifty-minute mark, one of them laughed. It has not been established which.', g: '{a} and {b} outsat each other on a bench until one of them laughed', at: 'square' },
  { h: 'Feud Suspended for Football', b: 'Hostilities between {a} and {b} were suspended for a kickabout in the square and have not resumed, as nobody can find where they were left. {c}, in goal, let in nineteen and is now blamed by both.', g: '{a} and {b} suspended their feud for football and could not find it afterwards', at: 'square' },
  { h: '{a} Saves {b} From Swan', b: '{a} has pulled {b} out of the pond, where {b.they} had been cornered by a swan. {b} thanked {a.them}. {a} said that {a.they} had been hoping to do it to {b.them} personally, and then found that {a.they} had not.', g: '{a} rescued {b} from a swan, and the feud did not survive it', at: 'pond' },
  { h: 'Two Residents Discover Same Hobby, Same Shame', b: '{a} and {b} have each been found to collect other towns’ bus tickets, in secret. They were introduced by a dealer. All previous remarks have been withdrawn, and a swap is planned.', g: '{a} and {b} ended their feud over a shared collection of bus tickets', at: 'busstop' },
  { h: 'Grievance Expires', b: 'The grievance between {a} and {b} has lapsed under a rule, found by the clerk, that they must be renewed yearly. Neither had the form. They shook hands at the counter and were told to move along.', g: 'the grievance between {a} and {b} expired because neither renewed it', at: 'hall' },
  { h: '{b} Wins Feud by Being Nice', b: '{b} has ended a dispute with {a} by agreeing with everything {a.they} said. {a} kept it up until about four o’clock. {a.They} {a.was} last seen carrying {b}’s shopping and looking back at the day for where it turned.', g: '{b} defeated {a} by agreeing with {a.them}' },
  { h: 'Rivals Accidentally Send Each Other Same Card', b: '{a} and {b} have each received a card from the other showing a badger and the words “Let’s say no more”. The shop had only the one design. Both consider it a sign, and the shop considers it two sales.', g: '{a} and {b} sent each other the same badger card and called it off', at: 'post' },
  { h: 'Long Dispute Settled by Child', b: 'A child asked {a} and {b} why they were not friends. Each explained it, in full, and heard how it sounded. They have agreed never to speak of it again and to avoid the child.', g: 'a child asked {a} and {b} why they were not friends, and they had no answer', at: 'school' },
]

const SIDES = [
  { h: '{c} Takes Side; Regrets Side', b: '{c} has come out in support of {a} in the dispute with {b}, saying that right was right. {c.They} {c.was} then told what it was about, and has asked whether it is too late to be on the bench.', g: '{c} took {a}’s side against {b} before asking what it was about' },
  { h: 'Dispute Spreads to {c}', b: '{b} has stopped speaking to {c}, who was seen laughing near {a}. {c} said that it was about something else. {b} has asked {c.them} to prove it by not laughing for a fortnight.', g: '{b} stopped speaking to {c} for laughing near {a}' },
  { h: 'Seating Plan Redrawn at the Swan', b: 'The Reasonable Swan has been divided down the middle to keep {a} and {b} apart. {c} finds that {c.their} usual stool is on the border and has to be stamped on the way to the lavatory.', g: 'the pub was partitioned between {a} and {b}, with {c}’s stool on the border' },
  { h: 'Go-Between Goes Off Script', b: '{c}, who has been carrying messages between {a} and {b}, admits to having improved some of them. Neither had in fact called the other a turnip. {c} said that the originals had lacked drive.', g: '{c} was found to have been improving the insults sent between {a} and {b}' },
  { h: '{c} Sells Badges for Both Sides', b: '{c} is selling badges in support of {a}, and other badges in support of {b}, from the same tray. Sales are level. {b} has bought one of each, in case it goes on.', g: '{c} sold badges supporting both {a} and {b}' },
  { h: 'Dinner Party Seats Enemies Together', b: '{c} gave a dinner last night and put {a} next to {b}, having thought that “it was all a bit of fun”. Soup was taken in silence. The pudding was not taken, but was used.', g: '{c} seated {a} beside {b} at dinner, and the pudding was thrown' },
  { h: 'Letter for {a} Opened by {c}', b: 'A furious letter from {b} to {a} was delivered in error to {c}, who has been in bed since. {c.They} had thought that they were getting on well. {b} has written to apologise and it has gone to {a}.', g: '{b}’s furious letter to {a} was delivered to {c}, who took it personally' },
  { h: 'Bystander Stands By Wrong One', b: '{c} went round to comfort {a} after the latest remarks by {b}, and comforted {b} instead, having the wrong house. {b} found it very helpful. {a} saw the casserole go past the window.', g: '{c} took a casserole to comfort {a} and gave it to {b} by mistake' },
]

/** Open hostilities: used once a feud has already been through the petty stage. */
const ESCALATIONS: Act[] = [
  { h: 'Dispute Between {a} and {b} Acquires Map', b: '{a} has put up a map in the window showing the town as divided between {a.themself} and {b}. {b} has been given the pond and “anything beyond the launderette”. People living on the line have been asked to pick a front door.', g: '{a} published a map dividing the town between {a.themself} and {b}', at: 'square', heat: 32 },
  { h: 'Duel Fought With Marrows', b: '{a} challenged {b} to a duel at dawn. Pistols could not be found, and marrows were used. Both missed. {b} was held to have won on grounds of being further away, and {a} has asked for the distance to be measured.', g: '{a} challenged {b} to a duel with marrows, and both missed', at: 'allotments', heat: 34 },
  { h: 'Rival Statue Unveiled in Lard', b: '{a} has unveiled a life-size statue of {b} in lard, on the warmest day of the week. By teatime it had come round to being quite a good likeness of somebody else. {b} stood beside it until the end.', g: '{a} put up a statue of {b} in lard and let it melt', at: 'square', heat: 34 },
  { h: 'Brass Band Hired to Follow {b}', b: 'A brass band has been following {b} around the town playing something slow. It was hired by {a}, by the hour, and is due to continue until Friday or until {b} sits down. {b.They} {b.has} now walked eleven miles.', g: '{a} hired a brass band to follow {b} until {b.they} sat down', at: 'square', heat: 36 },
  { h: 'Exhibition Opens: “{b.first}: The Evidence”', b: '{a} has hired the library for an exhibition entitled “{b.first}: The Evidence”. It includes a chipped cup, a timeline and an audio guide. {b} attended the opening and corrected two of the dates.', g: '{a} opened an exhibition of evidence against {b}, who corrected the dates', at: 'library', heat: 36 },
  { h: 'Embassy Opened', b: '{a} has announced that relations with {b} have broken down and that all contact will be through an embassy, which is a tent. It opens on weekdays. {b} applied for a visa to return a trowel and has been put on a list.', g: '{a} opened an embassy, in a tent, to deal with {b}', at: 'square', heat: 30 },
  { h: 'Both Parties Claim Same Side of Street', b: '{a} has declared the sunny side of the street closed to {b}, who had declared it closed to {a} the evening before. Both have been standing in the middle since nine. A van is waiting, with its engine off, out of interest.', g: '{a} and {b} each closed the sunny side of the street to the other', at: 'square', heat: 30 },
  { h: '{a} Changes Will to Leave {b} a Look', b: '{a} has altered {a.their} will so that {b} will receive “a look, which I am having painted”. {b} has altered {b.theirs} to return it. The solicitor described it as a good week.', g: '{a} left {b} a dirty look in {a.their} will', at: 'hall', heat: 30 },
  { h: 'Fireworks Spell Most of Insult', b: '{a} arranged a firework display on Saturday intended to spell out a message to {b}. Damp got into the second half, and the sky read “{b.first} IS A”. The town has been finishing it in various ways ever since.', g: '{a} tried to insult {b} in fireworks, and got as far as “IS A”', at: 'farm', heat: 38 },
  { h: 'Rival Weather Vane Points at {b}', b: '{a} has put up a weather vane that points at {b}’s house whatever the wind. It is in the shape of a finger. {b} has moved twice to see if it would follow, and it did.', g: '{a} put up a weather vane that always points at {b}', heat: 30 },
  { h: 'Moat Begun', b: '{a} has started digging a moat around {a.their} house, to keep out {b}, who has not visited since 2015. {b} came round to see it. This has been cited as proof that it was needed.', g: '{a} began digging a moat against {b}, who came to look at it', heat: 30 },
  { h: 'Ceasefire Broken by Sneeze', b: 'A ceasefire between {a} and {b} lasted eleven minutes. {a} sneezed at the signing, and {b} said that it had been aimed. The document has been used to wipe the table, and both sides have returned to their positions, which are next to each other.', g: 'a ceasefire between {a} and {b} was broken by a sneeze', at: 'hall', heat: 30 },
]

const pair = (a: Resident, b: Resident) => [a.id, b.id].sort().join('+')
/** Rules that keep feuds from filling the paper. */
const MAX_RUNNING = 4
const REST_AFTER = 45

/** Feuds under way, by pair, with the number of public acts so far. */
const running = (w: World) => [...w.memo].filter(([k, day]) => k.startsWith('feud:') && day >= w.day).length

export function canFeud(w: World, a: Resident, b: Resident): boolean {
  const k = pair(a, b)
  return a !== b && a.partner !== b.id && (w.memo.get('feud:' + k) ?? 0) < w.day && w.day >= (w.memo.get('truce:' + k) ?? 0) && running(w) < MAX_RUNNING
}

/** Begins a feud over an existing grudge. It runs through several acts and then ends for a good while. */
export function startFeud(w: World, g: Grudge): void {
  const a = w.get(g.from), b = w.get(g.to)
  if (!canFeud(w, a, b)) return
  act(w, a, b, 1, 2 + w.rng.int(0, 2), g.event)
}

/** Act `n` of `length`: {a} does something to {b}. Sides alternate. */
function act(w: World, a: Resident, b: Resident, n: number, length: number, cause: number): void {
  const k = pair(a, b)
  w.memo.set('feud:' + k, w.day + 14)
  const own = SIGNATURES[a.id]!
  const fresh = w.day - (w.memo.get('signature:' + a.id) ?? -999) > 70
  let x: Act
  if (n >= 3) x = w.pick('escalation', ESCALATIONS)
  else if (fresh && w.rng.chance(0.6)) { x = { ...own, at: a.work }; w.memo.set('signature:' + a.id, w.day) }
  else x = w.pick('act', ACTS)
  const e = w.emit({ kind: 'feud', section: 'Society', place: x.at ?? 'square', who: { a, b }, vars: {}, head: x.h, body: x.b, gist: x.g, cause, weight: 3 + n, fame: n >= 3 ? 'the feud with {b}' : undefined })
  if (x.ad) w.classified(x.ad, { a, b })
  w.resent(b, a, e, x.heat ?? 25)
  w.book(3, a, b)
  if (n === 2 && w.rng.chance(0.4) && w.every('sides', 6)) w.later('sides', 2, () => takeSides(w, a, b, e.id))
  // Enemies go through each other's bins.
  if (n >= 3 && w.rng.chance(0.25)) w.later('dig', 2, () => discover(w, a, b, e))
  else if (n === 2 && w.rng.chance(0.12) && w.every('feudRumour', 25)) w.later('whisper', 2, () => rumour(w, b, e))
  if (n < length) return w.later('feud', w.rng.int(4, 9), () => act(w, b, a, n + 1, length, e.id))
  if (length > 2 && w.rng.chance(0.45) && w.every('court', 10)) { w.memo.set('truce:' + k, w.day + REST_AFTER); return goToCourt(w, b, a, e) }
  if (w.rng.chance(0.7)) w.later('peace', w.rng.int(3, 8), () => makePeace(w, a, b))
  else w.memo.set('truce:' + k, w.day + REST_AFTER) // It goes quiet, and is still there underneath.
}

function takeSides(w: World, a: Resident, b: Resident, cause: number): void {
  const c = w.maybe(r => 1 + Math.abs(w.feeling(r, b)) / 20, [a, b])
  if (!c) return
  const i = w.pick('sides', SIDES)
  const e = w.emit({ kind: 'sides', section: 'Society', place: i === SIDES[2] ? 'pub' : 'square', who: { a, b, c }, head: i.h, body: i.b, gist: i.g, cause, weight: 4 })
  w.resent(b, c, e, 26)
  w.warm(a, c, 15)
}

export function makePeace(w: World, a: Resident, b: Resident): void {
  const g = w.grudge(a, b) ?? w.grudge(b, a)
  if (!g) return
  const x = w.pick('peace', PEACE)
  const c = w.someone(r => 1 + Math.max(0, -w.feeling(a, r)) + Math.max(0, -w.feeling(b, r)), [a, b])
  const usesC = /\{c/.test(x.b)
  const e = w.emit({ kind: 'peace', section: 'Society', place: x.at ?? 'square', who: { a, b, c: usesC ? c : undefined }, head: x.h, body: x.b, gist: x.g, cause: g.event, weight: 5 })
  w.forgive(a, b)
  w.memo.set('truce:' + pair(a, b), w.day + REST_AFTER * 2)
  w.memo.delete('feud:' + pair(a, b))
  // Now and then the talks go better than anybody intended.
  if (suited(a, b) && w.rng.chance(0.5)) w.later('thaw', w.rng.int(3, 7), () => fallFor(w, a, b, e))
  else if (w.rng.chance(0.3) && w.every('peaceLoan', 20)) w.later('goodwill', w.rng.int(2, 5), () => lend(w, a, b, e))
  if (x === PEACE[1]) w.resent(c, a, e, 30)
}

/** Fresh insults, for when the town is getting on too well. */
const SLIGHTS: Act[] = [
  { h: '{a} Waved At; Wave Was for Someone Behind', b: '{b} waved warmly across the square this morning. {a} waved back, and then learned that the wave had been for a man behind {a.them}, and then that it had been for a tree. {a} has gone home.', g: '{b} waved past {a} at a tree' },
  { h: 'Resident Described as “Fine”', b: '{a} has learned that {b}, when asked about {a.them}, said {a.they} {a.was} “fine”. {a} has since asked nine people how it was said. Accounts differ on the length of the pause.', g: '{b} described {a} as “fine”, after a pause' },
  { h: 'Haircut Goes Unmentioned', b: '{a} had {a.their} hair cut on Monday. {b} has seen {a.them} four times since and has commented on the weather, a dog, and a different person’s hair. {a} is keeping a tally.', g: '{b} failed four times to mention {a}’s haircut', at: 'salon' },
  { h: 'Casserole Dish Returned Dirty', b: '{b} has returned a casserole dish to {a} with some of the casserole still in it. {b} said that {b.they} had thought {a} might want it. {a} did not recognise the casserole.', g: '{b} returned {a}’s casserole dish with somebody else’s casserole in it' },
  { h: 'Name Mispronounced for Ninth Year', b: '{b} has again pronounced the name of {a} in a way that {a} described as “a different person”. Asked to repeat it, {b} did so, with confidence, and got it wrong in a new place.', g: '{b} mispronounced {a}’s name for the ninth year running' },
  { h: 'Last Bun Taken', b: '{b} bought the last iced bun this morning while {a} was still deciding aloud. {b} then ate it at a normal speed. {a} said it was the normality that {a.they} could not get past.', g: '{b} bought the last iced bun while {a} was deciding aloud', at: 'bakery' },
  { h: 'Invitation Lost in Post, Says Host', b: '{a} was not invited to a supper given by {b}, who said that the invitation must have been lost in the post. The postman has asked for it to be known that he was at the supper.', g: '{b} left {a} out of a supper and blamed the post', at: 'post' },
  { h: 'Joke Explained to {a}', b: '{b} told a joke in the Swan last night and then explained it, to {a} in particular. {a} had understood the joke. {a.They} had simply not thought it was one.', g: '{b} explained a joke to {a}', at: 'pub' },
  { h: 'Parking Space Inherited, Then Disputed', b: '{b} has been standing in the parking space that {a} considers {a.theirs}. {b} does not own a car. {b.They} said that {b.they} {b.was} “seeing what the fuss was about”, and that it was a nice spot.', g: '{b} stood in {a}’s parking space to see what the fuss was about', at: 'garage' },
  { h: 'Thank-You Letter Contained Notes', b: '{a} has received a thank-you letter from {b} for a jar of chutney. It included a mark out of ten and a section headed “Next time”. {a} says there will not be one.', g: '{b} gave {a}’s chutney a mark out of ten' },
  { h: 'Recommendation Not Followed', b: '{a} recommended a book to {b} in 2017 and has learned that {b.they} never read it. {b} had been saying that {b.they} enjoyed the ending. It is a dictionary.', g: '{b} pretended to have read a book recommended by {a}', at: 'library' },
  { h: 'Dog Prefers {b}', b: 'A dog in the square walked past {a} to be stroked by {b}. {a} had been holding a biscuit. {b} said that some people just have it, and has been asked to say what {b.they} meant by “it”.', g: 'a dog walked past {a} to get to {b}', at: 'square' },
  { h: 'Seat Kept Warm for Wrong Person', b: '{a} came back from the bar to find {b} in {a.their} seat. {b} said that {b.they} had been keeping it warm. {a} said it was now too warm. The seat has been taken outside to settle.', g: '{b} sat in {a}’s seat and made it too warm', at: 'pub' },
  { h: '{b} Finishes {a}’s Sentence Incorrectly', b: '{a} was about to say something in the post office when {b} finished it for {a.them}. It was not what {a.they} had been going to say, but it got a laugh. {a} has been going back to people individually with the original.', g: '{b} finished {a}’s sentence and got the laugh', at: 'post' },
  { h: 'Surprise Party Not for {a}', b: '{a} walked in on a surprise party and had thanked everybody before learning that it was for {b}. {b} said that there was enough cake for all. It was the generosity, {a} told us, that {a.they} would be taking to the grave.', g: '{a} gave a speech of thanks at a surprise party meant for {b}', at: 'tearoom' },
  { h: 'Photograph Cropped', b: 'A photograph of last year’s fete has gone up in the library showing {b} and the elbow of {a}. {b}, who chose the frame, said that it was a very good elbow. {a} has been in twice to stand beside it.', g: '{b} cropped {a} out of a photograph, leaving an elbow', at: 'library' },
  { h: 'Borrowed Phrase Goes Unacknowledged', b: '{b} has been going about saying “it’s swings and roundabouts”, which {a} regards as {a.theirs}. {a} has asked for a mention each time. {b} said that it was six of one, which is also {a}’s.', g: '{b} used {a}’s phrase without acknowledgement' },
  { h: '{a} Placed Beside Bins at Fete', b: '{a} has found that {a.their} stall at the spring fete is to be beside the bins. The plan was drawn up by {b}, whose own stall is beside the band. {b} said that both spots get a lot of visitors.', g: '{b} put {a}’s stall beside the bins', at: 'church' },
  { h: 'Baby Named After {b}, Not {a}', b: 'A baby in Upper Wickling has been named {b.first}, although it was {a} who gave the family a lift in 2008. {b} has done nothing for them but has sent a spoon. {a} is asking for the petrol.', g: 'a baby was named after {b} when it should have been named after {a}' },
  { h: 'Thumbs Up Judged Sarcastic', b: '{b} gave {a} a thumbs up on Monday from across the road. {a} has thought about it since and no longer believes that it was sincere. {b} has offered to do it again, more slowly.', g: '{b} gave {a} a thumbs up of doubtful sincerity' },
  { h: 'Score of Card Game Remembered Two Ways', b: '{a} and {b} remember a card game in 2012 as having been won by different people. {b} has a scorecard. {a} says that anyone can have a scorecard, and that {a.they} {a.has} a feeling.', g: '{b} produced a scorecard proving that {a} lost at cards in 2012', at: 'pub' },
]

export const feuds: Starter[] = [
  {
    name: 'feud', rest: 3, weight: w => (running(w) >= MAX_RUNNING ? 0 : Math.min(5, w.grudges.filter(g => g.heat > 30).length)),
    run: w => {
      const g = w.rng.weighted(w.grudges, g => {
        const a = w.get(g.from), b = w.get(g.to)
        if (g.heat < 28 || w.isBusy(a) || w.isBusy(b) || !canFeud(w, a, b)) return 0
        return g.heat * (w.has(a, 'petty', 'proud', 'stubborn') ? 2 : 1) / (1 + a.spotlight + b.spotlight)
      })
      if (g) startFeud(w, g)
    },
  },
  {
    name: 'slight', rest: 4, weight: () => 3,
    run: w => {
      const a = w.someone(w.like('petty', 'proud', 'vain', 'pedantic'))
      const b = w.someone(r => (r.partner === a.id || w.grudge(a, r) ? 0 : 30 - w.feeling(a, r) / 4), [a])
      const s = w.pick('slight', SLIGHTS)
      w.resent(a, b, w.emit({ kind: 'slight', section: 'Society', place: s.at ?? 'square', who: { a, b }, head: s.h, body: s.b, gist: s.g, weight: 3 }), 38)
    },
  },
]
