import type { Resident, TownEvent } from '../types.ts'
import type { Starter, World } from '../world.ts'

/** How each secret comes out. {b} owns it, {a} is responsible for its being known. */
const NEWS: Record<string, [head: string, body: string]> = {
  harold: ['Prize Rye Came in Bag', 'The rye bread that has won {b} nine rosettes is bought from a supermarket in Upper Wickling, it has emerged. {a} found the bag. {b} said that {b.they} {b.does} take it out of the bag {b.themself}, and that people underestimate the bag.'],
  winifred: ['Bakery Has Second Set of Books, Set at Sea', 'A second set of accounts kept by {b} has been found by {a}. In it the bakery is a submarine and flour is torpedoes. The bank has looked at both sets and asked to go on receiving the submarine.'],
  dora: ['Apprentice Baker Allergic to Bakery', '{b} is allergic to flour. {a} worked it out from the sneezing, the eyes and a note. {b} has hidden it for eight years by telling people that {b.they} {b.was} moved by bread, and several customers have admitted to being moved in turn.'],
  constance: ['All Four Letters Begging Mayor to Stand Were by Mayor', 'The four letters that persuaded {b} to run for office were written by {b}, {a} has shown, by holding them up to a window. {b} said that {b.they} had made some very good points, and that {b.they} would do it again if {b.they} asked {b.them}.'],
  nigel: ['Town Governed Since 2009 According to Menu', 'The town charter was lost in 2009, and {b} has been working from a menu. {a} noticed the prices. It explains the ruling on prawns. The council has voted to carry on with the menu, as nobody can remember the charter having had puddings.'],
  ivor: ['Constable Locked Self in Cell on Eleven Occasions', '{b} has been locked in the cell eleven times by {b.themself}, records found by {a} show. On four of them {b.they} wrote “suspect calm”. {b.They} {b.has} been let out each time by a boy called Simon, who has kept a tally and would like a badge.'],
  prudence: ['Vicar Has One Sermon', '{b} has been giving the same sermon since her arrival, with the animals changed. {a} kept a list. It has been a lamb, a camel, two geese and, one difficult Easter, a squid. Attendance is up, as people are now coming to see what it will be.'],
  anselm: ['Doctor Faints When Others Do', '{b} faints at the sight of people fainting, {a} has revealed, after a flu clinic in which nobody was left standing. {b} has been managing it by facing the wall. Patients had taken this for tact.'],
  marjorie: ['Editor Unable to Spell Day of Week', 'It has come to light that the editor of this newspaper, {b}, cannot spell the day between Tuesday and Thursday. {a} went through the back copies. We have been asked to say that this has never affected our coverage of Wensday.'],
  felix: ['Reporter Thought He Had Joined Telescope Firm', '{b} applied to this newspaper by mistake, believing it to be a manufacturer of telescopes. {a} found the letter, which offers “a steady hand and own cloth”. {b} said that it had taken {b.them} some months to be sure, and that by then {b.they} had a desk.'],
  agnes: ['Shopkeeper Shops at Brother’s, in Hat', '{b} has been buying her groceries at Everything Else, her brother’s shop, in a hat. {a} recognised the elbows. Her brother says that he has always known, that he gave the hat a discount, and that he had hoped that one day it would stay for tea.'],
  barnaby: ['Shopkeeper Kept Envelopes From Cards Never Sent', '{b} has kept a drawer of empty envelopes, one for every birthday card his sister did not send. {a} came across it while looking for string. His sister was told and said nothing, and then asked, after a while, what sort of envelopes.'],
  lionel: ['Publican Has Not Had Drink in Thirty Years', '{b} does not drink and has been miming it since the nineties, {a} has disclosed. The pint is painted on. Regulars said that he had always been the best company in the place, and that this now raised some questions about the rest of them.'],
  beryl: ['Cook Cannot Taste Anything', '{b} has had no sense of taste since an incident with a bell, it was revealed by {a}, who had asked about the custard. The town took the news quietly. Several people said that it was like the last page of a detective story, when you go back over it all.'],
  edith: ['Champion Marrow Is Same Marrow', 'The marrow with which {b} has won eight titles is one marrow, re-waxed each year, {a} has told a packed allotment committee. It is thought to date from 2016. {b} said that nobody had ever asked how old it was, and that people should ask {b.them} that less, too.'],
  cuthbert: ['Town Eleven Feet to Left of Itself', '{b} surveyed the town eleven feet too far to the left, {a} has established with a long tape. Officially everybody has been living in the next house along. The bank, on paper, is a hedge.'],
  sylvia: ['Teacher Taught by Pupils Day Before', '{b} has been learning each lesson from her pupils the previous afternoon, {a} has found. The pupils assumed that it was a method. Inspectors have since assumed so too, and she is to give a talk on it, once the children have explained it to her.'],
  tobias: ['Librarian Has Never Finished Book', '{b} has admitted, on being asked by {a} how one ended, that {b.they} {b.has} never finished a book. {b.They} {b.does} not like to see them go. Borrowers have been telling {b.them} the endings at the desk, and {b.they} {b.has} had to go and sit down.'],
  gwendolyn: ['North Pole Has Been Invoicing Children', 'Letters sent to the North Pole have for years been answered by {b}, with invoices, {a} has learned from a niece. Most children paid. {b} said that it had taught them about the sea freight, and that the elves were a real cost.'],
  desmond: ['Plumber Afraid of Sinks', '{b} cannot swim and is frightened of sinks, {a} has made known. {b.They} {b.has} been doing the work with {b.their} eyes shut and a rope around {b.their} waist. Householders who had held the rope said that they had not liked to ask.'],
  petra: ['Cause of 3 a.m. Organ Identified', 'The church organ, which has played at three every morning since 2018, is wired to {b}’s fridge. {a} followed the cable. Rev. Halloway had been attributing it to somebody else, and has asked for time to amend a number of prayers.'],
  magnus: ['Butcher Is Vegetarian', '{b} is a vegetarian, {a} has reported, having seen {b.them} with a lentil. {b.They} has not eaten meat for nineteen years and described the shop as “a sort of apology”. Customers said that it cleared up the crying.'],
  clementine: ['Lilies Were Plastic; Watering Was Real', 'The lilies in the window of Thorne Flowers are plastic, {a} has established by leaning. {b} has been watering them for six years so as not to arouse suspicion. A small pond has formed, and something has moved into it.'],
  oswald: ['Museum’s Founding Pebble May Be Other Pebble', '{b} once dropped the founding pebble in the car park, {a} has revealed, and cannot be certain that {b.they} picked up the same one. The car park is gravel. The museum has responded by declaring the car park an annexe.'],
  ines: ['Hairdresser Keeps Town’s Secrets Filed by Parting', 'A cabinet belonging to {b}, opened by {a}, holds the secrets of every resident, filed according to parting. Bald residents are under Miscellaneous. {b} is not sorry, and has said that anyone who is unhappy may come in and sit down.'],
  rupert: ['Entrepreneur Lives in Display Shed', '{b} has been living in the display shed at Everything Else, {a} has discovered on trying to buy it. {b} described it as a head office. It has been sold twice with {b.them} in it, and each time {b.they} {b.was} returned under the guarantee.'],
  bart: ['Farmer Frightened of Cows', '{b} is afraid of cows, and has been corresponding with them, {a} has shown. Letters instructing the herd to move to the top field were found nailed to a trough. The herd appears to have complied with most of them.'],
  josie: ['Goat Not Original Goat', 'The goat kept by {b} is not the goat {b.they} began with, {a} has made public. The first was lost in 2021 and replaced overnight by a similar one. The goat has been told, and is said to be going through some papers.'],
  moira: ['One Teabag Has Served Entire Town Since Lent', 'All tea sold at the tea room since Lent has come from a single teabag, {a} has found, by asking to see it. {b} calls it “the mother”. Doctors believe that it is now mostly the taste of the pot, and that the pot is what people have been coming for.'],
  alastair: ['Undertaker Has No Sons', 'There are no sons at Grieve & Sons. {a} asked to speak to one. {b} said that the sign had come with the building, and that {b.they} had felt {b.they} {b.was} letting it down. Two local men have offered to help out at weekends.'],
  yusuf: ['Mechanic Has No Licence', '{b}, who has mended every car in the town, is not allowed to drive any of them, {a} has pointed out. After repairs {b.they} {b.has} been pushing them home at night. It accounts for the low mileage, and for the calves.'],
  leyla: ['Town’s Reserves Kept in Biscuit Tin', 'The entire reserves of the bank are kept by {b} in a biscuit tin, with some biscuits. {a} had only wanted a biscuit. An audit has found the money to be correct and the shortbread to be short.'],
  hamish: ['Last Bus Driver Left Self Behind', '{b} was at the wheel of the last 42 in 1994 and, {a} has worked out, forgot to come back for {b.themself}. {b.They} {b.has} been waiting for a bus that {b.they} parked. {b.They} said that the driver had seemed reliable.'],
  philippa: ['Solicitor’s One Victory Was Over Self', '{b} has won a single case in twenty years, and it was against {b.themself}, court papers obtained by {a} reveal. {b.They} {b.was} on both sides and is still owed costs. {b.They} {b.has} threatened to sue over the disclosure, and is waiting to see who {b.they} would be up against.'],
  colin: ['Inspector Once Ran With Scissors', '{b} ran with scissors in 1994, a witness has told {a}. It was about nine yards. Nobody was hurt. {b} has handed in {b.their} clipboard and been given it back, and has asked for the corridor to be named.'],
  rosalind: ['Director Unaware How Any Play Ends', '{b} has never read a play to the end, {a} has disclosed. It explains why {b.their} “Hamlet” stopped for refreshments and did not resume, and why everyone in it was looking forward to the summer.'],
  theo: ['Musician Knows Two Chords, Suspects Third', '{b} can play only three chords and is not certain about one of them, {a} has established by listening. The town’s forty songs are now thought to be the same song seen from different angles.'],
  nadia: ['Vet Owed £400 by Horse', '{b} has been trying for two years to recover £400 from a horse, {a} has learned. The horse has not disputed the sum. A payment plan was agreed in the spring, and the horse has since been seen with a new blanket.'],
  walter: ['Town Clock Set by Launderette', 'The town clock is set each morning by the clock in the launderette, {a} has revealed. The launderette sets its own by the town clock. The two have been agreeing with each other since about 2002, and it may be Thursday.'],
  ursula: ['Choir Mistress Mimes', '{b} mimes, {a} has told the choir, having stood next to {b.them}. It has emerged that the rest of the choir were also miming, out of respect for {b.them}, and that the sound has for some years been coming from a pipe.'],
  percy: ['Post for Number 9 Has Gone to Number 6 Since 2003', '{b} has been delivering one house’s letters to another since 2003, {a} has uncovered, and felt that it was too late to say. Both households have been perfectly happy. One of them has been answering a son in Canada, who says that his mother has never been so interested.'],
  fern: ['Sunrise Meditation Preceded by Nine Coffees', '{b} drinks nine cups of coffee before leading the sunrise meditation, {a} has made known after counting the cups. The stillness people had admired was the point at which the shaking becomes too fast to see.'],
  gareth: ['Allotment Chairman Has Never Grown Anything', '{b} has never grown so much as a radish, {a} has told members. The soil is bought in, and raked. {b} said that {b.they} had always seen {b.themself} on the policy side of vegetables.'],
  lucinda: ['Forecaster Has Window, Does Not Use It', '{b} has a south-facing window beside {b.their} desk and does not look out of it, {a} has reported. {b.They} said that it would be cheating, and that people did not come to {b.them} for what was happening. A blind has been presented by readers.'],
  kenji: ['Every Bowl Was Attempt at Vase', '{b} has been trying to make a vase since the beginning, {a} has let slip. All 900 of {b.their} admired leaning bowls are where it went wrong. Collectors have responded by paying more, and by looking at them with their heads on one side in a kinder way.'],
  odette: ['Actress Was Back of Horse, Briefly', 'The stage career of {b} consisted of four nights as the back half of a horse, from which {b.they} {b.was} replaced, {a} has found in an old programme. The front half has been contacted, and says that {b.they} never once kept time.'],
  stanley: ['Refuse Collector Living on Town’s Jam', '{b} has for years lived well on jam that people throw out before it is finished, {a} has discovered. {b.They} {b.has} a cellar. {b.They} described the town’s attitude to the last half inch as its great moral failing, and {b.their} breakfast.'],
  hollis: ['Beekeeper Has Bee', '{b} has one bee, {a} has reported, after counting it. {b.They} {b.has} been moving it from hive to hive ahead of visitors. The honey is from a shop. The bee is said to be tired, but proud of the work.'],
  vernon: ['Guard’s Eyes Were Drawn On', '{b} has been sleeping upright at the bank with eyes drawn on {b.their} eyelids, {a} has noticed, after asking {b.them} the way and getting no answer for an hour. The bank reports no robberies in that time and has ordered a second pair, in blue.'],
  imogen: ['Launderette Holds Sock From Every Household', '{b} has kept a sock from every home in the town, {a} has discovered, in a labelled cabinet. Asked what {b.they} {b.was} waiting for, {b} said “the right moment”. Fifty people have since gone home and counted, and have been very polite to {b.them}.'],
}
/** {a} finds out something about {b}. */
const FOUND = [
  { h: '{a} Knows Something', b: '{a} knows something about {b} and has been walking about with it all day. {a.They} would not say what it was, but asked us how much space we had. {b} has bought {a.them} a drink, for no reason.', g: '{a} found out something about {b}' },
  { h: 'Silence Falls as {b} Enters Shop', b: 'Conversation stopped yesterday when {b} walked into Oddy’s Stores, where {a} had been telling somebody something. {a} then remarked on the tins. {b} said that {b.they} had come in for a tin, and could no longer remember of what.', g: '{a} was caught talking about {b} in a shop' },
  { h: 'Sealed Envelope Lodged With Editor', b: '{a} has left a sealed envelope at the offices of this newspaper marked “{b.last}: only if I am pushed”. We have not opened it. We have held it up to several lamps. {b} has been in to ask after its health.', g: '{a} lodged a sealed envelope about {b} with this newspaper', at: 'paper' },
  { h: '{b.role} Overheard Talking to Self', b: '{b} was overheard by {a} on Tuesday, telling {b.themself} that nobody must ever know. {a} coughed. The two of them then discussed the weather for eleven minutes, which was longer than it had.', g: '{a} overheard {b} say that nobody must ever know' },
  { h: 'Drawer Opened in Error', b: '{a} opened the wrong drawer at {b}’s house while looking for a spoon. {a.They} closed it again, and said that it was a nice drawer. {b} has offered to drive {a.them} home, which is next door.', g: '{a} opened the wrong drawer at {b}’s house' },
  { h: '{b} Asked Whether {b.They} “Would Like to Talk About It”', b: '{a} stopped {b} outside the post office and asked if {b.they} would like to talk about it. {b} said “about what?” in a voice that carried to the pond. {a} patted {b.their} arm and said that there was no hurry.', g: '{a} asked {b} whether {b.they} would like to talk about it' },
  { h: 'Gossip Withheld; Town on Edge', b: '{a} began a sentence about {b} in the launderette and then thought better of it. Eleven people have had the same wash on since. “I shouldn’t have started,” said {a}, starting again, and stopping.', g: '{a} began a sentence about {b} and would not finish it', at: 'launderette' },
  { h: 'Photograph Developed Contains Surprise', b: '{a} has had a holiday film developed and found {b} in the background of one picture, doing something. {a} has shown it to nobody, one at a time. {b} has asked whether {b.they} could buy the camera.', g: '{a} found {b} in the background of a photograph', at: 'post' },
  { h: 'Knowing Look Goes on for Some Time', b: '{a} gave {b} a knowing look in the butcher’s on Monday, and held it. {b} dropped a chop. The look was seen to follow {b.them} out of the shop and as far as the pond.', g: '{a} gave {b} a knowing look that lasted as far as the pond', at: 'butcher' },
  { h: 'Diary Handed In; Finder “Only Read Some”', b: 'A diary belonging to {b} has been handed in by {a}, who said that {a.they} had read only enough to see whose it was. This had taken until November. {b} has thanked {a.them} without using any vowels.', g: '{a} found {b}’s diary and read it as far as November', at: 'busstop' },
  { h: 'Resident Tells Horse', b: '{a} came across something about {b} and, having promised to tell nobody, has told a horse. It is understood that the horse took it badly. {b} has been seen offering it a carrot and speaking low.', g: '{a} told a horse something about {b}', at: 'farm' },
  { h: 'Game of Charades Gets Out of Hand', b: '{a} was acting out a film at a party on Friday when {b} went white and said that it was not what it looked like. It was “Ben-Hur”. {a} has been thinking about it ever since, and has started again from the beginning.', g: '{b} gave something away to {a} during charades', at: 'theatre' },
]
/** What {a} wants for keeping quiet. */
const DEMANDS = [
  { h: 'Resident Carries Other’s Shopping Without Explanation', b: '{b} has carried {a}’s shopping home every day this week and has been seen to iron it. Asked why, both said that it was just a nice thing to do. {b} said so slightly after {a} did, and moving {b.their} lips.', g: '{a} had {b} carrying {a.their} shopping in return for silence' },
  { h: '{b} Laughs at All of {a}’s Jokes', b: '{b} laughed at every one of {a}’s jokes in the Swan last night, including two that were requests for vinegar. Onlookers described it as “hard to watch”. {a} has booked the room for a full evening.', g: '{b} was obliged to laugh at {a}’s jokes, or else', at: 'pub' },
  { h: 'Unexplained Tribute Paid to {a}', b: '{b} has given a speech in the square in praise of {a}, holding it at arm’s length to read. It described {a.them} as “tall”, which {a.they} {a.is} not. {a} was in the front row, following the text with a pencil.', g: '{b} was made to give a speech in praise of {a}', at: 'square' },
  { h: 'Hostage Situation Ruled Out at Whist', b: '{b} has lost to {a} at whist nine nights running while holding better cards. Players at the next table raised the alarm. {b} told the constable that everything was fine and blinked a good deal, which was put down to the smoke.', g: '{b} lost to {a} at whist nine nights running, on instruction', at: 'pub' },
  { h: '{a} Gains Second Pudding, Permanently', b: '{b} has signed over {b.their} pudding to {a} for an indefinite period. The arrangement came to light at the tea room, where the plate was slid across without a word. {b} looked at the wall while it was eaten.', g: '{b} signed over {b.their} puddings to {a}, who knew something', at: 'tearoom' },
]
const AFTER = [
  { h: 'Town Forgives {b}, and Would Like It Noted', b: 'Residents have decided to forgive {b}, and formed a queue to tell {b.them} so. It took most of the day. {b} said that being forgiven forty-nine times had been the worst part, and that some of them had brought notes.', g: 'the town queued up to forgive {b}' },
  { h: '{b} Relieved, Then Bored', b: '{b} says that it is a weight off {b.their} mind now that people know, and that {b.they} {b.has} nothing left to think about in the evenings. {b.They} {b.is} looking for a new secret and would consider something second-hand.', g: '{b} began looking for a new secret' },
  { h: 'Commemorative Tea Towel Issued', b: 'A tea towel marking the recent revelation about {b} has gone on sale and sold out. {b} bought eleven, to burn, and has kept one. It is a good likeness.', g: 'a commemorative tea towel was issued about {b}', at: 'else' },
  { h: 'Resident Says “We All Knew”; Nobody Did', b: '{c} has told anyone who will listen that {c.they} always knew about {b}. Pressed for a date, {c} said “before you”. {b} has asked, in that case, what the look on {c.their} face was.', g: '{c} claimed to have known {b}’s secret all along' },
  { h: 'Interest in {b} Wanes by Teatime', b: 'The town had stopped talking about {b} by about four o’clock yesterday, when a dog got into the bank. {b} is reported to be hurt. {b.They} {b.has} offered further details, some of them new.', g: 'the town lost interest in {b}’s secret when a dog got into the bank', at: 'bank' },
  { h: 'Three Others Confess to Same Thing', b: 'Following the news about {b}, three people have come forward to say that they do it as well. A support group met last night in the church hall, and had to be split in two, as {b} wanted to be in charge.', g: '{b}’s secret turned out to be shared by three other people', at: 'church' },
]

/** {b}'s secret is printed. */
export function expose(w: World, a: Resident, b: Resident, cause?: TownEvent): void {
  if (b.secretOut !== undefined || a === b) return
  const [head, body] = NEWS[b.id]!
  const e = w.emit({ kind: 'exposed', place: b.work, who: { b, a }, head, body, gist: `it came out that {b} ${b.secret}`, cause, weight: 9, fame: 'the recent revelation' })
  b.secretOut = e.id
  w.resent(b, a, e, 55)
  const p = b.partner && w.get(b.partner)
  if (p && p !== a) w.warm(p, b, -15, false)
  w.later('after', w.rng.int(2, 4), () => {
    const x = w.pick('after', AFTER)
    const c = x.b.includes('{c') ? w.someone(w.like('nosy', 'proud'), [a, b]) : undefined
    const e2 = w.emit({ kind: 'after', section: 'Society', place: x.at ?? 'square', who: { b, c }, head: x.h, body: x.b, gist: x.g, cause: e, weight: 4 })
    if (c) w.resent(b, c, e2, 28)
  })
}

/** {a} learns something about {b}, and does what somebody like {a} would do. */
export function discover(w: World, a: Resident, b: Resident, cause?: TownEvent): void {
  if (b.secretOut !== undefined || w.memo.has('secret:' + b.id) || !w.every('discovery', 6)) return
  w.memo.set('secret:' + b.id, w.day)
  const f = w.pick('found', FOUND)
  const e = w.emit({ kind: 'found', section: 'Society', place: f.at ?? 'square', who: { a, b }, head: f.h, body: f.b, gist: f.g, cause, weight: 4 })
  const cruel = w.has(a, 'schemer', 'petty', 'secretive') && !w.has(a, 'honest')
  w.later('secret', w.rng.int(2, 6), () => {
    if (!cruel) return expose(w, a, b, e)
    const d = w.pick('demand', DEMANDS)
    const e2 = w.emit({ kind: 'blackmail', section: 'Society', place: d.at ?? 'square', who: { a, b }, head: d.h, body: d.b, gist: d.g, cause: e, weight: 5 })
    w.resent(b, a, e2, 45)
    w.later('secret', w.rng.int(4, 10), () => expose(w, a, b, e2))
  })
}

export const secrets: Starter[] = [{
  name: 'secret', rest: 11, weight: w => (w.day < 6 ? 0 : 2.5),
  run: w => {
    const b = w.maybe(r => (r.secretOut !== undefined || w.memo.has('secret:' + r.id) || w.isBusy(r) ? 0 : w.like('secretive', 'proud')(r)))
    // People with a grudge look harder.
    const a = b && w.maybe(r => (r === b || r.partner === b.id ? 0 : w.like('nosy')(r) + (w.grudge(r, b)?.heat ?? 0) / 8))
    if (a && b) discover(w, a, b)
  },
}]
