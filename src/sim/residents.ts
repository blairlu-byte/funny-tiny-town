import type { Pronouns, Resident, Trait } from './types.ts'

type Row = [title: string, first: string, last: string, pro: Pronouns, age: number, job: string, role: string, work: string, home: number, traits: string, quirk: string, secret: string, want: string]

/** The fifty. Hand-written: jokes about people work better when they are people. */
const ROWS: Row[] = [
  ['Mr.', 'Harold', 'Pell', 'he', 61, 'the baker', 'Baker', 'bakery', 0, 'proud stubborn', 'Names every loaf privately and will not say why one of them was called Susan.', 'buys the prize-winning rye from a supermarket in Upper Wickling', 'to be asked about his crusts'],
  ['Mrs.', 'Winifred', 'Pell', 'she', 58, 'the bakery bookkeeper', 'Bookkeeper', 'bakery', 0, 'pedantic honest', 'Audits other people’s shopping lists while standing behind them.', 'has kept a second set of books, in which the bakery is a submarine', 'one year in which the figures agree'],
  ['Ms.', 'Dora', 'Pell', 'she', 27, 'the apprentice baker', 'Apprentice', 'bakery', 0, 'secretive cheerful', 'Has had a suitcase packed since she was nineteen and takes it for walks.', 'is allergic to flour', 'to leave, at some point, for somewhere'],
  ['Mayor', 'Constance', 'Threlkeld', 'she', 63, 'the mayor', 'Mayor', 'hall', 1, 'proud schemer', 'Cuts a ribbon most mornings to stay in practice.', 'wrote all four of the letters asking her to run', 'a statue, or a bench at the very least'],
  ['Mr.', 'Nigel', 'Astley-Moat', 'he', 49, 'the town clerk', 'Clerk', 'hall', 2, 'pedantic anxious', 'Minutes his own dinners and circulates them for approval.', 'lost the town charter in 2009 and has been using a menu', 'a quorum'],
  ['Constable', 'Ivor', 'Bright', 'he', 44, 'the town’s only police officer', 'Constable', 'police', 3, 'gullible kind', 'Reads people their rights before asking them the time.', 'has locked himself in the cell eleven times', 'to solve something'],
  ['Rev.', 'Prudence', 'Halloway', 'she', 52, 'the vicar', 'Vicar', 'church', 4, 'competitive kind', 'Keeps weekly attendance figures for other denominations.', 'repeats one sermon with the animals changed', 'to beat the Methodists at anything'],
  ['Dr.', 'Anselm', 'Okoro', 'he', 47, 'the doctor', 'Doctor', 'surgery', 5, 'gloomy honest', 'Prescribes walks, then follows patients at a distance to check.', 'faints at the sight of other people fainting', 'a patient who has read the leaflet'],
  ['Ms.', 'Marjorie', 'Stott', 'she', 71, 'the editor of this newspaper', 'Editor', 'paper', 6, 'proud pedantic', 'Has corrected the parish gravestones in pencil.', 'has never once been able to spell “Wednesday”, and hopes for quiet midweeks', 'an apology from the 1988 crossword'],
  ['Mr.', 'Felix', 'Quill', 'he', 24, 'a reporter at this newspaper', 'Reporter', 'paper', 7, 'nosy dramatic', 'Wears a press badge in the bath.', 'applied to this newspaper by mistake, thinking it was a telescope firm', 'a scandal with documents'],
  ['Mrs.', 'Agnes', 'Oddy', 'she', 66, 'the proprietor of Oddy’s Stores', 'Shopkeeper', 'oddys', 8, 'petty competitive', 'Weighs customers’ change to be sure.', 'shops at Everything Else, in a hat', 'her brother’s lease'],
  ['Mr.', 'Barnaby', 'Oddy', 'he', 64, 'the proprietor of Everything Else', 'Shopkeeper', 'else', 9, 'petty schemer', 'Stocks only what his sister does not, which is mostly rope.', 'has kept every birthday card his sister has not sent, as empty envelopes', 'his sister’s lease'],
  ['Mr.', 'Lionel', 'Crake', 'he', 55, 'the publican', 'Publican', 'pub', 10, 'cheerful gullible', 'Rings last orders whenever a conversation turns to feelings.', 'does not drink, and has been miming it for thirty years', 'for the dartboard to be returned'],
  ['Mrs.', 'Beryl', 'Crake', 'she', 53, 'the pub cook', 'Cook', 'pub', 10, 'stubborn honest', 'Serves one dish and changes its name daily.', 'has no sense of taste, following an incident with a bell', 'no notes'],
  ['Mrs.', 'Edith', 'Marrable', 'she', 79, 'the magistrate and retired headmistress', 'Magistrate', 'allotments', 11, 'competitive proud', 'Still gives detentions. People still attend.', 'enters the same marrow every year and has it re-waxed', 'a ninth consecutive marrow title'],
  ['Mr.', 'Cuthbert', 'Finch', 'he', 77, 'a retired surveyor', 'Pensioner', 'allotments', 12, 'competitive gloomy', 'Measures things and shakes his head.', 'surveyed the town eleven feet too far to the left', 'one marrow title before the end'],
  ['Ms.', 'Sylvia', 'Nkemelu', 'she', 38, 'the schoolteacher', 'Teacher', 'school', 13, 'kind pedantic', 'Marks menus, and hands them back.', 'learns each lesson from the pupils the day before', 'a chalk that will not be borrowed'],
  ['Mr.', 'Tobias', 'Wren', 'he', 34, 'the librarian', 'Librarian', 'library', 14, 'romantic anxious', 'Apologises to books when moving them.', 'has never finished a book', 'the return of an atlas lent in 1997'],
  ['Mrs.', 'Gwendolyn', 'Frost', 'she', 59, 'the postmistress', 'Postmistress', 'post', 15, 'nosy honest', 'Replies to other people’s postcards where she feels they will not.', 'has been answering the children’s letters to the North Pole, with invoices', 'to be told things directly, for once'],
  ['Mr.', 'Desmond', 'Tull', 'he', 45, 'the plumber', 'Plumber', 'else', 16, 'gloomy honest', 'Greets every tap with “who did this?”', 'cannot swim, and regards sinks with fear', 'a day without a phone call that begins “it was like that already”'],
  ['Ms.', 'Petra', 'Vance', 'she', 41, 'the electrician', 'Electrician', 'garage', 17, 'stubborn cheerful', 'Tests switches in homes she is only visiting.', 'is the reason the church organ plays at three in the morning', 'to be told what the red switch does'],
  ['Mr.', 'Magnus', 'Thorne', 'he', 50, 'the butcher', 'Butcher', 'butcher', 18, 'secretive kind', 'Waves to the sheep, who do not wave back.', 'is a vegetarian', 'not to be asked what he is having'],
  ['Mrs.', 'Clementine', 'Thorne', 'she', 48, 'the florist', 'Florist', 'florist', 18, 'romantic dramatic', 'Arranges bouquets that contain criticism.', 'sells plastic lilies and waters them for appearances', 'to be sent flowers by somebody who did not buy them from her'],
  ['Mr.', 'Oswald', 'Pike', 'he', 68, 'the curator of the Museum of Gravel', 'Curator', 'museum', 19, 'pedantic proud', 'Can tell where you have been from your shoes, and does.', 'dropped the founding pebble and cannot be sure he picked up the same one', 'a second visitor'],
  ['Ms.', 'Ines', 'Carvalho', 'she', 36, 'the hairdresser', 'Hairdresser', 'salon', 20, 'nosy cheerful', 'Offers one haircut, in several moods.', 'knows everybody’s secrets and has them filed by parting', 'someone to ask how her holiday was'],
  ['Mr.', 'Rupert', 'Lyle', 'he', 33, 'an entrepreneur between enterprises', 'Entrepreneur', 'bank', 21, 'schemer vain', 'Hands out business cards that say “Details to follow”.', 'lives in the display shed at Everything Else', 'investment'],
  ['Mr.', 'Bart', 'Hensley', 'he', 57, 'the farmer', 'Farmer', 'farm', 22, 'gloomy stubborn', 'Discusses the weather as though it owed him money.', 'is afraid of the cows and has them moved by post', 'rain, but not like that'],
  ['Ms.', 'Josie', 'Hensley', 'she', 29, 'a farmhand and goatkeeper', 'Goatkeeper', 'farm', 22, 'cheerful stubborn', 'Refers to her goat as “my colleague”.', 'lost the original goat and replaced it with a similar goat', 'for the goat to be given a hearing'],
  ['Mrs.', 'Moira', 'Kettle', 'she', 60, 'the owner of the tea room', 'Tea Room Owner', 'tearoom', 23, 'nosy petty', 'Charges extra for silences over four minutes.', 'has been serving everybody the same teabag since Lent', 'to be mentioned in a guidebook, even the bad one'],
  ['Mr.', 'Alastair', 'Grieve', 'he', 58, 'the undertaker', 'Undertaker', 'undertaker', 24, 'cheerful romantic', 'Looks at people for slightly too long and then writes down a number.', 'has no sons, despite the sign', 'repeat custom'],
  ['Mr.', 'Yusuf', 'Demir', 'he', 43, 'the mechanic', 'Mechanic', 'garage', 25, 'honest stubborn', 'Returns cars with a written account of how they feel.', 'does not have a driving licence', 'to know what the spare bolt was for'],
  ['Mrs.', 'Leyla', 'Demir', 'she', 40, 'the bank manager', 'Bank Manager', 'bank', 25, 'pedantic secretive', 'Shakes hands and then counts.', 'keeps the town’s entire reserves in a biscuit tin, with some biscuits', 'the biscuits to be left alone'],
  ['Mr.', 'Hamish', 'Boyle', 'he', 70, 'a retired bus driver', 'Pensioner', 'busstop', 26, 'stubborn cheerful', 'Has waited for the bus every day since the route was withdrawn in 1994.', 'was driving the last bus, and forgot to come back for himself', 'the 42'],
  ['Ms.', 'Philippa', 'Snead', 'she', 46, 'the solicitor', 'Solicitor', 'hall', 27, 'litigious competitive', 'Ends birthday cards “without prejudice”.', 'has only ever won one case, and it was against herself', 'grounds'],
  ['Mr.', 'Colin', 'Bassett', 'he', 39, 'the safety inspector', 'Safety Inspector', 'hall', 28, 'anxious pedantic', 'Wears a helmet in the bath and a second helmet in case.', 'once ran with scissors, and thinks of it often', 'a handrail on everything'],
  ['Ms.', 'Rosalind', 'Achterberg', 'she', 65, 'the director of the Wickling Players', 'Director', 'theatre', 29, 'dramatic vain', 'Exits rooms twice if the first one was not noticed.', 'has never read a play to the end, for fear of influence', 'a standing ovation from people who were not already leaving'],
  ['Mr.', 'Theo', 'Lark', 'he', 22, 'the pub’s barman and only musician', 'Barman', 'pub', 30, 'romantic vain', 'Has written forty songs about one girl and she has asked for thirty-nine to stop.', 'knows only three chords, and is unsure about the third', 'to be discovered, ideally indoors'],
  ['Ms.', 'Nadia', 'Rahimi', 'she', 31, 'the vet', 'Vet', 'vet', 31, 'kind honest', 'Gives biscuits to patients, including those accompanying animals.', 'is owed £400 by a horse', 'to finish one sandwich'],
  ['Mr.', 'Walter', 'Gumm', 'he', 74, 'the keeper of the town clock', 'Clock Keeper', 'square', 32, 'stubborn pedantic', 'Says the clock is right and the sun is early.', 'sets the town clock by the launderette', 'punctuality in others'],
  ['Mrs.', 'Ursula', 'Gumm', 'she', 72, 'the choir mistress', 'Choir Mistress', 'church', 32, 'dramatic competitive', 'Conducts traffic, in four-four time.', 'mimes', 'a tenor'],
  ['Mr.', 'Percy', 'Dibble', 'he', 52, 'the postman', 'Postman', 'post', 33, 'anxious cheerful', 'Knocks, then hides, out of habit.', 'has been delivering number 9’s post to number 6 since 2003 and it is too late to say', 'one dog’s respect'],
  ['Ms.', 'Fern', 'Ashby', 'she', 28, 'a wellness practitioner', 'Wellness Practitioner', 'launderette', 34, 'gullible cheerful', 'Asks permission of doors.', 'gets through nine coffees before the sunrise meditation', 'everyone to breathe out at once'],
  ['Mr.', 'Gareth', 'Mudd', 'he', 42, 'the chairman of the allotment committee', 'Allotment Chairman', 'allotments', 35, 'pedantic petty', 'Carries a tape measure and a second tape measure to check it.', 'has never grown anything, and buys his soil', 'uniform beans'],
  ['Ms.', 'Lucinda', 'Fairweather', 'she', 35, 'the weather forecaster', 'Forecaster', 'paper', 36, 'proud cheerful', 'Has been right twice and had both framed.', 'has a south-facing window and does not look out of it', 'an occluded front to call her own'],
  ['Mr.', 'Kenji', 'Watanabe', 'he', 48, 'the potter', 'Potter', 'theatre', 37, 'secretive gloomy', 'Makes bowls that lean, and says that it is the table.', 'was trying to make a vase, the first time and every time since', 'a level table'],
  ['Ms.', 'Odette', 'Beaumont', 'she', 62, 'a retired actress', 'Retired Actress', 'theatre', 38, 'vain dramatic', 'Signs autographs for people who were asking for directions.', 'played the back half of a horse, and was replaced', 'to be recognised, from the front'],
  ['Mr.', 'Stanley', 'Grubb', 'he', 56, 'the refuse collector', 'Refuse Collector', 'hall', 39, 'nosy honest', 'Can recite your week from your bins, and has at weddings.', 'has been living comfortably off other people’s nearly finished jam', 'people to rinse'],
  ['Mx.', 'Hollis', 'Merriweather', 'they', 30, 'the beekeeper', 'Beekeeper', 'farm', 40, 'kind secretive', 'Consults the bees on matters of finance.', 'has one bee, and moves it about', 'the bees’ approval'],
  ['Mr.', 'Vernon', 'Slate', 'he', 53, 'the bank’s security guard', 'Security Guard', 'bank', 41, 'nosy gullible', 'Solves crimes that have not been reported, or committed.', 'sleeps standing up, with his eyes drawn on', 'a case with a second twist'],
  ['Mrs.', 'Imogen', 'Slate', 'she', 51, 'the owner of the launderette', 'Launderette Owner', 'launderette', 41, 'secretive petty', 'Returns odd socks to their owners with a look.', 'has a sock from every household, and is waiting', 'to be asked about the socks'],
]
const LINKS: [string, string][] = [['harold', 'winifred'], ['lionel', 'beryl'], ['magnus', 'clementine'], ['yusuf', 'leyla'], ['walter', 'ursula'], ['vernon', 'imogen']]
const KIN: [string, string][] = [['harold', 'dora'], ['winifred', 'dora'], ['agnes', 'barnaby'], ['bart', 'josie']]

const SKIN = ['#f3d3b8', '#e6b98f', '#c98d63', '#9a6440', '#6d4630', '#f7dfca']
const SKIN_FOR: Record<string, number> = { anselm: 4, sylvia: 4, ines: 2, yusuf: 2, leyla: 1, nadia: 2, kenji: 1 }
const HAIR = ['#2b2320', '#5a3a22', '#8d5a2b', '#c9a24a', '#a33f22', '#40434f']
const COAT = ['#a8452f', '#2f6b5e', '#c68a1e', '#44608f', '#7a4a78', '#5d7a35', '#8c5b3c', '#3b7d95']

export function makeResidents(): Resident[] {
  const list = ROWS.map(([title, first, last, pro, age, job, role, work, home, traits, quirk, secret, want], i): Resident => ({
    id: first.toLowerCase(), title, first, last, pro, age, job, role, work, home, traits: traits.split(' ') as Trait[], quirk, secret, want, kin: [], spotlight: 0,
    look: {
      skin: SKIN[SKIN_FOR[first.toLowerCase()] ?? [0, 5, 1][i % 3]!]!,
      hair: age > 62 ? ['#d9d6cf', '#b9b6b0'][i % 2]! : HAIR[(i * 7) % (SKIN_FOR[first.toLowerCase()] ? 2 : 6)]!,
      coat: COAT[(i * 5) % COAT.length]!, hat: (i * 3) % 5,
    },
  }))
  const by = new Map(list.map(r => [r.id, r]))
  for (const [a, b] of LINKS) {
    Object.assign(by.get(a)!, { partner: b, bond: 'married' })
    Object.assign(by.get(b)!, { partner: a, bond: 'married' })
  }
  for (const [a, b] of KIN) { by.get(a)!.kin.push(b); by.get(b)!.kin.push(a) }
  return list
}

/** Things that happened before the paper's records began. [actors, headline, gist, holder of the grudge, target, heat] */
export const HISTORY: { who: [string, string]; head: string; gist: string; heat: number; mutual?: boolean }[] = [
  { who: ['agnes', 'barnaby'], head: 'Shop divided', gist: 'Agnes Oddy and Barnaby Oddy inherited one shop and divided it, along with one ladder', heat: 70, mutual: true },
  { who: ['cuthbert', 'edith'], head: 'Marrow result contested', gist: 'Edith Marrable beat Cuthbert Finch to the marrow title by the width of a sticker', heat: 60 },
  { who: ['odette', 'rosalind'], head: 'Understudy preferred', gist: 'Rosalind Achterberg cast a coat stand in a role Odette Beaumont had been promised', heat: 55 },
  { who: ['harold', 'moira'], head: 'Scone remark', gist: 'Moira Kettle described Harold Pell’s scones as “brave”', heat: 45 },
  { who: ['walter', 'hamish'], head: 'Clock queried', gist: 'Hamish Boyle asked Walter Gumm whether the clock was “meant to be doing that”', heat: 40 },
  { who: ['gareth', 'cuthbert'], head: 'Boundary measured', gist: 'Cuthbert Finch measured Gareth Mudd’s allotment and found it was mostly a path', heat: 40 },
  { who: ['oswald', 'colin'], head: 'Museum inspected', gist: 'Colin Bassett declared the Museum of Gravel a loose surface', heat: 45 },
  { who: ['anselm', 'fern'], head: 'Crystal prescribed', gist: 'Fern Ashby treated Anselm Okoro’s cold with an amethyst, which he still has not passed', heat: 35 },
  { who: ['beryl', 'moira'], head: 'Soup compared', gist: 'Moira Kettle sent back Beryl Crake’s soup with a covering letter', heat: 35 },
]
